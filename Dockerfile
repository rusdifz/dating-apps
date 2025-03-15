FROM node:16-alpine as builder
ENV NODE_OPTIONS="--max-old-space-size=4028"
ENV NODE_ENV build

WORKDIR /home/node

COPY . /home/node
COPY --from=builder /home/node/package*.json /home/node/
COPY --from=builder /home/node/dist/ /home/node/dist/

RUN apk add git --no-cache
RUN npm i --pure-lockfile --legacy-peer-deps
RUN npm run build

EXPOSE 3000

CMD ["node", "dist/main.js"]