import React from "react";
// Import the component you're dynamically loading
import AttestationConsent from "./AttestationConsent";

const DynamicConsentLoader = ({ attestationConsentFile, ...otherProps }) => {
  const renderComponent = () => {
    switch (attestationConsentFile) {
      case "AttestationConsent":
      case null:
      case undefined:
      default:
        // Forward all props except attestationConsentFile to the child
        return <AttestationConsent {...otherProps} />;
    }
  };

  return <div>{renderComponent()}</div>;
};

export default DynamicConsentLoader;
