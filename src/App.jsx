import { useContext } from "react";
import { FormContext } from "./context/FormContext";
import ProgressBar from "./components/ProgressBar";
import SupportChat from "./components/SupportChat";

import Step1 from "./steps/Step1BasicDetails";
import Step2 from "./steps/Step2Facility";
import Step3 from "./steps/Step3Leadership";
import Step4 from "./steps/Step4Site";
import Step5 from "./steps/Step5Upload";
import Step6 from "./steps/Step6Services";
import Step7 from "./steps/Step7StepServicesSelection"
import Step8 from "./steps/Step8Review";

export default function App() {
  const { step } = useContext(FormContext);

  const renderStep = () => {
    switch (step) {
      case 1: return <Step1 />;
      case 2: return <Step2 />;
      case 3: return <Step3 />;
      case 4: return <Step4 />;
      case 5: return <Step5 />;
      case 6: return <Step6 />;
      case 7: return <Step7 />;
      case 8: return <Step8/>
      default: return <Step1 />;
    }
  };

  return (
    <div className="container">
      <ProgressBar currentStep={step} />
      {renderStep()}

      {/* GLOBAL SUPPORT CHAT */}
      <SupportChat />


    </div>
  );
}