import React from 'react'
import './style.css'
interface TitleLegend{
    title:string
}
const Fieldset:React.FC<TitleLegend> = ({title,children}) => {
    return (
        <fieldset>
            <legend>{title}</legend>
            {children}  
        </fieldset>
    )
}

export default Fieldset 