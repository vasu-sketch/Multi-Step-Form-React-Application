import React, { useContext, useState } from "react";
import { FormContext } from "../context/FormContext";
import Input from "../components/Input";
import Footer from "../components/Footer";

export default function Step1BasicDetails() {
  const { formData, setFormData, setStep } = useContext(FormContext);

  const [errors, setErrors] = useState({});

  const org = formData.organization || {};
  const contact = formData.contact || {};

 
  const updateOrg = (field, value) => {
    setFormData(prev => ({
      ...prev,
      organization: {
        ...prev.organization,
        [field]: value
      }
    }));
  };

 
  const updateContact = (field, value) => {
    setFormData(prev => ({
      ...prev,
      contact: {
        ...prev.contact,
        [field]: value
      }
    }));
  };

 
  const handleSameAsLegal = (checked) => {
    setFormData(prev => ({
      ...prev,
      organization: {
        ...prev.organization,
        dba: checked ? prev.organization.legalName || "" : ""
      }
    }));
  };

  const handleExit = () =>{
    setFormData({});
    setStep(1);
  };

 
  const validate = () => {
    let newErrors = {};

    if (!org.legalName) newErrors.legalName = "Required";
    if (!org.dba) newErrors.dba = "Required";

    if (!contact.firstName) newErrors.firstName = "Required";
    if (!contact.lastName) newErrors.lastName = "Required";
    if (!contact.title) newErrors.title = "Required";
    if (!contact.workPhone) newErrors.workPhone = "Required";
    if (!contact.email) newErrors.email = "Required";

    // basic email check
    if (contact.email && !/\S+@\S+\.\S+/.test(contact.email)) {
      newErrors.email = "Invalid email";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  return (
    <div className="card">
      <h2>Identify Healthcare Organization</h2>

      {/* 🔹 Organization Section */}
      <div className="section">
        <Input
          label="Legal Entity Name"
          required
          value={org.legalName}
          onChange={(e) => updateOrg("legalName", e.target.value)}
          error={errors.legalName}
        />

        <Input
          label="Doing Business As (DBA) Name"
          required
          value={org.dba}
          onChange={(e) => updateOrg("dba", e.target.value)}
          error={errors.dba}
        />

        <div style={{ marginTop: "8px" }}>
          <input
            type="checkbox"
            onChange={(e) => handleSameAsLegal(e.target.checked)}
          />
          <span style={{ marginLeft: "8px" }}>
            Same as Legal Entity Name
          </span>
        </div>
      </div>

      {/* 🔹 Contact Section */}
      <div className="section">
        <h3>Primary Contact Information</h3>

        <div className="grid-2">
          <Input
            label="First Name"
            required
            value={contact.firstName}
            onChange={(e) => updateContact("firstName", e.target.value)}
            error={errors.firstName}
          />

          <Input
            label="Last Name"
            required
            value={contact.lastName}
            onChange={(e) => updateContact("lastName", e.target.value)}
            error={errors.lastName}
          />
        </div>

        <Input
          label="Title"
          required
          value={contact.title}
          onChange={(e) => updateContact("title", e.target.value)}
          error={errors.title}
        />

        <div className="grid-2">
          <Input
            label="Work Phone"
            required
            value={contact.workPhone}
            onChange={(e) => updateContact("workPhone", e.target.value)}
            error={errors.workPhone}
          />

          <Input
            label="Cell Phone"
            value={contact.cellPhone}
            onChange={(e) => updateContact("cellPhone", e.target.value)}
          />
        </div>

        <Input
          label="Email"
          required
          type="email"
          value={contact.email}
          onChange={(e) => updateContact("email", e.target.value)}
          error={errors.email}
        />

        {/* Optional UI (from Figma) */}
        <button className="secondary" style={{ marginTop: "10px" }}>
          Send Verification Email
        </button>
      </div>

      
      <Footer onNext={validate}
              onExit = {handleExit}
              showPrevious={false}
       />
    </div>
  );
}