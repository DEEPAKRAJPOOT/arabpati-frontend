import { postRequest } from './axios';
const API_URL = `${process.env.NEXT_PUBLIC_BASE_URL}/api/v1`;

export const UserAuthSession = (data) =>
  postRequest(`${API_URL}/user/auth`, data);

export const addFav = (data) =>
  postRequest(`${API_URL}/casino/favorite`, data);
export const setUserDefaultCurrency = (data) =>
  postRequest(`${API_URL}/user/set-default`, data);

export const claimYourBonus = (data) =>
  postRequest(`${API_URL}/user/avail-bonus`, data);
export const DepositPayment = (data) =>
  postRequest(`${API_URL}/payment/create-payment`, data);
export const WithdrawPayment = (data) =>
  postRequest(`${API_URL}/user/withdraw-request`, data);


export const userSignUp = (data) =>
  postRequest(`${API_URL}/user/sign-up`, data);


export const userLogin = (data) =>
  postRequest(`${API_URL}/user/login`, data);

export const awailFaucet=(payload)=>
  postRequest(`${API_URL}/faucet`,payload);

export const createTicket=(payload)=>
  postRequest(`${API_URL}/ticket`,payload);

export const createTicketMessage=(payload)=>
  postRequest(`${API_URL}/ticket/message`,payload);