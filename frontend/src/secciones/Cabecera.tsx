const Cabecera = () => {
  return (
    <section style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto', fontFamily: "'Poppins', sans-serif" }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '2rem', justifyContent: 'center' }}>
        {/* Contenedor relativo */}
        <div style={{ position: 'relative', width: 'fit-content' }}>
          {/* Logo superpuesto */}
          <img
            src="/Logonegro.png"
            alt="Logo Protectora Bigotes de Villagatos"
            style={{
              width: '260px',
              position: 'absolute',
              top: '-10px',
              left: '-120px',
              zIndex: 2
            }}
          />

          {/* Caja de texto */}
          <div style={{
            backgroundColor: '#fff',
            padding: '2rem',
            borderRadius: '10px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
            maxWidth: '600px',
            textAlign: 'left',
            position: 'relative',
            zIndex: 1
          }}>
            <h1 style={{
              fontSize: '3rem',
              fontWeight: 700,
              fontFamily: "'Montserrat', sans-serif",
              marginBottom: '1rem',
              lineHeight: '1.3',
              textTransform: 'uppercase'
            }}>
                 &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; Protectora<br />
                 &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; Bigotes de<br />
                 &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; Villagatos
            </h1>
            <p style={{
              fontWeight: 400,
              fontSize: '1rem',
              lineHeight: '1.6',
              color: '#333'
            }}>
              Bigotes de Villagatos (una protectora ficticia, creada para este proyecto) está formada por un pequeño 
              grupo de voluntarios que desde hace más de seis años dedicamos nuestro esfuerzo en gestionar 
              éticamente las colonias felinas del municipio de Villagatos mediante el método C.E.R 
              (Captura - Esterilización - Retorno).
            </p>
          </div>
        </div>
      </div>

      {/* Estadísticas */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        flexWrap: 'wrap',
        marginTop: '4rem',
        gap: '3rem',
        textAlign: 'center'
      }}>
        <div>
          <img src="/casa.png" alt="Icono adopciones" style={{ height: '60px', marginBottom: '-1rem' }} />
          <h2 style={{
            fontSize: '1.5rem',
            fontWeight: 700,
            fontFamily: "'Montserrat', sans-serif"
          }}>120</h2>
          <p style={{ fontSize: '1rem', fontWeight: 400 }}>ADOPCIONES</p>
        </div>

        <div>
          <img src="/gatito.png" alt="Icono gatos colonia" style={{ height: '60px', marginBottom: '-1rem' }} />
          <h2 style={{
            fontSize: '1.5rem',
            fontWeight: 700,
            fontFamily: "'Montserrat', sans-serif"
          }}>300</h2>
          <p style={{ fontSize: '1rem', fontWeight: 400 }}>GATETES EN COLONIAS</p>
        </div>

        <div>
          <img src="/culo.png" alt="Icono esterilizados" style={{ height: '60px', marginBottom: '-1rem' }} />
          <h2 style={{
            fontSize: '1.5rem',
            fontWeight: 700,
            fontFamily: "'Montserrat', sans-serif"
          }}>500</h2>
          <p style={{ fontSize: '1rem', fontWeight: 400 }}>GATOS ESTERILIZADOS</p>
        </div>
      </div>
    </section>
  );
};

export default Cabecera;
