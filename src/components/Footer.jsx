import React, { useContext } from "react";
import { FormContext } from "../context/FormContext";

export default function Footer({
  onNext,
  onBack,
  onExit,
  showExit = true,
  showPrevious = true,
  disableNext = false
}) {
  const { setStep } = useContext(FormContext);

  
  const handleNext = () => {
    if (onNext) {
      const valid = onNext();
      if (!valid) return;
    }
    setStep(prev => prev + 1);
  };

  
  const handleBack = () => {
    if (onBack) onBack();
    setStep(prev => prev - 1);
  };

  
  const handleSave = () => {
    console.log("Draft saved");
  };

  
  const handleExit = () => {
    if (onExit) {
      onExit();
    } else {
      console.log("Exit clicked");
    }
  };

  return (
    <div className="footer">

      {/* LEFT */}
     
      <div className="footer-left">
           {showExit ? (
             <button className="secondary" onClick={handleExit}>
                Exit
             </button>
          ) : (
          showPrevious && (  
           <button className="secondary" onClick={handleBack}>
             Previous
           </button>
        )
        )}
      </div>
    

      {/* CENTER → Previous */}
     {showExit && showPrevious && ( 
      <div className="footer-center">
        <button className="secondary-outline" onClick={handleBack}>
          Previous
        </button>
      </div>
     )} 

      {/* RIGHT → Save + Continue */}
      <div className="footer-right">
        <button className="primary" onClick={handleSave}>
          Save
        </button>

        <button
          className="primary"
          onClick={handleNext}
          disabled={disableNext}
        >
          Continue
        </button>
      </div>

    </div>
  );
}