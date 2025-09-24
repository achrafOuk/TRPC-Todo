import fastifyCookie from "@fastify/cookie";
import { fastifyTRPCPlugin } from "@trpc/server/adapters/fastify";
import Fastify, { fastify } from "fastify";
import { createContext } from "./middleware/middleware";
import { AppRoute } from "./routes/AppRoute";

const server = Fastify({ logger: true });

export type AppRouter = typeof AppRoute;

server.register(require("@fastify/cors"), {
	origin: ["http://localhost:3000"],
	credentials: true,
});

server.register(fastifyCookie, {
	secret: "change me",
});

server.register(fastifyTRPCPlugin, {
	prefix: "/trpc",
	trpcOptions: { router: AppRoute, createContext },
});


(async () => {
	try {
		await server.listen({host:"0.0.0.0", port: 3001 });
	} catch (err) {
		server.log.error(err);
		process.exit(1);
	}
})();
