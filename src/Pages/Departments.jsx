
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import "../App.css";

function Departments() {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    async function fetchDepartments() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("/departments.json");

        if (!response.ok) {
          throw new Error("Unable to fetch departments.");
        }

        const data = await response.json();

        setDepartments(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchDepartments();
  }, [retry]);

  return (
    <>
      <Navbar />

      <section className="departments-page">
        <div className="departments-heading">
          <p className="section-label">OUR SPECIALITIES</p>
          <h1>Hospital Departments</h1>
          <p>Explore our healthcare services and specialities.</p>
        </div>

        {loading && (
          <p className="status-message">Loading departments...</p>
        )}

        {error && (
          <div className="error-message">
            <p>{error}</p>
            <button onClick={() => setRetry(retry + 1)}>
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && departments.length === 0 && (
          <p className="status-message">No departments available.</p>
        )}

        {!loading && !error && departments.length > 0 && (
          <div className="department-container">
            {departments.map((department) => (
              <div className="department-card" key={department.id}>
                <div className="department-icon">{department.icon}</div>

                <h3>{department.name}</h3>

                <p>{department.description}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}

export default Departments;
