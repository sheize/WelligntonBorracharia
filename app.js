// app.js – lógica de interface
// Número do WhatsApp (com DDI 55 e DDD)
const cell = "5518988145567";

// Recebe lista e id de container
function renderCards(items, containerID) {
  const container = document.getElementById(containerID);
  container.innerHTML = "";
  items.forEach(item => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${item.imagem}" alt="${item.nome}">
      <div class="card-content">
        <h3>${item.nome}</h3>
        <p>${item.descricao || 'Produto de qualidade'}</p>
        ${
  item.preco
    ? item.mostrarAPartir
      ? `<div class="price">A partir de R$ ${item.preco.toFixed(2)}</div>`
      : `<div class="price">R$ ${item.preco.toFixed(2)}</div>`
    : "<div class='price'>Preço sob consulta</div>"
}
      </div>`;
    
    card.addEventListener('click', () => openModal(item));
    container.appendChild(card);
  });
}


// Inicialização por página
function initPage(tipo) {
  let lista = produtos.concat(servicos);         // home → mistura
  if (tipo === "pneu") lista = produtos.filter(p => p.categoria === "pneu");
  if (tipo === "servico") lista = servicos;

  renderCards(lista, "cards-container");

  // Busca dinâmica
  const buscaInput = document.getElementById("busca");
  if (buscaInput) {
    buscaInput.addEventListener("input", e => {
      const termo = e.target.value.toLowerCase();
      const filtrados = lista.filter(i => i.nome.toLowerCase().includes(termo));
      renderCards(filtrados, "cards-container");
    });
  }
}

const slides = document.querySelectorAll(".promo-slide");
let index = 0;

setInterval(() => {
  slides[index].classList.remove("ativo");
  index = (index + 1) % slides.length;
  slides[index].classList.add("ativo");
}, 4000);

// Carrossel Hero
let slideIndex = 1;
showSlide(slideIndex);

setInterval(() => {
  slideIndex++;
  if (slideIndex > 3) slideIndex = 1;
  showSlide(slideIndex);
}, 5000);

function currentSlide(n) {
  showSlide(slideIndex = n);
}

function showSlide(n) {
  const heroSlides = document.querySelectorAll(".hero-slide");
  const dots = document.querySelectorAll(".dot");
  
  if (n > heroSlides.length) slideIndex = 1;
  if (n < 1) slideIndex = heroSlides.length;
  
  heroSlides.forEach(slide => slide.classList.remove("active"));
  dots.forEach(dot => dot.classList.remove("active"));
  
  if (heroSlides[slideIndex - 1]) heroSlides[slideIndex - 1].classList.add("active");
  if (dots[slideIndex - 1]) dots[slideIndex - 1].classList.add("active");
}

// Modal
function openModal(item) {
  const modal = document.getElementById('productModal');
  document.getElementById('modalImage').src = item.imagem;
  document.getElementById('modalTitle').textContent = item.nome;
  document.getElementById('modalDescription').textContent = item.descricao || 'Produto de qualidade';
  
  const priceText = item.preco 
    ? item.mostrarAPartir 
      ? `A partir de R$ ${item.preco.toFixed(2)}`
      : `R$ ${item.preco.toFixed(2)}`
    : 'Preço sob consulta';
  document.getElementById('modalPrice').textContent = priceText;
  
  document.getElementById('whatsappBtn').onclick = () => {
    window.open(`https://wa.me/${cell}?text=Olá! Gostaria de ${encodeURIComponent(item.nome)}`, '_blank');
  };
  
  modal.style.display = 'block';
}

function closeModal() {
  document.getElementById('productModal').style.display = 'none';
}

// Event listeners
document.querySelector('.close').onclick = closeModal;
window.onclick = (event) => {
  const modal = document.getElementById('productModal');
  if (event.target === modal) closeModal();
};

