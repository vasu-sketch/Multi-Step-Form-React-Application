import React, { useContext, useState } from "react";
import { FormContext } from "../context/FormContext";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";

export default function Step3Leadership() {
  const { formData, setFormData } = useContext(FormContext);
  const [errors, setErrors] = useState({});

  const leadership = formData.leadership || {};
  const primary = formData.contact || {};

  
  const updateSection = (section, field, value) => {
    setFormData((prev) => ({
      ...prev,
      leadership: {
        ...prev.leadership,
        [section]: {
          ...prev.leadership?.[section],
          [field]: value,
        },
      },
    }));
  };

   
  const handleSameAsPrimary = (section, checked) => {
    console.log("CHECKBOX CLICKED",section,checked);
    console.log("PRIMARY PHONE:",formData.contact);
    setFormData((prev) => ({
    ...prev,
    leadership: {
      ...prev.leadership,
      [section]: {
        ...prev.leadership?.[section],
        sameAsPrimary: checked,
        firstName: checked ? prev.contact?.firstName || "" : "",
        lastName: checked ? prev.contact?.lastName || "" : "",
        email: checked ? prev.contact?.email || "" : "",
        phone: checked ? prev.contact?.Phone || "" : "", 
      },
    },
   }));
  };  

  
  const validate = () => {
    let newErrors = {};
    const sections = ["ceo", "director", "billing"];

    sections.forEach((section) => {
      const data = leadership[section] || {};

      if (!data.firstName) newErrors[`${section}_firstName`] = "Required";
      if (!data.lastName) newErrors[`${section}_lastName`] = "Required";
      if (!data.phone) newErrors[`${section}_phone`] = "Required";
      if (!data.email) newErrors[`${section}_email`] = "Required";

      if (data.email && !/^\S+@\S+\.\S+$/.test(data.email)) {
        newErrors[`${section}_email`] = "Invalid email";
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  console.log("FORM DATA:",formData);
  return (
    <div className="card">
      <h2>Leadership Contacts</h2>

      {/* CEO */}
      <ContactSection
        title="Chief Executive Officer (CEO)"
        sectionKey="ceo"
        data={leadership.ceo || {}}
        errors={errors}
        onChange={updateSection}
        onSameAsPrimary={handleSameAsPrimary}
      />

      {/* Director */}
      <ContactSection
        title="Director of Quality"
        sectionKey="director"
        data={leadership.director || {}}
        errors={errors}
        onChange={updateSection}
        onSameAsPrimary={handleSameAsPrimary}
      />

      {/* Billing */}
      <ContactSection
        title="Billing Contact"
        sectionKey="billing"
        data={leadership.billing || {}}
        errors={errors}
        onChange={updateSection}
        onSameAsPrimary={handleSameAsPrimary}
      />

      {/* Error Summary */}
      {Object.keys(errors).length > 0 && (
        <div style={{ color: "red", marginTop: "10px" }}>
          Please complete all required leadership fields
        </div>
      )}

      <Footer onNext={validate}
              showExit={false} />
    </div>
  );
}