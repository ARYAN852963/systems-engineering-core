import { readtodo, writetodo } from './src/storage.js';

const todos = [];

await writetodo(todos);

const savedtodos = await readtodo();

console.log(savedtodos);