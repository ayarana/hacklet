personal SIEM project.

handwriting everything like the incas used to.

and using vim.

(on windows 11 over ssh, lol)

/// 

Got tired and decided to use AI to help with frontend.

Done (webapp - the app which is part of what the SIEM will be watching over):

- CRUD for employees and users
- JWT login, with revocation through Redis
- RBAC at both layers
- Password stored in Redis
- JSON log for each request
- CORS and HttpOnly cookie
- Angular front end with login, listing, creation, editing, termination, and user creation

Done (SIEM infra - second VM that will do the watching):

- VM2 "siem" with static IP, ufw (deny by default) and 6 GB RAM
- Elasticsearch and Kibana 8.19 installed, TLS and auth on
- Filebeat on the app VM shipping the request log to Elasticsearch (own user, minimal role)
- Request events showing up in Kibana Discover

Next: fix the field names in the log (clashes with ECS), then dashboards and alerts.
