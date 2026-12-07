import React, { Component } from 'react'

import img00 from '../../img/img00.jpg'
import img01 from '../../img/img01.jpg'
import img02 from '../../img/img02.jpg'
import img03 from '../../img/img03.jpg'

import './style.css'

class SliderImg extends Component {

    constructor(props){
        super(props)
        this.state = {
            slider: [img00,img01,img02,img03],
            cont:0
        }
    }

    componentDidMount(){
        this.time = setInterval(()=>{
            if (this.state.cont != this.state.slider.length -1) {
                this.setState({
                cont:this.state.cont + 1
                })
            }else {
               this.setState({cont:0}) 
            }

        },2000)
    }


    componentWillUnmount(){
        clearInterval(this.time)
    }


    render(){
        return(
            <div>
            
            <img src={
                this.state.slider[this.state.cont]
                } 
                alt="img00"/>
                              
            </div>
        )
    }
    
}

export default SliderImg