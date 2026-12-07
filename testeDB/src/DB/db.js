const sqlite3 = require('sqlite3')
const path = require('path');
const querys = require('./querys');

const rountDb = path.join('banco.db')

const db = new sqlite3.Database(rountDb , err =>{
    if(err) console.error(err.manssage);
    console.log('Db connect');
})

db.serialize(()=>{
    // db.run(
    //     querys.CREATE_TABLE('teste2',{cod:'integer',nome:'text',materia:'text'})
    //     ,err =>{if(err) console.error(err.manssage);
    //     console.log('Tabela create');}
    // )

    db.run(querys.INSERT_INTO('contatos',
    {nome:'jennefer',telefone:'98854-5825',email:'jennefe@gmail.com'}),
    (err) =>{
        if(err) console.error(err.message);
        console.log('Dados inseridos');
    })
})



db.close()
