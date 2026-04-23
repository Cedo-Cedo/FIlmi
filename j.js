
const total = document.querySelector('.total')

let tota = 0

document.addEventListener('click', (e) => {
  const filme = e.target.closest('.Filme')
  if (!filme) return

  const quantidade = filme.querySelector('.quantidade')
  const preco = filme.querySelector('.preço')

  let quanti = Number(quantidade.textContent)
const pre = Number(preco.textContent)






  if (e.target.classList.contains('mais')) {
    quanti++
    tota += pre
  }

  if (e.target.classList.contains('menos') && quanti > 0) {
    quanti--
    tota -= pre
  }

  quantidade.textContent = quanti
  total.textContent = `Total: R$ ${tota.toFixed(2)}`
})

