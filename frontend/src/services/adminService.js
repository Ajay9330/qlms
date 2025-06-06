import axios from 'axios';

const API_URL = 'http://localhost:8080/api';

const adminService = {
    getPendingUsers: async () => {
        try {
            const response = await axios.get(API_URL + '/user/users-list?approved=false');
            return response.data;
        } catch (error) {
            console.error('Error fetching pending users:', error.response?.data || error.message);
            throw error;
        }
    },
    getApprovedUsers: async () => {
        try {
            const response = await axios.get(API_URL + '/user/users-list?approved=true');
            return response.data;
        } catch (error) {
            console.error('Error fetching pending users:', error.response?.data || error.message);
            throw error;
        }
    },

    approveUser: async (userEmail) => {
        console.log(userEmail)
        const payload = {
            email: userEmail
          };  
        try {
            // FIX: Correct URL to match the new backend endpoint
            const response = await axios.post(`${API_URL}/auth/admin/approve-user`, payload);
            return response.data;
        } catch (error) {
            console.error(`Error approving user ${userEmail}:`, error.response?.data || error.message);
            throw error;
        }
    },

    rejectUser: async (userEmail) => {
        try {
            const response = await axios.delete(`${API_URL}/admin/users/${userEmail}/reject`);
            return response.data;
        } catch (error) {
            console.error(`Error rejecting user ${userEmail}:`, error.response?.data || error.message);
            throw error;
        }
    }
};

export default adminService;