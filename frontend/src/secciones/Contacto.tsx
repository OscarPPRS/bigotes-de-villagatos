const Contacto = () => {
    return (
      <section style={{ padding: '4rem 2rem', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '3rem',textShadow: '0 4px 12px rgba(0,0,0,0.4)' }}>
          CONTACTO
        </h2>
  
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: '2rem'
        }}>
          {/* Email */}
          <a
            href="mailto:hola@bigotesvillagatos.example"
            style={cardStyle}
          >
            <p><strong>hola</strong><br />@bigotesvillagatos.example</p>
          </a>
  
          {/* WhatsApp */}
          <a
            href="https://wa.me/34600000000"
            target="_blank"
            rel="noopener noreferrer"
            style={cardStyle}
          >
            <p><strong>600 00 00 00</strong></p>
          </a>
        </div>
      </section>
    );
  };
  
  // Estilo de cada "tarjeta"
  const cardStyle: React.CSSProperties = {
    border: '2px solid black',
    borderRadius: '15px',
    padding: '2rem',
    width: '250px',
    textDecoration: 'none',
    color: 'black',
    fontSize: '1rem',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
  };
  
  export default Contacto;
  