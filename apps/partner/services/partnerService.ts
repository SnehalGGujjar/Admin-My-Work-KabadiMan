import { apiClient } from './apiClient';

export const partnerService = {

  async getOrders() {
    try {
      const data = await apiClient('/api/orders/');
      console.log("RAW RESPONSE:", data); 
      return data;
    } catch (error) {
      console.error("ERROR:", error);
      return [];
    }
  },
   
  async acceptOrder(orderId: number) {
    try {
      return await apiClient(`/api/orders/${orderId}/assign/`, {
        method: "POST",
      });
    } catch (error) {
      console.error("ERROR:", error);
    }
  },

  async getMyOrders(partnerId: number) {
    try {
      const data = await apiClient('/api/orders/assigned/');
      return data;
    } catch (error) {
      console.error("ERROR:", error);
      return [];
    }
  }

};