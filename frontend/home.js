async function carregarResumo() {
  try {
    const resposta = await fetch(`${API_BASE_URL}/produtos`);
    if (!resposta.ok) {
      throw new Error('Falha ao carregar produtos');
    }

    const produtos = await resposta.json();
    const totalProdutos = produtos.length;
    const valorTotal = produtos.reduce((acc, item) => acc + Number(item.preco || 0), 0);

    document.getElementById('total-produtos').textContent = String(totalProdutos);
    document.getElementById('valor-total').textContent = valorTotal.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    });
  } catch (_error) {
    document.getElementById('total-produtos').textContent = 'Erro';
    document.getElementById('valor-total').textContent = 'Erro';
  }
}

carregarResumo();
