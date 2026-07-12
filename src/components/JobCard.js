import { Link } from "react-router-dom";

export default function JobCard({ job, deleteJob, bookmark, bookmarked }) {
  return (
    <div className="card">
      <h2>{job.title}</h2>

      <p>{job.company}</p>

      <p>{job.location}</p>

      <span>{job.type}</span>

      <br />
      <br />

      <Link className="btn" to={`/job/${job.id}`}>
        View
      </Link>

      <button className="bookmark" onClick={() => bookmark(job.id)}>
        {bookmarked ? "★" : "☆"}
      </button>

      <button className="delete" onClick={() => deleteJob(job.id)}>
        Delete
      </button>
    </div>
  );
}
