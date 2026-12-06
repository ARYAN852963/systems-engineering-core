import { Completetask } from './todo.js';
import { readtodos } from './storage.js';

await Completetask(2);

const todos = await readtodos();

console.log(todos);