import React from 'react'

const Preloader = () => {
  return (
    <>
     <div className='w-full h-screen flex justify-center items-center'>
    <div className='md:grid grid-cols-3'>
        <div></div>
        <div className='flex justify-center items-center flex-col p-5 md:p-0'>
            <img src="https://i.pinimg.com/originals/6c/f8/9a/6cf89a8bb47c0d7c2d5ec120749fda86.gif" 
            alt="Loading  " />
          
           
        </div>

    </div>

   </div>
    </>
  )
}

export default Preloader