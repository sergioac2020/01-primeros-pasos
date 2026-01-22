//Funcion del Componente
const MiComponente = () => {
  //let nombre = "Victor";
  //let web ="Victorroblesweb.es";
  //

  let usuario = {
    nombre: "Victor",
    apellidos: "Robles",
    web: "victorroblesweb.es",
  };

  return (
    <div>
      <hr />
      <h2>COMPONENTE CREADO</h2>
      <h3>TEXTO DE EVENTOSMAYUSCULA</h3>
      <ul>
        <li>
          nombre <strong>{usuario.nombre}</strong>
        </li>
        <li>
          nombre <strong>{usuario.apellidos}</strong>
        </li>
        <li>
          nombre <strong>{usuario.web}</strong>
        </li>
      </ul>
      <p>ESTE ES MI PRIMER COMPONENTE</p>
      <p>DESARROLLADO EN REACT</p>
      <ul>
        <li>React</li>
        <li>Angular</li>
        <li>Vue</li>
      </ul>
    </div>
  );
};

//exportar el componente
export default MiComponente;
