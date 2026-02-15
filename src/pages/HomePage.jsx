import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

const HomePage = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);

        const res = await axios.get("https://intern-house-backend-tau.vercel.app/jobs");
        // console.log(res);
        setJobs(res.data);
      } catch (error) {
        setError("Failed to fetch jobs");
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  if (loading)
    return (
      <div className="text-center mt-5">
        <div className="spinner-border text-success" role="status"></div>
      </div>
    );
  if (error) return <h3>{error}</h3>;

  const deleteJob = async (jobId) => {
    try {
      await axios.delete(`https://intern-house-backend-tau.vercel.app/jobs/${jobId}`);
      setJobs((prevJobs) => prevJobs.filter((job) => job._id !== jobId));
      toast.success("Job deleted successfully");
    } catch (error) {
      console.error("Error deleting job:", error);
      toast.error("Failed to delete job");
    }
  };

  const filteredJobs = jobs.filter((job) =>
  job.jobTitle?.toLowerCase().includes(search.toLowerCase())
);

  return (
    <div className="container mt-2">
      <div className="col-12 col-sm-6 ">
        <input
          type="text"
          placeholder="Search by job title..."
          className="form-control"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <h2 className="text-start mt-3">All Jobs</h2>

      <div>
        <div className="row">
          {filteredJobs?.length > 0 ? filteredJobs?.map((job) => (
            <div
              key={job._id}
              className="col-12 col-sm-6 col-md-6 col-lg-4 mb-2 "
            >
              <div className="card p-5 ">
                <h4>{job.jobTitle}</h4>
                <p>
                  <strong>Company name: </strong>
                  {job.companyName}
                </p>
                <p>
                  <strong>Location: </strong>
                  {job.location}
                </p>
                <p>
                  <strong>Job Type: </strong>
                  {job.jobType}
                </p>

                <div className="d-grid gap-2 d-md-flex">
                  <Link
                    to={`/job/${job._id}`}
                    className="btn btn-primary flex-fill"
                  >
                    See Details
                  </Link>
                  <button
                    className="btn btn-danger flex-fill"
                    onClick={() => deleteJob(job._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          )) : <h3 className="text-center mt-3">No jobs available</h3>}
        </div>
      </div>
    </div>
  );
};

export default HomePage;
