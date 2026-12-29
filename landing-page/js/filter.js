/**
 * Gestão de stock de armazém - Filtro de Artigos de Demonstração
 * Requisito R3: JavaScript sem framework (DOM e Eventos)
 * Unidade Curricular: Programação Web (Front-End)
 */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Seleção de Elementos do DOM
  const searchInput = document.getElementById("filtro-pesquisa");
  const filterButtons = document.querySelectorAll(".btn-filter");
  const productCards = document.querySelectorAll(".artigo-card");
  const emptyMessage = document.getElementById("filtro-vazio");

  let currentCategory = "all";

  // 2. Função Central de Filtragem (combina categoria selecionada e texto de pesquisa)
  function applyFilters() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    let visibleCount = 0;

    productCards.forEach((card) => {
      const cardCategory = card.getAttribute("data-category");
      const cardText = card.textContent.toLowerCase();

      // Verifica se o artigo pertence à categoria ativa
      const matchesCategory = currentCategory === "all" || cardCategory === currentCategory;

      // Verifica se o texto de pesquisa está contido no cartão
      const matchesSearch = searchTerm === "" || cardText.includes(searchTerm);

      if (matchesCategory && matchesSearch) {
        card.style.display = "block";
        visibleCount++;
      } else {
        card.style.display = "none";
      }
    });

    // Exibe mensagem caso nenhum artigo coincida
    if (emptyMessage) {
      emptyMessage.style.display = visibleCount === 0 ? "block" : "none";
    }
  }

  // 3. Evento de Pesquisa por Texto (Input em tempo real)
  if (searchInput) {
    searchInput.addEventListener("input", applyFilters);
  }

  // 4. Evento de Clique nos Botões de Categoria
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Remove classe ativa de todos e adiciona ao botão clicado
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      // Atualiza categoria e aplica filtros
      currentCategory = btn.getAttribute("data-category");
      applyFilters();
    });
  });
});
