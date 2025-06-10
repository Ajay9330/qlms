import apiClient from "./apiClient";
const adminService = {
    getPendingUsers: async () => {
        try {
            const response = await apiClient.get('/user/users-list?approved=false');
            return response.data;
        } catch (error) {
            console.error('Error fetching pending users:', error.response?.data || error.message);
            throw error;
        }
    },
    getApprovedUsers: async () => {
        try {
            const response = await apiClient.get('/user/users-list?approved=true');
            return response.data;
        } catch (error) {
            console.error('Error fetching approved users:', error.response?.data || error.message);
            throw error;
        }
    },
    approveUser: async (userEmail) => {
        console.log(userEmail);
        const payload = {
            email: userEmail
          };
        try {
            const response = await apiClient.post('/user/approve-user', payload);
            return response.data;
        } catch (error) {
            console.error(`Error approving user ${userEmail}:`, error.response?.data || error.message);
            throw error;
        }
    },
    rejectUser: async (userEmail) => {
        try {
            const response = await apiClient.delete(`/admin/users/${userEmail}/reject`);
            return response.data;
        } catch (error) {
            console.error(`Error rejecting user ${userEmail}:`, error.response?.data || error.message);
            throw error;
        }
    },
     toggleUserStatus: async (email) => {
        try {
            const response = await apiClient.put(`/user/toggle-status/${email}`);
            return response.data;
        } catch (error) {
            console.error(`Error toggling status for ${email}:`, error.response?.data || error.message);
            throw error;
        }
    },

    createCourse: async (payload) => {
        const response = await apiClient.post('/course/create', payload);
        return response.data;
      },

    getTeachers: async () => {
        const response = await apiClient.get('/user/teachers');
        return response.data;
      },
      
    bulkRegisterUsers: async (users) => {
        try {
            const response = await apiClient.post('/user/bulk-register', { users });
            return response.data;
        } catch (error) {
            console.error('Error bulk registering users:', error.response?.data || error.message);
            throw error;
        }
    },
    resendResetEmail: async (email) => {
        try {
            const response = await apiClient.post(
                '/auth/resend-reset-email',
                { email } 
            );
            return response.data;
        } catch (error) {
            console.error(`Error resending reset email to ${email}:`, error.response?.data || error.message);
            throw error;
        }
    },
    
    
    
};

export default adminService;