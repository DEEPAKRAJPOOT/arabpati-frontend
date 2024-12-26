'use client';
import { getRequest } from './axios';

const API_URL = `${process.env.NEXT_PUBLIC_BASE_URL}/api/v1`;

export const getAllGames = (payload) =>
  getRequest(`${API_URL}/casino/all-games`, payload);

export const gamesByCategory = (payload) =>
  getRequest(`${API_URL}/casino/games`, payload);

export const getProviderList = (payload) =>
  getRequest(`${API_URL}/casino/game-provider`, payload);

export const getCategoryList = (payload) =>
  getRequest(`${API_URL}/casino/game-category`, payload);

export const getFavGameList = (payload) =>
  getRequest(`${API_URL}/casino/favorite`, payload);

export const getCmsPageList = (payload) =>
  getRequest(`${API_URL}/get-cms-info`, payload);
export const getCmsPageDetail = (payload) =>
  getRequest(`${API_URL}/cms-page`, payload);

export const getBannersService = (payload) =>
  getRequest(`${API_URL}/banners`, payload);

export const getAllTransaction = (payload) =>
  getRequest(`${API_URL}/user/transactions`, payload);
export const getAllCasinoTransaction = (payload) =>
  getRequest(`${API_URL}/casino/transactions`, payload);

export const getBonusService = (payload) =>
  getRequest(`${API_URL}/user/get-all-bonus`, payload);
export const getBonusHistoryService = (payload) =>
  getRequest(`${API_URL}/user/user-bonus`, payload);
export const getGamePlay = (payload) =>
  getRequest(`${API_URL}/casino/play-game`, payload);

export const getUserDetails = (payload) =>
  getRequest(`${API_URL}/user`, payload);

export const getAllPackage = (payload) =>
  getRequest(`${API_URL}/package`, payload);

export const getOtp = (payload) =>
  getRequest(`${API_URL}/user/get-otp`, payload);

export const getAllWithdarwTransaction = (payload) =>
  getRequest(`${API_URL}/user/withdraw-request`, payload);

export const getFaucetService = (payload) =>
  getRequest(`${API_URL}/faucet`, payload);

export const getTickets = (payload) =>
  getRequest(`${API_URL}/ticket`, payload);

export const getTicketsMessage = (payload) =>
  getRequest(`${API_URL}/ticket/message`, payload);

export const getVipService = (payload) =>
  getRequest(`${API_URL}/vip-tier/`, payload);

