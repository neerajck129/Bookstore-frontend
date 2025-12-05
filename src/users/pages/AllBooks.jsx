import React, { useState, useEffect, useContext } from 'react'
import Footer from '../../components/Footer'
import Header from '../components/Header'
import { allBookApi } from '../../services/allAPI'  // make sure this exists
import { Link } from 'react-router-dom'
//import { searchKeyContext } from '../../context/Contextshare'
import { searchKeyContext } from '../../context/ContextShare'


const AllBooks = () => {
  const [token, setToken] = useState("")
  const [allBooks, setAllBooks] = useState([])
  const[tempAllBooks, setTempAllBooks] = useState([]);

const {searchKey,setSearchKey} = useContext(searchKeyContext)
console.log(searchKey);







  const getAllBooks = async (searchKey, tok) => {
    const reqHeader = {
      "Authorization": `Bearer ${tok}`
    }
    console.log(reqHeader)
    try {
      const result = await allBookApi(searchKey,   reqHeader)
      console.log(result)
      if (result.status === 200) {
        setAllBooks(result.data)
        setTempAllBooks(result.data);
      }
    } catch (err) {
      console.log(err)
    }
  }

  console.log(allBooks)
const filter= (data)=>{
  if(data == "no-filter"){
    setAllBooks(tempAllBooks)
  }else{
    setAllBooks(tempAllBooks.filter((item)=>item.category.toLowerCase() == data.toLowerCase()))
    
  }
}

  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      const token1 = sessionStorage.getItem("token")
      setToken(token1)
      getAllBooks(searchKey,token1)
    }
  }, [searchKey])

  return (
    <>
      <Header />

      {token && (
        <div className='mb-5'>
          <div className='flex justify-center items-center flex-col'>
            <h3 className='mt-5 text-3xl font-medium'>Collections</h3>
            <div className='flex my-8 w-full justify-center items-center gap-3'>
              <input
              value={searchKey}
              onChange={e=>setSearchKey(e.target.value)}
                type="text"
                placeholder='search by title'
                className='border border-gray-200 placeholder-gray-500 p-2 w-1/4'
              />
              {/* <button className='bg-blue-700 text-white py-2 px-3 shadow hover:border hover:border-blue-700 hover:text-blue-700 hover:bg-white'>
                Search..
              </button> */}
            </div>
          </div>

          {/* filter + cards in same grid */}
          <div className='md:grid grid-cols-[1fr_4fr] md:py-10 md:px-10 p-5 gap-8'>
            {/* Filters */}
            <div>
              <h1 className='text-2xl font-medium mb-5'>Filters</h1>
              <div className='mt-3' onClick={()=>filter("fiction")}>
                <input type="radio" id='fiction' name='filter' />
                <label htmlFor="fiction" className='ms-3'>Literary Fiction</label>
              </div>
              <div className='mt-3'  onClick={()=>filter("Philosophy")}>
                <input type="radio" id='fiction' name='filter' />
                <label htmlFor="fiction" className='ms-3'>Philosophy</label>
              </div>
              <div className='mt-3' onClick={()=>filter("Romance")}>
                <input type="radio" id='fiction' name='filter' />
                <label htmlFor="fiction" className='ms-3'>Romance</label>
              </div>
              <div className='mt-3 ' onClick={()=>filter("Mystery/Thriller")}>
                <input type="radio" id='fiction' name='filter' />
                <label htmlFor="fiction" className='ms-3'>Mystery/Thriller</label>
              </div>
              <div className='mt-3'  onClick={()=>filter("Horror")}>
                <input type="radio" id='fiction' name='filter' />
                <label htmlFor="fiction" className='ms-3'>Horror</label>
              </div>
              <div className='mt-3'  onClick={()=>filter("Auto/Biography")}>
                <input type="radio" id='fiction' name='filter' />
                <label htmlFor="fiction" className='ms-3'>Auto/Biography</label>
              </div>
              <div className='mt-3'  onClick={()=>filter("Self-Help")}>
                <input type="radio" id='fiction' name='filter' />
                <label htmlFor="fiction" className='ms-3'>Self-Help</label>
              </div>
              <div className='mt-3'  onClick={()=>filter("Politics")}>
                <input type="radio" id='fiction' name='filter' />
                <label htmlFor="fiction" className='ms-3'>Politics</label>
              </div>
              
            </div>

            {/* Cards */}
            {allBooks?.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {allBooks?.map((item) => (
                  <div key={item?._id} hidden={item?.status == "pending" || item?.status == "sold"} className="p-3 shadow-xl col-span-1">
                    <img
                      src={item?.imageurl}
                      alt="Book cover"
                    />
                    <div className="flex flex-col justify-center items-center mt-3">
                      <p>{item?.author}</p>
                      <h3>{item?.title}</h3>
                      <p>${item?.price}</p>
                    </div>
                    <div className=' mt-5 text-center'>
                      <Link to={`/view-book/${item?._id}`}>
                      <button className='border px-4 py-3'>view</button>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p>No Books...</p>
            )}
          </div>
        </div>
      )}

      {!token && (
        <div className='grid grid-cols-3'>
          <div></div>
          <div className='flex justify-center items-center flex-col w-full'>
            <img src="" alt="no image" />
            <p className='mt-3 text-2xl'>
              please{" "}
              <Link to={"/login"} className='text-red-500 underline'>Login</Link>{" "}
              to explore more
            </p>
          </div>
          <div></div>
        </div>
      )}

      <Footer />
    </>
  )
}

export default AllBooks
