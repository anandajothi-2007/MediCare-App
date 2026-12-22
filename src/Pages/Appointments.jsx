
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import "../App.css";

function Appointments() {
  const [doctors, setDoctors] = useState([]);
  const [formData, setFormData] = useState({
    patientName: "",
    email: "",
    doctor: "",
    date: "",
    reason: ""
  });

  const [loading, setLoading] = useState(false);
  const [fetchingDoctors, setFetchingDoctors] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function fetchDoctors() {
      try {
        setFetchingDoctors(true);
        setError("");

        const response = await fetch("https://dummyjson.com/users?limit=12");

        if (!response.ok) {
          throw new Error("Unable to load doctors.");
        }

        const data = await response.json();

        setDoctors(
          data.users.map((user) => ({
            id: user.id,
            name: `${user.firstName} ${user.lastName}`
          }))
        );
      } catch (err) {
        setError(err.message);
      } finally {
        setFetchingDoctors(false);
      }
    }

    fetchDoctors();
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");
      setMessage("");

      const selectedDoctor = doctors.find(
        (doctor) => doctor.id === Number(formData.doctor)
      );

      const appointmentData = {
        patientName: formData.patientName,
        email: formData.email,
        doctor: selectedDoctor.name,
        date: formData.date,
        reason: formData.reason
      };

      const response = await fetch("https://dummyjson.com/posts/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(appointmentData)
      });

      if (!response.ok) {
        throw new Error("Appointment booking failed.");
      }

      const result = await response.json();

      setMessage(
        `Appointment request submitted successfully! Booking ID: ${result.id}`
      );

      setFormData({
        patientName: "",
        email: "",
        doctor: "",
        date: "",
        reason: ""
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Navbar />

      <section className="appointment-page">
        <div className="appointment-heading">
          <p className="section-label">ONLINE BOOKING</p>
          <h1>Book an Appointment</h1>
          <p>Fill in your details to submit an appointment request.</p>
        </div>

        <form className="appointment-form" onSubmit={handleSubmit}>
          <label>Patient Name</label>
          <input
            type="text"
            name="patientName"
            placeholder="Enter your full name"
            value={formData.patientName}
            onChange={handleChange}
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label>Select Doctor</label>
          <select
            name="doctor"
            value={formData.doctor}
            onChange={handleChange}
            required
            disabled={fetchingDoctors || doctors.length === 0}
          >
            <option value="">
              {fetchingDoctors ? "Loading doctors..." : "Choose a doctor"}
            </option>

            {doctors.map((doctor) => (
              <option key={doctor.id} value={doctor.id}>
                {doctor.name}
              </option>
            ))}
          </select>

          <label>Appointment Date</label>
          <input
            type="date"
            name="date"
            min={new Date().toLocaleDateString("en-CA")}
            value={formData.date}
            onChange={handleChange}
            required
          />

          <label>Reason for Appointment</label>
          <textarea
            name="reason"
            placeholder="Enter your reason for booking"
            value={formData.reason}
            onChange={handleChange}
            required
          />

          <button
            type="submit"
            className="appointment-button"
            disabled={loading || fetchingDoctors || doctors.length === 0}
          >
            {loading ? "Submitting..." : "Book Appointment"}
          </button>

          {error && <p className="form-error">{error}</p>}
          {message && <p className="form-success">{message}</p>}
        </form>
      </section>
    </>
  );
}

export default Appointments;
