/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
import { io } from 'socket.io-client';
import React, { createContext, useContext, useEffect, useState, useRef } from 'react';
import Cookies from 'js-cookie';
import { useDispatch, useSelector } from 'react-redux';
import { decryptData } from '../components/api/encrypted';
import ApiFunction from '../components/api/apiFuntions'; // User details lene ke liye
import { axiosInstance } from '../components/api/axiosInstance';

const SocketContext = createContext();
export const useSocket = () => useContext(SocketContext);

export const SocketProvider = ({ children }) => {
  const dispatch = useDispatch();
  const [socket, setSocket] = useState(null);
  const socketRef = useRef(null);
  const [token, setToken] = useState(null);
  const { userData } = ApiFunction(); // Yahan se userData._id mil raha hai

  const getToken = () => {
    const cookieToken = Cookies.get('token-kostkord-admin');
    return cookieToken ? decryptData(cookieToken) : null;
  };

  useEffect(() => {
    setToken(getToken());
  }, []);

  useEffect(() => {
    if (token && userData?._id) {
      console.log(
        '🔌 [Socket] Initializing connection to:',
        axiosInstance.defaults.baseURL?.replace('/api/', '')
      );

      const BASE_URL = axiosInstance.defaults.baseURL?.replace('/api/', '');

      const config = {
        path: '/ws',
        transports: ['websocket'],
        auth: { token },
      };

      try {
        const newSocket = io(BASE_URL, config);

        newSocket.on('connect', () => {
          console.log('✅ [Socket] Connected:', newSocket.id);
          newSocket.emit('join', userData._id);
          setSocket(newSocket);
        });

        newSocket.on('connect_error', (error) => {
          console.error('❌ [Socket] Connection Error:', error.message);
        });

        newSocket.on('disconnect', (reason) => {
          console.warn('⚠️ [Socket] Disconnected. Reason:', reason);
        });

        socketRef.current = newSocket;

        return () => {
          console.log('🔌 [Socket] Disconnecting and cleaning up...');
          newSocket.off('new_notification');
          newSocket.off('new_message');
          newSocket.off('messages_read');
          newSocket.disconnect();
          setSocket(null);
        };
      } catch (err) {
        console.error('❌ [Socket] Initialization failed:', err);
      }
    } else {
      if (!token) console.log('⏳ [Socket] Connection pending: Token is missing from cookies');
      if (!userData?._id)
        console.log('⏳ [Socket] Connection pending: userData._id is missing', userData);
    }
  }, [token, userData?._id]);

  return <SocketContext.Provider value={socket}>{children}</SocketContext.Provider>;
};
