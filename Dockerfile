FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY --chown=node:node index.html brand-mark.svg manus-routes.json ./
COPY --chown=node:node server.mjs ./server.mjs
COPY --chown=node:node src ./src
USER node
EXPOSE 3000
CMD ["node", "server.mjs"]
