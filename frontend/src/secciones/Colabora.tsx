import { Link } from 'react-router-dom';

const Colabora = () => {
  return (
    <section style={{ padding: '4rem 2rem', textAlign: 'center' }}>
      <h2 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '3rem',textShadow: '0 4px 12px rgba(0,0,0,0.4)' }}>COLABORA</h2>

      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: '2rem',
        marginBottom: '2rem'
      }}>
        {/* Tarjeta 1 - Teaming */}
        <a href="https://www.teaming.net/" style={cardStyle}>
          <img src="/Colabora/teaming.png" alt="Teaming" style={iconStyle} />
          <h3>TEAMING</h3>
          <p style={descStyle}>
            Micro-donaciones solidarias de 1€ al mes. Puedes darte de alta y de baja cuando quieras.
          </p>
        </a>

        {/* Tarjeta 2 - Paypal */}
        <a href="https://www.paypal.com/" style={cardStyle}>
          <img src="/Colabora/paypal.png" alt="Paypal" style={iconStyle} />
          <h3>PAYPAL</h3>
          <p style={descStyle}>
            Donativo instantáneo de la cantidad que tú elijas. <br />
            Recuerda marcar "amigos y familiares"
          </p>
        </a>

        {/* Tarjeta 3 - Amazon */}
        <a href="https://www.amazon.es/hz/wishlist/ls" style={cardStyle}>
          <img src="/Colabora/amazon.png" alt="Amazon" style={iconStyle} />
          <h3>AMAZON</h3>
          <p style={descStyle}>
            A través de Amazon Wishlist puedes comprar un producto y que nosotros lo recibamos.
          </p>
        </a>

        {/* Tarjeta 4 - Helpfreely */}
        <a href="https://www.helpfreely.org/es/" style={cardStyle}>
          <img src="/Colabora/freely.png" alt="Helpfreely" style={iconStyle} />
          <h3>HELPFREELY</h3>
          <p style={descStyle}>
            Extensión de navegadores y app para donar un % de tus compras online gratis.
          </p>
        </a>
      </div>

      <Link to="/colabora" style={{ fontWeight: 'bold', textDecoration: 'underline', color: 'black' }}>
        Conoce más formas de ayudar
      </Link>
    </section>
  );
};

// Estilos base reutilizables
const cardStyle: React.CSSProperties = {
  backgroundColor: '#fff',
  borderRadius: '10px',
  boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
  padding: '2rem',
  width: '250px',
  textDecoration: 'none',
  color: 'black'
};

const iconStyle: React.CSSProperties = {
  height: '100px',
  marginBottom: '1rem'
};

const descStyle: React.CSSProperties = {
  fontSize: '0.95rem',
  marginTop: '1rem'
};

export default Colabora;
