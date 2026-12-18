/*Copia adaptada al proyecto de:
	https://fastify.dev/docs/latest/Guides/Getting-Started/
	Seccion "Your first server", versión async */

// ESM
import Fastify from 'fastify'
import { prisma } from './lib/prisma.ts'
import { registerRequestSchema } from "@transcendence/shared"
import { validatorCompiler, type ZodTypeProvider } from 'fastify-type-provider-zod';


const fastify = Fastify({
  logger: true,
  trustProxy: true //  niginx hizo X-Forwarded-For $remote_addr;
})

fastify.get('/api/health', async (request, reply) => {
  try {
    await prisma.$queryRaw`SELECT 1`
    return { status: 'ok' }
  } catch (error) {
    request.log.error(error)
    return reply.code(503).send({ status: 'error' })
  }
})

//solo para pruebas
fastify.all('/api/health/eco', async (request) => {
	return { 
		metodo: request.method,
		cabeceras: request.headers,
		cuerpo: request.body
		}
})

// TO DO fastify.setErrorHandler, 
// ¿Que hace ahora el servidor cuando hay un error no capturado?
// - Envia todo el codigo de error al cliente.
// ¿Por que lo hace?
// - fastify aplica un ErrorHAndler por defecto a los handlers de los endpoints
// TO DO: gestionarlo para enviar un mensage claro.
//https://fastify.dev/docs/latest/Reference/Server/#seterrorhandler
fastify.setErrorHandler(function (error, request, reply) {
  if (error.validation || (error.statusCode && error.statusCode < 500)) {
    return reply.code(error.statusCode).send(error.code)
  }
  this.log.error({ err: error }, 'unhandled error')
  reply.status(500).send({
    statusCode: 500,
    error: 'Internal Server Error',
    message: 'Internal Server Error'
  })
})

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

app.post(
	"/api/auth/register",
	{schema: {body: registerRequestSchema }},
	async (request, reply) => {
		try {
			await prisma.user.create({
				data: {
					username: request.body.username,
					email: request.body.email,
					passwordHash: request.body.password
				}
			});
			return reply.code(201).send();
		} catch (error) {					// PROVISIONAL. Comprender esta otra forma: https://www.prisma.io/docs/orm/v7/reference/error-reference#prisma-client-query-engine
			if (error.code && error.code === "P2002"){	// Error prisma, significa: se intento crear un registro repitiendo un campo marcado 'unique'
				return reply.code(409).send({error: "REGISTER_CONFLICT"});
				
			}
			throw error;
		}
	}
)


/*fastify.post('/api/auth/register', async (request, reply) => {
	const parsedBody = registerRequestSchema.safeParse(request.body);
	if (!parsedBody.success)
		return reply.code(400).send({ error: 'INVALID_REQUEST' });
	await prisma.user.create({
		data: {	username:	parsedBody.data.username,
				email:		parsedBody.data.email }
	})

})*/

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