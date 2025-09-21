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
		// console.log(ctx.user);
		return { result: todos };
	}),
	addTodoList: protectRoute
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
			//console.log(input);
			todos.push({ ...(input as Todo), userId: 1, id: todos.length + 1 });
			console.log("user input:", todos);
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
});
