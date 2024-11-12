import { putRequest } from './axios';
const API_URL = `${process.env.REACT_APP_BASE_URL}/api/v1`;

export const updateUser = (data) =>
  putRequest(`${API_URL}/user/update-user`, data);


export const cancelBonus = (data) =>
  putRequest(`${API_URL}/user/cancel-bonus`, data);
