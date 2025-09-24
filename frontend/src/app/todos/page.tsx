"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import TodoApp from "@/components/Todos/TodosList";
import { client } from "@/utils/trpc_client";

export default async function Home() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;
  console.log("cookies home:", token);
  if (!token) {
    //redirect("/login");
    return (<div>you don't have permission to see this page, try again</div>);
  }
  const todos = await client.todos.getTodoList.query();

  return (
    <>
      <TodoApp userTodos={todos.result} />
    </>
  );
}

// "use client";

// import { useRouter } from "next/navigation";
// import { useEffect, useState } from "react";
// import TodoApp from "@/components/Todos/TodosList";
// import { client } from "@/utils/trpc_client";

// export default function Home() {
//   const router = useRouter();
//   const [todos, setTodos] = useState<any[] | null>(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     async function fetchTodos() {
//       try {
//         const todosResponse = await client.todos.getTodoList.query();
//         setTodos(todosResponse.result);
//       } catch (err: any) {
//         console.error("Failed to fetch todos:", err);
//         // If backend rejects due to missing/invalid cookie
//         router.push("/login"); // uncomment if you want auto redirect
//       } finally {
//         setLoading(false);
//       }
//     }
//     fetchTodos();
//   }, [router]);

//   if (loading) {
//     return <div>Loading...</div>;
//   }

//   if (!todos) {
//     return <div>You don&apos;t have permission to see this page</div>;
//   }

//   return <TodoApp userTodos={todos} />;
// }
