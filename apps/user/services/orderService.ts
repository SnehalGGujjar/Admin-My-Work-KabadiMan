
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

const BASE_URL = process.env.EXPO_PUBLIC_API_URL!;

console.log("ENV URL:", process.env.EXPO_PUBLIC_API_URL);
console.log("FINAL URL:", `${BASE_URL}/api/orders/`);

export interface Order {
  id: string | number;
  order_id?: string | number;
  date: string;
  timeSlot?: string;
  time_slot?: string;
  status: string;
  scrapTypes?: string[];
  scrap_types?: string[];
  feedback?: boolean;
  [key: string]: any;
}

export const orderService = {

  async createOrder(orderData: any) {
    try {
      const formData = new FormData();

      // ==========================
      // ✅ REQUIRED FIELDS
      // ==========================
      formData.append("customer_name", orderData.customer_name);
      formData.append("phone", orderData.phone);

      // ==========================
      // ✅ SCRAP ITEMS (JSONField)
      // ==========================
      if (orderData.scrap_items) {
        formData.append("scrap_items", JSON.stringify(orderData.scrap_items));
      } else if (orderData.scrap_types) {
        formData.append("scrap_types", JSON.stringify(orderData.scrap_types));
      }

      // ==========================
      // ✅ DESCRIPTION
      // ==========================
      if (orderData.description) {
        formData.append("description", orderData.description);
      }

      // ==========================
      // ✅ DATE
      // ==========================
      if (orderData.pickup_date) {
        formData.append("pickup_date", orderData.pickup_date);
      }

      // ==========================
      // ✅ TIME SLOT
      // ==========================
      if (orderData.time_slot) {
      }

      // ==========================
      // ✅ ADDRESS & LOCATION
      // ==========================
      if (orderData.latitude !== undefined && orderData.longitude !== undefined) {
        formData.append("latitude", orderData.latitude.toString());
        formData.append("longitude", orderData.longitude.toString());
        console.log("SENDING COORDS:", orderData.latitude, orderData.longitude);
      }
      if (orderData.flat_no) formData.append("flat_no", orderData.flat_no);
      if (orderData.street) formData.append("street", orderData.street);
      if (orderData.landmark !== undefined) formData.append("landmark", orderData.landmark || "");

      // ==========================
      // ✅ IMAGE (React Native format)
      // ==========================
      if (orderData.image) {
        formData.append("image", {
          uri: orderData.image,
          name: "photo.jpg",
          type: "image/jpeg",
        } as any); // ⚠️ TypeScript fix
      }

      // ==========================
      // 🚀 API CALL
      // ==========================
      console.log("Submitting Address Data:", {
        lat: orderData.latitude, lng: orderData.longitude,
        flat: orderData.flat_no, street: orderData.street, landmark: orderData.landmark
      });

      const data = await apiClient('/api/orders/create/', {
        method: "POST",
        body: formData,
      });

      console.log("Order created:", data);

      return {
        id: data.order_id,
        ...orderData
      };

    } catch (error) {
      console.log("FETCH ERROR:", error);
      console.error("ERROR:", error);
      throw error;
    }
  },

  async getOrders() {
    try {
      const data = await apiClient('/api/orders/');
      console.log("Orders fetched:", data);
      return data;

    } catch (error) {
      console.log("FETCH ERROR:", error);
      console.error("GET ORDERS ERROR:", error);
      throw error;
    }
  },

  async updateOrderStatus(orderId: string | number, status: string) {
    try {
      console.log(`Updating order ${orderId} status to ${status}`);
      // Add actual API call here when backend supports it
      return { success: true, id: orderId, status };
    } catch (error) {
      console.error("UPDATE ORDER STATUS ERROR:", error);
      throw error;
    }
  },

  async getOrderById(orderId: string | number): Promise<Order | null> {
    try {
      const orders = await this.getOrders();
      const allOrders = Array.isArray(orders) ? orders : [orders];
      const found = allOrders.find(
        (o: any) => String(o.id) === String(orderId) || String(o.order_id) === String(orderId)
      );
      return found || null;
    } catch (error) {
      console.error("GET ORDER BY ID ERROR:", error);
      return null;
    }
  },

  async addFeedback(orderId: string | number, feedback: { rating: number; comment: string }) {
    try {
      console.log(`Adding feedback for order ${orderId}:`, feedback);
      // Add actual API call here when backend supports it
      return { success: true, id: orderId, feedback };
    } catch (error) {
      console.error("ADD FEEDBACK ERROR:", error);
      throw error;
    }
  }
};