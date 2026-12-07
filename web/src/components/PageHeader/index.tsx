import React from 'react'

import { Link } from 'react-router-dom'

import iconImg from '../../assets/image/logo.svg'
import backImg from '../../assets/image/icons/back.svg'

import './style.css'

interface PageHeaderProps{
    title:string
    description?:string
}

const  PageHeader: React.FC<PageHeaderProps> = prop =>{
    return(
            <header className="page-header">
                <div className="top-bar-container">
                    <Link to='/'>
                        <img src={backImg} alt="voltar"/>
                    </Link>
                    <img src={iconImg} alt="proffy"/>
                </div>
                
                <div className="header-content">
                    <strong>{prop.title}</strong>

                    {prop.description && <p>{prop.description}</p>}
                    
                    {prop.children}
                </div>
               
            </header>


    )
}

export default PageHeader