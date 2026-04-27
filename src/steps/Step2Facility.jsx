import React, { useContext, useState } from "react";
import { FormContext } from "../context/FormContext";
import Footer from "../components/Footer";

const facilityOptions = [
  "Short-Term Acute Care",
  "Long-Term Acute Care",
  "Critical Access",
  "Children's",
  "Free-Standing Psychiatric",
  "Other"
];

export default function Step2Facility() {
  const { formData, setFormData } = useContext(FormContext);

  const [error, setError] = useState("");

  const selectedType = formData.facility.type || "";
  const otherValue = formData.facility.other || "";

  
  const handleSelect = (value) => {
    setError("");

    setFormData((prev) => ({
      ...prev,
      facility: {
        ...prev.facility,
        type: value
      }
    }));
  };

 
  const handleOtherChange = (value) => {
    setFormData((prev) => ({
      ...prev,
      facility: {
        ...prev.facility,
        other: value
      }
    }));
  };

  
  const validate = () => {
    if (!selectedType) {
      setError("Please select a facility type");
      return false;
    }

    if (selectedType === "Other" && !otherValue) {
      setError("Please specify facility type");
      return false;
    }

    return true;
  };

  return (
    <div className="card">
      <h2>Facility Details</h2>

      <div className="section">
        <h3>Facility and Organization Type</h3>

        <div className="radio-group">
          {facilityOptions.map((option) => (
            <label key={option} className="radio-item">
              <input
                type="radio"
                name="facility"
                value={option}
                checked={selectedType === option}
                onChange={() => handleSelect(option)}
              />
              {option}
            </label>
          ))}
        </div>

        
        {selectedType === "Other" && (
          <div style={{ marginTop: "12px" }}>
            <input
              type="text"
              placeholder="Enter facility type"
              value={otherValue}
              onChange={(e) => handleOtherChange(e.target.value)}
            />
          </div>
        )}

        
        {error && <p className="error-text">{error}</p>}
      </div>

      
      <Footer onNext={validate}
              showExit={false} 
       />
    </div>
  );
}