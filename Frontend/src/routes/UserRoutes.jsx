import React from 'react'
import { Route, Routes } from 'react-router-dom'
import HomePage from '../pages/HomePage'
import UserRegister from '../pages/UserRegister'

const UserRoutes = () => {
  return (
    <>
        <Routes>
            <Route path='/' element={<HomePage/>}/>
            <Route path='/register' element={<UserRegister/>}/>
        </Routes>
    </>
  )
}

export default UserRoutes