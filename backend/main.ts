import { initTRPC } from "@trpc/server";
import { fastifyTRPCPlugin } from "@trpc/server/adapters/fastify";
import Fastify from "fastify";
import { todo } from "node:test";

// import superjson from "superjson";

const server = Fastify({ logger: true });

// const transformer = superjson;
const t = initTRPC.create({});

const publicProcedure = t.procedure;

export type Todo = {
	userId?: number;
	id: number;
	title: string;
	complete: boolean;
};
let todos:Todo[] = [];

const appRouter = t.router({
	getTodoList: publicProcedure.query(async () => {
		return {result:todos};
	}),
	addTodoList: publicProcedure.input((input)=>{
		if (input !== undefined && typeof (input as Todo).title === 'string' && typeof (input as Todo).complete === 'boolean' )
			return input;
		throw new Error("invalid input, excepted: {title:string,complete: boolean}");
	}).mutation((ops)=>{
		const {input} = ops;
		//console.log(input);
		todos.push({...(input as Todo),userId:1, id: todos.length + 1})
		console.log('user input:',todos);
		return todos;
	}),
	toggleTodo: publicProcedure.input((id)=>{
		if (id && typeof id === 'number')
		{
			return id
		}
		throw new Error("invalid id, expected a number");
	}).mutation((ops)=>{
		const {input} = ops;
		const item: Todo | undefined = todos.find((todo)=> todo.id === input);
		if (item !== undefined)
		{
			const itemId: number | undefined = todos.indexOf(item);
			todos[itemId].complete = !todos[itemId].complete;
		}
		return todos;
	})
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
