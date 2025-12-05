import React from 'react'
import Header from '../components/Header'
import Footer from '../../components/Footer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBackward } from '@fortawesome/free-solid-svg-icons'
import { Link } from 'react-router-dom'

const PaymentSucess = () => {
  return (
    <>
    <Header/>
    <div className='container my-10'>
        <div className='md:grid grid-cols-2 px-20 justify-center items-center flex-col'>
            <div>
                <h1 className='md:text-4xl text-blue-500'>Congratulations</h1>
                <p>Thanku for shopping .... Hope u have a good time</p>
                <Link to={'/all-books'}>
                {" "}
                <button className='bg-blue-600 px-4 py-3'><FontAwesomeIcon 
                 icon={faBackward}/>Back</button></Link>
            </div>
<div className='flex justify-center items-center'>
    <img src="https://cdn.dribbble.com/userupload/22050859/file/original-0bc2fa58763cee104c6c6092a3ae2d91.gif"
     alt="Thanku" className='w-full' />
</div>
        </div>
    </div>
<Footer/>
   
    </>
  )
}

export default PaymentSucess