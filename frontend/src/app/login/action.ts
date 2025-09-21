"use client";
import { client } from "@/utils/trpc_client";

export default async function LoginAction(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  if (!formData || typeof email !== "string" || typeof password !== "string") {
    return Error("Invalid user input");
  }
  if (password.trim() === "" || password.trim() === "") {
    return Error("Don't leave the email or password empty");
  }
  // check if user is registred in DB
  let login: any;
  try {
    login = await client.Auth.Login.mutate({ email, password });
  } catch (e: any) {
    console.log("error:", e);
    return Error(e);
  }
  return login.success;
}
