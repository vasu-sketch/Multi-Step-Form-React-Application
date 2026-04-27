import React, { useState } from "react";
import Footer from "../components/Footer";

export default function Step6Services() {
  const [selected, setSelected] = useState([]);
  const [search, setSearch] = useState("");

  const toggle = (item) => {
    setSelected(prev =>
      prev.includes(item)
        ? prev.filter(i => i !== item)
        : [...prev, item]
    );
  };

  return (
    <div className="card">
      <h2>Services & Certifications</h2>

      
      <div className="section">
        <h3>Service Offering</h3>

        {/* Search */}
        <input
          className="search"
          placeholder="Search services..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="services-grid">

          <div className="service-card">
             <h4>Emergency & Critical Care</h4>

             {[
               "Emergency Department",
               "Neonatal Intensive Care Services",
               "Pediatric Intensive Care Services"
            ].map(item => (
              <label key={item} className="checkbox">
               <input
                type="checkbox"
                checked={selected.includes(item)}
                onChange={() => toggle(item)}
               />
               <span>{item}</span>
              </label>
           ))}
         </div>


         <div className="service-card">
           <h4>Cardiac Services</h4>

           {[
              "Cardiac Catheterization Laboratory",
              "Open Heart"
          ].map(item => (
            <label key={item} className="checkbox">
             <input
               type="checkbox"
               checked={selected.includes(item)}
               onChange={() => toggle(item)}
             />
             <span>{item}</span>
             </label>
           ))}
         </div>

         <div className="service-card">
           <h4>Diagnostic Services</h4>

           {[
             "MRI",
             "Diagnostic Radioisotope Facility",
             "Lithotripsy"
          ].map(item => (
            <label key={item} className="checkbox">
             <input
              type="checkbox"
              checked={selected.includes(item)}
              onChange={() => toggle(item)}
             />
             <span>{item}</span>
             </label>
           ))}
         </div>  
         <div className="add-service">
            <button className="secondary outline">
                + Add Other Service
            </button>
         </div>         
        </div>
      </div>

      
      <div className="section">
        <h3>Standards to Apply</h3>

        <select className="input">
          <option>Select Standard(s)</option>
        </select>

        <div className="chips">
          <span className="chip">Action 1 ✕</span>
          <span className="chip">Action 2 ✕</span>
        </div>

        <div className="grid-2">
         <div>  
          <label>Expiration Date of Current Stroke Certification</label>
          <input type="date" className="input" />
         </div>

          <div>
             <label>Date of Application</label>
             <input type="date" className="input" />
          </div> 
        </div>    

        <div className="date-group">
             <label>Dates of last twenty-five thrombolytic administrations</label>
             <input
               className="input"
               placeholder="mm/dd/yyyy - mm/dd/yyyy"
             />
        

            <div className="chips">
               <span className="chip">05/16/2025 ✕</span>
               <span className="chip">03/31/2025 ✕</span>
            </div>
        </div>

        <div className="date-group">
            <label>Dates of last fifteen thrombectomies</label>

            <input
               className="input"
               placeholder="mm/dd/yyyy - mm/dd/yyyy"
            />

            <div className="chips">
               <span className="chip">05/16/2025 ✕</span>
               <span className="chip">03/31/2025 ✕</span>
           </div>
        </div>
      </div>  

      <Footer />
    </div>
  );
}