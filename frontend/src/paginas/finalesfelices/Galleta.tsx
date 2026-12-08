import { useState } from "react";

const Galleta = () => {
  const imagenes = [
    "/images/finalesfelices/galleta1.png",
    "/images/finalesfelices/galleta2.png",
    "/images/finalesfelices/galleta3.png",
  ];

  const [indiceActual, setIndiceActual] = useState(0);

  const irAImagen = (direccion: "anterior" | "siguiente") => {
    if (direccion === "anterior") {
      setIndiceActual((indiceActual - 1 + imagenes.length) % imagenes.length);
    } else {
      setIndiceActual((indiceActual + 1) % imagenes.length);
    }
  };

  return (
    <div style={estilos.contenedor}>
      <div style={estilos.cabecera}>
        <img
          src="/images/finalesfelices/galleta-avatar.png"
          alt="Galleta"
          style={estilos.avatar}
        />
        <h2 style={estilos.nombre}>GALLETA</h2>
      </div>

      <p style={estilos.descripcion}>
        Galleta nació en una de nuestras colonias y era la más pequeña de la camada. Al ser tan delicada, la llevamos a una casa de acogida para que creciera segura. Cuando su familia vio su foto supo que era la gata perfecta. Ahora duerme cada noche a los pies de la cama.
      </p>

      <div style={estilos.galeriaContenedor}>
        <button onClick={() => irAImagen("anterior")} style={estilos.flecha}>
          ⬅
        </button>
        <img
          src={imagenes[indiceActual]}
          alt={`Galleta ${indiceActual + 1}`}
          style={estilos.imagenGaleria}
        />
        <button onClick={() => irAImagen("siguiente")} style={estilos.flecha}>
          ➡
        </button>
      </div>

      <blockquote style={estilos.testimonio}>
        <p>
          Adopté a Galleta hace un par de años, en cuanto supe que podía darle el hogar que se merecía.
        </p>
        <p>
          No me imagino la casa sin ella, y creo que ella también es muy feliz conmigo.
        </p>
        <cite style={estilos.firma}>Familia de Galleta</cite>
      </blockquote>
    </div>
  );
};

const estilos: { [key: string]: React.CSSProperties } = {
  contenedor: {
    maxWidth: "1000px",
    margin: "0 auto",
    padding: "40px 20px",
    textAlign: "center",
    fontFamily: "sans-serif",
  },
  cabecera: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    marginBottom: "20px",
  },
  avatar: {
    width: "200px",
    height: "200px",
    borderRadius: "50%",
    objectFit: "cover",
    border: "6px solid black",
    boxShadow: "0 4px 10px rgba(0, 0, 0, 0.3)",
  },
  nombre: {
    marginTop: "20px",
    fontSize: "24px",
    fontWeight: "bold",
  },
  descripcion: {
    fontSize: "16px",
    lineHeight: "1.6",
    margin: "20px auto",
    maxWidth: "800px",
    textAlign: "justify",
  },
  galeriaContenedor: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "40px 0",
    gap: "20px",
  },
  imagenGaleria: {
    width: "400px",
    maxHeight: "300px",
    objectFit: "cover",
    borderRadius: "10px",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
  },
  flecha: {
    fontSize: "24px",
    background: "none",
    border: "none",
    cursor: "pointer",
    color: "#444",
    padding: "0 10px",
  },
  testimonio: {
    fontSize: "16px",
    fontStyle: "italic",
    maxWidth: "800px",
    margin: "0 auto",
    textAlign: "justify",
    marginBottom: "30px",
  },
  firma: {
    display: "block",
    marginTop: "15px",
    fontWeight: "bold",
    textAlign: "center",
    fontSize: "18px",
  },
};

export default Galleta;
