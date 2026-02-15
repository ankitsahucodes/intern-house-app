import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const JobDetails = () => {
  const { jobId } = useParams();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchJob = async () => {
      try {
        setLoading(true);

        const res = await axios.get(`https://intern-house-backend-tau.vercel.app/jobs/${jobId}`);

        setJob(res.data);
      } catch (err) {
        console.log(err);
        setError("Failed to fetch job details");
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [jobId]);

  if (loading)
    return (
      <div className="text-center mt-5">
        <div className="spinner-border text-success" role="status"></div>
      </div>
    );
  if (error) return <h3>{error}</h3>;

  if (!job) return <h2>No job found</h2>;

  return (
    <div className="container my-2">
      <h2>{job.jobTitle}</h2>

      <div className="card p-4 mt-3 ">
        <p>
          <strong>Company Name: </strong>
          {job.companyName}
        </p>
        <p>
          <strong>Location: </strong>
          {job.location}
        </p>
        <p>
          <strong>Salary: </strong>₹{job.salary}
        </p>
        <p>
          <strong>Job Type: </strong>
          {job.jobType}
        </p>

        <p>
          <strong>Description:</strong> {job.description}
        </p>

        <div>
          <strong>Qualifications: </strong>
        </div>
        {job.qualifications.map((qual, index) => (
          <div key={index}>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{index + 1}. {qual}
          </div>
        ))}
      </div>
    </div>
  );
};

export default JobDetails;
