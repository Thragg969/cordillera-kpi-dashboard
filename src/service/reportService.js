import axios from "axios";

const reportApi = axios.create({
  baseURL: "http://localhost:8081", // 👈 report-service
});

export const getReports = async () => {
    const response = await reportApi.get("/api/reports");
    return response.data;
    };

    export const createReport = async (data) => {
    const response = await reportApi.post("/api/reports", data);
    return response.data;
};