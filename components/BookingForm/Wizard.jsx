import { useState, createContext } from "react";

export const WizardManagement = createContext({ data: { prices: [] } });

const Wizard = ({ FormSections = [], submitMethod, data }) => {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({});
  const maxStep = FormSections.length - 1;
  const Section = FormSections[step];
  return (
    <WizardManagement.Provider
      value={{
        step,
        setStep,
        maxStep,
        formData,
        setFormData,
        submitMethod,
        data,
      }}
    >
      <Section />
    </WizardManagement.Provider>
  );
};

export default Wizard;
