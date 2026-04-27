import { useEffect, useMemo, useState } from "react";
import { createReport, getReports } from "../service/reportService";
import "./analyst.css";
import logo from "../assets/logo.png";

export default function AnalystDashboard({ onLogout }) {
    const username = localStorage.getItem("username") || "Analista";

    const [reports, setReports] = useState([]);
    const [form, setForm] = useState({
        title: "",
        description: "",
        type: "VENTAS",
    });
    const [message, setMessage] = useState("");

    const fetchReports = async () => {
        const data = await getReports();
        setReports(data || []);
    };

    useEffect(() => {
        fetchReports();

        const interval = setInterval(() => {
        fetchReports();
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    const reportsByType = useMemo(() => {
        const grouped = {};

        reports.forEach((report) => {
        const type = report.type || "SIN TIPO";
        grouped[type] = (grouped[type] || 0) + 1;
        });

        const total = reports.length || 1;

        return Object.entries(grouped).map(([type, count]) => ({
        type,
        count,
        percent: Math.round((count / total) * 100),
        }));
    }, [reports]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((prev) => ({
        ...prev,
        [name]: value,
        }));
    };

    const handleCreateReport = async (e) => {
        e.preventDefault();

    try {
    const res = await createReport({
            ...form,
            createdBy: username,
        });

        console.log("Reporte creado:", res);
        } catch (err) {
        console.error("ERROR CREANDO REPORTE:", err);
    }

        setMessage("Reporte creado correctamente");
        setForm({
        title: "",
        description: "",
        type: "VENTAS",
        });

        await fetchReports();
    };

    return (
        <div className="analyst-shell">
        <aside className="analyst-sidebar">
            <div>
            <img src={logo} alt="Cordillera SPA" className="analyst-logo" />
            <h2>Panel Analista</h2>
            <p>{username}</p>
            </div>

            <button className="analyst-logout" onClick={onLogout}>
            Cerrar sesión
            </button>
        </aside>

        <main className="analyst-main">
            <header className="analyst-header">
            <div>
                <h1>Generación de Reportes</h1>
                <p>Crea reportes reales para que administración pueda analizarlos en tiempo real.</p>
            </div>
            </header>

            <section className="analyst-grid">
            <div className="analyst-card">
                <h3>Crear reporte</h3>

                <form className="analyst-form" onSubmit={handleCreateReport}>
                <div>
                    <label>Título</label>
                    <input
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    placeholder="Ej: Reporte ventas zona norte"
                    required
                    />
                </div>

                <div>
                    <label>Tipo</label>
                    <select name="type" value={form.type} onChange={handleChange}>
                    <option value="VENTAS">VENTAS</option>
                    <option value="MERCADO">MERCADO</option>
                    <option value="DATOS">DATOS</option>
                    <option value="INVENTARIO">INVENTARIO</option>
                    <option value="RENTABILIDAD">RENTABILIDAD</option>
                    </select>
                </div>

                <div>
                    <label>Descripción</label>
                    <textarea
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    placeholder="Describe el contenido del reporte"
                    rows="5"
                    />
                </div>

                <button type="submit">Crear reporte</button>

                {message && <span className="analyst-message">{message}</span>}
                </form>
            </div>

            <div className="analyst-card">
                <h3>Análisis por tipo</h3>

                <div className="pie-fake">
                {reportsByType.length === 0 ? (
                    <p>No hay reportes para analizar.</p>
                ) : (
                    reportsByType.map((item) => (
                    <div className="pie-row" key={item.type}>
                        <div>
                        <strong>{item.type}</strong>
                        <span>{item.count} reportes</span>
                        </div>
                        <b>{item.percent}%</b>
                    </div>
                    ))
                )}
                </div>
            </div>
            </section>

            <section className="analyst-card">
            <h3>Mis reportes generados</h3>

            <div className="analyst-report-list">
                {reports
                .filter((report) => report.createdBy === username)
                .map((report) => (
                    <div className="analyst-report-item" key={report.id}>
                    <div>
                        <strong>{report.title}</strong>
                        <p>{report.description}</p>
                        <span>{report.type} · {report.createdAt}</span>
                    </div>
                    <button type="button">PDF</button>
                    </div>
                ))}
            </div>
            </section>
        </main>
        </div>
    );
}