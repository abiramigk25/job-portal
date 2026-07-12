import { useParams, Link } from "react-router-dom";
import jobs from "../data/jobs";

export default function JobDetails() {
  const { id } = useParams();

  const job = jobs.find((j) => j.id === Number(id));

  if (!job) {
    return <h2>Job not found</h2>;
  }

  return (
    <div className="details">
      <h1>{job.title}</h1>

      <h3>{job.company}</h3>

      <p>
        <strong>Location:</strong> {job.location}
      </p>

      <p>
        <strong>Type:</strong> {job.type}
      </p>

      <br />

      <Link to="/">← Back</Link>
    </div>
  );
}
