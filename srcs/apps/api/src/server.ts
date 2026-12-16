/*Copia adaptada al proyecto de:
	https://fastify.dev/docs/latest/Guides/Getting-Started/
	Seccion "Your first server", versión async */

// ESM
import Fastify from 'fastify'
import { prisma } from './lib/prisma.ts' // AÑADIDO

const fastify = Fastify({
  logger: true,
  trustProxy: true //  niginch hizo X-Forwarded-For $remote_addr;
})

// CommonJs
//const fastify = require('fastify')({
//  logger: true
//})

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