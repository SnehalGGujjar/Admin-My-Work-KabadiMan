import { apiClient } from './apiClient';

// Fetch all pricing grouped by category
export const fetchPrices = async () => {
  try {
    const data = await apiClient('/api/pricing/');
    return data;
  } catch (error) {
    console.error("Failed to fetch prices:", error);
    return [];
  }
};

// Submit price update request to admin
export const submitPriceUpdate = async (updatedPrices: { id: number; name: string; price_per_kg: number }[]) => {
  try {
    return await apiClient('/api/pricing/update-request/', {
      method: 'POST',
      body: JSON.stringify({ updated_prices: updatedPrices }),
    });
  } catch (error) {
    console.error("Failed to submit price update:", error);
    throw error;
  }
};
