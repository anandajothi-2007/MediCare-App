

import React from "react";
import { Link } from "react-router-dom";

function DoctorCard({ doctor }) {
  return (
    <Link to={`/doctors/${doctor.id}`} className="doctor-link">
      <div className="doctor-card">
        <img src={doctor.image} alt={doctor.name} />

        <div className="doctor-info">
          <h3>{doctor.name}</h3>
          <p className="doctor-specialty">{doctor.specialty}</p>
          <p>{doctor.qualification}</p>
          <p>{doctor.email}</p>
          <span className="view-details">View Details →</span>
        </div>
      </div>
    </Link>
  );
}

export default React.memo(DoctorCard);

