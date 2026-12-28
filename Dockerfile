FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --omit=dev
COPY . .
ENV DATA_DIR=/data
RUN mkdir -p /data/submissions /data/published
EXPOSE 8080
CMD ["npm","start"]
