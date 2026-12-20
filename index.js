// Menu no celular
const botaoMenu = document.querySelector('.header__menu')
const menu = document.querySelector('.header__navegacao')

function alternarMenu(aberto) {
  menu.classList.toggle('header__navegacao--ativo', aberto)
  botaoMenu.setAttribute('aria-expanded', aberto)
}

botaoMenu.addEventListener('click', () => {
  alternarMenu(botaoMenu.getAttribute('aria-expanded') !== 'true')
})

menu.addEventListener('click', (evento) => {
  if (evento.target.closest('a')) alternarMenu(false)
})

document.addEventListener('keydown', (evento) => {
  if (evento.key === 'Escape' && botaoMenu.getAttribute('aria-expanded') === 'true') {
    alternarMenu(false)
    botaoMenu.focus()
  }
})

// Barra de contato no celular: some enquanto a abertura, o contato ou o rodapé já estão na tela
const barra = document.querySelector('.barra')
const visiveis = new Set()
const observador = new IntersectionObserver((entradas) => {
  entradas.forEach(({ target, isIntersecting }) => {
    isIntersecting ? visiveis.add(target) : visiveis.delete(target)
  })
  barra.classList.toggle('barra--visivel', visiveis.size === 0)
})
document.querySelectorAll('.banner, .contato, .footer').forEach((secao) => observador.observe(secao))

// Carrossel da galeria
const trilho = document.querySelector('.galeria__lista')
const pontos = document.querySelector('.galeria__pontos')

function irParaPagina(pagina) {
  const total = pontos.children.length
  trilho.scrollTo({ left: ((pagina + total) % total) * trilho.clientWidth })
}

function paginaAtual() {
  return Math.round(trilho.scrollLeft / trilho.clientWidth)
}

function marcarPonto() {
  const atual = paginaAtual();
  [...pontos.children].forEach((ponto, indice) => {
    ponto.setAttribute('aria-current', indice === atual)
  })
}

function criarPontos() {
  if (!trilho.clientWidth) return
  const total = Math.max(1, Math.round(trilho.scrollWidth / trilho.clientWidth))
  if (total !== pontos.children.length) {
    pontos.replaceChildren(...Array.from({ length: total }, (_, indice) => {
      const ponto = document.createElement('button')
      ponto.type = 'button'
      ponto.className = 'galeria__ponto'
      ponto.setAttribute('aria-label', `Ir para a página ${indice + 1} da galeria`)
      ponto.addEventListener('click', () => irParaPagina(indice))
      return ponto
    }))
  }
  marcarPonto()
}

document.querySelector('.galeria__seta--anterior').addEventListener('click', () => irParaPagina(paginaAtual() - 1))
document.querySelector('.galeria__seta--proxima').addEventListener('click', () => irParaPagina(paginaAtual() + 1))
trilho.addEventListener('scroll', marcarPonto, { passive: true })
new ResizeObserver(criarPontos).observe(trilho)

// Galeria ampliada
const fotos = [...document.querySelectorAll('.galeria__img')]
const modal = document.querySelector('.modal')
const modalImg = modal.querySelector('.modal__img')
const modalTexto = modal.querySelector('.modal__texto')
const modalContador = modal.querySelector('.modal__contador')
let fotoAtual = 0

function mostrarFoto(indice) {
  fotoAtual = (indice + fotos.length) % fotos.length
  const foto = fotos[fotoAtual]
  modalImg.src = foto.src
  modalImg.alt = foto.alt
  modalTexto.textContent = foto.alt
  modalContador.textContent = `${fotoAtual + 1} / ${fotos.length}`
}

fotos.forEach((foto, indice) => {
  foto.closest('button').addEventListener('click', () => {
    mostrarFoto(indice)
    modal.showModal()
  })
})

modal.querySelector('.modal__botao--anterior').addEventListener('click', () => mostrarFoto(fotoAtual - 1))
modal.querySelector('.modal__botao--proxima').addEventListener('click', () => mostrarFoto(fotoAtual + 1))
modal.querySelector('.modal__botao--fechar').addEventListener('click', () => modal.close())

modal.addEventListener('click', (evento) => {
  if (evento.target === modal) modal.close()
})

modal.addEventListener('keydown', (evento) => {
  if (evento.key === 'ArrowLeft') mostrarFoto(fotoAtual - 1)
  if (evento.key === 'ArrowRight') mostrarFoto(fotoAtual + 1)
})
