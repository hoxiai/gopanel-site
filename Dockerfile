ARG NODE_IMAGE=node:22-alpine

FROM ${NODE_IMAGE} AS builder

WORKDIR /var/www/apay

COPY package*.json ./
RUN npm install

COPY . .

ARG DB_DIALECT=sqlite
ARG APAY_PRUNE_DB_DRIVERS=1
RUN if [ "$DB_DIALECT" = "postgresql" ]; then APAY_PRUNE_DB_DRIVERS="$APAY_PRUNE_DB_DRIVERS" npm run build-pg; else APAY_PRUNE_DB_DRIVERS="$APAY_PRUNE_DB_DRIVERS" DB_DIALECT="$DB_DIALECT" npm run build; fi \
  && find .output/server -name '*.map' -delete \
  && find .output/public -name '.DS_Store*' -delete \
  && mkdir -p payments resource

FROM ${NODE_IMAGE} AS runner

RUN apk add --no-cache zip

WORKDIR /var/www/apay

COPY --from=builder /var/www/apay/.output ./.output
COPY --from=builder /var/www/apay/payments ./payments
COPY --from=builder /var/www/apay/resource ./resource

ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=3000

CMD ["sh", "-c", "if [ -f .env ]; then exec node --env-file=.env .output/server/index.mjs; else exec node .output/server/index.mjs; fi"]
