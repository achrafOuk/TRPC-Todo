import { initTRPC } from "@trpc/server";
import { fastifyTRPCPlugin } from "@trpc/server/adapters/fastify";
import Fastify from "fastify";
import {TodoService} from "./services/mock-db";
import {z} from "zod";

const server = Fastify({ logger: true });

// const transformer = superjson;
const t = initTRPC.create({});

const publicProcedure = t.procedure;

const todoService = new TodoService();

const appRouter = t.router({
    getTodoList: publicProcedure.query(async () => {
        const result = await todoService.getAll();
        return {result};
    }),
    postTodoList: publicProcedure
        .input(z.object({title: z.string().min(1)}))
        .mutation(async ({input}) => {
            const newTodo = await todoService.create(input.title);
            return {result: {success: true, data: newTodo}};
        }),
    getTodoById: publicProcedure.input(z.object({id: z.number()})).query(async ({input}) => {
        const result = await todoService.getTodo(input.id);
        return {result};
    }),
    completeTodo: publicProcedure.input(z.object({id: z.number()})).mutation(async ({input}) => {
        const result = await todoService.completeTodo(input.id);
        if (!result)
            return {result: {success: false, data: null}};
        return {result};
    }),
    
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
