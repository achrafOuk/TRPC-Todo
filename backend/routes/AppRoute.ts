import { route } from "../utils/trpc"
import { AuthRoute } from "./AuthRoute"
import { TodosRoute } from "./TodosRoute"

export const AppRoute = route({
    todos: TodosRoute,
    Auth: AuthRoute
})