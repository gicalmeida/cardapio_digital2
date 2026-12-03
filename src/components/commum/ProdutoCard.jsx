import './ProdutoCard.css';

export default function ProdutoCard({ produto, onAcao, onExcluir, modo = 'cliente' }) {
  const handleExcluirClick = (e) => {
    e.stopPropagation();
    if (onExcluir) {
      onExcluir(e, produto);
    }
  };

  return (
    <div className="produto-card" onClick={() => onAcao && onAcao(produto)}>
      <div className="produto-card-img">
        <img src={produto.imagem} alt={produto.nome} loading="lazy" />
      </div>

      <div className="produto-card-info">
        <h3 className="produto-card-title">{produto.nome}</h3>
        <p className="produto-card-desc">{produto.descricaoCurta}</p>

        <div className="produto-card-footer">
          <div className="preco-container">
            <span className="produto-card-preco">
              R$ {Number(produto.preco || 0).toFixed(2).replace('.', ',')}
            </span>
            {produto.unidadesInfo && (
              <span className="produto-card-unidade">{produto.unidadesInfo}</span>
            )}
          </div>

          {modo === 'admin' && (
            <div className="admin-card-actions" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className="btn-editar-card"
                onClick={() => onAcao && onAcao(produto)}
              >
                Editar
              </button>
              {onExcluir && (
                <button
                  type="button"
                  className="btn-excluir-card"
                  onClick={handleExcluirClick}
                >
                  Excluir
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}