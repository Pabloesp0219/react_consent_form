To invoke the `DynamicConsentLoader` from your parent component, you need to do two things:

1.  **Fix the `DynamicConsentLoader`:** The code you provided for the loader has some issues (it references an undefined `dialogUser` variable and hardcodes `isViewMode={true}`, which contradicts your current implementation that allows editing). It needs to be updated to correctly pass the props down from the parent.
2.  **Update the Parent:** Replace the `AttestationConsent` instance with `DynamicConsentLoader` and pass all necessary props to it.

Here is the step-by-step solution.

### Step 1: Fix the `DynamicConsentLoader.js`

We need to modify this component so it accepts the props intended for `AttestationConsent` and passes them through using the object spread syntax (`...`).

Ensure you import `AttestationConsent` into this file.

```javascript
import React from "react";
// IMPORTANT: Import the component you want to load.
// Adjust the path based on your project structure.
import AttestationConsent from "./AttestationConsent";

// Destructure 'attestationConsentFile' for the switch logic,
// gather the rest of the props into 'childProps'.
const DynamicConsentLoader = ({ attestationConsentFile, ...childProps }) => {
  const renderComponent = () => {
    switch (attestationConsentFile) {
      case "AttestationConsent":
      case null:
      case undefined:
      default:
        // REPLACED: specific 'dialogUser' and hardcoded 'isViewMode'
        // WITH: {...childProps} to pass everything down from the parent exactly as is.
        return <AttestationConsent {...childProps} />;
      // You can add other cases here in the future
      // case 'AnotherConsentForm':
      //    return <AnotherForm {...childProps} />;
    }
  };

  return <div>{renderComponent()}</div>;
};

export default DynamicConsentLoader;
```

### Step 2: Invoke it from the Parent

Now, in your parent component, import the `DynamicConsentLoader` and replace your current implementation.

**Imports in Parent:**

```javascript
// Remove or comment out the direct import of AttestationConsent
// import AttestationConsent from './path/to/AttestationConsent';

// Add import for the loader
import DynamicConsentLoader from "./path/to/DynamicConsentLoader";
```

**Render in Parent:**

Replace your current implementation with the loader. You pass the exact same props you were passing before. The `DynamicConsentLoader` will receive them and spread them onto the `AttestationConsent` component.

```jsx
{
  /* Current implementation (REPLACE THIS) */
}
{
  /*
<AttestationConsent
    autoConsentAccepted={autoConsentAccepted}
    autoConsentDeclined={autoConsentDeclined}
    setAutoConsentAccepted={setAutoConsentAccepted}
    setAutoConsentDeclined={setAutoConsentDeclined}
    isViewMode={false}
/>
*/
}

{
  /* New implementation using the Loader */
}
<DynamicConsentLoader
  // Optional: Determine which component to load (falls back to default if omitted)
  attestationConsentFile="AttestationConsent"
  // Pass all the props needed by the child component
  autoConsentAccepted={autoConsentAccepted}
  autoConsentDeclined={autoConsentDeclined}
  setAutoConsentAccepted={setAutoConsentAccepted}
  setAutoConsentDeclined={setAutoConsentDeclined}
  isViewMode={false}
/>;
```

### Why this works

1.  The Parent passes all state (`autoConsentAccepted`, etc.) and setters (`setAutoConsentAccepted`, etc.) to `DynamicConsentLoader`.
2.  `DynamicConsentLoader` extracts `attestationConsentFile` to decide what to render.
3.  It collects the remaining props (the state and setters) into `...childProps`.
4.  In the `default` switch case, it renders `<AttestationConsent {...childProps} />`.
5.  `AttestationConsent` receives the props exactly as if the parent had rendered it directly, preserving your interactivity and styling.
