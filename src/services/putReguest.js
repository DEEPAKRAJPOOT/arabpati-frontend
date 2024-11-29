import { putRequest } from './axios';
const API_URL = `${process.env.NEXT_PUBLIC_BASE_URL}/api/v1`;

export const updateUser = (data) =>
  putRequest(`${API_URL}/user/update-user`, data, {
    'Content-Type': 'multipart/form-data',
  });


export const cancelBonus = (data) =>
  putRequest(`${API_URL}/user/cancel-bonus`, data);

export const verifyOtp = (data) =>
  putRequest(`${API_URL}/user/verify-otp`, data);
