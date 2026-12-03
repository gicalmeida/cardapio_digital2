import React, { useEffect, useState } from 'react';
import './AdminDashboard.css';
import { api } from '../../services/api';

export default function AdminDashboard({ onNavegar }) {
  const [stats, setStats] = useState({
    novos: 0,
    preparo: 0,
    prontos: 0,
    finalizados: 0,
  });

  useEffect(() => {
    const carregarResumo = async () => {
      try {
        const pedidos = await api.listarPedidosAdmin();
        if (!Array.isArray(pedidos)) return;

        const novos = pedidos.filter((p) => p.situacao === 'Recebido').length;
        const preparo = pedidos.filter((p) => p.situacao === 'Em Preparo').length;
        const prontos = pedidos.filter((p) => p.situacao === 'Saiu para Entrega').length;
        const finalizados = pedidos.filter(
          (p) => p.situacao === 'Entregue' || p.situacao === 'Cancelado'
        ).length;

        setStats({ novos, preparo, prontos, finalizados });
      } catch {
        // Mantém zerado caso não haja permissão ou conexão no momento
      }
    };

    carregarResumo();
  }, []);

  return (
    <div className="admin-dashboard">
      <div className="dashboard-cards">
        <div className="card-stat">
          <h4>Novos Pedidos</h4>
          <span className="stat-number">{stats.novos}</span>
        </div>
        <div className="card-stat">
          <h4>Em Preparo</h4>
          <span className="stat-number">{stats.preparo}</span>
        </div>
        <div className="card-stat">
          <h4>Saiu para Entrega</h4>
          <span className="stat-number">{stats.prontos}</span>
        </div>
        <div className="card-stat">
          <h4>Finalizados</h4>
          <span className="stat-number">{stats.finalizados}</span>
        </div>
      </div>

      <div className="dashboard-atalho">
        <button type="button" onClick={() => onNavegar('produtos')}>
          🧁 Gerenciar Produtos
        </button>
      </div>
    </div>
  );
}