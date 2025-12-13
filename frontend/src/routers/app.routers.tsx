import { Route, Routes } from "react-router-dom"
import { HomePages } from "../pages/HomePages"
import { SobrePages } from "../pages/SobrePages"
import { UsuarioPages } from "../pages/UsuarioPages"


import CadastroFilmes from "../pages/CadastroFilmes/CadastroFilmes";   // ← ADICIONADO
import CadastroSalas from "../pages/CadastroSalas/CadastroSalas";

import CadastroSessoes from "../pages/CadastroSessoes/CadastroSessoes";
import VendaIngressos from "../pages/VendaIngressos/VendaIngressos";
import Sessoes from "../pages/Sessoes/Sessoes";

export const AppRouter = () => {
  return (
    <>
        <Routes>
            <Route path="/" element={<HomePages />} />
            <Route path="/sobre" element={<SobrePages />} />
            <Route path="/usuario" element={<UsuarioPages />} />

            <Route path="/cadastro-filmes" element={<CadastroFilmes />} />   {/* ← ADICIONADO */}
            <Route path="/cadastro-salas" element={<CadastroSalas />} />


            <Route path="/cadastro-sessoes" element={<CadastroSessoes />} />
            <Route path="/venda-ingressos" element={<VendaIngressos />} />
            <Route path="/sessoes" element={<Sessoes />} />


            
        </Routes>
    </>
    )
}
