import React from "react";
import { CarritoProvider } from "./context/CarritoContext";
import ProductList from "./components/ProductList";
import Formulario from "./components/Formulario";
import PersonaList from "./components/PersonaList";
function App() {
  return (
    <CarritoProvider>
      <div className="App">
        {/* Encabezado */}
        <header className="bg-dark text-white text-center py-3">
          <h1>Gestion de Rollitos</h1>
          <p className="mb-0">Control de personas y pagos</p>
        </header>

        {/* Contenido principal */}
        <main className="container my-5">
          {/* Formulario para agregar personas*/}
          <div className="row">
            <div className="col-md-4">
              <Formulario />
            </div>
          </div>

          {/* Lista de personas */}
          <div className="col-md-8">
            <PersonaList />
          </div>

          <section className="mt-5">
            <h2 className="text-center">Productos (seccion original) </h2>
            <ProductList />
          </section>
        </main>

        {/* Pie de página */}
        <footer className="bg-dark text-white text-center py-3 mt-5">
          <p>&copy; Esta app se esta usando para contar quien falta por pagar los rollitos de canela xd</p>
        </footer>
      </div>
    </CarritoProvider>
  );
}

export default App;
