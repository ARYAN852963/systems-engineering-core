import fs from 'fs';

export function readtodos(){
       return new Promise((resolve, rejects) => {
              fs.readFile('./Data/todo.json', 'urtf8', (err, data) =>{
                     if(err){
                            rejects(err);
                            return;
                     }

                     const todos = JSON.parse(data);
                     resolve(todos);
              })
       })
}

export function writefile(){
       return new promise((resolve, rejects) => {
              const data = JSON.stringify(todos);

              fs.writeFile('./Data/todo.json', data ,'utf8', (err) => {
                     if(err){
                            rejects(err);
                            return;
                     }

                     resolve();
              })
       })
}