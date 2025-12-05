import { Routes } from 'react-router-dom'
import './App.css'


import { Route } from 'react-router-dom'
import PagenotFound from './pages/PagenotFound'
import Home from './users/pages/Home'
import Auth from './pages/Auth'
import Preloader from './components/Preloader'
import { useEffect, useState } from 'react'
import AllBooks from './users/pages/AllBooks'
import Careers from './users/pages/Careers'
import Contacts from './users/pages/Contacts'
import Profile from './users/pages/Profile'
import AdminHome from './admin/pages/AdminHome'
import AdminBooks from './admin/pages/AdminBooks'
import AdminCareers from './admin/pages/AdminCareers'
import AdminSettings from './admin/pages/AdminSettings'
import ViewBook from './users/pages/ViewBook'
import PaymentError from './users/pages/PaymentError'
import PaymentSucess from './users/pages/PaymentSucess'


function App() {

   const [isLoading , setLoading] = useState(true)
   useEffect(()=>{
    setTimeout(()=>{
      setLoading(false)
    },2000)
   },[])
  return (
    <>

    <Routes>
      <Route path='/' element={isLoading ? <Preloader/> :<Home/>}/>
      <Route path='/login' element={<Auth/>}/>
      <Route path='/register' element={<Auth register/>}/>
      <Route path='/all-books' element={<AllBooks/>}/>
      {/* <Route path='/career' element={<Careers/>}/> */}
      <Route path='/profile' element={<Profile />}/>
      <Route path='/contacts' element={<Contacts/>}/>
      <Route path='/admin-home' element={isLoading ? <Preloader/> : <AdminHome/>}/>
      <Route path='/admin-books' element={<AdminBooks/>}/>
      {/* <Route path='/admin-careers' element={<AdminCareers/>}/> */}
      <Route path='/admin-settings' element={<AdminSettings/>}/>
   <Route path="/view-book/:id" element={<ViewBook/>} />
      <Route path="/payment-error" element={<PaymentError/>} />
            <Route path="/payment-sucess" element={<PaymentSucess/>} />






      





      <Route path='/*' element={<PagenotFound/>}/>

    </Routes>

    </>
  )
}

export default App 
