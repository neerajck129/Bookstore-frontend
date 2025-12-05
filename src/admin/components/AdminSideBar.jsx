import {
  faBook,
  faGear,
  faHouse,
  faUserTie,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { adminProfileUpdateStatusContext } from "../../context/ContextShare";
import { serverURL } from "../../services/serverURL";

const AdminSidebar = () => {
  const [homeStatus, setHomeStatus] = useState(false);
  const [bookStatus, setBookStatus] = useState(false);
  const [careerStatus, setCareerStatus] = useState(false);
  const [settingsStatus, setSettingsStatus] = useState(false);
  const [adminData, setAdminData] = useState({
    username: "",
    profile: "",
  });

  const navigate = useNavigate();
  const location = useLocation();

  const setAdminProfileUpdateStatus = useContext(
    adminProfileUpdateStatusContext
  );

  const filter = (data) => {
    if (data === "home") navigate("/admin-home");
    else if (data === "books") navigate("/admin-books");
    else if (data === "careers") navigate("/admin-careers");
    else if (data === "settings") navigate("/admin-settings");
    else navigate("*");
  };

  useEffect(() => {
    // Handle active tab
    setHomeStatus(location.pathname === "/admin-home");
    setBookStatus(location.pathname === "/admin-books");
    setSettingsStatus(location.pathname === "/admin-settings");

    // SAFE user read from sessionStorage
    const storedUser = sessionStorage.getItem("existingUser");
    let user = {};

    try {
      user = storedUser ? JSON.parse(storedUser) : {};
    } catch (err) {
      console.error("Invalid JSON in existingUser:", err);
    }

    setAdminData({
      username: user.username || "",
      profile: user.profile || "",
    });
  }, [location.pathname, setAdminProfileUpdateStatus]);

  return (
    <>
      <img
        src={
          adminData.profile
            ? `${serverURL}/upload/${adminData.profile}`
            : "https://www.iconpacks.net/icons/2/free-user-icon-3296-thumb.png"
        }
        alt="no image"
        style={{ width: "150px", height: "150px" }}
        className="mt-4"
      />

      <h1 className="mt-5 text-white font-medium">{adminData.username}</h1>

      <div className="my-5">
        <div className="mb-3" onClick={() => filter("home")}>
          <input
            type="radio"
            name="filterPage"
            defaultChecked={homeStatus}
          />
          <label className="ms-3 text-white">
            <FontAwesomeIcon icon={faHouse} className="me-3" />
            Home
          </label>
        </div>

        <div className="mb-3" onClick={() => filter("books")}>
          <input
            type="radio"
            name="filterPage"
            defaultChecked={bookStatus}
          />
          <label className="ms-3 text-white">
            <FontAwesomeIcon icon={faBook} className="me-3" />
            All Books
          </label>
        </div>

        <div className="mb-3" onClick={() => filter("settings")}>
          <input
            type="radio"
            name="filterPage"
            defaultChecked={settingsStatus}
          />
          <label className="ms-3 text-white">
            <FontAwesomeIcon icon={faGear} className="me-3" />
            Settings
          </label>
        </div>
      </div>
    </>
  );
};

export default AdminSidebar;
