import React, { useEffect, useState } from "react";
import AdminHeader from "../components/AdminHeader";
import AdminSidebar from "../components/AdminSidebar";
import Footer from "../../components/Footer";
import {
  faCircleCheck,
  faCircleXmark,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  allBookAdminAPI,
  approveBookAPI,
  getAllUsersApi,
} from "../../services/allAPI";

const AdminBooks = () => {
  const [bookListStatus, setBookListStatus] = useState(true);
  const [usersStatus, setUsersStatus] = useState(false);
  const [bookDetails, setBookDetails] = useState([]);
  const [token, setToken] = useState("");
  const [approveStatus, setApproveStatus] = useState(false);
  const [allUsers, setAllUsers] = useState([]);

  const getAllBooksAdmin = async (token) => {
    const reqHeader = {
      Authorization: `Bearer ${token}`,
    };
    const result = await allBookAdminAPI(reqHeader);
    if (result.status === 200) {
      setBookDetails(result.data);
    }
  };

  const approveBook = async (data) => {
    const reqHeader = {
      Authorization: `Bearer ${token}`,
    };
    const result = await approveBookAPI(data, reqHeader);
    if (result.status === 200) {
      setApproveStatus(!approveStatus);
    }
  };

  const getAllUsers = async () => {
    const reqHeader = {
      Authorization: `Bearer ${token}`,
    };
    const result = await getAllUsersApi(reqHeader);
    if (result.status === 200) {
      setAllUsers(result.data);
    }
  };

  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      const token = sessionStorage.getItem("token");
      setToken(token);
      getAllBooksAdmin(token);
    }
  }, [approveStatus]);

  useEffect(() => {
    if (usersStatus) {
      getAllUsers();
    }
  }, [usersStatus]);

  return (
    <>
      <AdminHeader />
      <div className="grid grid-cols-[1fr_4fr]">
        <div className="bg-green-950 rounded-tr-2xl rounded-br-2xl mb-1 -mt-1 py-4 flex flex-col items-center min-h-[55vh]">
          <AdminSidebar />
        </div>

        <div>
          <h2 className="text-center font-bold my-4 text-2xl">All Books</h2>

          {/* Tabs */}
          <div className="md:px-40 mt-4 flex justify-center">
            <p
              onClick={() => {
                setBookListStatus(true);
                setUsersStatus(false);
              }}
              className={
                bookListStatus
                  ? "p-4 text-green-950 border-2 border-b-0 border-gray-200 rounded cursor-pointer"
                  : "p-4 text-black border-b-2 border-b-gray-200"
              }
            >
              Book List
            </p>
            <p
              onClick={() => {
                setBookListStatus(false);
                setUsersStatus(true);
              }}
              className={
                usersStatus
                  ? "p-4 text-green-950 border-2 border-b-0 border-gray-200 rounded cursor-pointer"
                  : "p-4 text-black border-b-2 border-b-gray-200"
              }
            >
              Users
            </p>
          </div>

          {/* Book List */}
          {bookListStatus && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 py-6 px-4">
              {bookDetails.map((item) => (
                <div
                  key={item._id}
                  className="p-3 flex flex-col items-center shadow border-2 border-green-950/20 rounded-lg"
                >
                  <img
                    className="border rounded-lg"
                    src={item.imageurl}
                    alt="Book cover"
                    style={{ width: "200px", height: "250px" }}
                  />

                  <div className="flex flex-col justify-center items-center mt-3 w-full">
                    <p>{item.author}</p>
                    <h3>{item.title}</h3>
                    <p>${item.dprice}</p>

                    {item.status === "pending" && (
                      <button
                        onClick={() => approveBook(item)}
                        className="bg-green-950 text-white border-2 border-green-950 hover:text-green-950 hover:bg-white p-2 w-full my-2 rounded-full font-bold"
                      >
                        Approve
                      </button>
                    )}

                    {item.status === "approved" && (
                      <div className="flex items-center justify-center gap-2 font-semibold text-green-950 p-2 w-full my-2">
                        <p>Approved</p>
                        <FontAwesomeIcon icon={faCircleCheck} />
                      </div>
                    )}

                    {item.status === "sold out" && (
                      <div className="flex items-center justify-center gap-2 font-semibold text-red-600 p-2 w-full my-2">
                        <p>Sold Out</p>
                        <FontAwesomeIcon icon={faCircleXmark} />
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* User List */}
          {usersStatus && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 py-6 px-4">
              {allUsers?.map((user, index) => (
                <div
                  key={index}
                  className="p-3 shadow-lg col-span-1 rounded-xl bg-gray-100 border-3 border-gray-300"
                >
                  <div className="text-green-950">ID: {user._id}</div>
                  <div className="flex flex-row gap-4 items-center mt-3">
                    <div className="bg-gray-400 rounded-full">
                      <img
                        src={user?.profile? user?.profile==""? "https://www.iconpacks.net/icons/2/free-user-icon-3296-thumb.png" : `${user?.profile}`: "https://www.iconpacks.net/icons/2/free-user-icon-3296-thumb.png"}
                        alt="no image"
                        style={{ width: "50px", height: "50px" }}
                      />
                    </div>
                    <div>
                      <h3 className="font-bold text-xl">{user.username}</h3>
                      <p>{user.email}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </>
  );
};

export default AdminBooks;
