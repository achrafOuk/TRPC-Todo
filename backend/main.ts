import fastifyCookie from "@fastify/cookie";
import { fastifyTRPCPlugin } from "@trpc/server/adapters/fastify";
import Fastify, { fastify } from "fastify";
import { createContext } from "./middleware/middleware";
import { AppRoute } from "./routes/AppRoute";

const server = Fastify({ logger: true });

export type AppRouter = typeof AppRoute;

server.register(require("@fastify/cors"), {
	origin: ["http://localhost:3000"], // Your Next.js frontend URL
	credentials: true, // Essential for cookies
	methods: ["GET", "POST", "PUT", "DELETE"],
});

server.register(fastifyCookie, {
	// secret: "change me",
});

// Register WebSocket plugin before tRPC
server.register(import("@fastify/websocket"));

// const wss = new ws.Server({});

server.register(fastifyTRPCPlugin, {
	prefix: "/trpc",
	trpcOptions: { router: AppRoute, createContext, useWSS: true },
});

(async () => {
	try {
		await server.listen({ port: 3001 });
	} catch (err) {
		server.log.error(err);
		process.exit(1);
	}
})();
