import { initTRPC } from "@trpc/server";
import {
	FastifyTRPCPluginOptions,
	fastifyTRPCPlugin,
} from "@trpc/server/adapters/fastify";
import Fastify from "fastify";

// import { appRouter } from './trpc';

const server = Fastify({ logger: true });

const t = initTRPC.create();
const appRouter = t.router({
	getTodoList: t.procedure.query(() => {
		return "hello world from trpc";
	}),
});

server.register(fastifyTRPCPlugin, {
	prefix: "/trpc",
	trpcOptions: { router: appRouter },
});

// server.register(require("@fastify/cors"), {
// 	origin: "*", // or more restrictive
// });

export type AppRouter = typeof appRouter;

(async () => {
	try {
		await server.listen({ port: 8000 });
	} catch (err) {
		server.log.error(err);
		process.exit(1);
	}
})();
