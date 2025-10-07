import { observable } from "@trpc/server/observable";
import z from "zod";
import { protectRoute, publicProcedure, route } from "../utils/trpc";

type Todo = {
	userId?: number;
	id: number;
	title: string;
	complete: boolean;
};

const todos: Todo[] = [];

export const TodosRoute = route({
	getTodoList: protectRoute.query(async ({ ctx }) => {
		// simulate fetching data from DB
		return { result: todos };
	}),
	addTodoList: protectRoute
		// parse user input
		.input((input) => {
			if (
				input !== undefined &&
				typeof (input as Todo).title === "string" &&
				typeof (input as Todo).complete === "boolean"
			)
				return input;
			throw new Error(
				"invalid input, excepted: {title:string,complete: boolean}",
			);
		})
		.mutation((ops) => {
			const { input } = ops;
			todos.push({ ...(input as Todo), userId: 1, id: todos.length + 1 });
			return todos;
		}),
	toggleTodo: protectRoute
		.input((id) => {
			if (id && typeof id === "number") {
				return id;
			}
			throw new Error("invalid id, expected a number");
		})
		.mutation((ops) => {
			const { input } = ops;
			const item: Todo | undefined = todos.find((todo) => todo.id === input);
			if (item !== undefined) {
				const itemId: number | undefined = todos.indexOf(item);
				todos[itemId].complete = !todos[itemId].complete;
			}
			return todos;
		}),
	TodoSubsrciber: protectRoute.input().subscription(({ input, ctx }) => {
		return observable<string>((emit) => {
			// Simulate emitting updates (replace with EventEmitter or DB pub/sub)
			const interval = setInterval(() => {
				emit.next("hello world");
			}, 2000);
			return () => clearInterval(interval);
		});
	}),
});
