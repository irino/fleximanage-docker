FROM node:24-trixie-slim

WORKDIR /usr/src/
RUN apt update && apt upgrade -y  && apt install -y git
#RUN git clone https://gitlab.com/flexiwangroup/fleximanage.git 
RUN git clone https://gitlab.com/hirino/fleximanage.git 
#COPY fleximanage /usr/rsc/fleximanage
WORKDIR fleximanage/backend
#RUN git checkout documentdb
# Next line means this docker container requires fleximanage-documentdb container on fleximanage.localdomain as hostname instead of local.flexiwan.com
RUN sed -i.bak 's/local.flexiwan.com/fleximanage.localdomain/g; s/${hostname}:27017,${hostname}:27018,${hostname}:27019/flexiwan:flexiwan@fleximanage-documentdb:10260/g; s/replicaSet=rs/authMechanism=SCRAM-SHA-256\&tls=true\&tlsAllowInvalidCertificates=true/g; s/127.0.0.1/fleximanage-mailpit/g' configs.js mongo_express_config.js

RUN npm install 
RUN mv bin/cert.local.flexiwan.com bin/cert.fleximanage.localdomain
RUN openssl req -x509 -nodes -days 3650 -newkey rsa:2048 -keyout bin/cert.fleximanage.localdomain/domain.key -out bin/cert.fleximanage.localdomain/certificate.pem --subj '/C='


CMD ["npm", "start"]

