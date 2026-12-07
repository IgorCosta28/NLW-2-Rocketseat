import knex from 'knex'
import path from 'path'

//migration: controlar a versão do banco de dados

const db = knex({
    client:'sqlite3',//tipo de banco 
    connection:{ //conexão do dado 
        filename:path.resolve(__dirname,'database.sqlite')
    },
    useNullAsDefault: true// Adicina o valor null quando o compo nao e expecificado o tipo
})


export default db