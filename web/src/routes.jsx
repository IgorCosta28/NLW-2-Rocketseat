import React from 'react'
import {BrowserRouter,Route } from 'react-router-dom'

import Landing from './pages/Landing'
import TeacherList from './pages/TeacherList'
import TeacherForm from './pages/TeacherForm'
import DivBox from './pages/DivBox'


function Routes(){
    return (
    <BrowserRouter>
        <Route path='/' exact/*mudar a tela*/  component={Landing}/>
        <Route path='/study' component={TeacherList}/>
        <Route path='/give-classes' component={TeacherForm}/>
        <Route path='/teste' component={DivBox}/>
    </BrowserRouter>
    )
}

export default Routes