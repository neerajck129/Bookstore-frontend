import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useContext, useEffect, useState } from "react";
import Footer from "../../components/Footer";
import Header from "../components/Header";
import { Link, useNavigate } from "react-router-dom";
import { homeBookApi } from "../../services/allAPI";
import { searchKeyContext } from "../../context/ContextShare";
import { toast, ToastContainer } from "react-toastify";
//import { set } from "mongoose";

const Home = () => {
const [homeBooks , setHomeBooks] = useState([])
const {searchKey,setSearchKey} = useContext(searchKeyContext)
const navigate = useNavigate()



  const getAllBooks = async()=>{
    const result = await homeBookApi()
    console.log(result)
    if(result.status == 200)
      setHomeBooks(result.data)
  }

console.log(homeBooks);

const handleSearch =()=>{
  console.log("inside search");
  const token = sessionStorage.getItem("token")

  if(searchKey ==""){
   toast.info("please  enter the title of any book!!!")
  }else if(!token){
    toast.info("Please login!!!")
    setTimeout(()=>{
    navigate("/login")},2500)
  } else if(searchKey && token){
    
    navigate('/all-books')
  } else{
    toast.error("something went wrong")
  }
}

useEffect(()=>{
  setSearchKey("")
  getAllBooks()
},[])
  return (
    <>
    <Header/>
      <header className="flex justify-center items-center">
        <div id="main" className="flex justify-center items-center w-full">
          <div className="md:grid grid-cols-3">
            <div></div>
            <div className="text-white text-center flex flex-col justify-center items-center ">
              <h3 className="text-3xl lg:text-5xl">Wonderful Gifts</h3>
              <p>Give your family and friends a book</p>
              <div className="flex mt-10 w-full bg-white rounded-3xl items-center py-2 px-4 ">
                <input
                onChange={e=>setSearchKey(e.target.value)}
                  type="text"
                  placeholder="Search Books"
                  className=" placeholder-gray-600 w-full text-black"
                />
                <FontAwesomeIcon
                  className="text-green-950"
                  icon={faMagnifyingGlass} onClick={handleSearch}
                />
              </div>
            </div>
            <div></div>
          </div>
        </div>
      </header>

      {/* New Arrivals */}
      <section className="flex justify-center items-center flex-col md:p-10 md:px-40 p-5 my-10">
        <h2 className="text-xl text-center uppercase">New Arrivals</h2>
        <h4 className="text-3xl mb-5 text-center">
          Explore Our Latest Collections
        </h4>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 w-full my-5">
         {homeBooks?.length > 0 ? 
         homeBooks?.map((item)=>(

         <div key={item?._id} className="p-3 shadow col-span-1">
            <img
              src={item?.imageurl}
              alt="Book cover"
            />
            <div className="flex flex-col justify-center items-center mt-3">
              <p>{item?.author}</p>
              <h3>{item?.title}</h3>
              <p>{item?.price}</p>
            </div>
          </div>
          )):<p>Loading....</p>}
         
         
        </div>

        <div className="my-5">
     <Link to={'/all-books'}>
         <button className="bg-gray-900 hover:bg-blue-600  text-white px-6 py-4">
            Explore More
          </button> 
          </Link>
        </div>
      </section>

     {/* Featured Authors */}

<section className="flex flex-col md:flex-row justify-center items-center md:p-10 p-16 my-10 bg-gray-50">

 

  <div className='flex-1 md:pr-10' >

    <h2 className="text-xl text-black-500  mb-2  text-center md:text-center">

      Featured Authors

    </h2>

    <h4 className="text-3xl  mb-6 text-center md:text-center">

      Captivates with every word

    </h4>



    <p className="text-black-700 leading-relaxed text-justify">

      Authors in a bookstore application are the visionaries behind the books that fill the shelves,

      each contributing their own unique voice, creativity, and perspective to the world of

      literature. Whether writing fiction, non-fiction, poetry, or educational works, authors bring

      stories, ideas, and knowledge to life in ways that resonate with readers of all backgrounds.

    </p>



    <p className="text-black-700 leading-relaxed text-justify mt-4">

      Their work spans a wide array of genres, from thrilling mysteries and heartwarming romances

      to thought-provoking memoirs and insightful self-help books. Through their words, authors not

      only entertain and inform but also inspire and challenge readers to think deeply, reflect, and

      grow. In a bookstore application, authors’ works become accessible to readers everywhere,

      offering a diverse and rich tapestry of voices and experiences, all of which contribute to the

      evolving landscape of modern literature.

    </p>

  </div>



  <div className="flex-1 flex justify-center mt-8 md:mt-0">

    <img

      src="https://www.eaglestalent.com/wp-content/uploads/2019/07/ryan-holiday.jpg"

      alt="Author"

      className="w-full md:w-96 h-auto object-cover rounded-lg shadow-md"

    />

  </div>

</section>





     












      {/* Featured Authors */}
      <section className="flex justify-center items-center flex-col md:p-10 md:px-40 p-5 my-10">
        <div>
          <h2 className="text-xl text-center">TESTIMONIALS</h2>
          <h4 className="text-3xl mb-5 text-center">
            See What Others Are Saying
          </h4>

          <div className=" flex justify-center items-center text-center flex-col md:p-10 p-5">
            <img
              className="cover rounded-full"
              src="https://www.eaglestalent.com/wp-content/uploads/2019/07/ryan-holiday.jpg"
              alt="author"
              style={{ height: "200px", width: "200px" }}
            />
            <h2 className="text-2xl font-bold">Ryan Holiday</h2>
            <p className="max-w-3xl">
              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Atque
              illo sit debitis molestias reprehenderit voluptates obcaecati
              harum, necessitatibus optio quam distinctio perferendis ad
              deleniti quasi soluta! Vitae dolorum labore quis?
            </p>
          </div>
        </div>
      </section>
      <ToastContainer theme="colored" position="top-center" autoClose={2000} />
      <Footer/>
    </>
  );
};

export default Home;