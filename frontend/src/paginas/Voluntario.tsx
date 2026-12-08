import React from "react";

export default function Voluntario() {
  return (
    <div>
      <style>{`
        .voluntario-container {
          max-width: 900px;
          margin: 0 auto;
          padding: 2rem;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        .voluntario-title {
          text-align: center;
          font-size: 2rem;
          margin-bottom: 1rem;
        }

        .voluntario-intro {
          text-align: center;
          font-size: 1rem;
          margin-bottom: 2rem;
        }

        .voluntario-section {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
          margin-bottom: 2rem;
        }

        .voluntario-section img.icon {
          width: 40px;
          height: 40px;
          margin-top: 5px;
        }

        .voluntario-section h3 {
          margin: 0 0 0.5rem 0;
        }

        .voluntario-section p {
          margin: 0;
        }

        .voluntario-formulario {
          text-align: center;
          font-weight: bold;
          margin-top: 2rem;
          margin-bottom: 1rem;
        }

        .voluntario-galeria {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 1rem;
          margin-top: 1rem;
        }

        .voluntario-galeria img {
          width: 300px;
          height: auto;
          object-fit: cover;
          border-radius: 5px;
        }
      `}</style>

      <div className="voluntario-container">
        <h1 className="voluntario-title">Hazte voluntario</h1>
        <p className="voluntario-intro">
          Si te gustan los animales y tienes algo de tiempo libre o quieres conocer gente nueva,
          seguro que te encantará formar parte de un equipo de voluntarios. En Bigotes de Villagatos
          siempre necesitamos personas que nos echen una mano, y estamos abiertos a cualquier tipo de ayuda.
        </p>

        <div className="voluntario-section">
          <img src="/images/icono-transporte.png" alt="Transporte" className="icon" />
          <div>
            <h3>Transporte solidario</h3>
            <p>
              Para poder echarnos un cable con los transportes tan sólo necesitas tener un coche y un poco de tiempo libre.
              Donde más necesitamos ayuda es en llevar y traer a los gatos del veterinario y en recoger el pienso que nos donan las tiendas de animales de la comarca.
            </p>
          </div>
        </div>

        <div className="voluntario-section">
          <img src="/images/icono-mercadillo.png" alt="Mercadillo" className="icon" />
          <div>
            <h3>Mercadillos y eventos</h3>
            <p>
              Las recogidas de alimentos, mercadillos y eventos solidarios son muy importantes no solo para la recaudación
              de recursos, sino también para darnos a conocer y difundir la importancia del método C.E.R y las colonias
              felinas. A veces, nos es complicado poder acudir a éstos eventos porque no tenemos voluntarios disponibles.
              Desgraciadamente, muchas veces nos vemos con la necesidad de dejar de asistir a esos eventos y tenemos que rechazar
              invitaciones porque no tenemos voluntarios suficientes disponibles para poder acudir.
            </p>
          </div>
        </div>

        <div className="voluntario-section">
          <img src="/images/icono-cer.png" alt="CER" className="icon" />
          <div>
            <h3>Capturas C.E.R</h3>
            <p>
              Para realizar el método C.E.R es necesario capturar a los individuos de cada colonia a que sean llevados al
              veterinario y posteriormente retornados a sus colonias. Éstas capturas se realizan con diferentes jaulas trampas
              que no provocan ningún tipo de daño, aunque algunos gatos son más listos que los ratones coloraos y no se fían
              de estas jaulas, por lo que el proceso de captura a veces se torna un poco largo y tedioso. Puedes aprender
              más sobre el método C.E.R aquí
            </p>
          </div>
        </div>

        <div className="voluntario-section">
          <img src="/images/icono-artesania.png" alt="Artesanía" className="icon" />
          <div>
            <h3>Artesanía y manualidades</h3>
            <p>
              Si te gustan las manualidades como la costura, el dibujo, el macramé, los abalorios, el crochet, la alfarería…
              Puedes ayudarnos elaborando productos para ponerlos a la venta en nuestros mercadillos solidarios. Si, por
              ejemplo, te gusta más la carpintería y construir cosas, también puedes ayudarnos en la creación de refugios y
              comederos para nuestras colonias.
            </p>
          </div>
        </div>

        <div className="voluntario-section">
          <img src="/images/icono-admin.png" alt="Administración" className="icon" />
          <div>
            <h3>Administración</h3>
            <p>
              Hay mucho trabajo en la asociación que puede pasar desapercibido pero que es de vital importancia, como la
              administración interna. Si se te da bien la escritura y redacción seguro que nos puedes ayudar con la
              preparación de escritos y documentos, si te manejas con Excel o Google Sheet nos puedes ayudar al
              mantenimiento y actualización de los registros internos, si tienes conocimientos sobre finanzas o gestoría nos
              puedes echar una mano con las facturas, puedes ayudarnos en la comunicación con las administraciones...
            </p>
          </div>
        </div>

        <div className="voluntario-section">
          <img src="/images/icono-redes.png" alt="Redes sociales" className="icon" />
          <div>
            <h3>Redes sociales</h3>
            <p>
              Si te gusta crear contenido, editar fotos o hacer vídeos, nos vendría genial una ayudita con las redes sociales.
              Tenemos un montón de fotos, vídeos e historias para contar pero a veces lo que nos falta es tiempo. A día de
              hoy, las redes sociales es la única manera que tenemos de conseguir ayuda y dar visibilidad a nuestros gatos en
              adopción, por lo que definitivamente es una herramienta que puede cambiarle la vida a un gato.
            </p>
          </div>
        </div>

        <p className="voluntario-formulario">FORMULARIO</p>

        <div className="voluntario-galeria">
          <img src="/images/voluntario1.jpg" alt="Voluntariado 1" />
          <img src="/images/voluntario2.jpg" alt="Voluntariado 2" />
          <img src="/images/voluntario3.jpg" alt="Voluntariado 3" />
        </div>

        <div style={{ textAlign: "center", marginTop: "2rem" }}>
          <a href="https://docs.google.com/forms/placeholder" target="_blank" rel="noopener noreferrer">
            Ir al formulario
          </a>
        </div>
      </div>
    </div>
  );
}
