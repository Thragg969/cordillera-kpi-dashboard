import { useEffect, useState } from "react";
import { getKpis } from "../service/kpiService";

export default function KpiList() {
    const [kpis, setKpis] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchKpis = async () => {
        try {
            const data = await getKpis();
            setKpis(data);
        } catch (err) {
            console.error(err);
            setError("No autorizado o error al cargar KPIs");
        }
        };

        fetchKpis();
    }, []);

    return (
        <div style={{ padding: "2rem" }}>
        <h2>Lista de KPIs</h2>

        {error && <p>{error}</p>}

        {kpis.map((kpi) => (
            <div key={kpi.id} style={{ border: "1px solid white", margin: "1rem", padding: "1rem" }}>
            <p><strong>Nombre:</strong> {kpi.name}</p>
            <p><strong>Tipo:</strong> {kpi.type}</p>
            <p><strong>Resultado:</strong> {kpi.resultValue}</p>
            </div>
        ))}
        </div>
    );
}