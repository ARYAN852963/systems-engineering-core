import { Completetask } from './src/todo.js';
import { readtodos } from './src/storage.js';

await Completetask(2);

const todos = await readtodos();

console.log(todos);