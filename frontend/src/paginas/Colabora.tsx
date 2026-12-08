import React from 'react';

const Colabora = () => {
  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '40px 20px', fontFamily: 'sans-serif', textAlign: 'center' }}>
      <h1>COLABORA</h1>

      {/* Teaming */}
      <div style={{ marginBottom: '60px' }}>
        <img src="/Colabora/teaming2.png" alt="Teaming" style={{ width: '120px', borderRadius: '100%' }} />
        <h2>Teaming</h2>
        <p>
          Teaming es una plataforma de micro-donaciones solidarias de 1€ al mes. El cobro se realiza automáticamente a
          primeros de mes y no tiene comisiones ni gastos extras: tu euro se destina íntegro a la causa. Además, tampoco
          cuenta con permanencia, puedes darte de alta y de baja cuando desees.
        </p>
        <p><strong><a href="https://www.teaming.net/" target="_blank" rel="noreferrer">Ir a Teaming</a></strong></p>
      </div>

      {/* PayPal */}
      <div style={{ marginBottom: '60px' }}>
        <img src="/Colabora/paypal2.png" alt="PayPal" style={{ width: '120px', borderRadius: '100%' }} />
        <h2>PayPal</h2>
        <p>
          A través de PayPal puedes hacernos donaciones instantáneas con la cantidad que tú elijas. Recuerda marcar la
          casilla de <strong>"amigos y familiares"</strong> para que nos llegue el donativo íntegro, ya que si no, PayPal se
          quedará un porcentaje a modo de comisión.
        </p>
        <p><strong><a href="https://www.paypal.com/" target="_blank" rel="noreferrer">Ir a PayPal</a></strong></p>
      </div>

      {/* Bizum */}
      <div style={{ marginBottom: '60px' }}>
        <img src="/Colabora/bizum2.png" alt="Bizum" style={{ width: '120px', borderRadius: '100%' }} />
        <h2>Bizum</h2>
        <p>
          A través de Bizum puedes hacernos donaciones instantáneas con la cantidad que tú elijas. Recuerda marcar la
          casilla de <strong>"amigos y familiares"</strong> para que nos llegue el donativo íntegro.
        </p>
        <p><strong>CÓDIGO BIZUM: 00000 (ejemplo)</strong></p>
      </div>

      {/* Cuenta bancaria */}
      <div style={{ marginBottom: '60px' }}>
        <img src="/Colabora/bancaria2.png" alt="Cuenta bancaria" style={{ width: '120px', borderRadius: '100%' }} />
        <h2>Cuenta bancaria</h2>
        <p>
          Puedes hacer una transferencia bancaria con la cantidad que elijas. Recuerda marcar <strong>"amigos y familiares"</strong> para evitar comisiones.
        </p>
        <p><strong>TITULAR: BIGOTES DE VILLAGATOS (EJEMPLO)</strong><br />
          IBAN: ES00 0000 0000 0000 0000 0000 (ejemplo)</p>
      </div>

      {/* Amazon Wishlist */}
      <div style={{ marginBottom: '60px' }}>
        <img src="/Colabora/amazon2.png" alt="Amazon Wishlist" style={{ width: '120px', borderRadius: '100%' }} />
        <h2>Amazon Wishlist</h2>
        <p>
          Si no quieres donar dinero, esta es tu opción. En nuestra lista de deseos de Amazon hemos añadido los productos que más nos hacen falta.
          Añade al carrito los que quieras regalarnos y elige la dirección de la lista de deseos al finalizar.
        </p>
        <p><strong><a href="https://www.amazon.es/hz/wishlist/ls" target="_blank" rel="noreferrer">Ir a Wishlist</a></strong></p>
      </div>

      {/* HelpFreely */}
      <div style={{ marginBottom: '60px' }}>
        <img src="/Colabora/freely2.png" alt="HelpFreely" style={{ width: '120px', borderRadius: '100%' }} />
        <h2>HelpFreely</h2>
        <p>
          HelpFreely es una extensión de navegador donde un porcentaje de tus compras online se destina a la causa que
          elijas, de forma gratuita. ¡También hay aplicación móvil!
        </p>
        <p><strong><a href="https://www.helpfreely.org/es/" target="_blank" rel="noreferrer">Ir a HelpFreely</a></strong></p>
      </div>

      {/* Donación de material */}
      <div style={{
  display: 'flex',
  flexWrap: 'wrap',
  justifyContent: 'center',
  alignItems: 'center',
  gap: '2rem'
}}>
  <div style={{ flex: '1 1 300px', maxWidth: '500px' }}>
    <img
      src="/Colabora/cartel.png"
      alt="Donación material"
      style={{ width: '70%', height: 'auto',borderRadius: '1rem' }}
    />
    <p>
      <strong>hola@bigotesvillagatos.example</strong><br />
      600 00 00 00
    </p>
  </div>
  <div style={{ flex: '1 1 300px', maxWidth: '600px' }}>
    <h2>Donación de material</h2>
    <p>
      También puedes ayudarnos donando aquellas cosas en casa a las que ya no das uso o que a tu gato no le gustan. Por ejemplo:
      <br /><br />
      <strong>Alimento:</strong> pienso, comida húmeda, suplementos vitamínicos...
      <br />
      <strong>Higiene:</strong> arena, pipetas, feliway, empapadores, productos de limpieza...
      <br />
      <strong>Botiquín:</strong> suero, gasas, jeringuillas, guantes, antisépticos...
      <br />
      <strong>Material:</strong> transportines, juguetes, mantas, sábanas, comederos...
      <br /><br />
      Si tienes algo que creas que puede ser útil pero no estás seguro, contacta con nosotros.
    </p>
    
  </div>
</div>

    </div>
  );
};

export default Colabora;
