import logo from "./logo.svg";
import "./App.css";
import MiComponente from "./MiComponente";
import { SegundoComponente } from "./SegundoComponente";
import { TercerComponente } from "./TercerComponente";
import { EventosComponente } from "./EventosComponente";

function App() {
  const ficha_medica = {
    altura: "187cm",
    grupo: "H+",
    estado: "Bueno",
    alergias: "Ninguna",
  };
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>

        <hr />
        <EventosComponente />

        <hr />
        <TercerComponente
          nombre="Victor"
          apellidos="Robles"
          ficha={ficha_medica}
        />

        <hr />
        <SegundoComponente />

        <hr />
        {/*Cargar mi primer componente*/}
        <MiComponente />
      </header>
    </div>
  );
}

export default App;
