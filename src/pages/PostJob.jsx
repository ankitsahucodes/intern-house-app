import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const PostJob = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    jobTitle: "",
    companyName: "",
    location: "",
    salary: "",
    jobType: "",
    description: "",
    qualifications: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: name === "salary" ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const dataToSend = {
      ...formData,
      qualifications: formData.qualifications.split(", "),
    };
    try {
      const res = await fetch("https://intern-house-backend-tau.vercel.app/jobs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(dataToSend),
      });

      // console.log("Response status:", res);

      if (!res.ok) {
        const errorData = await res.json();
        console.log("Failed to add Job:", errorData);
        toast.error("Failed to add Job");
      } else {
        toast.success("Job added successfully");
      }

      setTimeout(() => {
        navigate("/");
      }, 1000);

      setFormData({
        jobTitle: "",
        companyName: "",
        location: "",
        salary: "",
        jobType: "",
        description: "",
        qualifications: "",
      });
    } catch (error) {
      console.error("Error posting job:", error);
      toast.error("An error occurred while posting the job");
    }
  };

  return (
    <div className="container my-2 ">
      <h1 className="text-start mb-4">Post a Job</h1>

      <form onSubmit={handleSubmit}>
        <label htmlFor="jobTitle">Job Title:</label>
        <input
          type="text"
          placeholder="Enter Job Title"
          id="jobTitle"
          name="jobTitle"
          className="form-control mb-2 mt-2"
          value={formData.jobTitle}
          onChange={handleChange}
          required
        />

        <label htmlFor="companyName">Company Name:</label>
        <input
          type="text"
          name="companyName"
          placeholder="Enter Company Name"
          id="companyName"
          className="form-control mb-2 mt-2"
          value={formData.companyName}
          onChange={handleChange}
        />

        <label htmlFor="location">Location:</label>
        <input
          type="text"
          placeholder="e.g. Mumbai, India"
          id="location"
          name="location"
          className="form-control mb-2 mt-2"
          value={formData.location}
          onChange={handleChange}
        />

        <label htmlFor="salary">Salary:</label>
        <input
          type="text"
          placeholder="e.g. 50000"
          id="salary"
          name="salary"
          className="form-control mb-2 mt-2"
          value={formData.salary}
          onChange={handleChange}
        />

        <label htmlFor="jobType">Job Type:</label>
        <select
          id="jobType"
          name="jobType"
          className="form-select mb-2 mt-2"
          required
          value={formData.jobType}
          onChange={handleChange}
        >
          <option value="" disabled>
            Select Job Type
          </option>
          <option value="Full-time (On-site)">Full-time (On-site)</option>
          <option value="Part-time (On-site)">Part-time (On-site)</option>
          <option value="Full-time (Remote)">Full-time (Remote)</option>
          <option value="Part-time (Remote)">Part-time (Remote)</option>
        </select>

        <label htmlFor="description">Job Description:</label>
        <textarea
          id="description"
          name="description"
          placeholder="Enter Job Description"
          className="form-control mb-2 mt-2"
          rows="2"
          value={formData.description}
          onChange={handleChange}
          required
        ></textarea>

        <label htmlFor="qualifications">Job Qualifications:</label>
        <textarea
          id="qualifications"
          name="qualifications"
          placeholder="e.g. Strong communication, Teamwork, Problem solving"
          className="form-control mb-2 mt-2"
          rows="2"
          value={formData.qualifications}
          onChange={handleChange}
          required
        ></textarea>

        <button type="submit" className="btn btn-primary my-3">
          Post Job
        </button>
      </form>
    </div>
  );
};

export default PostJob;
