import { publicProcedure, route } from "../utils/trpc";
// import {Todo} from '../../shared/types/Todo'


type Todo = {
	userId?: number;
	id: number;
	title: string;
	complete: boolean;
};

let todos:Todo[] = [];

export const TodosRoute = route({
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

