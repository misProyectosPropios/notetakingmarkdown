FROM node:20-alpine AS build
WORKDIR /app
EXPOSE 3000
COPY package*.json ./
RUN npm install
COPY . .
CMD ["node", "app.js"]