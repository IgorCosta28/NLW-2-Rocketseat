import React, { useState, useEffect } from 'react'

import {Link} from 'react-router-dom'

import LogoImg from '../../assets/image/logo.svg';
import LandingImg from '../../assets/image/landing.svg';
import studyIcon from '../../assets/image/icons/study.svg';
import giveIcon from '../../assets/image/icons/give-classes.svg';
import purpleIcon from '../../assets/image/icons/purple-heart.svg';

import api from '../../services/api';

import './style.css' 

function Landing(){

    const [totalConnections, setTotalConnections] = useState(0)

    {/*Ira executar a array function toda vez que os elementos dentro do Array de dependencias(segundo argumento)
    for alterado, ou sejas sera chamada toda vez de ouver uma mudanca na variavel indicada dentro do arry
    um array vazio especifica que deve execurtar a função toda vez que a pagina recarregar. 
    */}
    useEffect(()=> {
        api.get("connections").then(res =>{

            const {total} = res.data

            setTotalConnections(total)
        })
    },[])

    return(
        <div id="page-landing">
            
            <div id="page-landing-content" className="container" >
              
                <div className="logo-container">
                    <img src={LogoImg} alt="logoProffy"/>
                    <h2>Sua plataforma de estudos online</h2>
                </div>

                <img src={LandingImg} alt="Plataforma de estudos"
                className='hero-image'/>

                <div className="button-container">

                    <Link to="/study" className="study ">
                        <img src={studyIcon} alt=""/>
                        Estudar
                    </Link>

                    <Link to="/give-classes" className="give-classes ">
                        <img src={giveIcon} alt=""/>
                        Dar Aulas
                    </Link>

                </div>

                <span className='total-connect'>
                    Total de {totalConnections} conexões já realizadas
                    
                    <img src={purpleIcon} alt=""/>
                </span>

                 

            </div>
        </div>
    )
}

export default Landing;