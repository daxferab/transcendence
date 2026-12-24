// Partiendo de este ejemplo https://fastify.dev/docs/latest/Guides/Getting-Started/

import Fastify , { type FastifyError } from 'fastify'
import { validatorCompiler, type ZodTypeProvider } from 'fastify-type-provider-zod';
import type { FastifyCookieOptions } from '@fastify/cookie'
import cookie from '@fastify/cookie'
import { prisma } from './lib/prisma.ts'
// ./modules:
import { authRoutes } from './modules/auth/routes.ts'



const fastify = Fastify({
  logger: true,
  trustProxy: true //  niginx hizo X-Forwarded-For $remote_addr;
});

//solo para pruebas/////////////////////////////////////////
fastify.all('/api/health/eco', async (request) => {
	return { 
		metodo: request.method,
		cabeceras: request.headers,
		cuerpo: request.body
		}
});
/////////////////////////////////////////////////////////////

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
// contiene: reply.setCookie, request.cookies, app.parseCookie ...
app.register(cookie, {
  //secret: "my-secret", //  sería para coockies con "signed: true", de momento lo no implementamos
  parseOptions: {}
} as FastifyCookieOptions);

// registramos rutas de /register y /login:
app.register(authRoutes);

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



//-----------------------------------------------------------------
const start = async () => {
  try {
    await fastify.listen({ port: 3000, host: '0.0.0.0' })
  } catch (err) {
    fastify.log.error(err)
    process.exit(1)
  }
}

//	Manejo de señales:
//		Handler de apagado
async function closeServer() {
	fastify.log.info('Closing server...');
	await fastify.close();
	await prisma.$disconnect();
	process.exit(0);
}
//		Captura de señales
process.on('SIGTERM', closeServer);
process.on('SIGINT', closeServer);

start();
