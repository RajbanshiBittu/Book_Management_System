/**
 * Storage utility for localStorage operations
 */

export const storage = {
    getItem: (key) => {
        try {
            const item = window.localStorage.getItem(key);
            return item ? JSON.parse(item) : null;
        } catch (error) {
            console.error(`Error getting item from storage:`, error);
            return null;
        }
    },

    setItem: (key, value) => {
        try {
            window.localStorage.setItem(key, JSON.stringify(value));
        } catch (error) {
            console.error(`Error setting item in storage:`, error);
        }
    },

    removeItem: (key) => {
        try {
            window.localStorage.removeItem(key);
        } catch (error) {
            console.error(`Error removing item from storage:`, error);
        }
    },

    clear: () => {
        try {
            window.localStorage.clear();
        } catch (error) {
            console.error(`Error clearing storage:`, error);
        }
    },
};

export default storage;
