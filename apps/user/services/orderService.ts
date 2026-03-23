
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



// const BASE_URL = "http://192.168.29.174:8000"; // ⚠️ update if IP changes
const BASE_URL = process.env.EXPO_PUBLIC_API_URL!;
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
      // ✅ SCRAP TYPES (JSONField)
      // ==========================
      if (orderData.scrap_types) {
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
        formData.append("time_slot", orderData.time_slot);
      }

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
      const response = await fetch(`${BASE_URL}/api/orders/create/`, {
        method: "POST",
        body: formData,
        // ❌ DO NOT add Content-Type manually
      });

      // ==========================
      // 🧪 DEBUG (keep this for now)
      // ==========================
      console.log("STATUS:", response.status);

      const text = await response.text();
      console.log("RAW RESPONSE:", text);

      // ==========================
      // ✅ SAFE JSON PARSE
      // ==========================
      let data;
      try {
        data = JSON.parse(text);
      } catch (err) {
        throw new Error("Invalid JSON response from server");
      }

      console.log("ORDER CREATED:", data);

      return {
         id: data.order_id,
         ...orderData
};

    } catch (error) {
      console.error("ERROR:", error);
      throw error;
    }
  }

};