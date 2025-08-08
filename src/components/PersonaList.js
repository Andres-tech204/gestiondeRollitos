import React, { useState, useEffect } from "react";
import { db } from "../firebaseConfig";
import { collection, getDocs, doc, updateDoc } from "firebase/firestore";

const PersonaList = () => {
    const [personas, setPersonas] = useState([]);
    const [loading, setLoading] = useState(true);

    // Cargar personas desde Firebase
    const cargarPersonas = async () => {
        try {
            const querySnapshot = await getDocs(collection(db, "personas"));
            const personasData = querySnapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
            setPersonas(personasData);
        } catch (error) {
            console.error("Error al cargar personas:", error);
            alert("Error al cargar las personas");
        } finally {
            setLoading(false);
        }
    };

    // Cambiar estado de pago
    const cambiarEstadoPago = async (personaId, nuevoEstado) => {
        try {
            const personaRef = doc(db, "personas", personaId);
            await updateDoc(personaRef, {
                pagado: nuevoEstado
            });
            
            // Actualizar estado local
            setPersonas(prevPersonas => 
                prevPersonas.map(persona => 
                    persona.id === personaId 
                        ? { ...persona, pagado: nuevoEstado }
                        : persona
                )
            );
            
            alert(nuevoEstado ? "¡Marcado como pagado!" : "Marcado como no pagado");
        } catch (error) {
            console.error("Error al actualizar estado:", error);
            alert("Error al actualizar el estado de pago");
        }
    };

    useEffect(() => {
        cargarPersonas();
    }, []);

    if (loading) {
        return (
            <div className="text-center">
                <div className="spinner-border" role="status">
                    <span className="visually-hidden">Cargando...</span>
                </div>
            </div>
        );
    }

    return (
        <div className="card">
            <div className="card-header">
                <h3>Lista de Personas</h3>
                <button 
                    className="btn btn-sm btn-outline-secondary" 
                    onClick={cargarPersonas}
                >
                    🔄 Actualizar
                </button>
            </div>
            <div className="card-body">
                {personas.length === 0 ? (
                    <p className="text-center text-muted">No hay personas registradas</p>
                ) : (
                    <div className="table-responsive">
                        <table className="table table-striped">
                            <thead>
                                <tr>
                                    <th>Nombre</th>
                                    <th>Rollitos</th>
                                    <th>Estado de Pago</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                {personas.map((persona) => (
                                    <tr key={persona.id} className={persona.pagado ? 'table-success' : 'table-warning'}>
                                        <td>{persona.nombre}</td>
                                        <td>{persona.rollitos}</td>
                                        <td>
                                            <span className={`badge ${persona.pagado ? 'bg-success' : 'bg-warning'}`}>
                                                {persona.pagado ? '✅ Pagado' : '❌ Pendiente'}
                                            </span>
                                        </td>
                                        <td>
                                            <button
                                                className={`btn btn-sm ${persona.pagado ? 'btn-warning' : 'btn-success'}`}
                                                onClick={() => cambiarEstadoPago(persona.id, !persona.pagado)}
                                            >
                                                {persona.pagado ? '❌ Marcar No Pagado' : '✅ Marcar Pagado'}
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
                
                {/* Resumen */}
                {personas.length > 0 && (
                    <div className="mt-3">
                        <div className="row">
                            <div className="col-md-4">
                                <div className="card bg-info text-white">
                                    <div className="card-body text-center">
                                        <h5>Total Personas</h5>
                                        <h3>{personas.length}</h3>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4">
                                <div className="card bg-success text-white">
                                    <div className="card-body text-center">
                                        <h5>Pagados</h5>
                                        <h3>{personas.filter(p => p.pagado).length}</h3>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4">
                                <div className="card bg-warning text-white">
                                    <div className="card-body text-center">
                                        <h5>Pendientes</h5>
                                        <h3>{personas.filter(p => !p.pagado).length}</h3>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default PersonaList; 