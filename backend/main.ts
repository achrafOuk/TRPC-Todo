import { fastifyTRPCPlugin } from "@trpc/server/adapters/fastify";
import Fastify from "fastify";
// import { todo } from "node:test";
import {AppRoute} from './routes/AppRoute'
import {createContext} from './middleware/middleware'
// import superjson from "superjson";

const server = Fastify({ logger: true });

server.register(fastifyTRPCPlugin, {
	prefix: "/trpc",
	trpcOptions: { router: AppRoute, createContext},
});

export type AppRouter = typeof AppRoute;

server.register(require("@fastify/cors"), { origin: "*" });

(async () => {
	try {
		await server.listen({ port: 8000 });
	} catch (err) {
		server.log.error(err);
		process.exit(1);
	}
})();
