// src/services/KApi.service.js
// Este archivo centraliza todas las llamadas a nuestro backend (NodeJS/Express).
// Así, si la URL del backend cambia, solo debemos modificarla aquí.

const BASE_URL = "http://localhost:3001/api";

// Función auxiliar (helper) para no repetir código en cada petición
const fetchAPI = async (endpoint, options = {}) => {
    try {
        const response = await fetch(`${BASE_URL}${endpoint}`, {
            headers: {
                "Content-Type": "application/json",
            },
            ...options,
        });
        if (!response.ok) {
            console.error(`Error en la petición a ${endpoint}: ${response.statusText}`);
            return null;
        }
        return await response.json();
    } catch (error) {
        console.error("API Error:", error);
        return null;
    }
};


// PERSONAS (Clientes)

// Obtiene la lista de personas
export const getPersonasK = () => fetchAPI("/personas");
// Crea una nueva persona
export const createPersonaK = (data) => fetchAPI("/personas", { method: "POST", body: JSON.stringify(data) });
// Elimina una persona
export const deletePersonaK = (id) => fetchAPI(`/personas/${id}`, { method: "DELETE" });


// PRÉSTAMOS

export const getPrestamosK = () => fetchAPI("/prestamos");
export const createPrestamoK = (data) => fetchAPI("/prestamos", { method: "POST", body: JSON.stringify(data) });


// CUOTAS

export const getCuotasK = () => fetchAPI("/cuotas");
export const updateCuotaEstadoK = (id, estado) => fetchAPI(`/cuotas/${id}`, { method: "PATCH", body: JSON.stringify({ estado }) });


// PAGOS Y MOVIMIENTOS

export const getMovimientosK = () => fetchAPI("/movimientos");
export const createMovimientoK = (data) => fetchAPI("/movimientos", { method: "POST", body: JSON.stringify(data) });


// GASTOS OPERATIVOS

export const getGastosK = () => fetchAPI("/gastos");
export const createGastoK = (data) => fetchAPI("/gastos", { method: "POST", body: JSON.stringify(data) });
