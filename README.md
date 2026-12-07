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
- Request events showing up in Kibana Discover, fields under api.* and the timestamp of the request
- Filebeat system module too (auth and syslog of the app VM)
- Kibana dashboard: requests by status over time, top IPs, failed requests, host log volume, status ratio, top users with authorization errors, IP heat map
- Alert rule for brute force (more than 5 401/403 from the same IP in 1 minute), tested with a simulated attack from the other VM
- Also tested: route probing (404s) and an employee token on admin routes (403s)

Alert actions (webhook, Slack, e-mail) need a paid license, so the alerts are seen in the rule's Alerts tab.

next: Docker, Terraform and CI/CD pipeline.
