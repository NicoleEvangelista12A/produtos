function formatarPreco(valor) {
  return Number(valor).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });
}

function montarLinhaProduto(produto) {
  return `
    <tr>
      <td>${produto.id}</td>
      <td>${produto.nome}</td>
      <td>${formatarPreco(produto.preco)}</td>
      <td>${produto.descricao || '-'}</td>
      <td class="acoes-coluna">
        <button
          class="btn-excluir"
          data-id="${produto.id}"
          data-nome="${produto.nome}"
          title="Excluir produto"
          aria-label="Excluir ${produto.nome}"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M9 3h6l1 2h4v2H4V5h4l1-2zm-2 6h2v9H7V9zm4 0h2v9h-2V9zm4 0h2v9h-2V9z" />
          </svg>
        </button>
      </td>
    </tr>
  `;
}

async function excluirProduto(id, nome) {
  const confirmar = window.confirm(`Deseja excluir o produto "${nome}"?`);
  if (!confirmar) {
    return;
  }

  try {
    const resposta = await fetch(`${API_BASE_URL}/produtos/${id}`, {
      method: 'DELETE'
    });

    if (!resposta.ok) {
      if (resposta.status === 404) {
        alert('Produto nao encontrado.');
      } else {
        alert('Nao foi possivel excluir o produto.');
      }
      return;
    }

    await carregarProdutos();
  } catch (_error) {
    alert('Erro ao excluir produto.');
  }
}

async function carregarProdutos() {
  const tbody = document.getElementById('produtos-body');

  try {
    const resposta = await fetch(`${API_BASE_URL}/produtos`);
    if (!resposta.ok) {
      throw new Error('Falha na requisicao');
    }

    const produtos = await resposta.json();

    if (!produtos.length) {
      tbody.innerHTML = '<tr><td colspan="5">Nenhuma peca ou acessorio cadastrado.</td></tr>';
      return;
    }

    tbody.innerHTML = produtos.map(montarLinhaProduto).join('');
  } catch (_error) {
    tbody.innerHTML = '<tr><td colspan="5">Erro ao carregar catalogo de moda.</td></tr>';
  }
}

document.addEventListener('click', (event) => {
  const botao = event.target.closest('.btn-excluir');
  if (!botao) {
    return;
  }

  const id = Number(botao.dataset.id);
  const nome = botao.dataset.nome || 'produto';

  if (!Number.isInteger(id) || id <= 0) {
    alert('ID invalido para exclusao.');
    return;
  }

  excluirProduto(id, nome);
});

carregarProdutos();
