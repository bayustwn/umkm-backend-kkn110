FROM oven/bun:1

WORKDIR /app

ENV NODE_ENV=production

COPY package.json bun.lock ./
COPY prisma ./prisma
RUN bun install --frozen-lockfile

COPY src ./src
COPY scripts ./scripts
RUN bun run prisma:generate

EXPOSE 3001

CMD ["sh", "-c", "until bun run db:deploy; do echo 'waiting for database...'; sleep 2; done; exec bun run start"]
