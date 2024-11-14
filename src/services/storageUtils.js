/* eslint-disable no-undef */
// /* eslint-disable no-undef */
// import CryptoJS from 'crypto-js';

// const FE_ENCRYPTION_KEY =
//   process.env.REACT_APP_FE_ENCRYPTION_KEY || 'abcdef';

// export const encryptCredentials = (data) =>
//   CryptoJS.AES.encrypt(data, FE_ENCRYPTION_KEY).toString();

// // export const decryptCredentials = (data) =>
// //   CryptoJS.AES.decrypt(data, FE_ENCRYPTION_KEY).toString(CryptoJS.enc.Utf8)

// export const decryptCredentials = (data) => {
//   try {
//     const decryptedData = CryptoJS.AES.decrypt(data, FE_ENCRYPTION_KEY).toString(CryptoJS.enc.Utf8);
//     if (!decryptedData) throw new Error('Decryption failed');
//     return decryptedData;
//   } catch (error) {
//     console.error('Error decrypting credentials:', error);
//     return '';
//   }
// };

export const getAccessToken = () => {
  if (window.sessionStorage.getItem('access-token')) { return decryptCredentials(window.sessionStorage.getItem('access-token')); }
  return '';
};

export const removeLoginToken = () => {
  window.sessionStorage.removeItem('access-token');
};

// export const addLoginToken = (value) => {
//   window.sessionStorage.setItem('access-token', encryptCredentials(value));
// };
