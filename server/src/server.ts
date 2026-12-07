import express from 'express'
import cors from 'cors'//permitira conexeos em enderecoes diferentes
import routes from './routes';

const app = express();
app.use(cors())
app.use(express.json())//Ira fazer o express entender o json

/*
{get: bustar  ou listar 
//post Cria uma nova informação
//pust: Atualizar uma informação existente
//delete: deletar uma informação existente

//Corpo: (resquest body): Dados para criação ou atulização dos registros 
//Rount params: Identificar qual recurso eu quero atualizar ou deletar 
//Query: paginacao, listagem, filtros e etc
*/

app.use(routes)

app.listen(3333,()=>{
   console.log("Server Online");
});
