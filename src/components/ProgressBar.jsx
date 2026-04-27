const steps = [
  "Basic Details",
  "Facility Details",
  "Leadership",
  "Site Info",
  "Upload",
  "Services",
  "Review"
];

export default function ProgressBar({ currentStep }) {
  return (
    <div className="progress">
      {steps.map((label, index) => (
        <div key={index} className="step">
          <div className={`circle ${currentStep >= index + 1 ? "active" : ""}`}>
            {index + 1}
          </div>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}