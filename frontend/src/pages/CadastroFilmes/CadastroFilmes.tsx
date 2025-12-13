import { useEffect, useState } from "react";
import {
  listFilmes,
  createFilme,
  updateFilme,
  deleteFilme,
} from "../../services/FilmesService";
import type { Filme } from "../../models/Filme";

export default function CadastroFilmes() {
  // Estados do formulário
  const [titulo, setTitulo] = useState("");
  const [genero, setGenero] = useState("Ação");
  const [sinopse, setSinopse] = useState("");
  const [classificacao, setClassificacao] = useState("Livre");
  const [duracaoMinutos, setDuracaoMinutos] = useState<number | "">("");
  const [dataEstreia, setDataEstreia] = useState("");

  // Lista de filmes
  const [filmes, setFilmes] = useState<Filme[]>([]);

  // Controle de edição
  const [editId, setEditId] = useState<number | null>(null);

  // Carregar filmes no início
  useEffect(() => {
    carregarFilmes();
  }, []);

  function carregarFilmes() {
    listFilmes().then((res) => setFilmes(res.data));
  }

  function limparFormulario() {
    setTitulo("");
    setGenero("Ação");
    setSinopse("");
    setClassificacao("Livre");
    setDuracaoMinutos("");
    setDataEstreia("");
    setEditId(null);
  }

  async function salvarFilme() {
    if (!titulo || !genero || !classificacao || !duracaoMinutos || !dataEstreia) {
      alert("Preencha todos os campos!");
      return;
    }

    const novoFilme = {
      titulo,
      genero,
      descricao: sinopse,
      classificacao,
      duracao: Number(duracaoMinutos),
      estreia: dataEstreia,
    };

    if (editId === null) {
      // Criar novo filme
      await createFilme(novoFilme);
    } else {
      // Atualizar filme existente
      await updateFilme(editId, novoFilme);
    }

    carregarFilmes();
    limparFormulario();
  }

  function editarFilme(filme: Filme) {
    setTitulo(filme.titulo);
    setGenero(filme.genero);
    setSinopse(filme.descricao);
    setClassificacao(filme.classificacao);
    setDuracaoMinutos(filme.duracao);
    setDataEstreia(filme.estreia);
    setEditId(filme.id);
  }

  async function excluirFilme(id: number) {
    if (confirm("Deseja realmente excluir este filme?")) {
      await deleteFilme(id);
      carregarFilmes();
    }
  }

  return (
    <div className="container mt-5 pt-5 text-white">
      <h2 className="mb-4">Cadastro de Filmes</h2>

      {/* FORMULÁRIO */}
      <div className="card bg-dark text-white p-4 mb-4">
        <div className="row g-3">

          <div className="col-md-6">
            <label className="form-label">Título</label>
            <input 
              type="text" 
              className="form-control"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
            />
          </div>

          <div className="col-md-6">
            <label className="form-label">Gênero</label>
            <select 
              className="form-select"
              value={genero}
              onChange={(e) => setGenero(e.target.value)}
            >
              <option>Ação</option>
              <option>Drama</option>
              <option>Comédia</option>
              <option>Aventura</option>
              <option>Animação</option>
              <option>Documentário</option>
              <option>Fantasia</option>
              <option>Musical</option> 
              <option>Terror</option>
              <option>Romance</option>
              <option>Ficção Científica</option>
            </select>
          </div>

          <div className="col-12">
            <label className="form-label">Sinopse</label>
            <textarea 
              className="form-control"
              rows={3}
              value={sinopse}
              onChange={(e) => setSinopse(e.target.value)}
            ></textarea>
          </div>

          <div className="col-md-4">
            <label className="form-label">Classificação</label>
            <select 
              className="form-select"
              value={classificacao}
              onChange={(e) => setClassificacao(e.target.value)}
            >
              <option>Livre</option>
              <option>10 Anos</option>
              <option>12 Anos</option>
              <option>14 Anos</option>
              <option>16 Anos</option>
              <option>18 Anos</option>
            </select>
          </div>

          <div className="col-md-4">
            <label className="form-label">Duração (minutos)</label>
            <input 
              type="number"
              className="form-control"
              value={duracaoMinutos}
              onChange={(e) => setDuracaoMinutos(e.target.value ? Number(e.target.value) : "")}
            />
          </div>

          <div className="col-md-4">
            <label className="form-label">Data de Estreia</label>
            <input
              type="date"
              className="form-control"
              value={dataEstreia}
              onChange={(e) => setDataEstreia(e.target.value)}
            />
          </div>

          <div className="col-12">
            <button 
              className="btn btn-danger w-100"
              onClick={salvarFilme}
            >
              {editId === null ? "Salvar Filme" : "Salvar Alterações"}
            </button>
          </div>

        </div>
      </div>

      {/* LISTA DE FILMES */}
      <h3 className="mt-4">Filmes Cadastrados</h3>
      <div className="row gy-3 mt-1">

        {filmes.length === 0 && (
          <p className="text-center">Nenhum filme cadastrado.</p>
        )}

        {filmes.map((f) => (
          <div className="col-md-4" key={f.id}>
            <div className="card bg-dark text-white p-3 shadow">
              <h5>{f.titulo}</h5>
              <p className="mb-1"><strong>Gênero:</strong> {f.genero}</p>
              <p className="mb-1"><strong>Classificação:</strong> {f.classificacao}</p>
              <p className="mb-1"><strong>Duração:</strong> {f.duracao} min</p>

              <div className="d-flex gap-2 mt-2">
                <button 
                  className="btn btn-warning w-50"
                  onClick={() => editarFilme(f)}
                >
                  Editar
                </button>
                <button 
                  className="btn btn-danger w-50"
                  onClick={() => excluirFilme(f.id)}
                >
                  Excluir
                </button>
              </div>

            </div>
          </div>
        ))}

      </div>

    </div>
  );
}