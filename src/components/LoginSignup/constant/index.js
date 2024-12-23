
export const SIGNIN = [
    {
        name: 'username',
        label: 'Username',
        type: 'input',
        placeholder: 'Username',
        required: 'Please enter a username',
        // pattern: {
        //     value: /^[a-zA-Z0-9_]{5,}$/,
        //     message: 'Username must be at least 5 characters long'
        // }
    },
    {
        name: 'password',
        label: 'Password',
        type: 'input',
        placeholder: 'Password',
        required: 'Please enter a password',
        pattern: {
            value: /^(?=.*[A-Za-z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{6,}$/,
            message: '6+ chars, Big letter, & a special (!@#$%^&*).'
        }
    },
    {
        name: 'isAge',
        label: 'I am at least 18 years old and not a resident of the restricted states. ',
        type: 'checkbox',
        placeholder: 'Password',
        required: 'Your consent is compulsory.'
    },
    {
        name: 'terms',
        label: 'I accept the ArabpatiTerms of Use  and Privacy Policy',
        type: 'checkbox',
        required: 'Your consent is compulsory.'
    }
];

export const SIGNUP = [
    {
        name: 'username',
        label: 'Username',
        type: 'input',
        placeholder: 'Username',
        required: 'Please enter a username',
        // pattern: {
        //     value: /^[a-zA-Z0-9_]{5,}$/,
        //     message: 'Username must be at least 5 characters long'
        // }
    },
    {
        name: 'password',
        label: 'Password',
        type: 'input',
        placeholder: 'Password',
        required: 'Please enter a password',
        pattern: {
            value: /^(?=.*[A-Za-z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{6,}$/,
            message: '6+ chars, Big letter, & a special (!@#$%^&*).'
        }
    },
];