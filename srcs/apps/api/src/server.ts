// Partiendo de este ejemplo https://fastify.dev/docs/latest/Guides/Getting-Started/

// imports node
import {  createHash, randomUUID } from 'node:crypto';
// Imports Fastify
import Fastify , { type FastifyError } from 'fastify'
import { validatorCompiler, type ZodTypeProvider } from 'fastify-type-provider-zod';
import type { FastifyCookieOptions } from '@fastify/cookie'
import cookie from '@fastify/cookie'
//imports prisma
	// - Con minuscula: el cliente.
	// - Con mayuscula: herramientas
	// si, hay que pulir el naming.
import { prisma, Prisma } from './lib/prisma.ts'
//imports project
import { loginRequestSchema, registerRequestSchema } from "@transcendence/shared"

const fastify = Fastify({
  logger: true,
  trustProxy: true //  niginx hizo X-Forwarded-For $remote_addr;
});

fastify.get('/api/health', async (request, reply) => {
  try {
    await prisma.$queryRaw`SELECT 1`
    return { status: 'ok' }
  } catch (error) {
    request.log.error(error)
    return reply.code(503).send({ status: 'error' })
  }
});

//solo para pruebas
fastify.all('/api/health/eco', async (request) => {
	return { 
		metodo: request.method,
		cabeceras: request.headers,
		cuerpo: request.body
		}
});

// En ejecucion: el servidor usará 'validatorCompiler' Zod, en lugar
// de el por defecto 'JSON Schema'
// Lo de compiler lleva a confusion, consiste en que durante la ejecucion,
// crea un programa de validacion para cada esquema Zod. Ese programa
// sera reutilizado en sucesivas llamadas.
fastify.setValidatorCompiler(validatorCompiler);

// Solo afecta a TypeScrypt, para visualizar bien en el IDE
// devuelve la misma istancia de fastify, pero añade una capa de tipado,
// para que se infieran los tipos en esquemas Zod al llamrlos
const app = fastify.withTypeProvider<ZodTypeProvider>();

// .register es la forma de fastify de incorporar plugins
app.register(cookie, {
  //secret: "my-secret", //  sería para coockies con "signed: true", de momento lo no implementamos
  parseOptions: {}
} as FastifyCookieOptions);

app.setErrorHandler(function (error: FastifyError, request, reply) {
	request.log.error(error);
	if (error.validation) {
		return reply.code(400).send({ error: 'INVALID_REQUEST' });
	}
	if (error.statusCode !== undefined && error.statusCode < 500) {
		return reply.code(error.statusCode).send({ error: 'INVALID_REQUEST' });
	}
  return reply.code(500).send({ error: 'INTERNAL_ERROR' });
});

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
			const expiresAt = new Date(Date.now() + 604800) // 604800 segundos son 7 dias, TO DO:establecer un macro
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
				return reply.code(401).send('INVALID_CREDENTIALS');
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


//-----------------------------------------------------------------
const start = async () => {
  try {
    await fastify.listen({ port: 3000, host: '0.0.0.0' })
  } catch (err) {
    fastify.log.error(err)
    process.exit(1)
  }
}
start()

// No hay una forma de manejar sigterm
// cuando detengamos el contenedor supongo que morira el server.
// Si justo en ese momento estaba escribiendo en la abse de datos
// que magia saldra de eso ¿?
// Esto requiere. ATENCION URGENTE 