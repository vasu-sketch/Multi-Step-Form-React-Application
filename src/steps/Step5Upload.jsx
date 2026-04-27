import React, { useContext, useState } from "react";
import { FormContext } from "../context/FormContext";
import Footer from "../components/Footer";

export default function Step5Upload() {
  const { formData, setFormData } = useContext(FormContext);

  const [error, setError] = useState("");
  const [siteType, setSiteType] = useState("multiple"); // single | multiple
  const [uploadMethod, setUploadMethod] = useState("csv");

  const file = formData.locations?.file || null;

 
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;

    const validTypes = [
      "application/vnd.ms-excel",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "text/csv"
    ];

    if (!validTypes.includes(selectedFile.type)) {
      setError("Only CSV or Excel files are allowed");
      return;
    }

    setError("");

    setFormData((prev) => ({
      ...prev,
      locations: {
        ...prev.locations,
        file: selectedFile
      }
    }));
  };

  
  const removeFile = () => {
    setFormData((prev) => ({
      ...prev,
      locations: {
        ...prev.locations,
        file: null
      }
    }));
  };

  
  const validate = () => {
    if (siteType === "multiple" && !file) {
      setError("Please upload a file to continue");
      return false;
    }
    return true;
  };

  return (
    <div className="card">
      <h2>Site Information</h2>

      {/* 🔹 Step 1: Single vs Multiple */}
      <div className="option-row">
        <div
          className={`option-card ${siteType === "single" ? "active" : ""}`}
          onClick={() => setSiteType("single")}
        >
          <h4>Single Location</h4>
          <p>We operate from one facility only</p>
        </div>

        <div
          className={`option-card ${siteType === "multiple" ? "active" : ""}`}
          onClick={() => setSiteType("multiple")}
        >
          <h4>Multiple Locations</h4>
          <p>We have multiple facilities or practice locations</p>
        </div>
      </div>

      {/* 🔹 Step 2: Upload method */}
      {siteType === "multiple" && (
        <>
          <h4 style={{ marginTop: "20px" }}>
            How would you like to add your site information?
          </h4>

          <div
            className={`upload-method ${uploadMethod === "csv" ? "active" : ""}`}
            onClick={() => setUploadMethod("csv")}
          >
            <strong>Upload CSV / Excel</strong>
            <p>Upload a spreadsheet with all site information</p>
          </div>

          {/* 🔹 Step 3: Upload Box */}
          <div className="upload-box">
            <div className="upload-inner">
                <div className="upload-icon">⬆️</div>
                <h4>Upload Site Information</h4>
                <p>Drag and drop your CSV or Excel file here, or click to select</p>

                <label className="upload-btn">
                  Select file
                  <input
                      type="file"
                      accept=".csv,.xlsx"
                      onChange={handleFileChange}
                      hidden
                   />
                  </label>    
                 <p className="download-link">Download CSV Template</p>
            </div>
         </div>

          {/* 🔹 Step 4: File Preview */}
          {file && (
            <div className="file-item">
              <span>{file.name}</span>
              <button onClick={removeFile}>✕</button>
            </div>
          )}

          {error && <p className="error-text">{error}</p>}
        </>
      )}

      <Footer onNext={validate} />
    </div>
  );
}