"use client";

import {client} from "@/utils/trpc_client";
import {Checkbox} from "@/components/ui/checkbox";
import {useEffect, useId, useState} from "react";
import {Todo} from "../../../backend/services/mock-db";

const useTodo = () => {
    const [todo, setTodo] = useState("");

    const getTodos = async () => await client.getTodoList.query();
    const addTodo = async () => await client.postTodoList.mutate({title: "test"});
    const completeTodo = async (id: number) => await client.completeTodo.mutate({id: id});

    let todos: Array<Todo> = [];
    useEffect(() => {
        getTodos().then((d) => {
            todos = d.result;
        });
    })

    return {
        todo,
        setTodo,
        getTodos,
        addTodo,
        completeTodo,
        todos
    }
}

export default function Home() {
    const inputId = useId();

    const {todos} = useTodo();


    if (todos.length === 0) {
        return <div>empty list</div>;
    }
    return (
        <div className={"h-screen w-full bg-gray-800 flex items-center justify-center"}>
            <div className="bg-white  p-6 rounded-lg shadow-lg w-full max-w-md m-auto">
                <h1 className="text-2xl font-bold mb-4 text-center text-black">
                    Todo List
                </h1>
                <div className="flex mb-4">
                    <input
                        id={`${inputId}`}
                        type="text"
                        placeholder="Add a new todo"
                        className="flex-grow border text-black border-gray-300 rounded-l px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                    <button
                        type="button"
                        id={`${inputId}`}
                        className="bg-blue-500 text-white px-4 py-2 rounded-r hover:bg-blue-600"
                    >
                        Add
                    </button>
                </div>

                <ul id={`${inputId}`} className="space-y-2">
                    {todos.map((todo) => {
                        return (
                            <div className="flex items-center gap-2 border border-l-4 rounded-sm border-l-blue-500 p-3"
                                 key={todo.id}>
                                <Checkbox/>
                                {todo.complete ?
                                    <s>{todo.title}</s>
                                    : <p>{todo.title}</p>}
                            </div>
                        );
                    })}
                </ul>
            </div>
        </div>
    );
}
