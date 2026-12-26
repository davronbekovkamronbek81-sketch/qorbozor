FROM node:22-slim
WORKDIR /app
COPY package.json data.js ./
COPY server server
COPY public public
ENV NODE_ENV=production DATA_DIR=/data
RUN mkdir /data && chown node /data
USER node
VOLUME /data
EXPOSE 3000
CMD ["npm","start"]
