import api from './api';

const userService = {
    getProfile: () => {
        console.log('Calling getProfile API...');
        return api.get('/users/profile')
            .then(response => {
                console.log('Profile data received:', response.data);
                return response;
            })
            .catch(error => {
                console.error('Error getting profile:', error);
                throw error;
            });
    },

    updateProfile: (profileData) => {
        console.log('Calling updateProfile API with data:', profileData);
        // Support sending FormData (for avatar upload) or plain JSON
        if (profileData instanceof FormData) {
            return api.put('/users/profile', profileData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
        }
        return api.put('/users/profile', profileData)
            .then(response => {
                console.log('Profile update response:', response.data);
                return response;
            })
            .catch(error => {
                console.error('Error updating profile:', error);
                throw error;
            });
    },

    uploadResume: (formData) => {
        console.log('Calling uploadResume API...');
        return api.post('/users/upload-resume', formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });
    },

    getDashboardStats: () => {
        console.log('Calling getDashboardStats API...');
        return api.get('/users/dashboard-stats');
    }
};

// New: Download a user's resume as a blob (authenticated request)
userService.getResume = (userId) => {
    console.log('Calling getResume API for user:', userId);
    return api.get(`/users/${userId}/resume`, { responseType: 'blob' });
};

// Upload avatar image for current user
userService.uploadAvatar = (formData) => {
    console.log('Calling uploadAvatar API...');
    return api.post('/users/upload-avatar', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
    });
};

export default userService;
