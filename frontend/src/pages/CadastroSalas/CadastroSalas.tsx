import { useEffect, useState } from "react";
import {
  listSalas,
  createSala,
  updateSala,
  deleteSala,
} from "../../services/SalasService";
import type { Sala } from "../../models/Sala";

export default function CadastroSalas() {
  const [nome, setNome] = useState("");
  const [capacidade, setCapacidade] = useState<number | "">("");
  const [tipo, setTipo] = useState("2D");

  const [salas, setSalas] = useState<Sala[]>([]);
  const [editId, setEditId] = useState<number | null>(null);

  useEffect(() => {
    carregarSalas();
  }, []);

  function carregarSalas() {
    listSalas().then((res) => setSalas(res.data));
  }

  function limparFormulario() {
    setNome("");
    setCapacidade("");
    setTipo("2D");
    setEditId(null);
  }

  async function salvarSala() {
    if (!nome || !capacidade || !tipo) {
      alert("Preencha todos os campos!");
      return;
    }

    const novaSala = {
      nome,
      capacidade: Number(capacidade),
      tipo,
    };

    if (editId === null) {
      await createSala(novaSala);
    } else {
      await updateSala(editId, novaSala);
    }

    carregarSalas();
    limparFormulario();
  }

  function editarSala(sala: Sala) {
    setNome(sala.nome);
    setCapacidade(sala.capacidade);
    setTipo(sala.tipo);
    setEditId(Number(sala.id));
  }

  async function excluirSala(id: number) {
    if (confirm("Deseja realmente excluir esta sala?")) {
      await deleteSala(id);
      carregarSalas();
    }
  }

  return (
    <div className="container mt-5 pt-5 text-white">
      <h2 className="mb-4">Cadastro de Salas</h2>

      {/* FORMULÁRIO */}
      <div className="card bg-dark p-4 mb-4">
        <div className="row g-3">

          <div className="col-md-6">
            <label className="form-label">Nome da Sala</label>
            <input
              type="text"
              className="form-control"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
            />
          </div>

          <div className="col-md-6">
            <label className="form-label">Capacidade</label>
            <input
              type="number"
              className="form-control"
              value={capacidade}
              onChange={(e) => setCapacidade(e.target.value ? Number(e.target.value) : "")}
            />
          </div>

          <div className="col-md-6">
            <label className="form-label">Tipo</label>
            <select
              className="form-select"
              value={tipo}
              onChange={(e) => setTipo(e.target.value)}
            >
              <option>2D</option>
              <option>3D</option>
              <option>IMAX</option>
            </select>
          </div>

          <div className="col-12">
            <button className="btn btn-danger w-100" onClick={salvarSala}>
              {editId === null ? "Salvar Sala" : "Salvar Alterações"}
            </button>
          </div>
        </div>
      </div>

      {/* LISTA DE SALAS */}
      <h3 className="mt-4">Salas Cadastradas</h3>
      <div className="row gy-3 mt-1">

        {salas.length === 0 && (
          <p className="text-center">Nenhuma sala cadastrada.</p>
        )}

        {salas.map((s) => (
          <div className="col-md-4" key={s.id}>
            <div className="card bg-dark text-white p-3 shadow">
              <h5>{s.nome}</h5>
              <p className="mb-1"><strong>Capacidade:</strong> {s.capacidade}</p>
              <p className="mb-1"><strong>Tipo:</strong> {s.tipo}</p>

              <div className="d-flex gap-2 mt-2">
                <button className="btn btn-warning w-50" onClick={() => editarSala(s)}>
                  Editar
                </button>
                <button className="btn btn-danger w-50" onClick={() => excluirSala(Number(s.id))}>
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
