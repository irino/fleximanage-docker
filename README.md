# fleximanage in Docker environment
This repository for running fleximanage (https://gitlab.com/flexiwangroup/fleximanage) in docker environment.

## Prerequisite
This files needs docker and docker-compose. Installation for following packages are needed in Ubuntu environment.

```
sudo apt install docker.io docker-compose-v2
```

## How to use

```
docker compose build
docker compose up -d
```

## How to stop

```
docker compose down -v
```

## Differences from original fleximanage
Original fleximanage requires following environments:

- Node.js v10+
- npm v6+
- MongoDB 4.0.9, running as a replica-set with 3 nodes on ports 27017, 27018, 27019
- Redis 5.0.5, running on port 6379
- A mailer application or trapper of your choice, running on port 1025 

This Dockerfile and docker-compose.yml uses following environments:

- Node.js v24 (backend/Dockerfile specifies 24-trixie-slim)
- npm v11
- MongoDB 8 (mongo:noble Docker image), running as a replica-set with 3 nodes on ports mongo1:27017, mongo2:27017, mongo3:27017
  - fleximanage/backend/config.js and fleximanage/backend/mongo_express_config.js are replaced as above replica-set configuration.
- Redis latest (redis Docker image) running on port 6379
- mailpit (axllent/mailpit:latest) as a mailer application , running on port 1025 
