import { observable } from "@trpc/server/observable";
import { EventEmitter } from "stream";
import z from "zod";
import { protectRoute, publicProcedure, route } from "../utils/trpc";

type Todo = {
	userId?: number;
	id: number;
	title: string;
	complete: boolean;
};

let todos: Todo[] = [];

const ee = new EventEmitter();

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
			const newTodo = { ...(input as Todo), userId: 1, id: todos.length + 1 };
			todos = [newTodo, ...todos];
			ee.emit("newTodo", newTodo);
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
	onTodoChange: protectRoute.subscription(() => {
		return observable<Todo>((emit) => {
			const onNewToto = (data: any) => {
				emit.next(data);
			};
			//  // Listen for new todo
			ee.on("newTodo", onNewToto);
			console.log("update");
			// Cleanup on unsubscribe
			return () => {
				ee.off("newTodo", onNewToto);
			};
		});
	}),
});
