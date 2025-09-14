"use server";
import Image from "next/image";
import { client } from "@/utils/trpc_client";

export default async function Home() {
  const result = await client.getTodoList.query();
  console.log(result);
  return <>{result}</>;
}
