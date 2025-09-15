"use server";

import { client } from "@/utils/trpc_client";

export default async function Home() {
  const todos = await client.getTodoList.query();

  if (todos.result.length === 0) {
    return <>empty list</>;
  }
  return (
    <div className="bg-white  p-6 rounded-lg shadow-lg w-full max-w-md m-auto">
      <h1 className="text-2xl font-bold mb-4 text-center text-black">
        Todo List
      </h1>

      <div className="flex mb-4">
        <input
          id="todoInput"
          type="text"
          placeholder="Add a new todo"
          className="flex-grow border text-black border-gray-300 rounded-l px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          type="button"
          id="addBtn"
          className="bg-blue-500 text-white px-4 py-2 rounded-r hover:bg-blue-600"
        >
          Add
        </button>
      </div>

      <ul id="todoList" className="space-y-2">
        {todos.result.map((todo) => {
          return (
            <div className="flex flex-col p-5" key={todo.id}>
              <div className="text-black">title:{todo.title}</div>
              <div className="text-black">
                complete : {todo.complete ? "true" : "false"}
              </div>
            </div>
          );
        })}
      </ul>
    </div>
  );
}
