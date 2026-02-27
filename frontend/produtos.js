const API_BASE_URL = "http://localhost:3001";

function formatarPreco(valor) {
  return Number(valor).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

async function excluirProduto(id, nome) {
  const confirmar = window.confirm(`Deseja excluir o produto "${nome}"?`);
  if (!confirmar) return;

  try {
    const resposta = await fetch(`${API_BASE_URL}/produtos/${id}`, {
      method: "DELETE",
    });

    if (!resposta.ok || resposta.status !== 204) {
      if (resposta.status === 404) {
        alert("Produto nao encontrado.");
      } else {
        alert("Nao foi possivel excluir o produto.");
      }
      return;
    }

    await carregarProdutos();
    alert("Produto excluido com sucesso.");
  } catch (_error) {
    alert("Erro ao excluir produto.");
  }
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
              <button
                class="btn-excluir"
                data-id="${produto.id}"
                data-nome="${produto.nome ?? "produto"}"
                title="Excluir produto"
                aria-label="Excluir ${produto.nome ?? "produto"}"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path d="M9 3h6l1 2h4v2H4V5h4l1-2zm-2 6h2v9H7V9zm4 0h2v9h-2V9zm4 0h2v9h-2V9z" />
                </svg>
              </button>
            </div>
          </article>
        `
      )
      .join("");
  } catch (_error) {
    grid.innerHTML = '<article class="card"><p>Erro ao carregar produtos.</p></article>';
  }
}

document.addEventListener("click", (event) => {
  const botaoExcluir = event.target.closest(".btn-excluir");
  if (!botaoExcluir) return;

  const id = Number(botaoExcluir.dataset.id);
  const nome = botaoExcluir.dataset.nome || "produto";

  if (!Number.isInteger(id) || id <= 0) {
    alert("ID invalido para exclusao.");
    return;
  }

  excluirProduto(id, nome);
});

carregarProdutos();

