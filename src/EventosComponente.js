import React from "react";

export const EventosComponente = () => {
  const hasDadoClick = (e, nombre) => {
    alert("Has dado click al botón " + nombre);
  };

  const hasDobleClick = () => {
    alert("Has dado doble click al componente");
  };

  const hasEntrado = (e, accion) => {
    alert(`Has ${accion} a la caja`);
  };

  const estasDentro = () => {
    console.log("Estás dentro del input, mete tu nombre");
  };

  const estasFuera = () => {
    console.log("Estás FUERA del input, CHAO");
  };

  return (
    <div>
      <h1>Eventos en React</h1>
      <h2>Prueba de comportamiento para git</h2>
      <p>
        {/*Evento Click*/}
        <button onClick={(e) => hasDadoClick(e, "Victor")}>Dame click</button>
      </p>

      <p>
        {/*Evento DoubleClick*/}
        <button onDoubleClick={hasDobleClick}>Dame doble click</button>
      </p>

      <div
        id="caja"
        onMouseEnter={(e) => hasEntrado(e, "entrado")}
        onMouseLeave={(e) => hasEntrado(e, "salido")}
      >
        {/*Eventos onMouseEnter - onMouseLeave*/}
        <p>Pasa el mouse!!!</p>
      </div>

      <div>
        <input
          type="text"
          onFocus={estasDentro}
          onBlur={estasFuera}
          placeholder="Introduce tu nombre"
        />
      </div>
    </div>
  );
};
