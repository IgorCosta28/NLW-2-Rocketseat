import express, { request, response } from 'express'
import ClassesControllers from './controllers/ClassesControllers';
import ConnectionControlles from './controllers/connectionsControles';

const routes = express.Router()

const classControllers = new ClassesControllers()
const connectionsControlles = new ConnectionControlles()


routes.get("/classes",classControllers.index)
//criar aula
routes.post("/classes",classControllers.create);

routes.post("/connections",connectionsControlles.create)
routes.get("/connections",connectionsControlles.index)

export default routes