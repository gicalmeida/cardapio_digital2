import React, { useState, useEffect } from 'react';
import './AdminEditarProduto.css';

export default function AdminEditarProduto({ produto, onFechar, onSalvar }) {
  const [formData, setFormData] = useState({
    nome: '',
    precoUnitario: '',
    quantidadeMinima: 1,
    descricao: '',
    imagemUrl: '',
  });
  const [salvando, setSalvando] = useState(false);

  useEffect(() => {
    if (produto) {
      setFormData({
        nome: produto.nome || '',
        precoUnitario: produto.precoUnitario ?? produto.preco ?? '',
        quantidadeMinima: produto.quantidadeMinima ?? 1,
        descricao: produto.descricao || '',
        imagemUrl: produto.imagemUrl || (typeof produto.imagem === 'string' ? produto.imagem : ''),
      });
    } else {
      setFormData({
        nome: '',
        precoUnitario: '',
        quantidadeMinima: 1,
        descricao: '',
        imagemUrl: '',
      });
    }
  }, [produto]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const precoNum = parseFloat(formData.precoUnitario);
    const qtdMinNum = parseInt(formData.quantidadeMinima, 10) || 1;

    if (!formData.nome.trim() || Number.isNaN(precoNum) || precoNum <= 0) {
      alert('Informe um nome e um preço unitário maior que zero.');
      return;
    }

    try {
      setSalvando(true);
      await onSalvar({
        idProduto: produto ? (produto.idProduto ?? produto.id) : undefined,
        nome: formData.nome.trim(),
        precoUnitario: precoNum,
        quantidadeMinima: qtdMinNum,
        descricao: formData.descricao.trim(),
        imagemUrl: formData.imagemUrl.trim() || null,
      });
    } finally {
      setSalvando(false);
    }
  };

  return (
    <div className="modal-admin-overlay" onClick={onFechar}>
      <div className="modal-admin-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-admin-header">
          <h3>{produto ? 'Editar Produto' : 'Novo Produto'}</h3>
          <button type="button" className="btn-fechar-modal" onClick={onFechar}>
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-admin-form">
          <div className="form-group">
            <label>Nome do Doce</label>
            <input
              type="text"
              name="nome"
              value={formData.nome}
              onChange={handleChange}
              required
              placeholder="Ex: Brigadeiro Gourmet de Leite Ninho"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Preço Unitário (R$)</label>
              <input
                type="number"
                step="0.01"
                min="0.01"
                name="precoUnitario"
                value={formData.precoUnitario}
                onChange={handleChange}
                required
                placeholder="4.50"
              />
            </div>

            <div className="form-group">
              <label>Quantidade Mínima</label>
              <input
                type="number"
                min="1"
                step="1"
                name="quantidadeMinima"
                value={formData.quantidadeMinima}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>URL da Imagem (opcional)</label>
            <input
              type="text"
              name="imagemUrl"
              value={formData.imagemUrl}
              onChange={handleChange}
              placeholder="Ex: https://exemplo.com/brigadeiro.jpg"
            />
          </div>

          <div className="form-group">
            <label>Descrição</label>
            <textarea
              name="descricao"
              rows="3"
              value={formData.descricao}
              onChange={handleChange}
              placeholder="Descreva os ingredientes, recheio ou detalhes do doce..."
            />
          </div>

          <div className="modal-admin-actions">
            <button type="button" className="btn-cancelar" onClick={onFechar} disabled={salvando}>
              Cancelar
            </button>
            <button type="submit" className="btn-salvar" disabled={salvando}>
              {salvando
                ? 'Salvando...'
                : produto
                ? 'Salvar Alterações'
                : 'Cadastrar Produto'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}