import React, { useState }from 'react'
import TemperatureImput from '../TemperatureImput'
import { tryConvert, toCelsius, toFahrenheit } from '../../util/convert'

function Calculator (){
    const [state,setSate] = useState({
        temperature:'',scale:'c'
    })

    function handleCelsiusChange (temperature) {
        setSate({temperature,scale:'c'})
    }

    function  handleFahrenheitChange (temperature) {
        setSate({temperature,scale:'f'})
    }
    
    const scale = state.scale
    const temperature = state.temperature
    const celsius = scale === 'f' ? tryConvert(temperature,toCelsius):temperature
    const fahrenheits = scale === 'c' ? tryConvert(temperature,toFahrenheit):temperature

    return(
        <div>
            <TemperatureImput 
            scale='c'
            temperature={celsius}
            onTemperatureChange={handleCelsiusChange}
            />
            <TemperatureImput 
            scale='f'
            temperature={fahrenheits}
            onTemperatureChange={handleFahrenheitChange}/>
        </div>
    )
}

export default Calculator