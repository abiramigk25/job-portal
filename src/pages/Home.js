import { useEffect, useState } from "react";
import JobCard from "../components/JobCard";
import jobsData from "../data/jobs";

export default function Home() {
  const [jobs, setJobs] = useState(() => {
    const saved = localStorage.getItem("jobs");
    return saved ? JSON.parse(saved) : jobsData;
  });

  const [bookmarks, setBookmarks] = useState(() => {
    const saved = localStorage.getItem("bookmarks");
    return saved ? JSON.parse(saved) : [];
  });

  const [search, setSearch] = useState("");

  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [type, setType] = useState("");

  useEffect(() => {
    localStorage.setItem("jobs", JSON.stringify(jobs));
  }, [jobs]);

  useEffect(() => {
    localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
  }, [bookmarks]);

  function addJob() {
    if (!title || !company || !location || !type) return;

    setJobs([
      ...jobs,
      {
        id: Date.now(),
        title,
        company,
        location,
        type,
      },
    ]);

    setTitle("");
    setCompany("");
    setLocation("");
    setType("");
  }

  function deleteJob(id) {
    setJobs(jobs.filter((j) => j.id !== id));
  }

  function bookmark(id) {
    if (bookmarks.includes(id)) {
      setBookmarks(bookmarks.filter((x) => x !== id));
    } else {
      setBookmarks([...bookmarks, id]);
    }
  }

  const filtered = jobs.filter(
    (job) =>
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.company.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <div className="stats">
        <div className="stat">
          <h2>{jobs.length}</h2>
          <p>Total Jobs</p>
        </div>

        <div className="stat">
          <h2>{bookmarks.length}</h2>
          <p>Bookmarks</p>
        </div>

        <div className="stat">
          <h2>{jobs.filter((j) => j.type === "Remote").length}</h2>
          <p>Remote Jobs</p>
        </div>
      </div>

      <input
        className="search"
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="form">
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          placeholder="Company"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />
        <input
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
        <input
          placeholder="Type"
          value={type}
          onChange={(e) => setType(e.target.value)}
        />
        <button onClick={addJob}>Add Job</button>
      </div>

      <div className="grid">
        {filtered.map((job) => (
          <JobCard
            key={job.id}
            job={job}
            deleteJob={deleteJob}
            bookmark={bookmark}
            bookmarked={bookmarks.includes(job.id)}
          />
        ))}
      </div>
    </>
  );
}
