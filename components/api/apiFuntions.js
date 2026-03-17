import { axiosInstance } from './axiosInstance';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';
import { decryptData } from './encrypted';
import { toast } from 'sonner';

const ApiFunction = () => {
  const router = useRouter();

  const handleUserLogout = () => {
    Cookies.remove('token-kostkord-admin');
    Cookies.remove('userData-kostkord-admin');
    localStorage.clear();
    toast.error('Your session has been expired. Please login again.');
    router.push('/auth/login');
  };

  const getToken = () => {
    const token = Cookies.get('token-kostkord-admin');
    return token ? decryptData(token) : null;
  };

  const getHeaders = (isMultipart = false) => {
    const token = getToken();
    const headers = {
      'Content-Type': isMultipart ? 'multipart/form-data' : 'application/json',
    };
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    return headers;
  };

  // GET request
  const get = async (endpoint) => {
    const apiResponse = axiosInstance
      .get(endpoint, { headers: getHeaders() })
      .then((response) => response?.data)
      .catch((error) => {
        console.error('Error in GET request:', error);
        if (error?.response?.status === 401) {
          handleUserLogout();
        }
        throw error;
      });
    return apiResponse;
  };
  //POST request
  const post = async (endpoint, apiData) => {
    const apiResponse = axiosInstance
      .post(endpoint, apiData, { headers: getHeaders() })
      .then((response) => response?.data)
      .catch((error) => {
        console.error('Error in GET request:', error);
        if (error?.response?.status === 401) {
          handleUserLogout();
        }
        throw error;
      });
    return apiResponse;
  };
  //PUT request
  const put = async (endpoint, apiData) => {
    const apiResponse = axiosInstance
      .put(endpoint, apiData, { headers: getHeaders() })
      .then((response) => response?.data)
      .catch((error) => {
        console.error('Error in GET request:', error);
        if (error?.response?.status === 401) {
          handleUserLogout();
        }
        throw error;
      });
    return apiResponse;
  };
  //DELETE request
  const deleteData = async (endpoint) => {
    const apiResponse = axiosInstance
      .delete(endpoint, { headers: getHeaders() })
      .then((response) => response?.data)
      .catch((error) => {
        console.error('Error in GET request:', error);
        if (error?.response?.status === 401) {
          handleUserLogout();
        }
        throw error;
      });
    return apiResponse;
  };

  const getUserData = () => {
    const userData = Cookies.get('userData-kostkord-admin');
    return userData ? decryptData(userData) : null;
  };

  return {
    get,
    post,
    put,
    deleteData,

    token: getToken(),
    userData: getUserData(),
  };
};
export default ApiFunction;
