/*
The site's motion (its look is in assets/site.css, under Motion): what's marked data-reveal eases in as it comes
into view, once; the bar takes its shadow once the page has moved. Nothing moves for anyone who has asked their
system for less motion, and without this script everything simply shows.
*/
;(function () {
  const root = document.documentElement
  const still = window.matchMedia('(prefers-reduced-motion: reduce)')

  // the bar's shadow, once the page is scrolled at all
  function scrolled () {
    root.classList.toggle('scrolled', window.scrollY > 4)
  }
  window.addEventListener('scroll', scrolled, { passive: true })
  scrolled()

  if (still.matches || !('IntersectionObserver' in window)) return

  // what comes into view: the home page's features (in turn), its side by side sections (the words from their
  // side, the picture from the other), the guide's cards and the closing words
  function mark (el, how, i) {
    if (!el || el.hasAttribute('data-reveal')) return
    el.setAttribute('data-reveal', how || '')
    if (i) el.style.setProperty('--i', i)
  }
  document.querySelectorAll('.features .feature').forEach((el, i) => mark(el, '', i % 4))
  document.querySelectorAll('.split').forEach(function (split) {
    const flip = split.classList.contains('flip')
    mark(split.querySelector(':scope > div'), flip ? 'right' : 'left')
    mark(split.querySelector(':scope > picture'), 'zoom', 1)
  })
  document.querySelectorAll('.guide-card').forEach((el, i) => mark(el, '', i))
  document.querySelectorAll('.closing > *').forEach((el, i) => mark(el, '', i))
  document.querySelectorAll('.doc .diagram').forEach(el => mark(el, 'zoom'))

  const seen = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return
      entry.target.classList.add('shown')
      seen.unobserve(entry.target)
    })
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 })

  document.querySelectorAll('[data-reveal]').forEach(el => seen.observe(el))
  root.classList.add('motion')
})()
