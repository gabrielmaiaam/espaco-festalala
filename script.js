// Número do WhatsApp: altere somente aqui
const WHATSAPP = '5585988042096';

// Monta os links com uma mensagem pronta para cada botão
document.querySelectorAll('[data-wa]').forEach(a => {
  a.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(a.dataset.wa)}`;
  a.target = '_blank';
  a.rel = 'noopener';
});

// Menu do celular
const botao = document.querySelector('.menu-btn');
const menu = document.getElementById('menu');
function alternarMenu(abrir) {
  menu.classList.toggle('aberto', abrir);
  botao.setAttribute('aria-expanded', abrir);
  botao.textContent = abrir ? 'Fechar' : 'Menu';
}
botao.addEventListener('click', () => alternarMenu(!menu.classList.contains('aberto')));
menu.addEventListener('click', e => e.target.closest('a') && alternarMenu(false));
document.addEventListener('keydown', e => e.key === 'Escape' && alternarMenu(false));

// Galeria ampliada
const fotos = [...document.querySelectorAll('.galeria img')];
const caixa = document.querySelector('.lightbox');
const grande = caixa.querySelector('img');
let atual = 0;
function mostrar(i) {
  atual = (i + fotos.length) % fotos.length;
  grande.src = fotos[atual].src;
  grande.alt = fotos[atual].alt;
}
fotos.forEach((foto, i) => foto.parentElement.addEventListener('click', () => { mostrar(i); caixa.showModal(); }));
caixa.addEventListener('click', e => {
  if (e.target.dataset.passo) mostrar(atual + Number(e.target.dataset.passo));
  else if (e.target === caixa || 'fechar' in e.target.dataset) caixa.close();
});
caixa.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') mostrar(atual + 1);
  if (e.key === 'ArrowLeft') mostrar(atual - 1);
});

// Entrada suave das seções
if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  const obs = new IntersectionObserver(itens => itens.forEach(item => {
    if (item.isIntersecting) { item.target.classList.add('visivel'); obs.unobserve(item.target); }
  }), { rootMargin: '0px 0px -60px' });
  document.querySelectorAll('.reveal').forEach(s => obs.observe(s));
}

document.getElementById('ano').textContent = new Date().getFullYear();
