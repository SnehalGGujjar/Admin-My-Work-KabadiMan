import { useState, useEffect, useRef } from 'react';
import { useQueryClient } from '@tanstack/react-query';

const WS_URL = 'ws://localhost:8000/ws/orders/';

export const useWebSocket = () => {
  const [socket, setSocket] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const queryClient = useQueryClient();
  const reconnectAttempts = useRef(0);
  const maxReconnectAttempts = 5;

  useEffect(() => {
    const connectWebSocket = () => {
      try {
        const ws = new WebSocket(WS_URL);
        
        ws.onopen = () => {
          console.log('[WEBSOCKET] Connected to orders WebSocket');
          setIsConnected(true);
          reconnectAttempts.current = 0;
        };

        ws.onmessage = (event) => {
          try {
            const data = JSON.parse(event.data);
            console.log('[WEBSOCKET] Message received:', data);
            
            // Invalidate relevant queries to trigger refetch
            if (data.type === 'order_created' || data.type === 'order_assigned') {
              queryClient.invalidateQueries({ queryKey: ['orders'] });
              queryClient.invalidateQueries({ queryKey: ['orders', 'pending'] });
              queryClient.invalidateQueries({ queryKey: ['kpi'] });
            }
            
            if (data.type === 'order_assigned') {
              // Show notification for order assignment
              if (window.Notification && Notification.permission === 'granted') {
                new Notification('New Order Assigned', {
                  body: `Order #${data.order_id} has been assigned to ${data.partner_name}`,
                  icon: '/favicon.ico'
                });
              }
            }
          } catch (error) {
            console.error('[WEBSOCKET] Error parsing message:', error);
          }
        };

        ws.onclose = () => {
          console.log('[WEBSOCKET] Disconnected');
          setIsConnected(false);
          
          // Attempt to reconnect
          if (reconnectAttempts.current < maxReconnectAttempts) {
            reconnectAttempts.current++;
            console.log(`[WEBSOCKET] Reconnecting... Attempt ${reconnectAttempts.current}`);
            setTimeout(connectWebSocket, 2000 * reconnectAttempts.current);
          }
        };

        ws.onerror = (error) => {
          console.error('[WEBSOCKET] Error:', error);
          setIsConnected(false);
        };

        setSocket(ws);
      } catch (error) {
        console.error('[WEBSOCKET] Connection error:', error);
      }
    };

    connectWebSocket();

    // Request notification permission
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }

    return () => {
      if (socket) {
        socket.close();
      }
    };
  }, [queryClient]);

  const sendMessage = (message) => {
    if (socket && socket.readyState === WebSocket.OPEN) {
      socket.send(JSON.stringify(message));
    }
  };

  return { socket, isConnected, sendMessage };
};
