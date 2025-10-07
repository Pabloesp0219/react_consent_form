import { Checkbox } from "@mui/material";
import { withStyles } from "@mui/styles";
import { connect } from "react-redux";
import React from "react";

const styles = (theme) => ({
  nevroCheckbox: {
    color: "#00b6ee",
    "&$checked": {
      color: "#00b6ee",
    },
  },
  checked: {},
});

const AttestationConsent = ({ classes, ...props }) => {
  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
      <h2>Attestation Consent Form</h2>
      <label>
        I authorize Nevro's Patient Access Program or its affiliated companies,
        agents or subcontractors to perform any steps necessary to obtain
        coverage for Spinal Cord Stimulation or SI Joint Fusion Therapy,
        including but not limited to insurance verification and case management.
      </label>
      <br />
      <br />
      <ul style={{ paddingLeft: "20px" }}>
        <li>
          I verify that the patient information submitted by myself or
          appropriate staff members will be complete and accurate to the best of
          my knowledge.
        </li>
        <li>
          I understand that Nevro Patient Access Program may need additional
          information for the purposes of coverage.
        </li>
        <li>
          I have reviewed the risks and potential benefits with my patient.
        </li>
        <li>
          I confirm that I have consent from the patient to share information.
        </li>
      </ul>
      <br />
      <br />
      <label>
        <Checkbox
          color="primary"
          classes={{
            root: classes.nevroCheckbox,
            checked: classes.checked,
          }}
          onClick={() => {
            if (!props.isViewMode && props.setAutoConsentAccepted) {
              props.setAutoConsentAccepted(!props.autoConsentAccepted);
              if (props.setAutoConsentDeclined) {
                props.setAutoConsentDeclined(false);
              }
            }
          }}
          checked={props.autoConsentAccepted}
          disabled={props.isViewMode}
        />
        I attest to the above items
      </label>
      <br />
      <br />
      <label>
        <Checkbox
          color="primary"
          classes={{
            root: classes.nevroCheckbox,
            checked: classes.checked,
          }}
          onClick={() => {
            if (!props.isViewMode && props.setAutoConsentDeclined) {
              props.setAutoConsentDeclined(!props.autoConsentDeclined);
              if (props.setAutoConsentAccepted) {
                props.setAutoConsentAccepted(false);
              }
            }
          }}
          checked={props.autoConsentDeclined}
          disabled={props.isViewMode}
        />
        I do NOT attest to the above
      </label>
    </div>
  );
};

export default connect()(withStyles(styles)(AttestationConsent));
