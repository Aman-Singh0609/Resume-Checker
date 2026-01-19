import { useState } from "react";
import { API } from "./api";
import UploadCard from "./components/UploadCard";
import ResultCard from "./components/ResultCard";

export default function App() {
  const [jdDone, setJdDone] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");

  const handleUploadJD = async (file) => {
    setErrorMsg("");
    setLoading(true);
    setResult(null);

    try {
      const form = new FormData();
      form.append("jd", file);
      const res = await API.post("/jd", form);
      if (res.data.ok) {
        setJdDone(true);
      } else {
        setErrorMsg(res.data.error || "JD upload failed");
      }
    } catch (e) {
      setErrorMsg("Server error while uploading JD");
    } finally {
      setLoading(false);
    }
  };

  const handleUploadResume = async (file) => {
    setErrorMsg("");
    setLoading(true);

    try {
      const form = new FormData();
      form.append("resume", file);
      const res = await API.post("/analyze", form);
      if (res.data.ok) {
        setResult(res.data.result);
      } else {
        setErrorMsg(res.data.error || "Resume upload failed");
      }
    } catch (e) {
      setErrorMsg("Server error while uploading resume");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <header className="header">
        <h1>Smart Resume Matcher</h1>
        <p>Match your resume to a specific job description in two simple steps.</p>
      </header>

      {errorMsg && <div className="alert alert-error">{errorMsg}</div>}
      {loading && <div className="alert alert-info">Processing, please wait...</div>}

      <div className="layout">
        <div className="left-column">
          <UploadCard
            step={1}
            title="Upload Job Description"
            description="Upload the JD PDF from the company."
            onUpload={handleUploadJD}
            disabled={loading}
          />

          <UploadCard
            step={2}
            title="Upload Your Resume"
            description="Upload your resume PDF to compare with the JD."
            onUpload={handleUploadResume}
            disabled={!jdDone || loading}
          />
        </div>

        <div className="right-column">
          {result ? (
            <ResultCard result={result} />
          ) : (
            <div className="card placeholder-card">
              <h2>No result yet</h2>
              <p>Upload a job description and then your resume to see the match score here.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
