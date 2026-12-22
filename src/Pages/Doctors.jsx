
import { useEffect, useMemo, useState, useCallback } from "react";
import Navbar from "../components/Navbar";
import DoctorCard from "../components/DoctorCard";
import SearchBar from "../components/SearchBar";
import DoctorSummary from "../components/DoctorSummary";
import "../App.css";

function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchDoctors() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("https://dummyjson.com/users?limit=12");

        if (!response.ok) {
          throw new Error("Unable to fetch doctor information.");
        }

        const data = await response.json();

        const doctorData = data.users.map((user) => ({
          id: user.id,
          name: `${user.firstName} ${user.lastName}`,
          image: user.image,
          specialty: user.company.department,
          qualification: user.company.title,
          email: user.email
        }));

        setDoctors(doctorData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchDoctors();
  }, []);

  const handleSearch = useCallback((e) => {
    setSearch(e.target.value);
  }, []);

  const filteredDoctors = useMemo(() => {
    console.log("Filtering doctors...");

    return doctors.filter((doctor) =>
      doctor.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [doctors, search]);

  return (
    <>
      <Navbar />

      <section className="doctors-page">
        <div className="doctors-heading">
          <p className="section-label">MEET OUR TEAM</p>
          <h1>Our Expert Doctors</h1>
          <p>Find experienced professionals for your healthcare needs.</p>
        </div>

        <SearchBar
          search={search}
          onSearchChange={handleSearch}
        />

        {!loading && !error && (
          <DoctorSummary count={doctors.length} />
        )}

        {loading && (
          <p className="status-message">Loading doctors...</p>
        )}

        {error && (
          <div className="error-message">
            <p>{error}</p>
            <button onClick={() => window.location.reload()}>
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && filteredDoctors.length === 0 && (
          <p className="status-message">No doctors found.</p>
        )}

        {!loading && !error && (
          <div className="doctor-container">
            {filteredDoctors.map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}

export default Doctors;
