import React, { useState } from "react";
import Footer from "../components/Footer";

const serviceData = [
  {
    title: "Emergency & Critical Care",
    items: [
      "Emergency Department",
      "Neonatal Intensive Care Services",
      "Pediatric Intensive Care Services",
      "Pediatric Intensive Care Services"
    ]
  },
  {
    title: "Cardiac Services",
    items: [
      "Cardiac Catheterization Laboratory",
      "Open Heart"
    ]
  },
  {
    title: "Diagnostic Services",
    items: [
      "Magnetic Resonance Imaging (MRI)",
      "Diagnostic Radioisotope Facility",
      "Lithotripsy"
    ]
  },
  {
    title: "Rehabilitation Services",
    items: [
      "Physical Rehabilitation Services",
      "Physical Therapy",
      "Occupational Therapy",
      "Speech/Language Therapy",
      "Audiology"
    ]
  }
];

export default function Step7StepServicesSelection() {
  const [selected, setSelected] = useState([]);
  const [search, setSearch] = useState("");
  const [otherService, setOtherService] = useState("");

  const toggle = (item) => {
    setSelected(prev =>
      prev.includes(item)
        ? prev.filter(i => i !== item)
        : [...prev, item]
    );
  };

  
  const filteredData = serviceData.map(section => ({
    ...section,
    items: section.items.filter(item =>
      item.toLowerCase().includes(search.toLowerCase())
    )
  }));

  return (
    <div className="card">

      <h2>Primary Contact Information</h2>
      <p className="subtext">
        Primary contact receives all DNV Healthcare official communications
      </p>

      
      <div className="tabs">
        {["All Services", "Clinical", "Surgical", "Diagnostic", "Rehabilitation", "Specialty"]
          .map(tab => (
            <span key={tab} className="tab active">
              {tab}
            </span>
        ))}
      </div>

      
      <div className="search-box">
        <input
          placeholder="Search services..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      
      <div className="services-grid">
        {filteredData.map(section => (
          <div key={section.title} className="service-card">
            <h4>{section.title}</h4>

            {section.items.map(item => (
              <label key={item} className="checkbox-row">
                <input
                  type="checkbox"
                  checked={selected.includes(item)}
                  onChange={() => toggle(item)}
                />
                {item}
              </label>
            ))}
          </div>
        ))}
      </div>

      
      <button className="secondary outline">
        + Add Other Service
      </button>

     
      <div className="other-service-container">
        <label>Other Service</label>

        <div className="other-service-input">
          <input
            placeholder="Specify other service"
            value={otherService}
            onChange={(e) => setOtherService(e.target.value)}
          />
          <span className="remove">✕</span>
        </div>
      </div>

      
      <Footer />

    </div>
  );
}