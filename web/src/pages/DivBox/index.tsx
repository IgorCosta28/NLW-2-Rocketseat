import React, { useState, useContext } from 'react'
import Square from '../../components/Squade'

import './style.css'

function DivBox(){

    const [DivStart,setDivStart] = useState([''])

    function test(s:string){
        console.log(s);
        setDivStart([...DivStart , s ])
    }
   
    const array = [1,2,3,4]

    return(
        <div id='box'>

            {array.map(elem =>{
                return <Square key={elem} value={elem} func={test} />
            })}

            <h1>{DivStart}</h1>
           
        </div>
    )
}

export default DivBox