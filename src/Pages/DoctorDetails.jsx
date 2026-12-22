
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import "../App.css";

function DoctorDetails() {
  const { id } = useParams();

  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchDoctor() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `https://dummyjson.com/users/${id}`
        );

        if (!response.ok) {
          throw new Error("Doctor details not found.");
        }

        const user = await response.json();

        setDoctor({
          name: `${user.firstName} ${user.lastName}`,
          image: user.image,
          specialty: user.company.department,
          qualification: user.company.title,
          email: user.email,
          phone: user.phone,
          address: `${user.address.address}, ${user.address.city}`
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchDoctor();
  }, [id]);

  return (
    <>
      <Navbar />

      <section className="doctor-details-page">
        <Link to="/doctors" className="back-link">
          ← Back to Doctors
        </Link>

        {loading && (
          <p className="status-message">Loading doctor details...</p>
        )}

        {error && (
          <div className="error-message">
            <p>{error}</p>
            <Link to="/doctors">Return to Doctors</Link>
          </div>
        )}

        {!loading && !error && doctor && (
          <div className="doctor-details-card">
            <img src={doctor.image} alt={doctor.name} />

            <div className="doctor-details-info">
              <p className="section-label">DOCTOR PROFILE</p>
              <h1>{doctor.name}</h1>

              <h3>{doctor.specialty}</h3>

              <p><strong>Qualification:</strong> {doctor.qualification}</p>
              <p><strong>Email:</strong> {doctor.email}</p>
              <p><strong>Phone:</strong> {doctor.phone}</p>
              <p><strong>Address:</strong> {doctor.address}</p>

              <Link to="/doctors" className="primary-button">
                Back to Doctors
              </Link>
            </div>
          </div>
        )}
      </section>
    </>
  );
}

export default DoctorDetails;
