const API_BASE_URL = "http://localhost:3001";

function formatarPreco(valor) {
  return Number(valor).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

async function carregarProdutos() {
  const grid = document.querySelector(".grid");
  if (!grid) return;

  try {
    const resposta = await fetch(`${API_BASE_URL}/produtos`);
    if (!resposta.ok) throw new Error("Falha ao carregar");

    const produtos = await resposta.json();
    if (!Array.isArray(produtos) || produtos.length === 0) {
      grid.innerHTML = '<article class="card"><p>Nenhum produto cadastrado.</p></article>';
      return;
    }

    grid.innerHTML = produtos
      .map(
        (produto) => `
          <article class="card">
            <span class="tag">Produto</span>
            <h2>${produto.nome ?? "-"}</h2>
            <p class="price">${formatarPreco(produto.preco ?? 0)}</p>
            <p>${produto.descricao || "Sem descricao."}</p>
            <div class="meta">
              <span>ID ${produto.id}</span>
            </div>
          </article>
        `
      )
      .join("");
  } catch (_error) {
    grid.innerHTML = '<article class="card"><p>Erro ao carregar produtos.</p></article>';
  }
}

carregarProdutos();
