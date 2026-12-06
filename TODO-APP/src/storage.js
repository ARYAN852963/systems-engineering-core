import fs from 'fs';

export function readtodos() {
    return new Promise((resolve, reject) => {
        fs.readFile('../Data/todo.json', 'utf8', (err, data) => {
            if (err) {
                reject(err);
                return;
            }

            const todos = JSON.parse(data);
            resolve(todos);
        });
    });
}

export function writefile(todos) {
    return new Promise((resolve, reject) => {
        const data = JSON.stringify(todos);

        fs.writeFile('../Data/todo.json', data, 'utf8', (err) => {
            if (err) {
                reject(err);
                return;
            }

            resolve();
        });
    });
}