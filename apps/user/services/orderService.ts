
//  const BASE_URL = "http://192.168.29.174:8000";

//  export const orderService = {

//   async createOrder(orderData: any) {
//     try {
//       const response = await fetch(`${BASE_URL}/api/orders/create/`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           customer_name: "Soumya",
//           phone: "9999999999", 
//           ...orderData
//         }),
//       });

//       const data = await response.json();

//       console.log("ORDER CREATED:", data);

//       return {
//         id: data.order_id,
//         ...orderData,
//       };

//     } catch (error) {
//       console.error("ERROR:", error);
//     }
//   }

// };



import { apiClient } from './apiClient';

export interface Order {
  id: string | number;
  order_id?: string | number;
  date: string;
  timeSlot?: string;
  time_slot?: string;
  status: string;
  scrapTypes?: string[];
  scrap_types?: string[];
  feedback?: { rating: number; comment?: string } | any;
  [key: string]: any;
}

export interface TrackingData {
  order_id: number;
  status: string;
  user_latitude: number | null;
  user_longitude: number | null;
  partner_latitude: number | null;
  partner_longitude: number | null;
}

export interface AddressData {
  id: number;
  address: string;
  city: string;
  landmark: string | null;
  pincode: string | null;
  latitude: number | null;
  longitude: number | null;
  is_default: boolean;
}

export const orderService = {

  async createOrder(orderData: any) {
    try {
      const formData = new FormData();

      // ✅ REQUIRED FIELDS
      formData.append("customer_name", orderData.customer_name);
      formData.append("phone", orderData.phone);

      // ✅ SCRAP ITEMS (JSONField)
      if (orderData.scrap_items) {
        formData.append("scrap_items", JSON.stringify(orderData.scrap_items));
      } else if (orderData.scrap_types) {
        formData.append("scrap_types", JSON.stringify(orderData.scrap_types));
      }

      // ✅ DESCRIPTION
      if (orderData.description) {
        formData.append("description", orderData.description);
      }

      // ✅ DATE
      if (orderData.pickup_date) {
        formData.append("pickup_date", orderData.pickup_date);
      }

      // ✅ TIME SLOT
      if (orderData.time_slot) {
        formData.append("time_slot", orderData.time_slot);
      }

      // ✅ ADDRESS & LOCATION
      if (orderData.latitude !== undefined && orderData.longitude !== undefined) {
        formData.append("latitude", orderData.latitude.toString());
        formData.append("longitude", orderData.longitude.toString());
      }
      if (orderData.flat_no) formData.append("flat_no", orderData.flat_no);
      if (orderData.street) formData.append("street", orderData.street);
      if (orderData.landmark !== undefined) formData.append("landmark", orderData.landmark || "");

      // ✅ IMAGE (React Native format)
      if (orderData.image) {
        formData.append("image", {
          uri: orderData.image,
          name: "photo.jpg",
          type: "image/jpeg",
        } as any);
      }

      const data = await apiClient('/api/orders/create/', {
        method: "POST",
        body: formData,
      });

      return {
        id: data.order_id,
        ...orderData
      };

    } catch (error) {
      console.error("CREATE ORDER ERROR:", error);
      throw error;
    }
  },

  async getOrders() {
    try {
      const data = await apiClient('/api/orders/');
      return data;
    } catch (error) {
      console.error("GET ORDERS ERROR:", error);
      throw error;
    }
  },

  async getOrderById(orderId: string | number): Promise<Order | null> {
    try {
      const data = await apiClient(`/api/orders/${orderId}/`);
      return data;
    } catch (error) {
      console.error("GET ORDER BY ID ERROR:", error);
      return null;
    }
  },

  // ─── Real-Time Tracking ──────────────────────────
  async getTracking(orderId: string | number): Promise<TrackingData | null> {
    try {
      const data = await apiClient(`/api/orders/${orderId}/tracking/`);
      return data;
    } catch (error) {
      console.error("GET TRACKING ERROR:", error);
      return null;
    }
  },

  // ─── Address Management ──────────────────────────
  async getAddresses(): Promise<AddressData[]> {
    try {
      const data = await apiClient('/api/locations/addresses/');
      return data || [];
    } catch (error) {
      console.error("GET ADDRESSES ERROR:", error);
      return [];
    }
  },

  async getDefaultAddress(): Promise<AddressData | null> {
    try {
      const data = await apiClient('/api/locations/default-address/');
      return data;
    } catch (error) {
      console.error("GET DEFAULT ADDRESS ERROR:", error);
      return null;
    }
  },

  async saveAddress(addressData: {
    flat_no?: string;
    street?: string;
    landmark?: string;
    pincode?: string;
    latitude?: number | null;
    longitude?: number | null;
    city?: string;
  }) {
    try {
      const data = await apiClient('/api/locations/save-address/', {
        method: 'POST',
        body: JSON.stringify(addressData),
      });
      return data;
    } catch (error) {
      console.error("SAVE ADDRESS ERROR:", error);
      throw error;
    }
  },

  async updateAddress(addressId: number, addressData: Record<string, any>) {
    try {
      const data = await apiClient(`/api/locations/addresses/${addressId}/`, {
        method: 'PUT',
        body: JSON.stringify(addressData),
      });
      return data;
    } catch (error) {
      console.error("UPDATE ADDRESS ERROR:", error);
      throw error;
    }
  },

  async updateOrderStatus(orderId: string | number, status: string) {
    try {
      return { success: true, id: orderId, status };
    } catch (error) {
      console.error("UPDATE ORDER STATUS ERROR:", error);
      throw error;
    }
  },

  async addFeedback(orderId: string | number, feedback: { rating: number; comment: string }) {
    try {
      return { success: true, id: orderId, feedback };
    } catch (error) {
      console.error("ADD FEEDBACK ERROR:", error);
      throw error;
    }
  }
};