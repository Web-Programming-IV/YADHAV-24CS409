import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { createSocketClient } from '../services/socket.js';
import { useAuth } from './AuthContext.jsx';

const SocketContext = createContext(null);

function playNotificationBeep() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = 660;
    gain.gain.value = 0.08;
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.16);
  } catch {
    // Browser autoplay policies may block audio until user interaction
  }
}

export function SocketProvider({ children }) {
  const { user, isAdmin } = useAuth();
  const socketRef = useRef(null);
  const [connected, setConnected] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [toast, setToast] = useState(null);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const dismissToast = useCallback(() => setToast(null), []);
  const clearNotifications = useCallback(() => setNotifications([]), []);

  useEffect(() => {
    if (!user) {
      if (socketRef.current) {
        socketRef.current.disconnect();
        socketRef.current = null;
      }
      setConnected(false);
      return;
    }

    const socket = createSocketClient();
    socketRef.current = socket;

    const handleConnect = () => setConnected(true);
    const handleDisconnect = () => setConnected(false);
    const handleNotification = (payload) => {
      setNotifications((prev) => [payload, ...prev].slice(0, 25));
      setToast(payload);
      if (isAdmin && payload.type === 'new-order' && soundEnabled) {
        playNotificationBeep();
      }
      setTimeout(() => {
        setToast((current) => (current?.id === payload.id ? null : current));
      }, 4500);
    };

    socket.on('connect', handleConnect);
    socket.on('disconnect', handleDisconnect);
    socket.on('order-notification', handleNotification);
    socket.connect();

    return () => {
      socket.off('connect', handleConnect);
      socket.off('disconnect', handleDisconnect);
      socket.off('order-notification', handleNotification);
      socket.disconnect();
      socketRef.current = null;
    };
  }, [user, isAdmin, soundEnabled]);

  const joinOrderRoom = useCallback((orderId) => {
    if (socketRef.current && orderId) {
      socketRef.current.emit('join-order-room', orderId);
    }
  }, []);

  return (
    <SocketContext.Provider
      value={{
        socket: socketRef.current,
        connected,
        notifications,
        unreadCount: notifications.length,
        toast,
        dismissToast,
        clearNotifications,
        joinOrderRoom,
        soundEnabled,
        setSoundEnabled,
      }}
    >
      {children}
    </SocketContext.Provider>
  );
}

export const useSocket = () => useContext(SocketContext);
