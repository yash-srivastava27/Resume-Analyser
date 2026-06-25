import { useRef, useState } from "react";
import { CloudUploadIcon } from "./icons";

function UploadPanel({
  file,
  jobDesc,
  loading,
  error,
  onAnalyze,
  onFileSelect,
  onJobDescChange,
}) {
  const inputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  const progressValue = loading ? 85 : file ? 100 : 0;

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);
    const droppedFile = event.dataTransfer.files?.[0];
    onFileSelect(droppedFile);
  };

  const handleDragOver = (event) => {
    event.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (event) => {
    event.preventDefault();
    setIsDragging(false);
  };

  return (
    <section className="panel">
      <div className="panel-header">
        <div>
          <p className="eyebrow">Analysis Workspace</p>
          <h2>Resume Upload</h2>
        </div>
      </div>

      <div
        className={`upload-dropzone ${isDragging ? "dragging" : ""}`}
        onClick={() => inputRef.current?.click()}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        role="button"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            inputRef.current?.click();
          }
        }}
      >
        <input
          ref={inputRef}
          className="hidden-input"
          type="file"
          accept=".pdf"
          onChange={(event) => onFileSelect(event.target.files?.[0])}
        />

        <div className="upload-icon-wrap">
          <CloudUploadIcon />
        </div>

        <p className="upload-title">
          Drag &amp; Drop your resume here or <span>Browse Files</span>
        </p>

        <p className="upload-file-name">
          {file ? file.name : "PDF resume will appear here after selection"}
        </p>

        <div className="upload-progress-meta">
          <div className="upload-progress-track">
            <div
              className="upload-progress-fill"
              style={{ width: `${progressValue}%` }}
            />
          </div>
          <span>{progressValue}%</span>
        </div>
      </div>

      <div className="job-desc-header">
        <h3>Job Description</h3>
        <span>{jobDesc.length} characters</span>
      </div>

      <textarea
        className="job-desc-input"
        placeholder="We are looking for a Software Engineer with expertise in Python, Machine Learning, and data analysis..."
        rows="5"
        value={jobDesc}
        onChange={(event) => onJobDescChange(event.target.value)}
      />

      {error && <p className="form-error">{error}</p>}

      <button className="analyze-button" type="button" onClick={onAnalyze}>
        {loading ? "Analyzing Resume..." : "Analyze Resume"}
      </button>
    </section>
  );
}

export default UploadPanel;
