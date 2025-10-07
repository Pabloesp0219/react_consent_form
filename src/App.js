import React, { useState } from "react";
import DynamicConsentLoader from "./components/DynamicConsentLoader";
import "./App.css";

const App = () => {
  const [autoConsentAccepted, setAutoConsentAccepted] = useState(false);
  const [autoConsentDeclined, setAutoConsentDeclined] = useState(false);

  const handleSubmit = () => {
    if (autoConsentAccepted || autoConsentDeclined) {
      console.log("Consent recorded:", {
        accepted: autoConsentAccepted,
        declined: autoConsentDeclined,
      });
      // Submit to backend or proceed with workflow
    }
  };

  return (
    <div className="App">
      <header
        style={{
          backgroundColor: "#00b6ee",
          padding: "20px",
          color: "white",
          marginBottom: "20px",
        }}
      >
        <h1>Consent Form Demo</h1>
      </header>

      <div style={{ padding: "20px" }}>
        <h2>Provider Attestation</h2>

        <div style={{ display: "flex", gap: "40px", alignItems: "flex-start" }}>
          {/* Left column - Submit button */}
          <div style={{ flex: "0 0 auto", marginTop: "20px" }}>
            <button
              onClick={handleSubmit}
              style={{
                padding: "12px 24px",
                fontSize: "16px",
                backgroundColor: "#00b6ee",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Submit Attestation
            </button>
          </div>

          {/* Right column - Consent form */}
          <div style={{ flex: "1" }}>
            <DynamicConsentLoader
              attestationConsentFile="AttestationConsent"
              autoConsentAccepted={autoConsentAccepted}
              autoConsentDeclined={autoConsentDeclined}
              setAutoConsentAccepted={setAutoConsentAccepted}
              setAutoConsentDeclined={setAutoConsentDeclined}
              isViewMode={false}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
