import React, { useState } from "react";
import "./AdminSettings.css";
import AdminSidebar from "../../components/AdminSidebar";
import "./AdminDashboard.css";
import API from "../../services/api";

export default function AdminSettings() {
  const [settings, setSettings] = useState({
    systemName: "iHelp Platform",
    supportEmail: "support@ihelp.com",
    allowedRoles: ["admin", "family", "caregiver"],
    smsEnabled: true,
    emailEnabled: true,
    theme: "light",
  });

  const [logo, setLogo] = useState(null);
  const [previewLogo, setPreviewLogo] = useState(null);

  const handleSave = async () => {
    try {
      const formData = new FormData();
      formData.append("systemName", settings.systemName);
      formData.append("supportEmail", settings.supportEmail);
      formData.append("smsEnabled", settings.smsEnabled);
      formData.append("emailEnabled", settings.emailEnabled);
      formData.append("theme", settings.theme);
      formData.append("allowedRoles", JSON.stringify(settings.allowedRoles));

      if (logo) formData.append("logo", logo);

      await API.post("/admin/settings/save", formData);
      alert("Settings saved successfully!");
    } catch (err) {
      alert("Failed to save settings.");
    }
  };

  const sendTestEmail = async () => {
    try {
      await API.post("/admin/settings/test-email", {
        email: settings.supportEmail,
      });
      alert("Test email sent!");
    } catch {
      alert("Failed to send test email.");
    }
  };

  const resetDefaults = () => {
    setSettings({
      systemName: "iHelp Platform",
      supportEmail: "support@ihelp.com",
      smsEnabled: true,
      emailEnabled: true,
      theme: "light",
      allowedRoles: ["admin", "family", "caregiver"],
    });
    setLogo(null);
    setPreviewLogo(null);
  };

  const handleRoleToggle = (role) => {
    setSettings((prev) => {
      const exists = prev.allowedRoles.includes(role);
      if (exists) {
        return {
          ...prev,
          allowedRoles: prev.allowedRoles.filter((r) => r !== role),
        };
      } else {
        return {
          ...prev,
          allowedRoles: [...prev.allowedRoles, role],
        };
      }
    });
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    setLogo(file);
    setPreviewLogo(URL.createObjectURL(file));
  };

  return (
    <div className="admin-layout">
      <AdminSidebar />

      <main className="admin-content admin-settings-page">

        <h1>System Settings</h1>

        <div className="settings-card">

          {/* SYSTEM NAME */}
          <div className="form-group">
            <label>System Name</label>
            <input
              type="text"
              value={settings.systemName}
              onChange={(e) =>
                setSettings({ ...settings, systemName: e.target.value })
              }
            />
          </div>

          {/* SUPPORT EMAIL */}
          <div className="form-group">
            <label>Support Email</label>
            <input
              type="email"
              value={settings.supportEmail}
              onChange={(e) =>
                setSettings({ ...settings, supportEmail: e.target.value })
              }
            />
          </div>

          {/* ROLES MULTI-SELECT */}
          <div className="multi-select-group">
            <label>Allowed System Roles</label>
            <div className="roles-box">
              {["admin", "family", "caregiver"].map((role) => (
                <label key={role} className="checkbox-item">
                  <input
                    type="checkbox"
                    checked={settings.allowedRoles.includes(role)}
                    onChange={() => handleRoleToggle(role)}
                  />
                  {role.toUpperCase()}
                </label>
              ))}
            </div>
          </div>

          {/* UPLOAD SYSTEM LOGO */}
          <div className="form-group">
            <label>System Logo</label>
            <input type="file" accept="image/*" onChange={handleLogoUpload} />

            {previewLogo && (
              <img src={previewLogo} alt="Preview" className="logo-preview" />
            )}
          </div>

          {/* TOGGLES */}
          <div className="toggle-group">
            <label className="toggle-label">
              <input
                type="checkbox"
                checked={settings.smsEnabled}
                onChange={(e) =>
                  setSettings({ ...settings, smsEnabled: e.target.checked })
                }
              />
              <span className="toggle-switch"></span>
              Enable SMS Notifications
            </label>
          </div>

          <div className="toggle-group">
            <label className="toggle-label">
              <input
                type="checkbox"
                checked={settings.emailEnabled}
                onChange={(e) =>
                  setSettings({ ...settings, emailEnabled: e.target.checked })
                }
              />
              <span className="toggle-switch"></span>
              Enable Email Notifications
            </label>
          </div>

          {/* THEME SELECT */}
          <div className="form-group">
            <label>Theme Mode</label>
            <select
              value={settings.theme}
              onChange={(e) =>
                setSettings({ ...settings, theme: e.target.value })
              }
            >
              <option value="light">Light Mode</option>
              <option value="dark">Dark Mode</option>
            </select>
          </div>

          {/* BUTTONS */}
          <div className="button-row">
            <button className="save-btn" onClick={handleSave}>
              Save Settings
            </button>

            <button className="test-btn" onClick={sendTestEmail}>
              Send Test Email
            </button>

            <button className="reset-btn" onClick={resetDefaults}>
              Reset to Defaults
            </button>
          </div>

        </div>
      </main>
    </div>
  );
}
