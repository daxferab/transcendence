/*
Copiado del ejemplo que propone el quickstart de la documentacion de prisma.
Con adaptaciones a nuestro proyecto.
https://www.prisma.io/docs/v7/prisma-orm/quickstart/postgresql#7-instantiate-prisma-client
*/

// import "dotenv/config"; Docker establece el .env
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient , Prisma } from "../generated/prisma/client.ts";

const connectionString = `${process.env.DATABASE_URL}`;

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

export { prisma , Prisma};