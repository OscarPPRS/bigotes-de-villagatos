import { Link } from 'react-router-dom';

const HazteVoluntario = () => {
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
          HAZTE VOLUNTARIO
        </h2>
        <p style={{ maxWidth: '500px', margin: '0 auto 2rem', lineHeight: '1.6' }}>
          Transporte solidario, recogida de alimentos, mercadillos, capturas C.E.R, manualidades...  
          ¡Hay muchas maneras en las que puedes ayudar!
        </p>
        <Link to="/voluntario" style={{ fontWeight: 'bold', textDecoration: 'underline', color: 'black' }}>
          MÁS INFO
        </Link>
      </div>

      {/* Lado derecho: imagen */}
      <div style={{ flex: '1 1 400px' }}>
        <img
          src="/voluntario.jpg"
          alt="Voluntarios de la protectora"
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

export default HazteVoluntario;
