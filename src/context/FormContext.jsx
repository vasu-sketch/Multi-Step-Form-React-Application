import { createContext, useState } from "react";

export const FormContext = createContext();

export const FormProvider = ({ children }) => {
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    organization: {},
    contact: {},
    facility: {},
    leadership: {
      ceo: {},
      director: {},
      billing: {}
    },
    site: {},
    locations: [],
    services: {},
  });

  return (
    <FormContext.Provider value={{ step, setStep, formData, setFormData }}>
      {children}
    </FormContext.Provider>
  );
};