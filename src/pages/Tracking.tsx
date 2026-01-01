import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import Layout from '../components/Layout';
import { useWebSocket } from '../hooks/useWebSocket';
import type { DeliveryLocation } from '../types';

// Fix for default marker icons in React-Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// Custom driver icon
const driverIcon = new L.Icon({
  iconUrl: 'data:image/svg+xml;base64,' + btoa(`
    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40">
      <circle cx="20" cy="20" r="18" fill="#3b82f6" stroke="#fff" stroke-width="3"/>
      <text x="20" y="26" text-anchor="middle" fill="white" font-size="20">🚗</text>
    </svg>
  `),
  iconSize: [40, 40],
  iconAnchor: [20, 20],
  popupAnchor: [0, -20],
});

// Component to recenter map when deliveries change
const MapController = ({ deliveries }: { deliveries: DeliveryLocation[] }) => {
  const map = useMap();

  useEffect(() => {
    if (deliveries.length > 0) {
      const bounds = L.latLngBounds(
        deliveries.map((d) => [d.location.lat, d.location.lng] as [number, number])
      );
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [deliveries, map]);

  return null;
};

const Tracking = () => {
  const { deliveries, isConnected } = useWebSocket();
  const [selectedDelivery, setSelectedDelivery] = useState<DeliveryLocation | null>(null);

  // Default center on Nairobi
  const defaultCenter: [number, number] = [-1.2921, 36.8219];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'in_transit':
        return 'bg-blue-100 text-blue-800';
      case 'assigned':
        return 'bg-yellow-100 text-yellow-800';
      case 'delivered':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Layout>
      <div className="h-full flex flex-col">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-3xl font-bold text-gray-900">Live Delivery Tracking</h1>
          <div className="flex items-center space-x-2">
            <span
              className={`w-3 h-3 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`}
            ></span>
            <span className="text-sm text-gray-600">
              {isConnected ? 'Connected' : 'Disconnected'}
            </span>
          </div>
        </div>

        <div className="flex-1 grid grid-cols-1 lg:grid-cols-4 gap-4">
          {/* Map */}
          <div className="lg:col-span-3 bg-white rounded-lg shadow overflow-hidden" style={{ minHeight: '500px' }}>
            <MapContainer
              center={defaultCenter}
              zoom={12}
              style={{ height: '100%', width: '100%' }}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <MapController deliveries={deliveries} />

              {deliveries.map((delivery) => (
                <Marker
                  key={delivery.deliveryId}
                  position={[delivery.location.lat, delivery.location.lng]}
                  icon={driverIcon}
                  eventHandlers={{
                    click: () => setSelectedDelivery(delivery),
                  }}
                >
                  <Popup>
                    <div className="p-2">
                      <h3 className="font-semibold">{delivery.driverName}</h3>
                      <p className="text-sm text-gray-600">Order: #{delivery.orderId}</p>
                      <p className="text-sm text-gray-600">Status: {delivery.status}</p>
                      <p className="text-xs text-gray-400">
                        Last update: {new Date(delivery.timestamp).toLocaleTimeString()}
                      </p>
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>

          {/* Delivery List */}
          <div className="bg-white rounded-lg shadow p-4 overflow-y-auto" style={{ maxHeight: '600px' }}>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Active Deliveries</h2>

            {deliveries.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <p>No active deliveries</p>
                <p className="text-sm mt-2">Deliveries will appear here when drivers are on route</p>
              </div>
            ) : (
              <div className="space-y-3">
                {deliveries.map((delivery) => (
                  <div
                    key={delivery.deliveryId}
                    onClick={() => setSelectedDelivery(delivery)}
                    className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                      selectedDelivery?.deliveryId === delivery.deliveryId
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-gray-900">{delivery.driverName}</span>
                      <span
                        className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(
                          delivery.status
                        )}`}
                      >
                        {delivery.status.replace('_', ' ')}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">Order #{delivery.orderId}</p>
                    <p className="text-xs text-gray-400 mt-1">
                      Updated: {new Date(delivery.timestamp).toLocaleTimeString()}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Selected Delivery Details */}
        {selectedDelivery && (
          <div className="mt-4 bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900">Delivery Details</h2>
              <button
                onClick={() => setSelectedDelivery(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                Close
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <p className="text-sm text-gray-500">Driver</p>
                <p className="font-medium">{selectedDelivery.driverName}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Order ID</p>
                <p className="font-medium">#{selectedDelivery.orderId}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Status</p>
                <span
                  className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(
                    selectedDelivery.status
                  )}`}
                >
                  {selectedDelivery.status.replace('_', ' ')}
                </span>
              </div>
              <div>
                <p className="text-sm text-gray-500">Current Location</p>
                <p className="font-medium">
                  {selectedDelivery.location.lat.toFixed(6)}, {selectedDelivery.location.lng.toFixed(6)}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Tracking;
