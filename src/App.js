import React, { useState } from "react";
import DynamicConsentLoader from "./components/DynamicConsentLoader";
import "./App.css";

const App = () => {
  const [autoConsentAccepted, setAutoConsentAccepted] = useState(false);
  const [autoConsentDeclined, setAutoConsentDeclined] = useState(false);

  const handleSubmit = () => {
    // Show alert with checkbox states
    alert(
      `Checkbox States:\nAccepted: ${autoConsentAccepted}\nDeclined: ${autoConsentDeclined}`
    );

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
          padding: "15px 20px",
          color: "white",
          marginBottom: "15px",
        }}
      >
        <h1 style={{ margin: "0", fontSize: "28px" }}>Consent Form Demo</h1>
      </header>

      <div style={{ padding: "0 20px" }}>
        <h2 style={{ marginBottom: "15px", fontSize: "22px" }}>
          Provider Attestation
        </h2>

        {/* Centered container for form content */}
        <div
          style={{
            maxWidth: "800px",
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
          }}
        >
          {/* Consent form */}
          <div
            style={{
              width: "100%",
              fontSize: "15px",
              lineHeight: "1.5",
              marginBottom: "15px",
            }}
          >
            <DynamicConsentLoader
              attestationConsentFile="AttestationConsent"
              autoConsentAccepted={autoConsentAccepted}
              autoConsentDeclined={autoConsentDeclined}
              setAutoConsentAccepted={setAutoConsentAccepted}
              setAutoConsentDeclined={setAutoConsentDeclined}
              isViewMode={false}
            />
          </div>

          {/* Submit button aligned with form content */}
          <button
            onClick={handleSubmit}
            style={{
              padding: "10px 20px",
              fontSize: "15px",
              backgroundColor: "#00b6ee",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
              marginTop: "10px",
              marginLeft: "10px",
            }}
          >
            Submit Attestation
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
