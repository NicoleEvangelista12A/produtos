function formatarPreco(valor) {
  return Number(valor).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });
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
      tbody.innerHTML = '<tr><td colspan="4">Nenhuma peca ou acessorio cadastrado.</td></tr>';
      return;
    }

    tbody.innerHTML = produtos
      .map(
        (produto) => `
          <tr>
            <td>${produto.id}</td>
            <td>${produto.nome}</td>
            <td>${formatarPreco(produto.preco)}</td>
            <td>${produto.descricao || '-'}</td>
          </tr>
        `
      )
      .join('');
  } catch (_error) {
    tbody.innerHTML = '<tr><td colspan="4">Erro ao carregar catalogo de moda.</td></tr>';
  }
}

carregarProdutos();
