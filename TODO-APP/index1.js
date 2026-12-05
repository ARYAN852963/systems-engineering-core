import { readtodo, writetodo } from './src/storage.js';

const todos = [
    { 
        id: 1, 
        task: 'Study JavaScript', 
        completed: false }
];

await writetodo(todos);

const savedtodos = await readtodo();

console.log(savedtodos);