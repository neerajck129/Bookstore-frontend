import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../../components/Footer";

import {
  faLocationDot,
  faMagnifyingGlass,
  faUpRightFromSquare,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const Careers = () => {

    
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <Header />
      <div className="flex flex-col items-center my-4 ">
        <div className="flex flex-col items-center my-2 mt-4">
          <h4 className="text-3xl text-center  text-bold">Careers </h4>
          <p className="max-w-5xl text-center py-2">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Qui
            voluptate voluptatem cumque minus vero eveniet dolores recusandae,
            aspernatur, distinctio itaque, facilis perspiciatis quis incidunt.
            Dignissimos nulla doloremque ad ut quae!
          </p>
        </div>
        <div className="flex flex-col items-center  my-2 mt-10 ">
          <h2 className="text-xl text-center font-semibold">
            Current Openings
          </h2>
          <div className="flex w-xl shadow-2xl border my-2 bg-white  items-center py-2 px-4 focus:shadow-5xl">
            <input
              type="text"
              placeholder="Job Title"
              className=" placeholder-gray-600 w-3xl text-black border-white focus:outline-0"
            />
            <FontAwesomeIcon
              className="text-green-950"
              icon={faMagnifyingGlass}
            />
          </div>
        </div>
        <div className="flex flex-col border border-gray-400 rounded-lg items-center my-2 p-4 w-4xl shadow-lg">
          <div className="flex flex-row justify-between w-full items-center">
            <h2 className="text-xl text-center font-semibold">Job Title</h2>

            <button onClick={() => setIsModalOpen(true)}
             className="border border-green-950 bg-green-950 hover:bg-white rounded text-white hover:text-green-950 px-6 py-2 font-bold">
              <span className="me-2"> Apply</span>

              <FontAwesomeIcon icon={faUpRightFromSquare} />
            </button>
          </div>
          <hr class="border-0 h-px bg-gray-300 my-4 w-full" />
          <div className="flex flex-col justify-start items-start w-full gap-4">
            <p>
              <FontAwesomeIcon
                className="text-green-950"
                icon={faLocationDot}
              />
              <span> Location</span>
            </p>
            <p>Job Type : Senior Level</p>
            <p>Salary : 10 Lakhs</p>
            <p>Qualifications : M.tech/B.tech </p>
            <p>Experience : 5 to 7 Years </p>
            <p>
              Description : Lorem ipsum dolor sit amet consectetur adipisicing
              elit. Veniam, consectetur delectus doloremque repellat, ipsum
              fugit ratione in nulla, quibusdam voluptatibus dignissimos cumque
              obcaecati? Porro, ex dolor. Quo consequuntur quisquam nisi.{" "}
            </p>
          </div>
        </div>
      </div>


     {isModalOpen && (
    
                       


  <div className="fixed inset-0 bg-gray-950 bg-opacity-60 flex justify-center items-center z-50 ">
    
        <div className="border border-white m-1  mb-6 pb-3 bg-gray-950  text-black px-4 py-2 rounded ">
      <h2 className="text-2xl font-semibold mb-4 text-left text-white  ">
         Application Form
      </h2>
    
    
    <div className="bg-white rounded-lg shadow-xl w-150 p-6 relative ">

      <form className="flex flex-col  gap-4  " >
        <div  className="grid grid-cols-1 md:grid-cols-2 gap-6" >
        <input type="text" placeholder="Full Name" className="border p-3 rounded focus:outline-green-800 w-60 h-12 me-10 mb-3" />
                <input type="num" placeholder="Phone" className="border p-2 rounded focus:outline-green-800  h-12 w-60   " />

        <input type="email" placeholder="Email" className="border p-2 rounded focus:outline-green-800 w-60 me-10 h-12  " />
        <input type="text" placeholder="Qualification" className="border p-2 rounded focus:outline-green-800 w-60 h-12   " />
</div>
        <textarea placeholder="Cover Letter" rows="3" className="border p-2 rounded focus:outline-green-800 md:mt-3  w-full "></textarea>
        <div className="mt-3">
        <h4 className="text-gray-950 mb-0">Resume</h4>
        <input type="file" id="fileinput" className="border p-2 rounded bg-gray-50 cursor-pointer" />
</div>
        <div className="flex justify-between mt-4">
          <button
            type="button"
            onClick={() => setIsModalOpen(false)}  
            className="bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded"
          >
            Cancel
          </button>
          <button type="submit" className="bg-green-800 hover:bg-green-900 text-white px-4 py-2 rounded">
            Submit
          </button>
        </div>
      </form>

      <button
        onClick={() => setIsModalOpen(false)}     
        className="absolute top-2 right-3 text-gray-600 hover:text-black text-2xl"
      >
        ×
      </button>
    </div>
  </div>
    </div>

)}

      <Footer />

    </>
  );
};

export default Careers;