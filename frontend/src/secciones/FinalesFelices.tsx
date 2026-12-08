import { Link } from 'react-router-dom';

const gatos = [
  {
    nombre: 'MANTEQUILLA',
    ruta: '/finalesfelices/mantequilla',
    imagen: '/images/finalesfelices/mantequilla-avatar.png',
    texto: 'Mantequilla apareció con un mes de vida, escondida entre unas cajas en la puerta de un supermercado...'
  },
  {
    nombre: 'SOMBRA',
    ruta: '/finalesfelices/sombra',
    imagen: '/images/finalesfelices/sombra-avatar.png',
    texto: 'Sombra vivía en una colonia felina y un día la encontramos muy enferma. Pasó semanas en una casa de acogida...'
  },
  {
    nombre: 'GALLETA',
    ruta: '/finalesfelices/galleta',
    imagen: '/images/finalesfelices/galleta-avatar.png',
    texto: 'Galleta nació en una de nuestras colonias y era la más pequeña de la camada. Al ser tan delicada...'
  }
];

const FinalesFelices = () => {
  return (
    <section style={{ padding: '4rem 2rem', textAlign: 'center' }}>
      <h2 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '3rem',textShadow: '0 4px 12px rgba(0,0,0,0.4)' }}>FINALES FELICES</h2>

      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: '2rem'
      }}>
        {gatos.map((gato) => (
          <div key={gato.nombre} style={{ width: '250px', marginLeft: '3rem',marginRight: '3rem' }}>
            <img
              src={gato.imagen}
              alt={gato.nombre}
              style={{
                width: '150px',
                height: '150px',
                objectFit: 'cover',
                borderRadius: '50%',
                border: '7px solid black',
                boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
                marginBottom: '1rem',
              }}
            />
            <h3 style={{ fontWeight: 'bold' }}>{gato.nombre}</h3>
            <p style={{ fontStyle: 'italic', fontSize: '0.95rem', margin: '0.5rem 0 1rem',fontWeight: '100' }}>
              {gato.texto}
            </p>
            <Link to={gato.ruta} style={{ fontWeight: 'bold', textDecoration: 'underline', color: 'black' }}>
              LEER
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FinalesFelices;
