import { useState } from "react";

const Sombra = () => {
  const imagenes = [
    "/images/finalesfelices/sombra1.png",
    "/images/finalesfelices/sombra2.png",
    "/images/finalesfelices/sombra3.png",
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
          src="/images/finalesfelices/sombra-avatar.png"
          alt="Sombra"
          style={estilos.avatar}
        />
        <h2 style={estilos.nombre}>SOMBRA</h2>
      </div>

      <p style={estilos.descripcion}>
        Sombra vivía en una colonia felina y un día la encontramos muy enferma: no podía respirar por la nariz, tenía fiebre y una infección en los ojos. Pasó semanas de cuidados en una casa de acogida hasta recuperarse del todo. Hoy es un gato sano, tranquilo y muy mimoso.
      </p>

      <div style={estilos.galeriaContenedor}>
        <button onClick={() => irAImagen("anterior")} style={estilos.flecha}>
          ⬅
        </button>
        <img
          src={imagenes[indiceActual]}
          alt={`Sombra ${indiceActual + 1}`}
          style={estilos.imagenGaleria}
        />
        <button onClick={() => irAImagen("siguiente")} style={estilos.flecha}>
          ➡
        </button>
      </div>

      <blockquote style={estilos.testimonio}>
        <p>
          Adoptar a Sombra ha sido una de las mejores decisiones que hemos tomado. Llegó tímido y ahora nos sigue por toda la casa.
        </p>
        <p>
          Gracias a la protectora por hacerlo tan fácil y por cuidar tan bien a los michis.
        </p>
        <cite style={estilos.firma}>Familia de Sombra</cite>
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

export default Sombra;
