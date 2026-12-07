import React from 'react'
import api from '../../services/api'

import whatsappIcon from '../../assets/image/icons/whatsapp.svg'
import './style.css'


export interface Teacher {
    id:number
    avatar: string
    bio: string
    cost: number 
    name: number
    subject: number
    whatsapp: string
    
}

interface TeacherItemPros {
    teacher:Teacher
}

const TeacherItem:React.FC<TeacherItemPros> = ({teacher}) => {

    function createConnections(){
        api.post('connections',{
            user_id:teacher.id
        })
    }
    const {
        name,
        avatar,
        bio,
        cost,
        subject,
        whatsapp
    } = teacher

    return(
        <article className="tearcher-item">
            <header>
                <img src={avatar} alt=""/>
                <div>
                    <strong>{name}</strong>
                    <span>{subject}</span>
                </div>
            </header>

            <p>{bio}</p>

            <footer>
                <p>Preço/Hora
                    <strong>R$ {cost.toFixed(2).replace(".",",")}</strong>
                </p>
                <a onClick={createConnections} href={`http://wa.me/${whatsapp}`} target="_blank">
                    <img src={whatsappIcon} alt='whatsapp'/>
                    Entrar em contato
                </a>
            </footer>
        </article>
    )
}

export default TeacherItem