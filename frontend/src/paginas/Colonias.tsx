import { useState } from "react";

const Colonias = () => {
  const imagenes = [
    { src: "/images/colonias/colonia1.jpg", titulo: "Colonia XV" },
    { src: "/images/colonias/colonia2.jpg", titulo: "Colonia II" },
    { src: "/images/colonias/colonia3.jpg", titulo: "Colonia IV" },
    { src: "/images/colonias/colonia4.jpg", titulo: "Colonia IX" },
    { src: "/images/colonias/colonia5.jpg", titulo: "Colonia XII" },
    { src: "/images/colonias/colonia6.jpg", titulo: "Colonia XIV" },
  ];

  const [imagenAmpliada, setImagenAmpliada] = useState<string | null>(null);

  return (
    <div style={estilos.contenedor}>
      <h2 style={estilos.titulo}>Nuestras colonias felinas</h2>

      <div style={estilos.cajaTexto}>
        <p>
          Decidimos dedicarnos a la gestión ética de colonias felinas urbanas por la enorme problemática que existía en
          nuestro pequeño municipio. Desde una natalidad y población exageradamente alta y descontrolada, con decenas
          de abandonos, envenenamientos y atropellos, pasando por cientos de gatos enfermos y hambrientos, que morían
          indefensos, de maneras injustas y completamente solos ante la indiferencia de las administraciones y vecinos.
          Aunque aún nos queda mucho trabajo por hacer debido a la falta de recursos, actualmente gestionamos alrededor
          de 30 colonias felinas. Estas colonias son el hogar de aproximadamente 300 gatos censados a los que alimentamos,
          desparasitamos, esterilizamos y ofrecemos atención veterinaria cuando lo necesitan. También les ofrecemos
          refugios, agua fresca, buscamos casas de acogida o adopciones cuando la situación del animal no es apta para
          sobrevivir en la calle, mantenemos su entorno limpio y velamos por su seguridad y bienestar.
        </p>
      </div>

      <div style={estilos.galeria}>
        {imagenes.map((img, idx) => (
          <div
            key={idx}
            style={estilos.imagenContenedor}
            onClick={() => setImagenAmpliada(img.src)}
          >
            <img src={img.src} alt={img.titulo} style={estilos.imagenMiniatura} />
            <span style={estilos.tituloImagen}>{img.titulo}</span>
          </div>
        ))}
      </div>

      {imagenAmpliada && (
        <div style={estilos.overlay} onClick={() => setImagenAmpliada(null)}>
          <img src={imagenAmpliada} style={estilos.imagenAmpliada} alt="Ampliada" />
        </div>
      )}
    </div>
  );
};

const estilos: { [key: string]: React.CSSProperties } = {
  contenedor: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "40px 20px",
    fontFamily: "sans-serif",
    textAlign: "center",
  },
  titulo: {
    fontSize: "24px",
    marginBottom: "30px",
  },
  cajaTexto: {
    border: "2px solid black",
    borderRadius: "40px",
    padding: "30px",
    marginBottom: "40px",
    maxWidth: "800px",
    marginInline: "auto",
    textAlign: "justify",
    fontSize: "16px",
    lineHeight: "1.6",
  },
  galeria: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
    justifyItems: "center",
  },
  imagenContenedor: {
    cursor: "pointer",
    position: "relative",
  },
  imagenMiniatura: {
    width: "100%",
    height: "200px",
    objectFit: "cover",
    borderRadius: "5px",
  },
  tituloImagen: {
    position: "absolute",
    bottom: "10px",
    left: "10px",
    color: "black",
    backgroundColor: "rgba(255,255,255,0.6)",
    padding: "4px 8px",
    borderRadius: "5px",
    fontWeight: "bold",
    fontSize: "14px",
  },
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.8)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 999,
  },
  imagenAmpliada: {
    maxWidth: "90%",
    maxHeight: "90%",
    borderRadius: "10px",
    boxShadow: "0 0 10px white",
  },
};

export default Colonias;
