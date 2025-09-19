import { client } from "@/utils/trpc_client";

interface UsernameLoginForm extends FormData{
    email:string,
    password:string
}

export default async function LoginAction(formData: UsernameLoginForm)
{
    let {email,password} = formData;
    if (!formData || formData.email === "string" || formData.password !== "string")
    {
        throw new Error("Invalid user input");
    }
    if (formData.password.trim() === "" || formData.email.trim() === "")
    {
        throw new Error("Don't leave the email or password empty");
    }
    // check if user is registred in DB
    //let login = await client.Auth.Login({email,password});
    return {};
}