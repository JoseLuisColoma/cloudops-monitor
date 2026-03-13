import { useEffect, useMemo, useState } from "react";

const pageStyle = {
  padding: "32px",
  maxWidth: "1500px",
  margin: "0 auto",
  color: "#e2e8f0",
};

const topGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
  gap: "16px",
  marginBottom: "24px",
};

const mainGrid = {
  display: "grid",
  gridTemplateColumns: "1.1fr 1.1fr 0.8fr",
  gap: "24px",
  alignItems: "start",
};

const cardStyle = {
  background: "#111827",
  border: "1px solid #334155",
  borderRadius: "16px",
  padding: "20px",
  boxShadow: "0 8px 24px rgba(0,0,0,0.25)",
};

const metricCard = {
  ...cardStyle,
  minHeight: "110px",
};

const inputStyle = {
  width: "100%",
  padding: "12px 14px",
  borderRadius: "10px",
  border: "1px solid #334155",
  background: "#0f172a",
  color: "#e2e8f0",
  outline: "none",
};

const labelStyle = {
  display: "block",
  marginBottom: "8px",
  fontSize: "14px",
  color: "#cbd5e1",
};

const buttonStyle = {
  padding: "10px 14px",
  borderRadius: "10px",
  border: "none",
  background: "#2563eb",
  color: "white",
  fontWeight: 600,
  cursor: "pointer",
};

const dangerButtonStyle = {
  ...buttonStyle,
  background: "#b91c1c",
};

const smallButton = {
  padding: "8px 12px",
  borderRadius: "8px",
  border: "1px solid #334155",
  background: "#1e293b",
  color: "#e2e8f0",
  cursor: "pointer",
  fontSize: "13px",
};

const metaLineStyle = {
  color: "#94a3b8",
  fontSize: "13px",
  marginTop: "4px",
  lineHeight: 1.5,
};

const servicesCatalog = [
  "API Gateway",
  "Auth Service",
  "Orders Worker",
  "Customer Portal",
  "Payments Engine",
  "Analytics Pipeline",
];

const incidentTypes = [
  "High latency",
  "Service unavailable",
  "Database saturation",
  "Failed background jobs",
  "Auth failures",
  "API errors spike",
  "Memory leak",
  "CPU saturation",
  "Network degradation",
  "Deployment rollback needed",
];

const incidentSeverities = ["low", "medium", "high", "critical"];
const incidentStatuses = [
  "investigating",
  "identified",
  "mitigating",
  "monitoring",
  "resolved",
];
const regions = ["global", "eu-west-1", "eu-central-1", "us-east-1", "eu-south-1"];
const owners = ["Jose Luis", "Lucía", "Carlos", "Marta"];

const deploymentTypes = [
  "feature release",
  "hotfix",
  "rollback",
  "security patch",
  "infrastructure change",
];
const deploymentStatuses = ["pending", "running", "success", "failed", "rolled back"];
const environments = ["dev", "qa", "staging", "prod"];
const windows = ["morning", "afternoon", "evening", "emergency"];

function badgeStyle(type, value) {
  const common = {
    display: "inline-flex",
    alignItems: "center",
    padding: "4px 10px",
    borderRadius: "999px",
    fontSize: "12px",
    fontWeight: 700,
    border: "1px solid transparent",
    textTransform: "capitalize",
  };

  if (type === "severity") {
    if (value === "critical") {
      return { ...common, background: "#450a0a", color: "#fecaca", borderColor: "#7f1d1d" };
    }
    if (value === "high") {
      return { ...common, background: "#431407", color: "#fdba74", borderColor: "#9a3412" };
    }
    if (value === "medium") {
      return { ...common, background: "#3f2f08", color: "#fde68a", borderColor: "#a16207" };
    }
    return { ...common, background: "#052e16", color: "#bbf7d0", borderColor: "#166534" };
  }

  if (type === "incidentStatus") {
    if (value === "resolved") {
      return { ...common, background: "#052e16", color: "#bbf7d0", borderColor: "#166534" };
    }
    if (value === "monitoring") {
      return { ...common, background: "#082f49", color: "#bae6fd", borderColor: "#0369a1" };
    }
    if (value === "mitigating") {
      return { ...common, background: "#431407", color: "#fdba74", borderColor: "#9a3412" };
    }
    if (value === "identified") {
      return { ...common, background: "#3f2f08", color: "#fde68a", borderColor: "#a16207" };
    }
    return { ...common, background: "#3b0764", color: "#e9d5ff", borderColor: "#7e22ce" };
  }

  if (type === "deploymentStatus") {
    if (value === "success") {
      return { ...common, background: "#052e16", color: "#bbf7d0", borderColor: "#166534" };
    }
    if (value === "running") {
      return { ...common, background: "#082f49", color: "#bae6fd", borderColor: "#0369a1" };
    }
    if (value === "failed") {
      return { ...common, background: "#450a0a", color: "#fecaca", borderColor: "#7f1d1d" };
    }
    if (value === "rolled back") {
      return { ...common, background: "#3b0764", color: "#e9d5ff", borderColor: "#7e22ce" };
    }
    return { ...common, background: "#1f2937", color: "#cbd5e1", borderColor: "#475569" };
  }

  return common;
}

function kpiValueStyle() {
  return {
    fontSize: "34px",
    fontWeight: "bold",
    marginTop: "8px",
  };
}

function App() {
  const [services, setServices] = useState([]);
  const [incidents, setIncidents] = useState([]);
  const [deployments, setDeployments] = useState([]);

  const [incidentForm, setIncidentForm] = useState({
    incident_type: "High latency",
    service_name: "API Gateway",
    severity: "medium",
    status: "investigating",
    region: "global",
    owner: "Jose Luis",
    description: "",
  });

  const [deploymentForm, setDeploymentForm] = useState({
    service_name: "Customer Portal",
    deployment_type: "feature release",
    version: "v1.0.0",
    environment: "dev",
    status: "pending",
    owner: "Jose Luis",
    window: "afternoon",
  });

  const [incidentFilters, setIncidentFilters] = useState({
    search: "",
    severity: "all",
    status: "all",
    owner: "all",
  });

  const [deploymentFilters, setDeploymentFilters] = useState({
    search: "",
    environment: "all",
    status: "all",
    owner: "all",
  });

  async function loadData() {
    const [servicesRes, incidentsRes, deploymentsRes] = await Promise.all([
      fetch("/api/services/"),
      fetch("/api/incidents/"),
      fetch("/api/deployments/"),
    ]);

    const [servicesData, incidentsData, deploymentsData] = await Promise.all([
      servicesRes.json(),
      incidentsRes.json(),
      deploymentsRes.json(),
    ]);

    setServices(servicesData);
    setIncidents(incidentsData);
    setDeployments(deploymentsData);
  }

  useEffect(() => {
    loadData().catch(console.error);
  }, []);

  const criticalIncidents = useMemo(
    () => incidents.filter((i) => i.severity === "critical").length,
    [incidents]
  );

  const runningDeployments = useMemo(
    () => deployments.filter((d) => d.status === "running").length,
    [deployments]
  );

  const prodDeployments = useMemo(
    () => deployments.filter((d) => d.environment === "prod").length,
    [deployments]
  );

  const activeIncidents = useMemo(
    () => incidents.filter((i) => i.status !== "resolved").length,
    [incidents]
  );

  const filteredIncidents = useMemo(() => {
    return incidents.filter((item) => {
      const matchesSearch =
        item.incident_type.toLowerCase().includes(incidentFilters.search.toLowerCase()) ||
        item.service_name.toLowerCase().includes(incidentFilters.search.toLowerCase()) ||
        item.region.toLowerCase().includes(incidentFilters.search.toLowerCase());

      const matchesSeverity =
        incidentFilters.severity === "all" || item.severity === incidentFilters.severity;

      const matchesStatus =
        incidentFilters.status === "all" || item.status === incidentFilters.status;

      const matchesOwner =
        incidentFilters.owner === "all" || item.owner === incidentFilters.owner;

      return matchesSearch && matchesSeverity && matchesStatus && matchesOwner;
    });
  }, [incidents, incidentFilters]);

  const filteredDeployments = useMemo(() => {
    return deployments.filter((item) => {
      const matchesSearch =
        item.service_name.toLowerCase().includes(deploymentFilters.search.toLowerCase()) ||
        item.deployment_type.toLowerCase().includes(deploymentFilters.search.toLowerCase()) ||
        item.version.toLowerCase().includes(deploymentFilters.search.toLowerCase());

      const matchesEnvironment =
        deploymentFilters.environment === "all" ||
        item.environment === deploymentFilters.environment;

      const matchesStatus =
        deploymentFilters.status === "all" || item.status === deploymentFilters.status;

      const matchesOwner =
        deploymentFilters.owner === "all" || item.owner === deploymentFilters.owner;

      return matchesSearch && matchesEnvironment && matchesStatus && matchesOwner;
    });
  }, [deployments, deploymentFilters]);

  const changeIncidentField = (field, value) => {
    setIncidentForm((prev) => ({ ...prev, [field]: value }));
  };

  const changeDeploymentField = (field, value) => {
    setDeploymentForm((prev) => ({ ...prev, [field]: value }));
  };

  const createIncident = async (e) => {
    e.preventDefault();

    await fetch("/api/incidents/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(incidentForm),
    });

    await loadData();

    setIncidentForm({
      incident_type: "High latency",
      service_name: "API Gateway",
      severity: "medium",
      status: "investigating",
      region: "global",
      owner: "Jose Luis",
      description: "",
    });
  };

  const createDeployment = async (e) => {
    e.preventDefault();

    await fetch("/api/deployments/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(deploymentForm),
    });

    await loadData();

    setDeploymentForm({
      service_name: "Customer Portal",
      deployment_type: "feature release",
      version: "v1.0.0",
      environment: "dev",
      status: "pending",
      owner: "Jose Luis",
      window: "afternoon",
    });
  };

  const deleteIncident = async (id) => {
    await fetch(`/api/incidents/${id}`, { method: "DELETE" });
    await loadData();
  };

  const deleteDeployment = async (id) => {
    await fetch(`/api/deployments/${id}`, { method: "DELETE" });
    await loadData();
  };

  const updateIncidentStatus = async (incident, newStatus) => {
    await fetch(`/api/incidents/${incident.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...incident,
        status: newStatus,
      }),
    });

    await loadData();
  };

  const updateDeploymentStatus = async (deployment, newStatus) => {
    await fetch(`/api/deployments/${deployment.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...deployment,
        status: newStatus,
      }),
    });

    await loadData();
  };

  return (
    <div style={pageStyle}>
      <header style={{ marginBottom: "28px" }}>
        <h1 style={{ margin: 0, fontSize: "42px" }}>CloudOps Monitor</h1>
        <p style={{ color: "#94a3b8", fontSize: "18px", marginTop: "10px" }}>
          Console operativa · Incidents · Deployments · Actions
        </p>
      </header>

      <section style={topGrid}>
        <div style={metricCard}>
          <div style={{ color: "#94a3b8" }}>Servicios</div>
          <div style={kpiValueStyle()}>{services.length}</div>
        </div>
        <div style={metricCard}>
          <div style={{ color: "#94a3b8" }}>Incidencias activas</div>
          <div style={kpiValueStyle()}>{activeIncidents}</div>
        </div>
        <div style={metricCard}>
          <div style={{ color: "#94a3b8" }}>Incidencias críticas</div>
          <div style={kpiValueStyle()}>{criticalIncidents}</div>
        </div>
        <div style={metricCard}>
          <div style={{ color: "#94a3b8" }}>Deployments running</div>
          <div style={kpiValueStyle()}>{runningDeployments}</div>
        </div>
        <div style={metricCard}>
          <div style={{ color: "#94a3b8" }}>Deployments prod</div>
          <div style={kpiValueStyle()}>{prodDeployments}</div>
        </div>
      </section>

      <section style={mainGrid}>
        <div style={cardStyle}>
          <h2 style={{ marginTop: 0 }}>Registrar incidencia</h2>

          <form onSubmit={createIncident}>
            <div style={{ marginBottom: "14px" }}>
              <label style={labelStyle}>Tipo de incidencia</label>
              <select
                style={inputStyle}
                value={incidentForm.incident_type}
                onChange={(e) => changeIncidentField("incident_type", e.target.value)}
              >
                {incidentTypes.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </div>

            <div style={{ marginBottom: "14px" }}>
              <label style={labelStyle}>Servicio afectado</label>
              <select
                style={inputStyle}
                value={incidentForm.service_name}
                onChange={(e) => changeIncidentField("service_name", e.target.value)}
              >
                {servicesCatalog.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginBottom: "14px" }}>
              <div>
                <label style={labelStyle}>Severidad</label>
                <select
                  style={inputStyle}
                  value={incidentForm.severity}
                  onChange={(e) => changeIncidentField("severity", e.target.value)}
                >
                  {incidentSeverities.map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </div>

              <div>
                <label style={labelStyle}>Estado</label>
                <select
                  style={inputStyle}
                  value={incidentForm.status}
                  onChange={(e) => changeIncidentField("status", e.target.value)}
                >
                  {incidentStatuses.map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginBottom: "14px" }}>
              <div>
                <label style={labelStyle}>Región</label>
                <select
                  style={inputStyle}
                  value={incidentForm.region}
                  onChange={(e) => changeIncidentField("region", e.target.value)}
                >
                  {regions.map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </div>

              <div>
                <label style={labelStyle}>Owner</label>
                <select
                  style={inputStyle}
                  value={incidentForm.owner}
                  onChange={(e) => changeIncidentField("owner", e.target.value)}
                >
                  {owners.map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </div>
            </div>

            <div style={{ marginBottom: "18px" }}>
              <label style={labelStyle}>Descripción</label>
              <textarea
                style={{ ...inputStyle, minHeight: "95px", resize: "vertical" }}
                value={incidentForm.description}
                onChange={(e) => changeIncidentField("description", e.target.value)}
                placeholder="Impacto, contexto, acciones realizadas..."
              />
            </div>

            <button type="submit" style={buttonStyle}>
              Crear incidencia
            </button>
          </form>
        </div>

        <div style={cardStyle}>
          <h2 style={{ marginTop: 0 }}>Registrar deployment</h2>

          <form onSubmit={createDeployment}>
            <div style={{ marginBottom: "14px" }}>
              <label style={labelStyle}>Servicio</label>
              <select
                style={inputStyle}
                value={deploymentForm.service_name}
                onChange={(e) => changeDeploymentField("service_name", e.target.value)}
              >
                {servicesCatalog.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </div>

            <div style={{ marginBottom: "14px" }}>
              <label style={labelStyle}>Tipo de deployment</label>
              <select
                style={inputStyle}
                value={deploymentForm.deployment_type}
                onChange={(e) => changeDeploymentField("deployment_type", e.target.value)}
              >
                {deploymentTypes.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginBottom: "14px" }}>
              <div>
                <label style={labelStyle}>Versión</label>
                <input
                  style={inputStyle}
                  value={deploymentForm.version}
                  onChange={(e) => changeDeploymentField("version", e.target.value)}
                  placeholder="v2.4.0"
                />
              </div>

              <div>
                <label style={labelStyle}>Entorno</label>
                <select
                  style={inputStyle}
                  value={deploymentForm.environment}
                  onChange={(e) => changeDeploymentField("environment", e.target.value)}
                >
                  {environments.map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginBottom: "14px" }}>
              <div>
                <label style={labelStyle}>Estado</label>
                <select
                  style={inputStyle}
                  value={deploymentForm.status}
                  onChange={(e) => changeDeploymentField("status", e.target.value)}
                >
                  {deploymentStatuses.map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </div>

              <div>
                <label style={labelStyle}>Owner</label>
                <select
                  style={inputStyle}
                  value={deploymentForm.owner}
                  onChange={(e) => changeDeploymentField("owner", e.target.value)}
                >
                  {owners.map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </div>
            </div>

            <div style={{ marginBottom: "18px" }}>
              <label style={labelStyle}>Ventana</label>
              <select
                style={inputStyle}
                value={deploymentForm.window}
                onChange={(e) => changeDeploymentField("window", e.target.value)}
              >
                {windows.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </div>

            <button type="submit" style={buttonStyle}>
              Registrar deployment
            </button>
          </form>
        </div>

        <div style={cardStyle}>
          <h2 style={{ marginTop: 0 }}>Panel rápido</h2>

          <div style={{ marginBottom: "16px", color: "#94a3b8" }}>
            Vista operativa para revisar estado actual del sistema.
          </div>

          <div style={{ marginBottom: "14px" }}>
            <div style={{ color: "#94a3b8", marginBottom: "6px" }}>Servicios monitorizados</div>
            <div style={{ fontSize: "28px", fontWeight: "bold" }}>{services.length}</div>
          </div>

          <div style={{ marginBottom: "14px" }}>
            <div style={{ color: "#94a3b8", marginBottom: "6px" }}>Incidencias abiertas</div>
            <div style={{ fontSize: "28px", fontWeight: "bold" }}>{activeIncidents}</div>
          </div>

          <div style={{ marginBottom: "14px" }}>
            <div style={{ color: "#94a3b8", marginBottom: "6px" }}>Deployments activos</div>
            <div style={{ fontSize: "28px", fontWeight: "bold" }}>{runningDeployments}</div>
          </div>

          <div style={{ marginTop: "22px", color: "#cbd5e1", lineHeight: 1.7 }}>
            <div>• Catálogos cerrados</div>
            <div>• Estados homogéneos</div>
            <div>• Filtros para operación diaria</div>
            <div>• Acciones rápidas para operadores</div>
          </div>
        </div>
      </section>

      <section style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px", marginTop: "24px" }}>
        <div style={cardStyle}>
          <h2 style={{ marginTop: 0 }}>Incidencias</h2>

          <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr 1fr", gap: "10px", marginBottom: "18px" }}>
            <input
              style={inputStyle}
              placeholder="Buscar incidencia o servicio"
              value={incidentFilters.search}
              onChange={(e) => setIncidentFilters((prev) => ({ ...prev, search: e.target.value }))}
            />
            <select
              style={inputStyle}
              value={incidentFilters.severity}
              onChange={(e) => setIncidentFilters((prev) => ({ ...prev, severity: e.target.value }))}
            >
              <option value="all">Todas las severidades</option>
              {incidentSeverities.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
            <select
              style={inputStyle}
              value={incidentFilters.status}
              onChange={(e) => setIncidentFilters((prev) => ({ ...prev, status: e.target.value }))}
            >
              <option value="all">Todos los estados</option>
              {incidentStatuses.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
            <select
              style={inputStyle}
              value={incidentFilters.owner}
              onChange={(e) => setIncidentFilters((prev) => ({ ...prev, owner: e.target.value }))}
            >
              <option value="all">Todos los owners</option>
              {owners.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </div>

          {filteredIncidents.length === 0 ? (
            <p style={{ color: "#94a3b8" }}>No hay incidencias para los filtros actuales.</p>
          ) : (
            filteredIncidents.map((i, index) => (
              <div key={i.id} style={{ borderBottom: "1px solid #1e293b", padding: "16px 0" }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: "12px", alignItems: "flex-start" }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: "16px" }}>
                      #{index + 1} · {i.incident_type}
                    </div>
                    <div style={metaLineStyle}>Servicio: {i.service_name}</div>
                    <div style={metaLineStyle}>Región: {i.region}</div>
                    <div style={metaLineStyle}>Owner: {i.owner}</div>
                  </div>

                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", justifyContent: "flex-end" }}>
                    <span style={badgeStyle("severity", i.severity)}>{i.severity}</span>
                    <span style={badgeStyle("incidentStatus", i.status)}>{i.status}</span>
                  </div>
                </div>

                {i.description && (
                  <div style={{ color: "#cbd5e1", fontSize: "13px", marginTop: "10px", lineHeight: 1.5 }}>
                    Descripción: {i.description}
                  </div>
                )}

                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginTop: "12px" }}>
                  <button style={smallButton} onClick={() => updateIncidentStatus(i, "monitoring")}>
                    Pasar a monitoring
                  </button>
                  <button style={smallButton} onClick={() => updateIncidentStatus(i, "resolved")}>
                    Resolver
                  </button>
                  <button style={smallButton} onClick={() => updateIncidentStatus(i, "mitigating")}>
                    Mitigar
                  </button>
                  <button style={dangerButtonStyle} onClick={() => deleteIncident(i.id)}>
                    Eliminar
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div style={cardStyle}>
          <h2 style={{ marginTop: 0 }}>Deployments</h2>

          <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr 1fr", gap: "10px", marginBottom: "18px" }}>
            <input
              style={inputStyle}
              placeholder="Buscar servicio, tipo o versión"
              value={deploymentFilters.search}
              onChange={(e) => setDeploymentFilters((prev) => ({ ...prev, search: e.target.value }))}
            />
            <select
              style={inputStyle}
              value={deploymentFilters.environment}
              onChange={(e) => setDeploymentFilters((prev) => ({ ...prev, environment: e.target.value }))}
            >
              <option value="all">Todos los entornos</option>
              {environments.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
            <select
              style={inputStyle}
              value={deploymentFilters.status}
              onChange={(e) => setDeploymentFilters((prev) => ({ ...prev, status: e.target.value }))}
            >
              <option value="all">Todos los estados</option>
              {deploymentStatuses.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
            <select
              style={inputStyle}
              value={deploymentFilters.owner}
              onChange={(e) => setDeploymentFilters((prev) => ({ ...prev, owner: e.target.value }))}
            >
              <option value="all">Todos los owners</option>
              {owners.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </div>

          {filteredDeployments.length === 0 ? (
            <p style={{ color: "#94a3b8" }}>No hay deployments para los filtros actuales.</p>
          ) : (
            filteredDeployments.map((d, index) => (
              <div key={d.id} style={{ borderBottom: "1px solid #1e293b", padding: "16px 0" }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: "12px", alignItems: "flex-start" }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: "16px" }}>
                      #{index + 1} · {d.service_name}
                    </div>
                    <div style={metaLineStyle}>Tipo: {d.deployment_type}</div>
                    <div style={metaLineStyle}>Versión: {d.version}</div>
                    <div style={metaLineStyle}>Entorno: {d.environment}</div>
                    <div style={metaLineStyle}>Owner: {d.owner}</div>
                    <div style={metaLineStyle}>Ventana: {d.window}</div>
                  </div>

                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", justifyContent: "flex-end" }}>
                    <span style={badgeStyle("deploymentStatus", d.status)}>{d.status}</span>
                  </div>
                </div>

                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginTop: "12px" }}>
                  <button style={smallButton} onClick={() => updateDeploymentStatus(d, "running")}>
                    Marcar running
                  </button>
                  <button style={smallButton} onClick={() => updateDeploymentStatus(d, "success")}>
                    Marcar success
                  </button>
                  <button style={smallButton} onClick={() => updateDeploymentStatus(d, "failed")}>
                    Marcar failed
                  </button>
                  <button style={smallButton} onClick={() => updateDeploymentStatus(d, "rolled back")}>
                    Rollback
                  </button>
                  <button style={dangerButtonStyle} onClick={() => deleteDeployment(d.id)}>
                    Eliminar
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}

export default App;
