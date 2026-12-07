import React ,{useState, FormEvent}from 'react'
import PageHeader from '../../components/PageHeader'
import Input from '../../components/input'
import Textarea from '../../components/Textarea'
import Select from '../../components/Select'
import api from '../../services/api'
import {useHistory} from 'react-router-dom'
import warningIcon from '../../assets/image/icons/warning.svg'

import './style.css'

function TeacherForm() {

    const history  = useHistory()

    {/*Ira receber os valores dos campos do formulario*/}
    const [name, setName] = useState('')
    const [avatar, setAvatar] = useState('')
    const [whatsapp, setWhatsapp] = useState('')    
    const [bio, setBio] = useState('')
  
    const [subject, setSubject] = useState('')
    const [cost, setCost] = useState('')


    const [scheduleItems,setScheduleItem] = useState([
        {week_day:undefined,from:'',to:"" },
    ])
    

    function addNewScheduleItem() {
        setScheduleItem([
          ...scheduleItems,
          {week_day:undefined,from:'',to:'' }

        ])
       
    }

    function setScheduleItemValue(position:number,field:string,value:string){
        const updateScheduleItems = scheduleItems.map((scheduleItem,index)=>{
            if (index === position) {
                return {...scheduleItem,[field]:value}
            }

            return scheduleItem
        })

        console.log(updateScheduleItems);
        
        setScheduleItem(updateScheduleItems)      
    }

    function testCreteClass(e:FormEvent){
        e.preventDefault()
        api.post('classes',{
            name,
            avatar,
            whatsapp,
            bio,
            subject,
            cost:Number(cost),
            schedule:scheduleItems
        }).then(()=>{
            alert("Cadastro realixado com sucesso")

            history.push("/")
            
        }).catch(()=>{
            alert("ERRO no cadastro")
        })
        
        console.log({
            name,
            avatar,
            whatsapp,
            bio,
            subject,
            cost,
            scheduleItems
        });
    }

    return(
        <div id="page-teacher-form" className="container">
            <PageHeader 
            title='Que incrivel que você que da aular'
            description="O primeiro passo é preencher esses fromulário de inscrição."
            />

            <main>
                <form onSubmit={testCreteClass}>
                    <fieldset>
                        <legend>Seus dado</legend>

                        <Input 
                        label="Nome Completo" 
                        name="name"
                        value={name}
                        onChange={(event)=>{setName(event.target.value)}}
                        />

                        <Input 
                        label="Avatar"
                        name="avatar"
                        value={avatar}
                        onChange={(event)=>{setAvatar(event.target.value)}}
                        />

                        <Input 
                        label="Whatsapp"
                        name="whatsapp"
                        value={whatsapp}
                        onChange={(event)=>{setWhatsapp(event.target.value)}}
                        />

                        <Textarea 
                        label="Biografia"
                        name="bio"
                        value={bio}
                        onChange={(event)=>{setBio(event.target.value)}}
                        />

                    </fieldset> 

                    <fieldset>
                        <legend>Sobre a aula</legend>
                        <Select 
                            label="Matéria" 
                            name="subject"
                            value={subject}
                            onChange ={(event)=>{setSubject(event.target.value)}}
                            options={[
                                {value:'Artes',label:"Artes"},
                                {value:'Biologia',label:"Biologia"},
                                {value:'Ciência',label:"Ciência"},
                                {value:'Educaçãp Física',label:"Educaçãp Física"},
                                {value:'Física',label:"Física"},
                                {value:'Geografia',label:"Geografia"},
                                {value:'Historia',label:"Historia"},
                                {value:'Português',label:"Português"},
                                {value:'Química',label:"Química"},
                            ]}
                        />



                        <Input 
                        label="Custo de sua aula por hora" 
                        name="cost"
                        value={cost}
                        onChange={(event)=>{setCost(event.target.value)}}
                        />

                    </fieldset> 

                    <fieldset>
                        <legend>
                            Horário disponíveis
                            <button type='button'onClick={addNewScheduleItem}>
                                + Novo horário
                            </button>
                        </legend>
                        {scheduleItems.map((scheduleItem,index) => {
                            return (
                            <div key = {scheduleItem.week_day}className="schedule-item">

                                <Select 
                                label="Dia da semana" 
                                name="week_day"
                                value={scheduleItem.week_day}
                                onChange={e => setScheduleItemValue(index,'week_day',e.target.value)}
                                options={[
                                    {value:'0',label:"Domingo"},
                                    {value:'1',label:"Segunda-feira"},
                                    {value:'2',label:"Terça=feira"},
                                    {value:'3',label:"Quarta-feira"},
                                    {value:'4',label:"Quinta-feira"},
                                    {value:'5',label:"Sexta-feira"},
                                    {value:'6',label:"Sábado"} ]}
                                />

                                <Input 
                                name='from' 
                                label='Das' 
                                type='time'
                                value={scheduleItem.from}
                                onChange={e => setScheduleItemValue(index,'from',e.target.value)}
                                />
                                
                                <Input 
                                name='to' 
                                label='Até' 
                                type='time'
                                value={scheduleItem.to}
                                onChange={e => setScheduleItemValue(index,'to',e.target.value)}
                                />
                            </div> 
                            )
                        })}

                    </fieldset>

                    <footer>
                        <p>
                            <img src={warningIcon} alt="Aviso importante"/>
                            Importante! <br/>
                            Preenchar todos os dados
                        </p>

                        <button type='submit'>
                            Salva cadastro
                        </button>
                    </footer>
                </form>
            </main>
        </div>
    )
}

export default TeacherForm