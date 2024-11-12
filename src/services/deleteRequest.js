import { deleteRequest } from './axios';
const API_URL = `${process.env.REACT_APP_BASE_URL}/api/v1`;

export const removeFav = (data) =>
  deleteRequest(`${API_URL}/casino/favorite`, data);
