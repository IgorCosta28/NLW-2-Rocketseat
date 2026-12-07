import {Response,Request} from 'express'//import as tipos de dados do req e res
import db from '../database/connection';
import convertHourtToMinutes from '../database/util/convertHourToMinutes';

//interfase de propriedades do objeto schedule_classes
interface ScheduleItem {
    week_day:number,
    from:string,
    to:string
}

export default class ClassesControllers {

    async index(req:Request,res:Response){

        const filters = req.query;

        const subject = filters.subject as string
        const week_day = filters.week_day as string
        const time = filters.time as string

    
        if(!filters.week_day||!filters.subject||!filters.time){
            return res.status(400).json({
                error:"Missing filters to search classes"
            })
        }

        const timeInMinutes = convertHourtToMinutes(time)

        const classes = await db('classes')
                .whereExists(function () {
                    this.select('class_shedule.*')
                    .from('class_shedule')
                    .whereRaw('`class_shedule`.`class_id` = `classes`.`id`')
                    .whereRaw('`class_shedule`.`week_day` = ??',[Number(week_day)])
                    .whereRaw('`class_shedule`.`from` <= ??',[timeInMinutes])
                    .whereRaw('`class_shedule`.`to` > ??',[timeInMinutes])
                })
                .where('classes.subject','=',subject)
                .join('users','classes.user_id','=','users.id')
                .select(['classes.*','users.*']);

        return res.json(classes)
    }


    async create (req:Request,res:Response) { 
    const {
        name,
        avatar,
        whatsapp,
        bio,
        subject,
        cost,
        schedule
    } = req.body

    //transection: Realizará todas as operações de cadastro no banco, caso contrario 
    //Noa realizará nenhuma

    const trx = await db.transaction()

    try {

        const insertedUsersIds = await trx("users").insert({
            name,
            avatar,
            whatsapp,
            bio
        })

        const user_id = insertedUsersIds[0]//pegar o id do usuario cadastrado
    
        const insertedClassesIds = await trx("classes").insert({
            subject,
            cost,
            user_id
        })

        const class_id = insertedClassesIds[0]

        const classSchedule = schedule.map((scheduleItem:ScheduleItem) =>{
            return {
                class_id,
                week_day: scheduleItem.week_day,
                from: convertHourtToMinutes(scheduleItem.from),
                to: convertHourtToMinutes(scheduleItem.to)
            }
        })
    
        await trx("class_shedule").insert(classSchedule)

        await trx.commit() //ira adicionar os dados na tabela
        
        return res.status(201).send() //startus 201 criado com sucesso

    } catch (err) {

        await trx.rollback() // desafaz qualquer coisa do banco 
        return res.status(400).json({
            error:"Unexpexted error white creating new class"
        })
        
    }
}
}