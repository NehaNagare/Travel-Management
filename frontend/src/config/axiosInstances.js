import axios from "axios"



const baseURL =
    import.meta.env.VITE_API_BASE_URL || "http://localhost:4000/api/v1/";

export const axiosInstance = axios.create({
    baseURL,
    headers: {
        "Content-Type": "application/json",
    },
    withCredentials: true, // ✅ Try to send cookies automatically
});

//  Add request interceptor to attach token from localStorage if cookies not used
axiosInstance.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token"); // your JWT or session token
        if (token && config.headers) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);