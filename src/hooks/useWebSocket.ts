import { useEffect, useRef, useState } from 'react';
import type { DeliveryLocation } from '../types';

const WS_URL = 'ws://192.168.0.71:8000/ws/deliveries';

export const useWebSocket = () => {
  const [deliveries, setDeliveries] = useState<DeliveryLocation[]>([]);
  const [isConnected, setIsConnected] = useState(false);
  const wsRef = useRef<WebSocket | null>(null);
  const reconnectTimeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const connect = () => {
    try {
      const token = localStorage.getItem('token');
      const ws = new WebSocket(`${WS_URL}?token=${token}`);

      ws.onopen = () => {
        console.log('WebSocket connected');
        setIsConnected(true);
      };

      ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);

          if (data.type === 'delivery_update') {
            setDeliveries((prev) => {
              const index = prev.findIndex((d) => d.deliveryId === data.delivery.deliveryId);
              if (index !== -1) {
                const updated = [...prev];
                updated[index] = data.delivery;
                return updated;
              }
              return [...prev, data.delivery];
            });
          } else if (data.type === 'initial_deliveries') {
            setDeliveries(data.deliveries || []);
          }
        } catch (error) {
          console.error('Error parsing WebSocket message:', error);
        }
      };

      ws.onerror = (error) => {
        console.error('WebSocket error:', error);
      };

      ws.onclose = () => {
        console.log('WebSocket disconnected');
        setIsConnected(false);

        // Attempt to reconnect after 5 seconds
        reconnectTimeoutRef.current = setTimeout(() => {
          console.log('Attempting to reconnect...');
          connect();
        }, 5000);
      };

      wsRef.current = ws;
    } catch (error) {
      console.error('Error connecting to WebSocket:', error);
    }
  };

  useEffect(() => {
    connect();

    return () => {
      if (reconnectTimeoutRef.current !== undefined) {
        clearTimeout(reconnectTimeoutRef.current);
      }
      if (wsRef.current) {
        wsRef.current.close();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { deliveries, isConnected };
};
