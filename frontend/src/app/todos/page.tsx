"use server";

import { cookies } from "next/headers";
import { Suspense } from "react";
import TodosSubscriber from "@/components/Todos/TodoLists";
import TodoApp from "@/components/Todos/TodosList";
import { client } from "@/utils/trpc_client";

export default async function Home() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;
  console.log("cookies home:", token);
  if (!token) {
    //redirect("/login");
    return <div>you don't have permission to see this page, try again</div>;
  }
  console.log("token in client:", token);
  const todos = await client.todos.getTodoList.query();

  return (
    <Suspense fallback={<>Loading....</>}>
      <TodosSubscriber userTodos={todos.result} />
    </Suspense>
  );
}
