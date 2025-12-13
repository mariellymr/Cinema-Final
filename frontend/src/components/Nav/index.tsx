import { Link } from "react-router-dom";

export const Nav = () => {
  return (
    <>
      <div className="d-flex justify-content-center align-items-center bg-dark p-3 mb-3 text-white">
        <ul className="nav">

          <li className="nav-item">
            <Link className="nav-link text-white" to="/">Home</Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link text-white" to="/usuario">Usuario</Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link text-white" to="/sobre">Sobre</Link>
          </li>

          {/* Dropdown "Cadastro" */}
          <li className="nav-item dropdown">
            <a
              className="nav-link dropdown-toggle text-white"
              href="#"
              id="cadastroDropdown"
              role="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              Cadastro
            </a>
            <ul className="dropdown-menu" aria-labelledby="cadastroDropdown">
              <li>
                <Link className="dropdown-item" to="/cadastro-filmes">Cadastro de Filmes</Link>
              </li>
              <li>
                <Link className="dropdown-item" to="/cadastro-salas">Cadastro de Salas</Link>
              </li>
              <li>
                <Link className="dropdown-item" to="/cadastro-sessoes">Cadastro de Sessões</Link>
              </li>
            </ul>
          </li>

          {/* Links para fluxo/usuário */}
          <li className="nav-item">
            <Link className="nav-link text-white" to="/venda-ingressos">Comprar Ingressos</Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link text-white" to="/sessoes">Sessões Disponíveis</Link>
          </li>

        </ul>
      </div>
    </>
  );
}
