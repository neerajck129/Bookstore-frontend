import React, { useState } from "react";
import AdminHeader from "../components/AdminHeader";
import Footer from "../../components/Footer";
import AdminSidebar from "../components/AdminSidebar";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faTrash, faXmark, faLocationDot } from "@fortawesome/free-solid-svg-icons";

const AdminCareers = () => {
  const [open, setOpen] = useState(false);
  const [jobPostStatus, setJobPostStatus] = useState(true);
  const [viewApplicantStatus, setViewApplicantStatus] = useState(false);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const handleJobPostStatus = () => {
    setJobPostStatus(true);
    setViewApplicantStatus(false);
  };

  const handleViewApplicantStatus = () => {
    setJobPostStatus(false);
    setViewApplicantStatus(true);
  };

  return (
    <>
      <AdminHeader />
      <div className="grid grid-cols-[1fr_4fr] min-h-[70vh]">
        {/* Sidebar */}
        <div className="bg-blue-100 flex flex-col items-center py-4">
          <AdminSidebar />
        </div>

        {/* Main Content */}
        <div className="flex flex-col items-center w-full p-6">
          <h2 className="text-2xl font-bold mb-6">Careers</h2>

          {/* Tabs */}
          <div className="flex justify-center mb-6">
            <p
              onClick={handleJobPostStatus}
              className={`p-3 cursor-pointer ${
                jobPostStatus
                  ? "border border-b-0 border-gray-300 rounded-t   font-semibold"
                  : "border-b-2 border-gray-200 text-gray-600"
              }`}
            >
              Job Post
            </p>
            <p
              onClick={handleViewApplicantStatus}
              className={`p-3 cursor-pointer ${
                viewApplicantStatus
                  ? "border border-b-0 border-gray-300 rounded-t font-semibold"
                  : "border-b-2 border-gray-200 text-gray-600"
              }`}
            >
              View Applicant
            </p>
          </div>

          {/* Job Post Section */}
          {jobPostStatus && (
            <div className="w-full max-w-4xl">
              <div className="flex justify-between items-center mb-4">
                <input
                  type="text"
                  placeholder="Search By Title"
                  className="border border-gray-300 rounded-l px-3 py-2 w-72"
                />
                <button className="bg-blue-900 text-white px-4 py-2 rounded-r">
                  Search
                </button>

                <button
                  onClick={handleOpen}
                  className="bg-green-700 hover:bg-green-800 text-white px-5 py-2 rounded font-semibold"
                >
                  Add Job <FontAwesomeIcon icon={faPlus} className="ml-1" />
                </button>
              </div>

              {/* Job Card */}
              <div className="border rounded-lg shadow-sm p-4 mb-4">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-xl font-semibold">Manager</h3>
                  <button className="bg-red-700 text-white px-4 py-1 rounded hover:bg-red-800">
                    Delete <FontAwesomeIcon icon={faTrash} className="ml-1" />
                  </button>
                </div>
                <hr className="mb-3" />
                <div className="text-gray-700 space-y-1">
                  <p>
                    <FontAwesomeIcon icon={faLocationDot} className="text-blue-800 mr-2" />
                    <span className="text-blue-700">Ernakulam</span>
                  </p>
                  <p>Job Type: Full Time</p>
                  <p>Salary: 20000 - 40000</p>
                  <p>Qualification: MBA</p>
                  <p>Experience: 1 year</p>
                  <p>
                    Description: Team leadership – Hire, train, coach, and motivate employees to achieve
                    objectives. Provide feedback, resolve conflicts, and manage performance.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* View Applicant Section */}
          {viewApplicantStatus && (
            <div className="w-full max-w-5xl border rounded shadow-sm p-4 mt-4">
              <table className="w-full border-collapse border border-gray-300 text-left">
                <thead className="bg-blue-900 text-white">
                  <tr>
                    <th className="border px-4 py-2">Sl</th>
                    <th className="border px-4 py-2">Name</th>
                    <th className="border px-4 py-2">Job Title</th>
                    <th className="border px-4 py-2">Qualification</th>
                    <th className="border px-4 py-2">Email</th>
                    <th className="border px-4 py-2">Phone</th>
                                        <th className="border px-4 py-2">coverletter</th>
                    <th className="border px-4 py-2">Resume</th>

                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border px-4 py-2">index</td>
                    <td className="border px-4 py-2">full name</td>
                    <td className="border px-4 py-2">job title</td>
                    <td className="border px-4 py-2">Qualifications</td>
                    <td className="border px-4 py-2">email</td>
                    <td className="border px-4 py-2">phone</td>
                                        <td className="border px-4 py-2">coverletter</td>
                    <td className="border px-4 py-2">resume</td>

                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Tailwind Modal */}
      {open && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md relative">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-blue-900">Add Job</h2>
              <FontAwesomeIcon
                icon={faXmark}
                className="cursor-pointer text-blue-900 text-lg"
                onClick={handleClose}
              />
            </div>
            <div className="flex flex-col gap-3">
              <input type="text" placeholder="Job Title" className="border px-3 py-2 rounded" />
              <input type="text" placeholder="Location" className="border px-3 py-2 rounded" />
              <input type="text" placeholder="Job Type" className="border px-3 py-2 rounded" />
              <input type="text" placeholder="Salary" className="border px-3 py-2 rounded" />
              <input type="text" placeholder="Qualification" className="border px-3 py-2 rounded" />
              <input type="text" placeholder="Experience" className="border px-3 py-2 rounded" />
              <textarea
                rows="4"
                placeholder="Description"
                className="border px-3 py-2 rounded resize-none"
              ></textarea>
              <button className="bg-green-700 hover:bg-green-800 text-white py-2 rounded">
                Add Job
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
};

export default AdminCareers;
                  