import React from 'react'

const DynamicConsentLoader = ({ ...props }) => {
const renderComponent = () => {
switch (props.attestationConsentFile) {
case 'AttestationConsent':
case null:
case undefined:
default:
return (
<AttestationConsent
                        autoConsentAccepted={dialogUser.autoConsent}
                        autoConsentDeclined={!dialogUser.autoConsent}
                        isViewMode={true}
                    />
);
}
};

    return (
        <div>
            {renderComponent()}
        </div>
    );

}

export default DynamicConsentLoader
i have made the component like this.
Now, can you provide the the way to render this
this is the component which will be loaded with above dyanmicconsentloader:
import { Checkbox } from '@material-ui/core';
import { withStyles } from '@material-ui/styles';
import { connect } from 'react-redux';
import React from 'react'

const styles = (theme) => ({
cardRoot: {
width: '100%',
padding: 0,
overflow: 'hidden',
position: 'relative',
borderRadius: 10,
boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
[theme.breakpoints.up('sm')]: {
padding: 0,
maxWidth: '100%',
},
[theme.breakpoints.up('md')]: {
maxWidth: '100%',
padding: 0,
fontSize: '1.3rem !important',
},
[theme.breakpoints.up('lg')]: {
maxWidth: '60%',
paddingLeft: 0,
paddingRight: 0,
},
},

    questionArea: {
        overflowY: 'auto',
        padding: 10,
        [theme.breakpoints.up('md')]: {
            padding: 20,
        },
        [theme.breakpoints.up('lg')]: {
            paddingRight: 30,
        },
    },

    nevroCheckbox: {
        color: '#00b6ee',
        '&$checked': {
            color: '#00b6ee',
        },
    },

    checked: {},

    nevroButton: {
        backgroundColor: '#00b6ee',
        color: 'white',
        '&:hover': {
            backgroundColor: 'white !important',
            border: 'solid 1px #00b6ee !important',
            color: '#00b6ee !important',
        },
    },

});

const AttestationConsent = ({ ...props }) => {
const { classes } = props;

    return (
        <div>
            <>
                <label>
                    I authorize Nevro’s Patient Access Program or its
                    affiliated companies, agents or subcontractors to
                    perform any steps necessary to obtain coverage for
                    Spinal Cord Stimulation or SI Joint Fusion Therapy,
                    including but not limited to insurance verification and
                    case management. The Patient Access Program assists
                    patients with precertification and prior authorization
                    for third-party payers based upon coverage guidelines
                    provided by the payer and patient information provided
                    by the healthcare provider. Third-party reimbursement is
                    based upon many different factors and the Patient Access
                    Program makes no representation or guarantee that any
                    payment will be made.
                </label>
                <br />
                <br />
                <ul style={{ paddingLeft: '20px' }}>
                    <li>
                        I verify that the patient information submitted by
                        myself or appropriate staff members will be complete
                        and accurate to the best of my knowledge and that I
                        have prescribed the appropriate therapy based on my
                        professional judgment of medical necessity.
                    </li>
                    <li>
                        I understand that Nevro Patient Access Program or its
                        affiliated companies, agents or subcontractors may
                        need additional information for the purposes of
                        coverage.
                    </li>
                    <li>
                        I have reviewed the risks and potential benefits of
                        the Nevro spinal cord stimulation system with my
                        patient and they have verbalized understanding and
                        desire to proceed with implantation of the Nevro
                        system
                    </li>
                    <li>
                        I confirm that I have consent or authorization from
                        the patient to share the information in this form with
                        Nevro for the purposes described above.
                    </li>
                </ul>
                <br />
                <br />
                <label>
                    <Checkbox
                        color='primary'
                        classes={{
                            root: classes.nevroCheckbox,
                            checked: classes.checked,
                        }}
                        onClick={() => {
                            if (!props.isViewMode) {
                                props.setAutoConsentAccepted(!props.autoConsentAccepted);
                                props.setAutoConsentDeclined(false);
                            }
                        }}
                        checked={props.autoConsentAccepted}
                        disabled={props.isViewMode}
                    />
                    I attest to the above items, and by doing so, authorize
                    appropriate staff members to submit clinical information
                    (e.g. ICD-10 Diagnosis and CPT Code) and documentation
                    consistent with the patient’s medical record.
                </label>
                <br />
                <br />
                <label>
                    <Checkbox
                        color='primary'
                        classes={{
                            root: classes.nevroCheckbox,
                            checked: classes.checked,
                        }}
                        onClick={() => {
                            if (!props.isViewMode) {
                                props.setAutoConsentDeclined(!props.autoConsentDeclined);
                                props.setAutoConsentAccepted(false);
                            }
                        }}
                        checked={props.autoConsentDeclined}
                        disabled={props.isViewMode}
                    />
                    I do NOT attest to the above, and will confirm all
                    patient clinical information (e.g. ICD-10 Diagnosis and
                    CPT Code) and documentation prior to submission to the
                    Nevro Patient Access Program.
                </label>
            </>
        </div>
    )

}

export default connect()(withStyles(styles)(AttestationConsent));
now how to invoke the dynamiccomponentloader from the parent :
Current implementation:
<AttestationConsent
                      autoConsentAccepted={autoConsentAccepted}
                      autoConsentDeclined={autoConsentDeclined}
                      setAutoConsentAccepted={setAutoConsentAccepted}
                      setAutoConsentDeclined={setAutoConsentDeclined}
                      isViewMode={false}
                    />
