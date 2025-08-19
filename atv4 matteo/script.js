let produtos = JSON.parse(localStorage.getItem("produtos")) || [];

const form = document.getElementById("form-produto");
const listaProdutos = document.getElementById("lista-produtos");
const campoBusca = document.getElementById("busca");

// Modal de confirmação
const modal = document.getElementById("modal-confirmacao");
const btnSim = document.getElementById("btn-sim");
const btnNao = document.getElementById("btn-nao");

let indexParaRemover = null;

function salvarNoLocalStorage() {
  localStorage.setItem("produtos", JSON.stringify(produtos));
}

function renderizarProdutos(filtrados = null) {
  listaProdutos.innerHTML = "";
  const lista = filtrados || produtos;

  if (lista.length === 0) {
    listaProdutos.innerHTML = "<li>Nenhum produto cadastrado.</li>";
    return;
  }

  lista.forEach((produto, index) => {
    const realIndex = filtrados ? produtos.indexOf(produto) : index;

    const item = document.createElement("li");
    item.innerHTML = `
      <span>
        <strong>${produto.nome}</strong> - ${produto.quantidade} unidades - R$ ${produto.preco.toFixed(2)}
      </span>
      <button class="btn-excluir" data-index="${realIndex}" title="Remover">🗑️</button>
    `;
    listaProdutos.appendChild(item);
  });
}

// Abrir modal ao clicar na lixeira
listaProdutos.addEventListener("click", (e) => {
  if (e.target.classList.contains("btn-excluir")) {
    const index = parseInt(e.target.getAttribute("data-index"));
    removerProduto(index);
  }
});

function removerProduto(index) {
  indexParaRemover = index;
  modal.style.display = "flex";
}

// Ação ao clicar em "Sim"
btnSim.addEventListener("click", () => {
  if (indexParaRemover !== null) {
    produtos.splice(indexParaRemover, 1);
    salvarNoLocalStorage();
    filtrarProdutos();
    indexParaRemover = null;
  }
  modal.style.display = "none";
});

// Ação ao clicar em "Não"
btnNao.addEventListener("click", () => {
  modal.style.display = "none";
  indexParaRemover = null;
});

// Cadastro
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const quantidade = parseInt(document.getElementById("quantidade").value);
  const preco = parseFloat(document.getElementById("preco").value);

  if (!nome || isNaN(quantidade) || isNaN(preco)) {
    alert("Preencha todos os campos corretamente.");
    return;
  }

  produtos.push({ nome, quantidade, preco });
  salvarNoLocalStorage();
  form.reset();
  filtrarProdutos();
});

// Busca ao vivo
campoBusca.addEventListener("input", filtrarProdutos);

function filtrarProdutos() {
  const termo = campoBusca.value.toLowerCase().trim();
  if (termo === "") {
    renderizarProdutos();
    return;
  }

  const filtrados = produtos.filter((produto) =>
    produto.nome.toLowerCase().includes(termo)
  );
  renderizarProdutos(filtrados);
}

// Inicializa
renderizarProdutos();