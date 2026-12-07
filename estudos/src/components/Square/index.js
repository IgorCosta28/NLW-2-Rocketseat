import React from 'react'
import './style.css'
function Square ({value,onClick}){
    // const [stateSquare,setStateSquare] = useState('')
    return (
        <button 
        className="square"
        onClick={()=>{//setStateSquare('X')
            onClick()
        }}
        >
        {value}
        </button>
    )
}

export default Square