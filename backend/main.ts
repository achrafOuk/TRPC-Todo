import { fastifyTRPCPlugin } from "@trpc/server/adapters/fastify";
import Fastify from "fastify";
// import { todo } from "node:test";
import {TodosRoute} from './routes/TodosRoute'
import {createContext} from './middleware/middleware'
// import superjson from "superjson";

const server = Fastify({ logger: true });

// const transformer = superjson;

// this function is running before any endpoint

server.register(fastifyTRPCPlugin, {
	prefix: "/trpc",
	trpcOptions: { router: TodosRoute, createContext},
});

export type AppRouter = typeof TodosRoute;

server.register(require("@fastify/cors"), { origin: "*" });

(async () => {
	try {
		await server.listen({ port: 8000 });
	} catch (err) {
		server.log.error(err);
		process.exit(1);
	}
})();
