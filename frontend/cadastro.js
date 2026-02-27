const API_BASE_URL = 'http://localhost:3001';
const form = document.getElementById('produtoForm');

if (form) {
  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const nomeEl = document.getElementById('nome');
    const precoEl = document.getElementById('preco');
    const descricaoEl = document.getElementById('descricao');

    const payload = {
      nome: nomeEl.value.trim(),
      preco: Number(precoEl.value),
      descricao: descricaoEl.value.trim()
    };

    try {
      const resposta = await fetch(`${API_BASE_URL}/produtos`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (!resposta.ok) {
        throw new Error('Nao foi possivel salvar');
      }

      form.reset();
      alert('Produto cadastrado com sucesso.');
      window.location.href = 'produtos.html';
    } catch (_error) {
      alert('Erro ao cadastrar produto.');
    }
  });
}

