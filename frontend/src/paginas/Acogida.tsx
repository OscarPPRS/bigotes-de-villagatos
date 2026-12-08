import React from 'react';

const Acogida = () => {
  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '40px 20px', fontFamily: 'sans-serif', textAlign: 'center' }}>
      <h1>Hazte casa de acogida</h1>

      {/* Introducción */}
      <p>
        Desde la Asociación estamos gestionando <strong>más de 300 gatos sin contar con ningún tipo de refugio</strong>,
        local o instalación. Nuestro trabajo está en la calle, con las colonias felinas. Pero desgraciadamente no todos los gatos son aptos
        para vivir en la calle: muchos provienen de abandonos, camadas indeseadas o desarrollan patologías incompatibles con seguir en una
        colonia como enfermedades contagiosas, problemas articulares, cojera, ceguera, envejecimiento...
      </p>
      <p>
        Muchos de los animales que actualmente gestionamos en colonias felinas son, de hecho, gatos sociables aptos para vivir en un hogar
        y ser adoptados. El único motivo por el que a día de hoy deben seguir viviendo en la calle es porque <strong>no contamos con el espacio
        suficiente para rescatarlos</strong>. Al no tener ningún refugio, dependemos completamente de las personas que altruistamente abren las
        puertas de su hogar a un animal hasta que éste encuentra su oportunidad. Por ello, <strong>las casas de acogida son un pilar fundamental</strong> 
        para cambiarle la vida a un animal. Sin ellas, no sería posible rescatar animales.
      </p>
      <p>
        Para convertirte en casa de acogida simplemente necesitas un poco de espacio. Con una habitación es más que suficiente, como un cuarto
        de invitados, un baño o un dormitorio. Es importante que si tienes otros animales en casa puedas mantenerlos separados mínimo tres semanas.
        Ya que en ese tiempo se cuarentena es necesario para poder realizar testajes y evitar contagios. Además, <strong>desde la Asociación nos haremos cargo 
        de todos los gastos</strong> de acogida, como la alimentación, el veterinario, areneros, transportines, comederos...
      </p>
      <p>Existen diferentes tipos de casas de acogidas:</p>

      {/* Casa de acogida indefinida */}
      <div style={{ margin: '60px 0' }}>
        <img src="/images/acogida-indefinida.png" alt="Casa de acogida indefinida" style={{ width: '140px', borderRadius: '50%' }} />
        <h2>Casa de acogida indefinida</h2>
        <p>
          Las casas de acogida indefinidas se encargan de proporcionar el amor y calor de un hogar a un gato rescatado mientras encuentra su familia definitiva.
          Es una de las experiencias más bonitas, ya que no hay nada más gratificante que salvarle la vida a un animal y saber que no volverá a pasar hambre
          o frío gracias a ti.
        </p>
      </div>

      {/* Casa de acogida definida */}
      <div style={{ margin: '60px 0' }}>
        <img src="/images/acogida-definida.png" alt="Casa de acogida definida" style={{ width: '140px', borderRadius: '50%' }} />
        <h2>Casa de acogida definida</h2>
        <p>
          Este tipo de acogidas son las que tienen una duración definida. Por ejemplo, para cuando un gato necesita observación durante un tratamiento antes de 
          volver a su colonia o cuando encontramos adoptantes para gatos que todavía están en la calle, y antes de ser adoptados necesitan pasar por una 
          cuarentena de aproximadamente 21 días antes de poder ser testados y vacunados.
        </p>
      </div>

      {/* Casa de acogida express */}
      <div style={{ margin: '60px 0' }}>
        <img src="/images/acogida-express.png" alt="Casa de acogida express" style={{ width: '140px', borderRadius: '50%' }} />
        <h2>Casa de acogida express</h2>
        <p>
          Después de esterilizar a un gato y antes de que sea retornado a su colonia, es necesario que el animal pase un periodo de recuperación de entre
          24 y 72 horas para asegurarse que elimina de su cuerpo por completo cualquier resto de anestesia antes de volver a la calle y que no ha habido
          ninguna complicación en la operación. Este tipo de acogidas se realizan con el gato en una jaula, ya que cuanto más tranquilos estén mejor y si se
          les suelta por la habitación puede empeorar la situación y luego ser muy difícil cogerle de nuevo. Sólo se necesita una habitación calentita,
          ya que de todo lo demás se encarga la asociación.
        </p>
      </div>

      {/* Botón / Llamado a la acción */}
      <p style={{ marginTop: '40px', fontWeight: 'bold' }}>
        QUIERO SER CASA DE ACOGIDA
      </p>
    </div>
  );
};

export default Acogida;
