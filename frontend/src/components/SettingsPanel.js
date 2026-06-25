function SettingsPanel({ settings, onChange }) {
  const updateSetting = (key, value) => {
    onChange((current) => ({
      ...current,
      [key]: value,
    }));
  };

  return (
    <section className="panel">
      <div className="panel-header">
        <div>
          <p className="eyebrow">Settings</p>
          <h2>Analyzer Preferences</h2>
        </div>
      </div>

      <div className="settings-grid">
        <label className="settings-field">
          <span>Backend API URL</span>
          <input
            className="settings-input"
            type="text"
            value={settings.apiUrl}
            onChange={(event) => updateSetting("apiUrl", event.target.value)}
          />
        </label>

        <label className="settings-field">
          <span>Good Fit Threshold (%)</span>
          <input
            className="settings-input"
            type="number"
            min="0"
            max="100"
            value={settings.goodFitThreshold}
            onChange={(event) =>
              updateSetting("goodFitThreshold", Number(event.target.value))
            }
          />
        </label>

        <label className="toggle-field">
          <input
            type="checkbox"
            checked={settings.autoOpenAnalysis}
            onChange={(event) =>
              updateSetting("autoOpenAnalysis", event.target.checked)
            }
          />
          <span>Stay on the analysis screen after each run</span>
        </label>
      </div>
    </section>
  );
}

export default SettingsPanel;
