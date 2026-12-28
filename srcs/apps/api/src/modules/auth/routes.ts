import type { ZodTypeProvider } from 'fastify-type-provider-zod'
import type { FastifyInstance, FastifyReply } from 'fastify'
import * as argon2 from 'argon2'

// imports node
import {  createHash, randomUUID } from 'node:crypto'

// imports prisma
	// - Con minuscula: el cliente.
	// - Con mayuscula: herramientas
	// si, hay que pulir el naming.
import { prisma, Prisma } from '../../lib/prisma.ts'

// imports project
import { loginRequestSchema, registerRequestSchema } from "@transcendence/shared"
import { whoAreYou } from './session.ts';

async function createSession(userId :number , reply: FastifyReply){
	const token = randomUUID(); // string exadecimal
	const tokenHash = createHash('sha256').update(token).digest('hex');
	const expiresAt = new Date(Date.now() + 604800000) // 604800 segundos son 7 dias, TO DO:establecer un macro SESSION_TIMELIFE (milisegundos)
	await prisma.session.create({
		data: {userId, tokenHash, expiresAt},
	});
	reply.code(201).setCookie('sessionCookie', token,{
		path: "/",
		httpOnly: true,
		secure: true,
		sameSite: "lax",
		maxAge: 604800 // SESSION_TIMELIFE / 1000 (segundos)
	});
}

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
						passwordHash: await argon2.hash(request.body.password)
					}
				});
				await createSession(currentUser.id, reply);
				return reply.send();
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
				const currentUser = await prisma.user.findUnique({
					where:{ email: request.body.email }});
				request.log.info(currentUser); // DEBUG BORAR
				// Si no encuentra usuario con ese correo
				// o no hay contraseña (podria haberse registrado con OAuth)
				// o la contraseña es incorrecta
				if (!currentUser ||
					!currentUser.passwordHash ||
					! await argon2.verify(currentUser.passwordHash, request.body.password)) {
					return reply.code(401).send({ "error": "INVALID_CREDENTIALS" });
				}
				await createSession(currentUser.id, reply);
				return reply.send();
			}
	);

	app.get(
		"/api/auth/me",
		async (request, reply) => {
			const user = await whoAreYou(request.cookies.sessionCookie);
			if (user === null) {
				return reply.code(200).send({ "user": null }); } // revisar contrato, quiza mejor 401 'UNAUTENTICATED'
			else { 
				return reply.code(200).send(user); }
		}
	);

	app.post(
		"/api/auth/logout",
		async (request, reply) => {
			const sessionCookie = request.cookies.sessionCookie;
			if (sessionCookie === undefined)
				return reply.code(404).send(`RESOURCE_NOT_FOUND`); //quiza pensar en algo mas especifico
			const hashedToken = createHash('sha256').update(sessionCookie).digest('hex');
			try{
				await prisma.session.delete({
					where: { tokenHash: hashedToken}
				});
				return reply.code(204).send();
			}catch {return reply.code(404).send(`RESOURCE_NOT_FOUND`);}  //quiza pensar en algo mas especifico
		}
	
	);
}
