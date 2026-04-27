import React, { useContext } from "react";
import { FormContext } from "../context/FormContext";
import Footer from "../components/Footer";

export default function Step8Review() {
  const { formData, setStep } = useContext(FormContext);
  const [agreed, setAgreed] = React.useState(false);

  const org = formData.organization || {};
  const contact = formData.contact || {};
  const leadership = formData.leadership || {};
  const services = formData.services || {};
  const locations = formData.locations || {};

  return (
    <div className="card review-page">
      <h2>Review & Submit</h2>

      {/*  BASIC INFO */}
      <Section title="Basic Information">
        <Row label="Legal Entity Name" value={org.legalName} />
        <Row label="DBA Name" value={org.dbaName} />

        <div className="review-card">
          <strong>{contact.firstName} {contact.lastName}</strong>
          <p>{contact.title}</p>
          <p>Work: {contact.workPhone} | Cell: {contact.cellPhone}</p>
          <p>Email: {contact.email}</p>
        </div>
      </Section>

      {/*  FACILITY */}
      <Section title="Facility Details">
        <Row label="Facility Type" value={formData.facilityType} />
      </Section>

      {/*  LEADERSHIP */}
      <Section title="Leadership Contacts">
        {["ceo", "director", "billing"].map(key => {
          const p = leadership[key];
          if (!p) return null;

          return (
            <div className="review-card" key={key}>
              <strong>{key.toUpperCase()}</strong>
              <p>{p.firstName} {p.lastName}</p>
              <p>{p.phone}</p>
              <p>{p.email}</p>
            </div>
          );
        })}
      </Section>

      {/*  SITE INFO */}
      <Section title="Site Information">
        <Row label="Configuration" value={formData.siteType} />
        <Row label="Input Method" value={locations.file ? "File Upload" : "-"} />

        {locations.file && (
          <div className="review-card">
            <p><strong>Uploaded File:</strong> {locations.file.name}</p>
          </div>
        )}
      </Section>

      {/*  SERVICES */}
      <Section title="Services & Certifications">
        <Row
          label="Services Provided"
          value={
            services.list?.map(s => (
              <span key={s} className="chip">{s}</span>
            ))
          }
        />

        <Row
          label="Standards"
          value={
            services.standards?.map(s => (
              <span key={s} className="chip">{s}</span>
            ))
          }
        />

        <Row label="Application Date" value={services.applicationDate} />
        <Row label="Expiration Date" value={services.expiryDate} />
      </Section>

      {/*  SUBMIT */}
       <div className="submit-box">
         <label className="checkbox">
          <input
            type="checkbox"
            checked={agreed}
            onChange={() => setAgreed(!agreed)}
          />
          I certify that all information provided is accurate and complete to the best of my knowledge
         </label>

         <p className="submit-note">
          By submitting this form, you agree to our terms and conditions.
          DNV will review your application and contact you within 2–3 business days.
         </p>

         <div className="submit-actions">
          <button className="secondary">Download as PDF</button>
          <button className="secondary">Export to CSV</button>
         </div>


       </div>
       <div className="review-footer">
         <div className="left">
          <button
           className="secondary outline"
           onClick={() => setStep(prev => prev - 1)}
          >
           Previous
          </button>
         </div>  
         <div className="center">
          <button className="primary">Submit Application</button>
         </div>       
       </div>   
            
      </div>
  
    
  );
}
function Section({ title, children }) {
  return (
    <div className="review-section">
      <div className="review-header">
        {title}
        <span className="edit">Edit</span>
      </div>
      <div className="review-body">{children}</div>
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div className="review-row">
      <div className="label">{label}</div>
      <div className="value">{value || "-"}</div>
    </div>
  );
}