*This project has been created as part of the 42 curriculum by antofern, carmelag, daxferna and pdel-olm*
# Description
# Instructions
## Mkcert configuration
In order for a machine to trust the local hosted server, mkcert must be installed and properly configured:
- Install mkcert in your machine
- Run `make mkcert` or:
	- Install the certificate: `mkcert -install`
	- Run `mkcert localhost 127.0.0.1` to generate the cert-key pair
	- Move the pair to /srcs/infra/ssl (name them localhost+1.pem and localhost+1-key.pem in case they are not)
## Configure .env file
Create a .env file in /srcs with the same variables as .env.example (or change .env.example file name to .env)
# Project
## Team information
## Project management
## Technical Stack
## Database schema
## Features list
## Modules
## Individual contributions
# Resources
[TailwindCSS](https://tailwindcss.com/)\
[React](https://react.dev/)\
[Translations i18n](https://www.locize.com/blog/react-i18next?utm_source=i18next_com&utm_medium=gitbook&utm_campaign=readme#prerequisites)\
[i18n guide](https://dev.to/myogeshchavan97/how-to-build-multi-language-react-apps-with-internationalization-i18n-1o2d)\
[FreeCodeCamp](https://www.freecodecamp.org/)\
[SSL encryption with mkcert](https://computingforgeeks.com/creating-locally-trusted-ssl-certificates-using-mkcert/)\
## nginx
### official doc:
- [Enbedded Variables](https://nginx.org/en/docs/http/ngx_http_core_module.html#variables)
- [Proxy_pass](https://nginx.org/en/docs/http/ngx_http_proxy_module.html#proxy_pass)
## Fastify
- [Getting-Started](https://fastify.dev/docs/latest/Guides/Getting-Started/)
- [trustProxy](https://fastify.dev/docs/latest/Reference/Server/#:~:text=trustProxy)
- [Recomendations for nginx](https://fastify.dev/docs/latest/Guides/Recommendations/#nginx)
- The default validator and how to replace it: [Validation and Serialization](https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/)
- Using Zod instead of JSON Schema: [Type Providers](https://fastify.dev/docs/latest/Reference/Type-Providers/)

## Prisma
- [quickstart](https://www.prisma.io/docs/v7/prisma-orm/quickstart/postgresql)
	- [instantiate prisma client](https://www.prisma.io/docs/v7/prisma-orm/quickstart/postgresql#7-instantiate-prisma-client)
- [Customize a migration to include an unsupported feature](https://www.prisma.io/docs/orm/v7/prisma-migrate/workflows/unsupported-database-features)
- [prisma migrate](https://www.prisma.io/docs/orm/v7/prisma-migrate/getting-started)
- [prisma deploy](https://www.prisma.io/docs/cli/deploy)
- [Seeding](https://www.prisma.io/docs/orm/v7/prisma-migrate/workflows/seeding)
- [Error handling](https://www.prisma.io/docs/orm/v7/prisma-client/debugging-and-troubleshooting/handling-exceptions-and-errors)

## Node.js
#### Crypto
- Universally Unique Identifier generator: [randomUUID](https://nodejs.org/api/crypto.html#cryptorandomuuidoptions)
- Login token hash [Class: Hash](https://nodejs.org/api/crypto.html#class-hash)
- [Signal events](https://nodejs.org/api/process.html#signal-events)