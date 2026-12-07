import { Response,Request } from "express";
import db from "../database/connection";
///Criara as conexoes com os usuarios 
export default class ConnectionControlles {
    
    async index(req:Request,res:Response) {
        const totalConnections = await db('connections').count('* as total')

        const {total} = totalConnections[0]

        return res.json({total})
    }

    async create(req:Request,res:Response) {
       const { user_id } = req.body 
       await db('connections').insert({
           user_id
       })

       return res.status(201).send()
    }
}