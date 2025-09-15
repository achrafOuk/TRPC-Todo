import { initTRPC } from "@trpc/server";
import { fastifyTRPCPlugin } from "@trpc/server/adapters/fastify";
import Fastify from "fastify";

// import superjson from "superjson";

const server = Fastify({ logger: true });

// const transformer = superjson;
const t = initTRPC.create({});

const publicProcedure = t.procedure;

type Todo = {
	userId: number;
	id: number;
	title: string;
	complete: number;
};

const appRouter = t.router({
	getTodoList: publicProcedure.query(async () => {
		// const result = await Promise.resolve("hello");
		const todos = await fetch("https://jsonplaceholder.typicode.com/todos");
		console.log(typeof todos);
		const result: Todo[] = await todos.json();
		return { result: result };
	}),
	// getTodoById: t.procedure
	// 	.input((id) => {
	// 		if (typeof id === "number") return id;
	// 		throw new Error("invalid input: expected number");
	// 	})
	// 	.query(({ input }) => {
	// 		const data = readFileSync("todos.json", "utf-8");
	// 		const todos: Todo[] = JSON.parse(data);
	// 		const result: Todo[] | undefined = todos.filter(
	// 			(item: Todo) => item.id === input,
	// 		);
	// 		return result;
	// 	}),
});

server.register(fastifyTRPCPlugin, {
	prefix: "/trpc",
	trpcOptions: { router: appRouter },
});

export type AppRouter = typeof appRouter;

server.register(require("@fastify/cors"), { origin: "*" });

(async () => {
	try {
		await server.listen({ port: 8000 });
	} catch (err) {
		server.log.error(err);
		process.exit(1);
	}
})();
