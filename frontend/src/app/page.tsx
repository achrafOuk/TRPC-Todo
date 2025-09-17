"use server";

import TodoApp from "@/components/Todos/TodosList";
import { client } from "@/utils/trpc_client";
import { todo } from "node:test";

export default async function Home() {
  const todos = await client.getTodoList.query();

  return (
    <>
    <TodoApp userTodos={todos.result} />
    </>
  );
}
