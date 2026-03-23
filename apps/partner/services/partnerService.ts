// const BASE_URL = "http://192.168.29.174:8000";
const BASE_URL = process.env.EXPO_PUBLIC_API_URL!;
export const partnerService = {

  async getOrders() {
    try {
      const response = await fetch(`${BASE_URL}/api/orders/`);
      const data = await response.json();
      console.log("RAW RESPONSE:", data); 
      return data;
    } catch (error) {
      console.error("ERROR:", error);
      return [];
    }
  },
   
  async acceptOrder(orderId: number) {
    try {
      const response = await fetch(`${BASE_URL}/api/orders/${orderId}/assign/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          partner_id: 1,
        }),
      });

      return await response.json();
    } catch (error) {
      console.error("ERROR:", error);
    }
  },

  async getMyOrders(partnerId: number) {
    try {
      const response = await fetch(
        `${BASE_URL}/api/orders/assigned/?partner_id=${partnerId}`
      );

      const data = await response.json();
      return data;
    } catch (error) {
      console.error("ERROR:", error);
      return [];
    }
  }

};