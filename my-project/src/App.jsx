import React from 'react'
import { Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import About from './pages/About'
import MainLayout from './component/MainLayout'
import Contect from './pages/Contect'
import CategoryItems from './pages/CategoryItems'
import LoginForm from './pages/LoginForm'
import Login from './pages/Login'

const App = () => {
  return (
    <div>
       <Routes>
        <Route path='/' element = {<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path='/about' element={<About/>} />
        <Route path='/contact' element={<Contect />} />
        <Route path='/signup' element={<LoginForm />} />
        <Route path='/login' element={<Login />} />
        <Route path='/about/category-item/:category' element={<CategoryItems />} />
        </Route>
      </Routes>
    </div>      
  )
}

export default App
