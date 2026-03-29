import React from 'react'
import UserRoutes from "./UserRoutes"
import { BrowserRouter, Route, Routes } from 'react-router-dom' 

const AppRoutes = () => {
  return (
    <>
        <BrowserRouter>
            <Routes>
                <Route path='/*' element={<UserRoutes/>} />
            </Routes>
        </BrowserRouter>
    </>
  )
}

export default AppRoutes