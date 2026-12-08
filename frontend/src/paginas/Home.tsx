import Cabecera from '../secciones/Cabecera';
import AdoptaGato from '../secciones/AdoptaGato';
import Colabora from '../secciones/Colabora';
import CasasAcogida from '../secciones/CasasAcogida';
import HazteVoluntario from '../secciones/HazteVoluntario';
import FinalesFelices from '../secciones/FinalesFelices';
import NuestrasColonias from '../secciones/NuestrasColonias';
import Contacto from '../secciones/Contacto';
import { ChatGato } from '../secciones/ChatGato';

const Home = () => {
  return (
    <>
      <Cabecera />
      <div>
        <ChatGato />
      </div>
      <AdoptaGato />
      <Colabora />
      <CasasAcogida />
      <HazteVoluntario />
      <FinalesFelices />
      <NuestrasColonias />
      <Contacto />
    </>
  );
};

export default Home;

