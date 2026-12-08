import { Link } from 'react-router-dom';

const AdoptaGato = () => {
  return (
    <section style={{
      backgroundColor: '#00a3d9',
      padding: '4rem 2rem',
      color: 'black',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '2rem'
      }}>
        {/* Lado izquierdo: texto */}
        <div style={{ flex: '1 1 400px', textAlign: 'center' }}>
          <img
            src="/lovecat.png"
            alt="Icono adopta"
            style={{ height: '60px', marginBottom: '1rem' }}
          />
          <h2 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1rem',textShadow: '0 4px 12px rgba(0,0,0,0.3)' }}>
            ADOPTA UN GATO
          </h2>
          <p style={{ maxWidth: '500px', margin: '0 auto 2rem',textShadow: '0 4px 12px rgba(0,0,0,0.4)' }}>
            Adoptar supone salvar al que te llevas a casa y al que entra para ocupar el hueco que se ha quedado libre.  
            Hoy puedes salvar dos vidas adoptando.
          </p>
          <Link to="/adopta" style={{
            display: 'inline-block',
            marginTop: '1rem',
            fontWeight: 'bold',
            color: 'black',textShadow: '0 4px 12px rgba(0,0,0,0.4)'
          }}>
            ADOPTA
          </Link>
        </div>

        {/* Lado derecho: imagen redonda */}
        <div style={{ flex: '1 1 300px', textAlign: 'center' }}>
          <img
            src="/adopcion.png"
            alt="Gato disponible para adopción"
            style={{
              width: '300px',
              height: '300px',
              objectFit: 'cover',
              borderRadius: '50%',
              boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
            }}
          />
        </div>
      </div>
    </section>
  );
};

export default AdoptaGato;
