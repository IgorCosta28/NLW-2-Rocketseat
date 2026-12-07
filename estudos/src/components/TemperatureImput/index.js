import React from 'react'

const scaleNames = {
    c:'Celsios',
    f:'Fahrenheit'
}

class TemperatureImput extends React.Component {
    constructor(props){
        super(props)
        this.handleChange = this.handleChange.bind(this);
    }

    handleChange(e){
        this.props.onTemperatureChange(e.target.value)
    }

    render(){
        const temperature   = this.props.temperature
        const scale = this.props.scale
        return(
            <fieldset>
                <legend>Informe a temperatura em {scaleNames[scale]}</legend>
                <input type="text"
                value={temperature}
                onChange={this.handleChange}
                />                 
            </fieldset>
        )
    }
}

export default TemperatureImput