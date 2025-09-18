import * as z from "zod";
import { publicProcedure, route } from "../utils/trpc";
import { TRPCError } from "@trpc/server";

export const AuthRoute = route({
    Login:publicProcedure
    .input(z.object({ email: z.string().email(), password: z.string().min(4) }))
    .mutation(({input,ctx})=>{
        if (input.email === "achraf@trpc.com", input.password === "123")
        {
            return {token: 'secret'};
        }
        throw new TRPCError({ code: "UNAUTHORIZED" });
    }),

})