FROM node:24-trixie-slim

WORKDIR /usr/src/
RUN apt update && apt upgrade -y  && apt install -y git
RUN git clone https://gitlab.com/flexiwangroup/fleximanage.git 
WORKDIR fleximanage/backend
# Next line means this docker container requires mongo1, mongo2 and mongo3 container on localhost as hostname instead of local.flexiwan.com
RUN sed -i.bak 's/local.flexiwan.com/fleximanage.localdomain/g; s/${hostname}:27017/mongo1:27017/g; s/${hostname}:27018/mongo2:27017/g; s/${hostname}:27019/mongo3:27017/g; s/127.0.0.1/fleximanage-mailpit/g' configs.js mongo_express_config.js
RUN npm install 
RUN mv bin/cert.local.flexiwan.com bin/cert.fleximanage.localdomain
RUN openssl req -x509 -nodes -days 3650 -newkey rsa:2048 -keyout bin/cert.fleximanage.localdomain/domain.key -out bin/cert.fleximanage.localdomain/certificate.pem --subj '/C='

#EXPOSE 443

CMD ["npm", "start"]

