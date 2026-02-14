FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --production

COPY . .

RUN mkdir -p /app/data

ENV PORT=3000
ENV ERTY_DB_PATH=/app/data/erty.db

EXPOSE 3000

CMD ["node", "server/index.js"]
