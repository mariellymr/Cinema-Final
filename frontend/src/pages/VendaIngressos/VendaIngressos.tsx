import { useEffect, useState } from "react";
import { listSessoes } from "../../services/SessoesService";
import { listFilmes } from "../../services/FilmesService";
import { listSalas } from "../../services/SalasService";
import { createIngresso } from "../../services/IngressosService";

import type { Sessao } from "../../models/Sessao";
import type { Filme } from "../../models/Filme";
import type { Sala } from "../../models/Sala";

export default function VendaIngressos() {
  const [sessoes, setSessoes] = useState<Sessao[]>([]);
  const [filmes, setFilmes] = useState<Filme[]>([]);
  const [salas, setSalas] = useState<Sala[]>([]);

  const [sessaoId, setSessaoId] = useState("");
  const [cliente, setCliente] = useState("");
  const [cpf, setCpf] = useState("");
  const [assento, setAssento] = useState("");
  const [pagamento, setPagamento] = useState("Cartão");

  // Combos
  const combos = [
    { nome: "Sem combo", preco: 0 },
    { nome: "Combo Pipoca Pequena + Refri", preco: 15 },
    { nome: "Combo Pipoca Média + Refri", preco: 22 },
    { nome: "Combo Pipoca Grande + Refri", preco: 29 },
    { nome: "Combo Premium (Pipoca + 2 Refri + Chocolate)", preco: 39 },
  ];

  const [comboSelecionado, setComboSelecionado] = useState("Sem combo");
  const [valorCombo, setValorCombo] = useState(0);

  const [precoSessao, setPrecoSessao] = useState(0);

  // Carregar sessões + filmes + salas
  useEffect(() => {
    async function carregar() {
      const [sessoesRes, filmesRes, salasRes] = await Promise.all([
        listSessoes(),
        listFilmes(),
        listSalas(),
      ]);

      setSessoes(sessoesRes.data);
      setFilmes(filmesRes.data);
      setSalas(salasRes.data);
    }
    carregar();
  }, []);

  function getFilmeNome(id: string) {
    return filmes.find((f) => String(f.id) === String(id))?.titulo ?? "—";
  }

  function getSalaNome(id: string) {
    return salas.find((s) => String(s.id) === String(id))?.nome ?? "—";
  }

  // Atualiza preço
  useEffect(() => {
    const sessao = sessoes.find((s) => String(s.id) === String(sessaoId));
    if (sessao) {
      setPrecoSessao(Number(sessao.preco));
    }
  }, [sessaoId, sessoes]);

  function atualizarCombo(nome: string) {
    setComboSelecionado(nome);
    const c = combos.find((cb) => cb.nome === nome);
    setValorCombo(c?.preco ?? 0);
  }

  async function salvarIngresso() {
    if (!sessaoId || !cliente || !cpf || !assento) {
      alert("Preencha todos os campos!");
      return;
    }

    const valorFinal = precoSessao + valorCombo;

    await createIngresso({
      sessaoId,
      cliente,
      cpf,
      assento,
      pagamento,
      combo: comboSelecionado,
      valorFinal,
    });

    alert("Venda registrada com sucesso!");
    setSessaoId("");
    setCliente("");
    setCpf("");
    setAssento("");
    setPagamento("Cartão");
    atualizarCombo("Sem combo");
  }

  return (
    <div className="container mt-5 pt-5 text-white">

      <h2 className="mb-4">Venda de Ingressos</h2>

      <div className="card bg-dark p-4">

        <div className="row g-3">

          {/* SELECT DE SESSÃO */}
          <div className="col-md-6">
            <label className="form-label text-white">Sessão</label>
            <select
              className="form-select"
              value={sessaoId}
              onChange={(e) => setSessaoId(e.target.value)}
            >
              <option value="">Selecione...</option>

              {sessoes.map((s) => (
                <option key={s.id} value={String(s.id)}>
                  🎬 {getFilmeNome(s.filmeId)} | Sala: {getSalaNome(s.salaId)} |{" "}
                  {s.dataHora} — R$ {s.preco}
                </option>
              ))}

            </select>
          </div>

          {/* CLIENTE */}
          <div className="col-md-6">
            <label className="form-label text-white">Nome do Cliente</label>
            <input
              type="text"
              className="form-control"
              value={cliente}
              onChange={(e) => setCliente(e.target.value)}
            />
          </div>

          {/* CPF */}
          <div className="col-md-6">
            <label className="form-label text-white">CPF</label>
            <input
              type="text"
              className="form-control"
              value={cpf}
              onChange={(e) => setCpf(e.target.value)}
              placeholder="000.000.000-00"
            />
          </div>

          {/* ASSENTO */}
          <div className="col-md-6">
            <label className="form-label text-white">Assento</label>
            <input
              type="text"
              className="form-control"
              value={assento}
              onChange={(e) => setAssento(e.target.value)}
              placeholder="Ex: A10"
            />
          </div>

          {/* PAGAMENTO */}
          <div className="col-md-6">
            <label className="form-label text-white">Pagamento</label>
            <select
              className="form-select"
              value={pagamento}
              onChange={(e) => setPagamento(e.target.value)}
            >
              <option>Cartão</option>
              <option>Pix</option>
              <option>Dinheiro</option>
            </select>
          </div>

          {/* COMBOS */}
          <div className="col-md-12">
            <label className="form-label text-white">Combos / Lanches</label>
            <select
              className="form-select"
              value={comboSelecionado}
              onChange={(e) => atualizarCombo(e.target.value)}
            >
              {combos.map((c) => (
                <option key={c.nome}>{c.nome}</option>
              ))}
            </select>
            <small className="text-info">
              Preço do combo selecionado: R$ {valorCombo}
            </small>
          </div>

          {/* PREÇO FINAL */}
          <div className="col-md-12">
            <h4 className="text-warning mt-3">
              Preço Final: R$ {precoSessao + valorCombo}
            </h4>
          </div>

          <div className="col-12 mt-2">
            <button
              className="btn btn-danger w-100"
              onClick={salvarIngresso}
            >
              Confirmar Venda
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}
