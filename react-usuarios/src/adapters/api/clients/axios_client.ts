import axios from 'axios';

const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_USERS_API_BASE_URL || 'http://localhost:9000',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
});

export default axiosInstance;
