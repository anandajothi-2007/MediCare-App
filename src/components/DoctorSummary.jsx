
import React, { PureComponent } from "react";

class DoctorSummary extends PureComponent {
  render() {
    console.log("DoctorSummary rendered");

    return (
      <div className="doctor-summary">
        <h3>Total Doctors Available</h3>
        <p>{this.props.count}</p>
      </div>
    );
  }
}

export default DoctorSummary; 





