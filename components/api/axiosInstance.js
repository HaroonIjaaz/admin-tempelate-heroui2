// Updated axiosInstance.js - Simple version
import axios from 'axios';
import Cookies from 'js-cookie';
import { decryptData } from './encrypted';

export const axiosInstance = axios.create({
  // baseURL: 'http://localhost:8000/api/',

  // baseURL: 'https://kostkord.vercel.app/api/',
  baseURL: 'https://kostkord-production.up.railway.app/api/',
});

axiosInstance.interceptors.request.use(
  (config) => {
    let token;
    const cookieToken = Cookies.get('token-kostkord-admin');
    if (cookieToken) {
      token = decryptData(cookieToken);
    } else {
      token = localStorage.getItem('token-kostkord-admin');
    }

    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);
