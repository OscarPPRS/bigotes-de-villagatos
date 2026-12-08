import { useState } from "react";

const Mantequilla = () => {
  const imagenes = [
    "/images/finalesfelices/mantequilla1.png",
    "/images/finalesfelices/mantequilla2.png",
    "/images/finalesfelices/mantequilla3.png",
    "/images/finalesfelices/mantequilla4.png",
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
          src="/images/finalesfelices/mantequilla-avatar.png"
          alt="Mantequilla"
          style={estilos.avatar}
        />
        <h2 style={estilos.nombre}>MANTEQUILLA</h2>
      </div>

      <p style={estilos.descripcion}>
        Mantequilla apareció con un mes de vida, escondida entre unas cajas en la puerta de un supermercado. Una de nuestras casas de acogida le hizo sitio y allí aprendió a confiar en las personas. Fue creciendo hasta convertirse en una gata cariñosa y algo traviesa, aunque nadie preguntaba por ella… hasta que su familia la encontró. Ahora es la reina del sofá y se pasa las tardes tomando el sol en la ventana.
      </p>

      <div style={estilos.galeriaContenedor}>
        <button onClick={() => irAImagen("anterior")} style={estilos.flecha}>
          ⬅
        </button>
        <img
          src={imagenes[indiceActual]}
          alt={`Mantequilla ${indiceActual + 1}`}
          style={estilos.imagenGaleria}
        />
        <button onClick={() => irAImagen("siguiente")} style={estilos.flecha}>
          ➡
        </button>
      </div>

      <blockquote style={estilos.testimonio}>
        <p>
          Nunca habíamos tenido gatos y no sabíamos muy bien qué esperar. Vimos su foto en la web, rellenamos el formulario de adopción y en pocos días nos dieron la noticia de que era nuestra.
        </p>
        <p>
          Mantequilla nos ha cambiado la idea que teníamos de los gatos: es curiosa, juguetona y muy cariñosa. Recomendamos muchísimo la adopción.
        </p>
        <cite style={estilos.firma}>Familia de Mantequilla</cite>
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
    flexDirection: "column" as const,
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
    textAlign: "justify" as const,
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
    textAlign: "justify" as const,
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

export default Mantequilla;
