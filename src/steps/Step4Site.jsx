import React, { useContext, useState } from "react";
import { FormContext } from "../context/FormContext";
import Footer from "../components/Footer";

export default function Step4Site() {
  const { formData, setFormData, setStep } = useContext(FormContext);
  const [error, setError] = useState("");

  const selected = formData.site?.type || "";

  
  const handleSelect = (type) => {
    setError("");

    setFormData((prev) => ({
      ...prev,
      site: {
        ...prev.site,
        type
      }
    }));
  };

  
  const handleNext = () => {
    if (!selected) {
      setError("Please select a site option");
      return false;
    }

    
    if (selected === "multiple") {
      setStep(5); // go to upload step
    } else {
      setStep(6); // skip upload → go to services
    }

    return false; // prevent Footer auto increment
  };

  const handleExit = () =>{
    console.log("Exit clicked");
  };

  return (
    <div className="card">
      <h2>Site Information</h2>

      <div className="section">
        <h3>Does your organization operate at a single location or multiple locations?</h3>

        <div className="selection-container">
          {/* 🔹 Single Location */}
          <div
            className={`selection-card ${selected === "single" ? "active" : ""}`}
            onClick={() => handleSelect("single")}
          >
            <h4>Single Location</h4>
            <p>One facility only</p>
          </div>

          {/* 🔹 Multiple Locations */}
          <div
            className={`selection-card ${selected === "multiple" ? "active" : ""}`}
            onClick={() => handleSelect("multiple")}
          >
            <h4>Multiple Locations</h4>
            <p>Upload or manage multiple facilities</p>
          </div>
        </div>

       
        {error && <p className="error-text">{error}</p>}
      </div>

      
      <Footer onNext={handleNext}
              showPrevious={false}
      />
    </div>
  );
}