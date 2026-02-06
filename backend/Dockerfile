FROM node:24-trixie-slim

WORKDIR /usr/src/
RUN apt update && apt upgrade -y  && apt install -y git
RUN git clone https://gitlab.com/flexiwangroup/fleximanage.git 
WORKDIR fleximanage/backend
# Next line means this docker container requires mongo1, mongo2 and mongo3 container
RUN sed -i.bak 's/${hostname}:27017/mongo1:27017/g; s/${hostname}:27018/mongo2:27017/g; s/${hostname}:27019/mongo3:27017/g' configs.js mongo_express_config.js
#RUN sed -i.bak 's/5.13.17/8.7.0/g' package.json
RUN npm install 
RUN openssl req -x509 -nodes -days 3650 -newkey rsa:2048 -keyout bin/cert.local.flexiwan.com/domain.key -out bin/cert.local.flexiwan.com/certificate.pem --subj '/C='

#EXPOSE 443

CMD ["npm", "start"]

