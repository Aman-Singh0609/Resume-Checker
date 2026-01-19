export default function UploadCard({ step, title, description, onUpload, disabled }) {
  return (
    <div className={`card ${disabled ? "card-disabled" : ""}`}>
      <div className="step-badge">Step {step}</div>
      <h2>{title}</h2>
      <p className="subtitle">{description}</p>
      <label className={`upload-btn ${disabled ? "upload-btn-disabled" : ""}`}>
        Choose PDF
        <input
          type="file"
          accept="application/pdf"
          disabled={disabled}
          onChange={(e) => onUpload && onUpload(e.target.files[0])}
          hidden
        />
      </label>
    </div>
  );
}
