import React, { useContext } from "react";
import Input from "./Input";
import { FormContext } from "../context/FormContext";

export default function ContactSection({
  title,
  sectionKey,   // "ceo", "director", "billing"
  data
}) {
  const { formData, setFormData } = useContext(FormContext);

  const updateField = (field, value) => {
    setFormData(prev => ({
      ...prev,
      leadership: {
        ...prev.leadership,
        [sectionKey]: {
          ...prev.leadership[sectionKey],
          [field]: value
        }
      }
    }));
  };

  const copyFromPrimary = (checked) => {
    const primary = formData.contact;

    setFormData(prev => ({
      ...prev,
      leadership: {
        ...prev.leadership,
        [sectionKey]: { ...prev.leadership?.[sectionKey],
        sameAsPrimary: checked,

        firstName: checked ? primary.firstName || "" : "",
        lastName: checked ? primary.lastName || "" : "",
        email: checked ? primary.email || "" : "",
        phone: checked ? primary.workPhone || "" : "", },
      },
    }));
  };

  return (
    <div className="section">
      <h3>{title}</h3>

      <div style={{ marginBottom: "10px" }}>
        <input
          type="checkbox"
          onChange={(e) => copyFromPrimary(e.target.checked)}
        />
        <span style={{ marginLeft: "8px" }}>
          Same as Primary Contact entered in Step 1
        </span>
      </div>

      <div className="grid-2">
        <Input
          label="First Name"
          required
          value={data.firstName}
          onChange={(e) => updateField("firstName", e.target.value)}
        />

        <Input
          label="Last Name"
          required
          value={data.lastName}
          onChange={(e) => updateField("lastName", e.target.value)}
        />
      </div>

      <Input
        label="Phone"
        required
        value={data.phone}
        onChange={(e) => updateField("phone", e.target.value)}
      />

      <Input
        label="Email"
        required
        value={data.email}
        onChange={(e) => updateField("email", e.target.value)}
      />
    </div>
  );
}