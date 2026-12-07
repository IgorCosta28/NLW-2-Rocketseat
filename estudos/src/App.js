import React, { useState, Component } from 'react';
import Board from './components/Board';
import { calculateWinner } from './util/functions';

import './style.css'



class App extends Component {

  constructor(props){
    super(props)
    this.state = {
      history:[{
        squares:Array(9).fill(null)
      }],
      xIsNext:true,
      stepNumber:0
    }
  }
  
  
  handleClick(index){
      const history = this.state.history.slice(0,this.state.stepNumber+1)
      const currenty = history[history.length-1]

      const squares = currenty.squares.slice()

        if(calculateWinner(squares) || squares[index]) {return} 

      squares[index] = this.state.xIsNext ? "X" : "O"

      this.setState({
        history:history.concat([{
          squares:squares
        }]),
         xIsNext:!this.state.xIsNext,
         stepNumber:history.length
      })
    }

    jumpTo(step){
      this.setState({
        stepNumber:step,
        xIsNext:(step%2)===0
      })
    }

    render(){
        const history = this.state.history
        const currenty = history[this.state.stepNumber]

        const winner = calculateWinner(currenty.squares)

        let status
        if(winner){

            status = `Winner ${winner}`

        }else {

            status = `Next player ${this.state.xIsNext ? 'X':'O'}`

        }

      // const imputRef = useRef()
      // const [list,setList] = useState([])
      // const [item , setItem] = useState('')

      // const addItemList = (newItem) =>{
      //   setList([...list,newItem]);
      //   imputRef.current.value = ''
      //   imputRef.current.focus()
        
      // }

      const move = history.map((step,move) => {
        const desc = move ? 'Go to move # '+ move:"Go to  game start"
        return (
          <li key={move}>
            <button onClick={()=>{this.jumpTo(move)}}>{desc}</button>
          </li>
        )
      })

    return (
      <div className="Game">

        <div className='game-board'>

          <Board
            squares={currenty.squares}
            onClick={(i)=>{
              this.handleClick(i)
            }}
          />

          
        </div>

        <div className="game-infor">

          <div>{status}</div>
          <ol>{move}</ol>

        </div>

        {/* <div id="list">

          {list.map(li=>{
          return(
            <div>{li}</div>
          )

        })}

        </div>

        <br/>
        <hr/>
        <br/>
        <input 
        ref={imputRef}
        type="text" 
        name="text" 
        id="text"
        onChange={e => {
          console.log(e.target.value);
          setItem(e.target.value)
        }} />  
        <button type="button" onClick={() => {

          addItemList(item)
        }}> Adicinar </button>  */}
      </div>
    )

    }
    
}

export default App;
