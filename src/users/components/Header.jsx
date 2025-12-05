import React, { useEffect } from 'react'
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import {faInstagram , faXTwitter ,faFacebook } from '@fortawesome/free-brands-svg-icons'
import {faAddressCard, faBars, faPowerOff, faUser} from '@fortawesome/free-solid-svg-icons'
import { useState } from 'react'
import { Link} from 'react-router-dom'

import {  useNavigate } from "react-router-dom";




const Header = () => {
  const [status,setStatus] = useState(false)
  const [dropDownStatus , setDropDownStatus] = useState(false)
  const [token,setToken] = useState("")
   const navigate = useNavigate()
   

  useEffect(()=>{
    const token = sessionStorage.getItem('token')
    setToken(token)
  },[]) 
  console.log(token);





const logout=()=>{
      sessionStorage.removeItem("existingUser")
      sessionStorage.removeItem("token")
      navigate('/')
   }







  return (
   <>
   <div className='md:grid grid-cols-3 p-3'>
    <div className='flex items-center'>
      <img src="https://static.vecteezy.com/system/resources/previews/052/948/338/non_2x/a-modern-books-icon-showcasing-straightforward-design-with-a-clean-and-simple-concept-vector.jpg" alt="BookStore"
      style={{width:'50px',height:'50px'}} />
      <h1 className='text-3xl md:hidden ms-2'>BookStore</h1>
    </div>
    <div className='md:flex justify-center items-center hidden'>
      <h1 className='text-3xl'>
        BOOK STORE
      </h1>
    </div>
    <div className='md:flex justify-end items-center hidden'>
      <FontAwesomeIcon icon={faInstagram} className='me-3' />
      <FontAwesomeIcon icon={faXTwitter} className='me-3' />
      <FontAwesomeIcon icon={faFacebook} className='me-3' />


      { !token ? <Link to={'/login'}>
      <button className='border border-black rounded px-3 py-2 ms-3'><FontAwesomeIcon icon={faUser} className='me-2' />Login</button>
      </Link>

       :
    //  {/* dropDown */}
      <div className='relative inline-block text-left'>
        <div>
          <button type='button' className='inline-flex w-full items-center justify-center gap-x-1.5 rounded-md
          bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-xs hover:bg-gray-50 
          id="menu-button" '
          aria-expanded='true'
          aria-haspopup='true'
          onClick={()=>setDropDownStatus(!dropDownStatus)}>
            <img src="https://cdn-icons-png.flaticon.com/512/8792/8792047.png" alt="userlogin" style={{width:'40px',height:'40px'}} />


          </button>
        </div>
        {dropDownStatus && 
          <div className='absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-white shadow-lg ring-1
          ring-black/5 focus:outline-hidden'
          role="menu"
          aria-orientation='vertical'
          aria-labelledby='menu-button'
          tabIndex="-1"
          >
           <div className='py-1' role='none'>
            <Link to={'/profile'}>
            <p
             className="block px-4 py-2 text-sm text-gray-700"
             role='menuitem'
             tabIndex="-1"
             id='menu-item-0'
>
  <FontAwesomeIcon  icon={faAddressCard} className="ms-2" /> {" "}
  profile
            </p>
            </Link>
            <button onClick={logout}
            className='block px-4 py-2 text-sm text-gray-700'
            role='menuitem'
            tabIndex="-1"
            id='menu-item-1'
            >
              <FontAwesomeIcon icon={faPowerOff} className='me-2'/>
              Logout

            </button>

           </div>

            </div>
        }

      </div> }





      
    </div>

   </div>


   <nav className='p-3 w-full bg-gray-900 text-white md:flex justify-center'>
    <div className='flex justify-between px-3 md:hidden'>
      <span onClick={()=>setStatus(!status)} className='text-2xl'><FontAwesomeIcon icon={faBars} /></span>
      
       { !token ? <Link to={'/login'}>
      <button className='border border-black rounded px-3 py-2 ms-3'><FontAwesomeIcon icon={faUser} className='me-2' />Login</button>
      </Link>

       :
    //  {/* dropDown */}
      <div className='relative inline-block text-left'>
        <div>
          <button type='button' className='inline-flex w-full items-center justify-center gap-x-1.5 rounded-md
          bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-xs hover:bg-gray-50 
          id="menu-button" '
          aria-expanded='true'
          aria-haspopup='true'
          onClick={()=>setDropDownStatus(!dropDownStatus)}>
            <img src="https://cdn-icons-png.flaticon.com/512/8792/8792047.png" alt="userlogin" style={{width:'40px',height:'40px'}} />


          </button>
        </div>
        {dropDownStatus && 
          <div className='absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-white shadow-lg ring-1
          ring-black/5 focus:outline-hidden'
          role="menu"
          aria-orientation='vertical'
          aria-labelledby='menu-button'
          tabIndex="-1"
          >
           <div className='py-1' role='none'>
            <Link to={'/profile'}>
            <p
             className="block px-4 py-2 text-sm text-gray-700"
             role='menuitem'
             tabIndex="-1"
             id='menu-item-0'
>
  <FontAwesomeIcon  icon={faAddressCard} className="ms-2" /> {" "}
  profile
            </p>
            </Link>
            <button
            className='block px-4 py-2 text-sm text-gray-700'
            role='menuitem'
            tabIndex="-1"
            id='menu-item-1'
            >
              <FontAwesomeIcon icon={faPowerOff} className='me-2'/>
              Logout

            </button>

           </div>

            </div>
        }

      </div> }



       </div>     

    

    <ul className={status? 'md:flex' : 'md:flex justify-center hidden '}>
    <Link to={'/'}> <li className='mx-4 mt-3 md:mt-0'>Home</li></Link> 
    <Link to={'/all-books'}> <li className='mx-4 mt-3 md:mt-0'>Books</li></Link>
    {/* <Link to={'/career'}>  <li className='mx-4 mt-3 md:mt-0'>Careers</li></Link>  */}
    <Link to={'/contacts'}> <li className='mx-4 mt-3 md:mt-0'>Contact</li></Link> 
    </ul>
   </nav>
   </>
  )
}

export default Header