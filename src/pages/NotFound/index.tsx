import "./NotFound.css";
import { useNavigate } from "react-router-dom";

const NotFound = () => {
  const navigate = useNavigate();
  return (
    <div className="div-not-found">
      <h1>401</h1>
      <p className="notfound-title">Recurso solicitado não foi encontrado.</p>
      <p className="notfound-desc">
        A página que você tentou acessar não existe ou foi removida.
      </p>
      <button className="notfound-btn" onClick={() => navigate("/")}>
        Voltar para o menu inicial
      </button>
    </div>
  );
};

export default NotFound;
