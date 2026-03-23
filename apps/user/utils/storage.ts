import AsyncStorage from '@react-native-async-storage/async-storage';

export const storage = {
    get: async <T>(key: string): Promise<T | null> => {
        try {
            const value = await AsyncStorage.getItem(key);
            if (value !== null) {
                return JSON.parse(value) as T;
            }
            return null;
        } catch (e) {
            console.error(`Error reading ${key} from storage:`, e);
            return null;
        }
    },
    set: async <T>(key: string, value: T): Promise<void> => {
        try {
            await AsyncStorage.setItem(key, JSON.stringify(value));
        } catch (e) {
            console.error(`Error writing ${key} to storage:`, e);
        }
    },
    remove: async (key: string): Promise<void> => {
        try {
            await AsyncStorage.removeItem(key);
        } catch (e) {
            console.error(`Error removing ${key} from storage:`, e);
        }
    },
    clear: async (): Promise<void> => {
        try {
            await AsyncStorage.clear();
        } catch (e) {
            console.error('Error clearing storage:', e);
        }
    },
};

export const STORAGE_KEYS = {
    USER_DATA: 'userData',
    LANGUAGE: 'language',
    UNSUPPORTED_CITY_INTEREST: 'unsupportedCityInterest',
};
