import { initTRPC, TRPCError} from "@trpc/server";
// import { isAuthed } from "../middleware/middleware";

// context to share auth
type Context = {
  req: any;
  res: any;
  user?: { id: string };
};

export const trpc_server = initTRPC.context<Context>().create();
export const publicProcedure = trpc_server.procedure;
const isAuthed = trpc_server.middleware(({ ctx, next })=>{
  if (!ctx.user)
    throw new TRPCError({ code: "UNAUTHORIZED" });
  return next({ ctx: { user: ctx.user } });

});

export const route = trpc_server.router;
export const protectROute = trpc_server.procedure.use(isAuthed);

