import jwt from 'jsonwebtoken'
import pool from '../config/db.js'
import redis from '../config/redis.js'
import { unauthorizedResponse, internalServerErrorMSG, internalServerErrorResponse } from '../config/messages.js'

const authenticate = async (req, res, next) => {
	let tokenStr = req.cookies?.token

	if (!tokenStr) {
		const authHeader = req.headers.authorization

		if (!authHeader) {
			return res.status(401).json({ error: unauthorizedResponse })
		}
		const [bearer, headerToken] = authHeader.split(' ')
		if(bearer !== 'Bearer' || !headerToken) {
			console.log('Bad authorization header from', req.ip)
			return res.status(401).json({ error: unauthorizedResponse})
		}
		tokenStr = headerToken
	}

	let decoded
	try {
		decoded = jwt.verify(tokenStr, process.env.JWT_SECRET, { algorithms: ['HS256'] })
	} catch(err) {
		console.log('Invalid or expired token from', req.ip)
		return res.status(401).json({ error: unauthorizedResponse })
	}

	try {
		const inRedis = await redis.get(`token:${decoded.jti}`)

		if (!inRedis) {
			console.log('Revoked token used from', req.ip)
			return res.status(401).json({ error: unauthorizedResponse })
		}

		const active = await pool.query(
			`SELECT 1
			FROM users u
			JOIN employees e ON e.id = u.employee_id
			WHERE u.id = $1 AND e.is_active = true`,
			[decoded.sub]
		)

		if (active.rows.length === 0) {
			console.log('Token of inactive or missing user used from', req.ip)
			return res.status(401).json({ error: unauthorizedResponse })
		}

		req.user = { id: decoded.sub, role: decoded.role, employeeId: decoded.employeeId, jti: decoded.jti }
		next()
	} catch (err) {
		res.status(500).json({ error: internalServerErrorResponse })
		console.log(internalServerErrorMSG, err)
	}
}

export default authenticate
