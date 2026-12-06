import { readtodos, writefile } from "./storage.js";

export async function Completetask(id) {
    const todos = await readtodos();

    const todo = todos.find((t) => t.id === id);

    if(!todo){
        throw new Error("Invalid ID");
    }
    todo.completed = true;

    await writefile(todos);

}