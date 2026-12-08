const Adopta = () => {
  return (
    <section style={{ padding: '4rem 2rem', maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1rem' }}>
        Nuestros gatos en adopción
      </h1>

      <blockquote style={{ fontWeight: 'bold', marginBottom: '2rem' }}>
        "No vamos a cambiar el mundo salvando a un animal, pero al menos el mundo habrá cambiado para él"
      </blockquote>

      <p style={{ maxWidth: '800px', margin: '0 auto 3rem', lineHeight: '1.6' }}>
        Te presentamos a nuestros gatetes disponibles para adopción o acogida, que esperan pacientemente la
        oportunidad de encontrar un lugar en el mundo al que llamar hogar. Cada uno tiene una historia distinta,
        pero todos están deseosos de que aparezca una familia que se fije en ellos. Si estás buscando un compañero
        de vida con el que vivir nuevas aventuras y llenar la casa de amor, este es tu sitio.
      </p>

      {/* Placeholder de 11pets */}
      <div style={{
        border: '2px dashed #ccc',
        borderRadius: '10px',
        padding: '2rem',
        backgroundColor: '#fafafa'
      }}>
        <p style={{ fontStyle: 'italic' }}>Aquí se mostrará el elemento incrustado de 11pets (filtro + galería).</p>
        {/* Inserta aquí el script o iframe de 11pets cuando lo tengas */}
      </div>
    </section>
  );
};

export default Adopta;
