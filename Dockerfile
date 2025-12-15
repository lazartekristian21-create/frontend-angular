FROM node:20

WORKDIR /app

COPY package*.json ./

RUN npm install -g @angular/cli

RUN npm install --legacy-peer-deps

COPY . .

ENV NG_CLI_ANALYTICS=false

EXPOSE 4200

CMD ["ng", "serve", "--host", "0.0.0.0", "--poll", "500"]
