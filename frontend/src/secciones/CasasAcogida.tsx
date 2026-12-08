import { Link } from 'react-router-dom';

const CasasAcogida = () => {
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
      {/* Imagen con forma orgánica */}
      <div style={{ flex: '1 1 400px' }}>
        <img
          src="/gatosacogida.jpg"
          alt="Gatitos en jaula"
          style={{
            width: '100%',
            maxWidth: '400px',
            objectFit: 'cover'
          }}
        />
      </div>

      {/* Texto e icono */}
      <div style={{ flex: '1 1 400px' }}>
        <img src="/sparklecat.png" alt="Icono acogida" style={{ height: '70px', marginBottom: '1rem' }} />
        <h2 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1rem' }}>
          NECESITAMOS CASAS DE ACOGIDA
        </h2>
        <p style={{ maxWidth: '500px', margin: '0 auto 2rem', lineHeight: '1.6',textShadow: '0 4px 12px rgba(0,0,0,0.3)' }}>
          Las casas de acogida son un pilar fundamental en el proceso de rescate de un animal,
          y necesitamos tu ayuda para poder sacar de las calles a muchos animales que lo necesitan.
          Ser casa de acogida significa, en muchos casos, ser la salvación para un animal...
        </p>
        <Link to="/acogida" style={{ fontWeight: 'bold', textDecoration: 'underline', color: 'black' }}>
          ACOGE
        </Link>
      </div>
    </section>
  );
};

export default CasasAcogida;
