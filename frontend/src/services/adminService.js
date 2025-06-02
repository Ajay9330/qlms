import axios from 'axios';

const API_URL = 'http://localhost:5000/api/admin/';

const adminService = {
    getPendingUsers: async () => {
        try {
            const response = await axios.get(API_URL + 'users/pending');
            return response.data;
        } catch (error) {
            console.error('Error fetching pending users:', error.response?.data || error.message);
            throw error;
        }
    },

    approveUser: async (userId) => {
        try {
            const response = await axios.patch(API_URL + `users/${userId}/approve`);
            return response.data;
        } catch (error) {
            console.error(`Error approving user ${userId}:`, error.response?.data || error.message);
            throw error;
        }
    },

    rejectUser: async (userId) => {
        try {
            const response = await axios.patch(API_URL + `users/${userId}/reject`);
            return response.data;
        } catch (error) {
            console.error(`Error rejecting user ${userId}:`, error.response?.data || error.message);
            throw error;
        }
    }
};

export default adminService;