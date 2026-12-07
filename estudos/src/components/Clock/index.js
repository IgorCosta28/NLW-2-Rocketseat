import React from 'react'

class Clock extends React.Component {
    constructor(props){
        super(props)
        this.state = {
            id:0,
            date:new Date(),
            timeList:[{
                id:null,
                item:new Date()
            }]
        }

        //adicionar o metodo ao contexto da classe
        this.addTimeList = this.addTimeList.bind(this)
    }

    //Metodo quando o componete e rederizado pela primeira vez 
    componentDidMount(){
        this.timeID = setInterval(()=>this.ticke(),1000)
    }

    //Metodo quando o componente e destruido(removido)
    componentWillUnmount(){
        clearInterval(this.timeID)
    }
    ticke(){
        this.setState({
            date:new Date()
        })
    }

    addTimeList(){
        this.setState({
            id:this.state.id+1,
            timeList:[
                ...this.state.timeList,
                {id:this.state.id, item:this.state.date}
            ]
            
        })
    }

    render(){
        return(
            <div>

                <ul>
                    {this.state.timeList.map(item =>{
                        return( 
                        <li key={item.id}>
                            {item.id}-{
                            item.item.toLocaleTimeString()}
                        </li>
                        )
                    })}
                </ul>

                <h1>Day Time</h1>
                <h2>It is {this.state.date.toLocaleTimeString()}</h2>

                <button 
                type='button' 
                onClick={this.addTimeList}
                >Salvar Horario</button>
            </div>
        )
    }
}

export default Clock