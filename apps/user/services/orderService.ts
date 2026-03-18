import AsyncStorage from '@react-native-async-storage/async-storage';

const ORDERS_KEY = 'scrap_orders';

export interface OrderFeedback {
    rating: number;
    comment: string;
}

export interface Order {
    id: string;
    scrapTypes: string[];
    description: string;
    imageUri: string | null;
    date: string;
    timeSlot: string;
    status: 'Booked' | 'Completed' | 'Cancelled';
    createdAt: string;
    feedback: OrderFeedback | null;
}

export const orderService = {
    async getOrders(): Promise<Order[]> {
        try {
            const data = await AsyncStorage.getItem(ORDERS_KEY);
            if (!data) return [];
            return JSON.parse(data);
        } catch (e) {
            console.error('Failed to get orders', e);
            return [];
        }
    },

    async getOrderById(id: string): Promise<Order | null> {
        const orders = await this.getOrders();
        return orders.find(o => o.id === id) || null;
    },

    async createOrder(orderData: Omit<Order, 'id' | 'createdAt' | 'feedback' | 'status'>): Promise<Order> {
        const orders = await this.getOrders();

        const newOrder: Order = {
            ...orderData,
            id: 'ORD-' + Math.random().toString(36).substring(2, 9).toUpperCase(),
            status: 'Booked',
            createdAt: new Date().toISOString(),
            feedback: null
        };

        orders.unshift(newOrder); // Add to beginning of list
        await AsyncStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
        return newOrder;
    },

    async updateOrderStatus(id: string, status: Order['status']): Promise<Order | null> {
        const orders = await this.getOrders();
        const index = orders.findIndex(o => o.id === id);

        if (index === -1) return null;

        orders[index].status = status;
        await AsyncStorage.setItem(ORDERS_KEY, JSON.stringify(orders));

        return orders[index];
    },

    async addFeedback(id: string, feedback: OrderFeedback): Promise<Order | null> {
        const orders = await this.getOrders();
        const index = orders.findIndex(o => o.id === id);

        if (index === -1) return null;

        orders[index].feedback = feedback;
        await AsyncStorage.setItem(ORDERS_KEY, JSON.stringify(orders));

        return orders[index];
    }
};
