"use server";

import TodoApp from "@/components/Todos/TodosList";
import { client } from "@/utils/trpc_client";

export default async function Home() {
  const todos = await client.todos.getTodoList.query();

  return (
    <>
    <TodoApp userTodos={todos.result} />
    </>
  );
}
