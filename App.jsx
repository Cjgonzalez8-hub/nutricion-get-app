import { useState } from "react";

export default function App() {
  const [form, setForm] = useState({
    nombre: "",
    edad: "",
    peso: "",
    altura: "",
    genero: "m",
    actividad: "sedentario",
    enfermedades: "",
    medicamentos: "",
    objetivo: "mantener"
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function enviar() {
    setLoading(true);
    const prompt = `
Calcula el GET (Gasto Energético Total) usando Mifflin-St Jeor y factor de actividad.
Genera además:
- Recomendación de actividad física con tiempos (minutos y días/semana).
- Menú semanal (7 días) con 3 comidas y 2 refrigerios por día.
- Ajusta calorías según objetivo: mantener/perder/ganar.
Datos del paciente:
Nombre: ${form.nombre}
Edad: ${form.edad}
Peso(kg): ${form.peso}
Altura(cm): ${form.altura}
Género: ${form.genero}
Actividad: ${form.actividad}
Enfermedades: ${form.enfermedades}
Medicamentos: ${form.medicamentos}
Objetivo: ${form.objetivo}
Por favor entrega un JSON estructurado con campos: bmr, factor, get, activities[], menu{target, macros, week[]}
`;

    try {
      const res = await fetch("/api/ai_generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ provider: "openai", prompt })
      });
      const data = await res.json();
      setResult(data.answer || JSON.stringify(data));
    } catch (err) {
      setResult("Error: " + String(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ maxWidth: 900, margin: '24px auto', padding: 20, fontFamily: 'Arial, sans-serif' }}>
      <h1>Calculadora GET y Plan Nutricional</h1>
      <p>Llena los datos del paciente y genera el plan. (Requiere que configures las API keys en /api)</p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <label>
          Nombre
          <input name="nombre" value={form.nombre} onChange={handleChange} style={{ width: '100%' }} />
        </label>
        <label>
          Edad
          <input name="edad" value={form.edad} onChange={handleChange} type="number" style={{ width: '100%' }} />
        </label>
        <label>
          Peso (kg)
          <input name="peso" value={form.peso} onChange={handleChange} type="number" style={{ width: '100%' }} />
        </label>
        <label>
          Altura (cm)
          <input name="altura" value={form.altura} onChange={handleChange} type="number" style={{ width: '100%' }} />
        </label>
        <label>
          Género
          <select name="genero" value={form.genero} onChange={handleChange} style={{ width: '100%' }}>
            <option value="m">Hombre</option>
            <option value="f">Mujer</option>
            <option value="o">Otro</option>
          </select>
        </label>
        <label>
          Actividad
          <select name="actividad" value={form.actividad} onChange={handleChange} style={{ width: '100%' }}>
            <option value="sedentario">Sedentario</option>
            <option value="ligero">Ligero</option>
            <option value="moderado">Moderado</option>
            <option value="activo">Activo</option>
            <option value="muy_activo">Muy activo</option>
          </select>
        </label>
        <label style={{ gridColumn: '1 / -1' }}>
          Enfermedades / condiciones
          <input name="enfermedades" value={form.enfermedades} onChange={handleChange} style={{ width: '100%' }} />
        </label>
        <label style={{ gridColumn: '1 / -1' }}>
          Medicamentos
          <input name="medicamentos" value={form.medicamentos} onChange={handleChange} style={{ width: '100%' }} />
        </label>
        <label>
          Objetivo
          <select name="objetivo" value={form.objetivo} onChange={handleChange} style={{ width: '100%' }}>
            <option value="mantener">Mantener</option>
            <option value="perder">Perder</option>
            <option value="ganar">Ganar</option>
          </select>
        </label>
      </div>

      <div style={{ marginTop: 16 }}>
        <button onClick={enviar} disabled={loading} style={{ padding: '10px 16px' }}>
          {loading ? 'Generando...' : 'Generar Plan'}
        </button>
      </div>

      <div style={{ marginTop: 18 }}>
        <h3>Resultado</h3>
        <pre style={{ whiteSpace: 'pre-wrap', background: '#f7f7f7', padding: 12 }}>{result || 'Aquí aparecerá la respuesta'} </pre>
      </div>
    </div>
  );
}
