import { Link } from 'react-router-dom';

const NuestrasColonias = () => {
  return (
    <section style={{
      padding: '4rem 2rem',
      maxWidth: '1200px',
      margin: '0 auto',
      display: 'flex',
      flexWrap: 'wrap',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '2rem',
      textAlign: 'center'
    }}>
      {/* Lado izquierdo: texto */}
      <div style={{ flex: '1 1 400px' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1rem',textShadow: '0 4px 12px rgba(0,0,0,0.4)' }}>
          NUESTRAS COLONIAS
        </h2>
        <p style={{ maxWidth: '500px', margin: '0 auto 2rem', lineHeight: '1.6' }}>
          Desde Bigotes de Villagatos gestionamos alrededor de 28 colonias,
          lo que suma aproximadamente 337 gatos urbanos. ¿Te imaginas la cantidad de pienso que gastamos al mes?
          A parte de asegurarnos de que sus tripitas están llenas, los esterilizamos, desparasitamos,
          ofrecemos atención veterinaria y buscamos hogares cuando es posible.
          También mantenemos sus espacios limpios y les creamos refugios.
        </p>
        <Link to="/colonias" style={{ fontWeight: 'bold', textDecoration: 'underline', color: 'black' }}>
          COLONIAS
        </Link>
      </div>

      {/* Lado derecho: imagen */}
      <div style={{ flex: '1 1 400px' }}>
        <img
          src="/colonia.jpg"
          alt="Gato en colonia urbana"
          style={{
            width: '100%',
            maxWidth: '450px',
            borderRadius: '20px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
          }}
        />
      </div>
    </section>
  );
};

export default NuestrasColonias;
