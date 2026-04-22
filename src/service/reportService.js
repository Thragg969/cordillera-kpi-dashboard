import axios from "axios";

const reportApi = axios.create({
    baseURL: "http://localhost:8081",
    });

    reportApi.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
    });

    export const createReport = async (data) => {
    const response = await reportApi.post("/api/reports", data);
    return response.data;
};