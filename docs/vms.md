VM1: app-server, purpose (app + PostgreSQL + Redis + Filebeat, shipping the API request log and the system logs), Ubuntu Server 26.04.1 LTS (Resolute Raccoon), NAT and Host-Only adapters.

VM2: siem, purpose (ELK), Ubuntu Server 26.04.1 LTS, NAT and Host-Only adapters. 2 vCPUs, 6 GB RAM. Host-Only static IP 192.168.56.11 (netplan). Elasticsearch and Kibana 8.19.26 installed (apt). ufw active, deny incoming by default, allowed: SSH (22/tcp) and Kibana (5601/tcp) from 192.168.56.0/24, Elasticsearch (9200/tcp) only from VM1 (192.168.56.10).

