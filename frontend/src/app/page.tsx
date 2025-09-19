import { client } from "@/utils/trpc_client"
import { redirect } from "next/navigation";
// import { redirect } from "next/dist/server/api-utils";

export default async function Home()
{
    try
    {
        await client.todos.getTodoList;
        redirect("/todos");
    }
    catch(e)
    {
    }
    return (
        <>
            Home Page
        </>
    )
}