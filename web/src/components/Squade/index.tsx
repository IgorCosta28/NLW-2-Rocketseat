import React, { useState } from 'react'

import './style.css'


interface SquareValues {
    value:number,
    func:any
}

const Square: React.FC<SquareValues> = ({value,func}) =>{

    const [arraysStarts, setArraysStarts] = useState([0])
    const [startSquare,setStatSquare]= useState("#0f0")


    function starts(array:number[]){
        func(array)
    }

    return(
        <div id='square' 
        style={{backgroundColor:startSquare}}
        onClick={(e)=>{
            const color = '#f00'
            setStatSquare(color)
            setArraysStarts([...arraysStarts])
            starts(arraysStarts)
        }}>
            {value}
        </div>
    )
}

export default Square