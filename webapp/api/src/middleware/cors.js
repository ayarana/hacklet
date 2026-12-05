import { forbiddenResponse } from '../config/messages.js'

const allowedOrigins = (process.env.CORS_ORIGINS || '')
	.split(',')
	.map((o) => o.trim())
	.filter(Boolean)

if (allowedOrigins.length === 0) {
	console.log('CORS_ORIGINS is empty, no browser origin will be allowed')
}

const cors = (req, res, next) => {
	const origin = req.headers.origin

	if (!origin) {
		return next()
	}
	res.setHeader('Vary', 'Origin')

	if(!allowedOrigins.includes(origin)) {
		console.log('CORS blocked, origin:', origin, '-', req.method, req.originalUrl, 'from', req.ip)

		if (req.method === 'OPTIONS') {
			return res.status(403).json({ error: forbiddenResponse })
		}
		return next()
	}

	res.setHeader('Access-Control-Allow-Origin', origin)
	res.setHeader('Access-Control-Allow-Credentials', 'true')

	if (req.method === 'OPTIONS') {
		res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PATCH, OPTIONS')
		res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization')
		res.setHeader('Access-Control-Max-Age', '600')
		return res.sendStatus(204)
	}

	next()
}

export default cors
