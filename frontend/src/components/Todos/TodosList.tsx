"use client";
import { useEffect, useRef, useState } from "react";
import { client, getServerTRPCClient } from "@/utils/trpc_client";

export type Todo = {
  userId?: number;
  id: number;
  title: string;
  complete: boolean;
};

type TRPCClient = Awaited<ReturnType<typeof getServerTRPCClient>>;

export default function TodoApp({ userTodos }: { userTodos: Todo[] }) {
  const [todos, setTodos] = useState<Todo[]>(userTodos);
  const [newTodo, setNewTodo] = useState<string>("");
  const clientRef = useRef<TRPCClient | null>(null);
  const [isClientReady, setIsClientReady] = useState(false);

  // Initialize client once on mount
  useEffect(() => {
    getServerTRPCClient().then((client) => {
      clientRef.current = client;
      setIsClientReady(true);
    });
  }, []);

  const completeCount = todos.filter((t) => t.complete).length;
  const progress = todos.length ? (completeCount / todos.length) * 100 : 0;

  const addTodo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientRef.current || newTodo === "") return;

    const item = { title: newTodo, complete: false };
    const updatedTodos = await clientRef.current.todos.addTodoList.mutate(item);
    setTodos(updatedTodos);
    setNewTodo("");
  };

  const toggleTodo = async (id: number) => {
    if (!clientRef.current) return;
    const updatedTodos = await clientRef.current.todos.toggleTodo.mutate(id);
    setTodos(updatedTodos);
  };

  // Subscribe to real-time updates once client is ready
  useEffect(() => {
    if (!clientRef.current) return;

    const subscription = clientRef.current.todos.onTodoChange.subscribe(
      undefined,
      {
        onData(data: any) {
          console.log("receive new todo", data);
          setTodos(data);
        },
        onError(err: any) {
          console.error("Subscription error:", err);
        },
      },
    );

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  return (
    <div className="mx-auto max-w-2xl text-white">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="p-3 bg-todo-gradient rounded-xl shadow-soft">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-8 w-8 text-white"
            >
              <path d="M21 10.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12.5"></path>
              <path d="m9 11 3 3L22 4"></path>
            </svg>
          </div>
          <h1 className="text-4xl font-bold bg-todo-gradient bg-clip-text">
            Todo List
          </h1>
        </div>
        <p className="text-muted-foreground text-lg">
          Stay organized and get things done
        </p>
        <div className="mt-4 text-sm text-muted-foreground">
          {completeCount} of {todos.length} complete
        </div>
      </div>

      {/* Add Todo Form */}
      <div className="mb-8">
        <form onSubmit={addTodo} className="flex gap-2">
          <input
            placeholder="Add a new todo..."
            className="flex-1 h-12 text-base bg-card border-border focus:ring-2 focus:ring-primary/20 transition-all duration-200 rounded-md border px-3"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
          />
          <button
            type="submit"
            disabled={!isClientReady}
            className="h-12 px-6 bg-white text-black cursor-pointer hover:opacity-90 shadow-soft transition-all duration-200 hover:shadow-elevated rounded-md font-medium disabled:opacity-50"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
            >
              <path d="M5 12h14"></path>
              <path d="M12 5v14"></path>
            </svg>
          </button>
        </form>
      </div>

      {/* Todo List */}
      <div className="space-y-3">
        {todos.map((todo) => (
          <div
            key={todo.id}
            className={`group bg-card hover:shadow-soft hover:bg-todo-hover flex items-center gap-3 rounded-lg border p-4 transition-all duration-200 ${
              todo.complete ? "opacity-75" : ""
            }`}
          >
            <input
              type="checkbox"
              checked={todo.complete}
              onChange={() => toggleTodo(todo.id)}
              disabled={!isClientReady}
              className="peer h-5 w-5 rounded-sm border border-primary focus:ring-2 focus:ring-offset-2 transition-all disabled:opacity-50"
            />
            <label
              className={`flex-1 cursor-pointer text-sm font-medium transition-all duration-200 ${
                todo.complete ? "text-muted-foreground line-through" : ""
              }`}
            >
              {todo.title}
            </label>
          </div>
        ))}
      </div>

      {/* Progress Bar */}
      <div className="mt-8 p-4 bg-card rounded-lg border">
        <div className="flex justify-between text-sm text-muted-foreground mb-2">
          <span>Progress</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="w-full bg-secondary rounded-full h-2">
          <div
            className="bg-todo-gradient h-2 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
}
