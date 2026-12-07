import React from 'react'
import Square from '../Square'

import './style.css'

function Board ({squares,onClick}){
    // const [stateBords,setStateBords] = useState(Array(9).fill(null))

    // const [xIsNext,setxIsNexts] = useState(true)

    const numberSquare = (index ) =>{
        return (
        <Square 
        value ={squares[index]}
        onClick={()=>{onClick(index)}}
        />
        )
    }


    return (
        <div id="table">
            <div className="board_row">
                {numberSquare(0)}
                {numberSquare(1)}
                {numberSquare(2)}
            </div>
            <div className="board_row">
                {numberSquare(3)}
                {numberSquare(4)}
                {numberSquare(5)}

            </div>
            <div className="board_row">
                {numberSquare(6)}
                {numberSquare(7)}
                {numberSquare(8)}
            </div>
           
        </div>
    )
}
export default Board