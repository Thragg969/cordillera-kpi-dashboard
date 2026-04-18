import api from "../api/api";

export const getKpis = async () => {
    const response = await api.get("/api/kpis");
    return response.data;
};