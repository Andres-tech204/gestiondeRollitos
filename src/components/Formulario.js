import React, { useState } from "react";
import { db } from "../firebaseConfig";
import { collection, addDoc } from "firebase/firestore";

const Formulario = () => {
    const [formData, setformData] = useState({
        nombre: "",
        rollitos: 0,
        pagado: false,
    });
    
    
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setformData({
            ...formData,
            [name]: type === 'checkbox' ? checked : value,
        });
    };

    const handleSubmit = async (e) => {
      e.preventDefault();
      try {
          const docRef = await addDoc(collection(db, "personas"), {
          ...formData, 
          rollitos: parseInt(formData.rollitos),
          fechaCreacion: new Date()
        });
        console.log("Persona agregado con ID:", docRef.id);
        alert("Datos enviados correctamente");
      } catch (error) {
          console.error("Error al guardar en Firestore:", error.message);
          alert("No se pudieron guardar los datos. Revisa la consola.");
      }
  };

  return (
    <div className="card">
        <div className="card-header">
            <h3>Agregar Nueva Persona</h3>
        </div>
        <div className="card-body">
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label className="form-label">Nombre:</label>
                    <input
                        type="text"
                        className="form-control"
                        name="nombre"
                        value={formData.nombre}
                        onChange={handleChange}
                        required
                        placeholder="Ingresa el nombre"
                    />
                </div>
                <div className="mb-3">
                    <label className="form-label">Cantidad de Rollitos:</label>
                    <input
                        type="number"
                        className="form-control"
                        name="rollitos"
                        value={formData.rollitos}
                        onChange={handleChange}
                        required
                        min="0"
                        placeholder="0"
                    />
                </div>
                <div className="mb-3 form-check">
                    <input
                        type="checkbox"
                        className="form-check-input"
                        name="pagado"
                        checked={formData.pagado}
                        onChange={handleChange}
                        id="pagadoCheck"
                    />
                    <label className="form-check-label" htmlFor="pagadoCheck">
                        ¿Ya pagó?
                    </label>
                </div>
                <button className="btn btn-primary" type="submit">
                    Agregar Persona
                </button>
            </form>
        </div>
    </div>
);
};

export default Formulario;
