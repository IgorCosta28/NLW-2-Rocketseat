import path from 'path'

module.exports = {
    client:'sqlite3',//tipo de banco 
    connection:{ //conexão do dado 
        filename:path.resolve(__dirname,'src','database','database.sqlite')
    },
    migrations:{
        directory: path.resolve(__dirname,'src','database','migrations')
    },
    useNullAsDefault: true// Adicina o valor null quando o compo nao e expecificado o tipo
}