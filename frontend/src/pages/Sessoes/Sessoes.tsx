import { useEffect, useState } from "react";
import { listSessoes } from "../../services/SessoesService";
import { listFilmes } from "../../services/FilmesService";
import { listSalas } from "../../services/SalasService";

import type { Sessao } from "../../models/Sessao";
import type { Filme } from "../../models/Filme";
import type { Sala } from "../../models/Sala";

export default function Sessoes() {
  const [sessoes, setSessoes] = useState<Sessao[]>([]);
  const [filmes, setFilmes] = useState<Filme[]>([]);
  const [salas, setSalas] = useState<Sala[]>([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    async function carregarTudo() {
      const [sessoesRes, filmesRes, salasRes] = await Promise.all([
        listSessoes(),
        listFilmes(),
        listSalas(),
      ]);

      setSessoes(sessoesRes.data);
      setFilmes(filmesRes.data);
      setSalas(salasRes.data);

      setCarregando(false);
    }

    carregarTudo();
  }, []);

  function getFilmeNome(id: string) {
    return filmes.find((f) => f.id === id)?.titulo || "—";
  }

  function getSalaNome(id: string) {
    return salas.find((s) => s.id === id)?.nome || "—";
  }

  if (carregando) {
    return (
      <div className="container mt-5 pt-5 text-white">
        <h3>Carregando sessões...</h3>
      </div>
    );
  }

  return (
    <div className="container mt-5 pt-5 text-white">

      <h2 className="mb-4">Sessões Disponíveis</h2>

      <div className="row g-4">
        {sessoes.map((s) => (
          <div className="col-md-4" key={s.id}>
            <div className="card bg-dark text-white border border-secondary shadow-lg">
              <div className="card-body">
                <h5 className="card-title text-danger">{getFilmeNome(String(s.filmeId))}</h5>

                <p className="card-text">
                  <strong>Sala:</strong> {getSalaNome(String(s.salaId))} <br />
                  <strong>Data/Hora:</strong> {s.dataHora} <br />
                  <strong>Idioma:</strong> {s.idioma} <br />
                  <strong>Formato:</strong> {s.formato} <br />
                  <strong>Preço:</strong> R$ {s.preco}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
