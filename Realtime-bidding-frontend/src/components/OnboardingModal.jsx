import { useState } from "react";
import "./Modal.css";

const steps = [
  "Welcome to the live tyre auction.",
  "Enter your bid amount carefully.",
  "Watch highest bid update instantly!"
];

const OnboardingModal = ({ onClose }) => {
  const [step, setStep] = useState(0);

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Getting Started</h2>
        <p>{steps[step]}</p>

        {step < steps.length - 1 ? (
          <button onClick={() => setStep(step + 1)}>Next</button>
        ) : (
          <button onClick={onClose}>Start Bidding</button>
        )}
      </div>
    </div>
  );
};

export default OnboardingModal;