"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import TodoApp from "@/components/Todos/TodosList";
import { createTRPCClient } from "@trpc/client";
// import { createServerTRPCClient } from "@/utils/trpc_client";
// import { getServerTRPCClient } from "@/utils/trpc_client";
import { client } from "@/utils/trpc_client";
import { Suspense } from "react";

export default async function Home() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;
  console.log("cookies home:", token);
  if (!token) {
    //redirect("/login");
    return (<div>you don't have permission to see this page, try again</div>);
  }
  console.log("token in client:", token)
  const todos = await client.todos.getTodoList.query();

  return (
    <Suspense fallback={<>Loading....</>}>
      <TodoApp userTodos={todos.result} />
    </Suspense>
  );
}
