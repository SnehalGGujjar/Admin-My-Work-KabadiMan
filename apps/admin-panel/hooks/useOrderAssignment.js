import { useMutation, useQueryClient } from '@tanstack/react-query';
import { orderAPI } from '../lib/api';

export const useOrderAssignment = () => {
  const queryClient = useQueryClient();
  
  const assignOrderMutation = useMutation({
    mutationFn: async ({ orderId, partnerId }) => {
      return await orderAPI.assignOrder(orderId, { partner_id: partnerId });
    },
    onSuccess: (data, variables) => {
      console.log(`[ORDER ASSIGNMENT] Order ${variables.orderId} assigned to partner ${variables.partnerId}`);
      
      // Invalidate queries to refresh data
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      queryClient.invalidateQueries({ queryKey: ['partners'] });
      queryClient.invalidateQueries({ queryKey: ['kpi'] });
    },
    onError: (error, variables) => {
      console.error(`[ORDER ASSIGNMENT] Failed to assign order ${variables.orderId}:`, error);
    }
  });

  return { assignOrderMutation };
};
