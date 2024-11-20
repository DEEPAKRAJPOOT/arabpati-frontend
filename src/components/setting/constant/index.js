export const TAB_CONTROLS = [
    { label: 'Profile', value: 'profile' },
    { label: 'Email', value: 'email' },
    // { label: 'Two Factor', value: 'twoFactor' },
    { label: 'Password', value: 'password' },
    { label: 'Avatar', value: 'avatar' },
    // { label: 'Preferences', value: 'preferences' },
    // { label: 'Ignored Users', value: 'ignoredUsers' },
    { label: 'Verify', value: 'verify' },
    { label: 'Bonus Drop', value: 'bonusDrop' },
    { label: 'Responsible Gambling', value: 'responsibleGambling' },
];

export const BASIC_INFO_FORM_CONTROLS = [
    {
        name: 'firstName',
        label: 'First Name',
        type: 'input',
        placeholder: 'First Name',
        required: 'This field is required',
        width: '300px',
    },
    {
        name: 'lastName',
        label: 'Last name',
        type: 'input',
        placeholder: 'Last name',
        required: 'This field is required',
        width: '300px',
    },
    {
        name: 'dateBirth',
        label: 'Date of Birth',
        type: 'date',
        placeholder: 'Date of Birth',
        required: 'This field is required',
        width: '400px',

    },
    {
        name: 'country',
        label: 'Country',
        type: 'select',
        placeholder: 'Country',
        required: 'This field is required',
        width: '300px',
        options: [{ label: '1', value: 1 }]
    },
    {
        name: 'stateProvince',
        label: 'State/Province',
        type: 'input',
        placeholder: 'State/Province',
        required: 'This field is required',
        width: '300px',
    },
];