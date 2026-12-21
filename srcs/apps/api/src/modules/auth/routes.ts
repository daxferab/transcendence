import type { ZodTypeProvider } from 'fastify-type-provider-zod'
import type { FastifyInstance } from 'fastify'
// imports node
import {  createHash, randomUUID } from 'node:crypto';

// imports prisma
	// - Con minuscula: el cliente.
	// - Con mayuscula: herramientas
	// si, hay que pulir el naming.
import { prisma, Prisma } from '../../lib/prisma.ts'

// imports project
import { loginRequestSchema, registerRequestSchema } from "@transcendence/shared"

export async function authRoutes(fastify: FastifyInstance) {
	const app = fastify.withTypeProvider<ZodTypeProvider>()
	app.post(
		"/api/auth/register",
		{schema: {body: registerRequestSchema }},
		async (request, reply) => {
			try {
				const currentUser = await prisma.user.create({
					data: {
						username: request.body.username,
						email: request.body.email,
						passwordHash: request.body.password
					}
				});
				// TO DO: codigo repetido, pendiente abstraer funcion
				const token = randomUUID(); // string exadecimal
					// crear session
				const tokenHash = createHash('sha256').update(token).digest('hex');
				const expiresAt = new Date(Date.now() + 604800000) // 604800 segundos son 7 dias, TO DO:establecer un macro
				await prisma.session.create({
					data: {userId: currentUser.id, tokenHash, expiresAt},
				});
				reply.code(201).setCookie('sessionCookie', token,{
					path: "/",
					httpOnly: true,
					secure: true,
					sameSite: "lax",
					maxAge: 604800
				});
				return reply.send();
				//
			} catch (error) {																			// https://www.prisma.io/docs/orm/v7/reference/error-reference#prisma-client-query-engine
				if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002"){	// Error prisma, significa: se intento crear un registro repitiendo un campo marcado 'unique'
					return reply.code(409).send({error: "REGISTER_CONFLICT"});
				}
				throw error; // se encarga el errorHandler definido en linea 53
			}
		}
	);

	// se permiten varias sesiones para un usuario
	app.post(
		"/api/auth/login",
		{schema: {body: loginRequestSchema}},
		async (request, reply) => {
				const userObject = await prisma.user.findUnique( {where:{
					email: request.body.email,
					passwordHash: request.body.password
				}});
				request.log.info(userObject);
				if (!userObject) {
					return reply.code(401).send({ "error": "INVALID_CREDENTIALS" });
				}
				// TO DO: codigo repetido, pendiente abstraer funcion
					// TO DO: login todavia no crea sesion
				const token = randomUUID(); // string exadecimal
				reply.code(201).setCookie('sessionCookie', token,{
					path: "/",
					httpOnly: true,
					secure: true,
					sameSite: "lax",
					maxAge: 604800
				});
				return reply.send();
				//
			}
	);
}