export type Todo = {
    id: number;
    title: string;
    complete: boolean;
};

export class TodoService {
    private todos: Todo[] = [
        {
            id: 1,
            title: "delectus aut autem",
            complete: false,
        },
        {
            id: 2,
            title: "todo second part",
            complete: false,
        }
    ];

    async getAll(): Promise<Todo[]> {
        return this.todos;
    }

    async create(title: string): Promise<Todo> {
        const newTodo: Todo = {
            id: this.todos.length + 1,
            title,
            complete: false
        };
        this.todos.push(newTodo);
        return newTodo;
    }

    async getTodo(id: number): Promise<Todo | undefined> {
        return this.todos.find((t) => t.id === id);
    }

    async completeTodo(id: number): Promise<boolean> {
        const todo = this.todos.find((t) => t.id === id);
        if (todo)
        {
            todo.complete = true;
            return true;
        }
        return false;
    }
}

