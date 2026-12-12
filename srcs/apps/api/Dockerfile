# 1. Base image: Node.js 22 on lightweight Alpine Linux
FROM node:24-alpine

# 2. Set the working directory inside the container
WORKDIR /app

# Copy packages first (cache optimization)
COPY package*.json ./
COPY apps/api/package*.json ./apps/api/
#uncomment once packages/shared exists:
#	COPY packages/shared/package*.json ./packages/shared/
#
# # 4. Install all dependencies
# from /app/apps/api/package-lock.json
RUN npm ci -w api
#
# # 5. Copy the rest of the source code
COPY apps/api/ apps/api/

WORKDIR /app/apps/api
# Genera el codigo de cliente prisma que src/lib/prisma.ts importará
RUN npm run generate

# 7. Document the backend listening port
EXPOSE 3000

# migrate deploy comprueba si hay migraciones pendientes y las aplica
# necesitamos ejecutar desde sh para poder usar && pero el PID1 queda en sh
# exec sustituye el proceso de sh con "node src/server.ts"
CMD ["sh", "-c", "npx prisma migrate deploy && npx prisma db seed && exec node src/server.ts"]
