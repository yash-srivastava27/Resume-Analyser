import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "./components/Sidebar";
import UploadPanel from "./components/UploadPanel";
import ResultsPanel from "./components/ResultsPanel";
import DashboardHome from "./components/DashboardHome";
import HistoryPanel from "./components/HistoryPanel";
import SettingsPanel from "./components/SettingsPanel";
import HelpPanel from "./components/HelpPanel";
import "./App.css";

const HISTORY_STORAGE_KEY = "resume-analyzer-history";
const SETTINGS_STORAGE_KEY = "resume-analyzer-settings";
const ACTIVE_VIEW_STORAGE_KEY = "resume-analyzer-active-view";
const ANALYSIS_STORAGE_KEY = "resume-analyzer-latest-analysis";
const DEFAULT_SETTINGS = {
  apiUrl: "http://127.0.0.1:5000/analyze",
  goodFitThreshold: 60,
  autoOpenAnalysis: true,
};

function readStoredJson(key, fallbackValue) {
  try {
    const rawValue = window.localStorage.getItem(key);
    return rawValue ? JSON.parse(rawValue) : fallbackValue;
  } catch (error) {
    return fallbackValue;
  }
}

function buildSuggestions(missingSkills = [], fit = "N/A", score = 0) {
  if (!missingSkills.length) {
    return [
      "Highlight quantified project impact to make the strong match even more convincing.",
      "Keep the resume summary aligned with the exact role keywords from the job description.",
      "Add one recent project or achievement near the top to strengthen first impression.",
    ];
  }

  const skillTips = missingSkills.slice(0, 3).map((skill) => {
    return `Add proof of ${skill} through projects, internships, or measurable achievements.`;
  });

  if (score < 60 || fit === "Needs Improvement") {
    skillTips.push(
      "Rework the summary and project bullets so the most relevant skills appear in the first half of the resume."
    );
  }

  return skillTips;
}

function normalizeAnalysisData(payload) {
  if (!payload) {
    return null;
  }

  const score = payload.score ?? 0;
  const fit = payload.fit || payload.status || "N/A";
  const matched = Array.isArray(payload.matched)
    ? payload.matched
    : Array.isArray(payload.matched_skills)
    ? payload.matched_skills
    : [];
  const missing = Array.isArray(payload.missing)
    ? payload.missing
    : Array.isArray(payload.missing_skills)
    ? payload.missing_skills
    : [];

  return {
    score,
    fit,
    matched,
    missing,
    resultText: payload.result || payload.error || "",
    suggestions: buildSuggestions(missing, fit, score),
  };
}

function App() {
  const [activeView, setActiveView] = useState(() =>
    readStoredJson(ACTIVE_VIEW_STORAGE_KEY, "Analysis")
  );
  const [file, setFile] = useState(null);
  const [jobDesc, setJobDesc] = useState("");
  const [analysis, setAnalysis] = useState(() =>
    readStoredJson(ANALYSIS_STORAGE_KEY, null)
  );
  const [history, setHistory] = useState(() => readStoredJson(HISTORY_STORAGE_KEY, []));
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [settings, setSettings] = useState(() => ({
    ...DEFAULT_SETTINGS,
    ...readStoredJson(SETTINGS_STORAGE_KEY, DEFAULT_SETTINGS),
  }));

  useEffect(() => {
    window.localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history));
  }, [history]);

  useEffect(() => {
    window.localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    window.localStorage.setItem(ACTIVE_VIEW_STORAGE_KEY, JSON.stringify(activeView));
  }, [activeView]);

  useEffect(() => {
    window.localStorage.setItem(ANALYSIS_STORAGE_KEY, JSON.stringify(analysis));
  }, [analysis]);

  const handleFileSelect = (selectedFile) => {
    setFile(selectedFile || null);
  };

  const handleAnalyze = async () => {
    if (!file) {
      setError("Upload a resume PDF before starting the analysis.");
      return;
    }

    if (!jobDesc.trim()) {
      setError("Paste the job description so the analyzer can compare the resume.");
      return;
    }

    setLoading(true);
    setError("");
    setAnalysis(null);

    const formData = new FormData();
    formData.append("resume", file);
    formData.append("job_desc", jobDesc);

    try {
      const response = await axios.post(settings.apiUrl, formData);
      const normalized = normalizeAnalysisData(response.data);
      const adjustedFit =
        normalized.score >= Number(settings.goodFitThreshold || 60)
          ? "Good Fit"
          : "Needs Improvement";
      const finalAnalysis = { ...normalized, fit: adjustedFit };

      setAnalysis(finalAnalysis);
      setHistory((currentHistory) => [
        {
          id: Date.now(),
          fileName: file.name,
          score: finalAnalysis.score,
          fit: finalAnalysis.fit,
          matchedCount: finalAnalysis.matched.length,
          missingCount: finalAnalysis.missing.length,
          createdAt: new Date().toLocaleString(),
        },
        ...currentHistory,
      ].slice(0, 8));

      if (settings.autoOpenAnalysis) {
        setActiveView("Analysis");
      }
    } catch (err) {
      setError(
        err.response?.data?.error ||
          err.response?.data?.result ||
          "Unable to connect to the backend. Make sure Flask is running on port 5000."
      );
    } finally {
      setLoading(false);
    }
  };

  const renderActiveView = () => {
    if (activeView === "Dashboard") {
      return (
        <DashboardHome
          analysis={analysis}
          history={history}
          onStartAnalysis={() => setActiveView("Analysis")}
        />
      );
    }

    if (activeView === "History") {
      return <HistoryPanel history={history} onOpenAnalysis={() => setActiveView("Analysis")} />;
    }

    if (activeView === "Settings") {
      return (
        <SettingsPanel
          settings={settings}
          onChange={setSettings}
        />
      );
    }

    if (activeView === "Help") {
      return <HelpPanel onStartAnalysis={() => setActiveView("Analysis")} />;
    }

    return (
      <>
        <UploadPanel
          file={file}
          jobDesc={jobDesc}
          loading={loading}
          error={error}
          onAnalyze={handleAnalyze}
          onFileSelect={handleFileSelect}
          onJobDescChange={setJobDesc}
        />

        <ResultsPanel analysis={analysis} />
      </>
    );
  };

  return (
    <div className="app-shell">
      <Sidebar activeView={activeView} onNavigate={setActiveView} />

      <div className="app-content">
        <main className="dashboard-main">
          {renderActiveView()}
        </main>
      </div>
    </div>
  );
}

export default App;
