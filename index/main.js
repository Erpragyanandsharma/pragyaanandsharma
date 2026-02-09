/*=============== HOME SPLIT TEXT ===============*/
const { animate, splitText, stagger} = anime

const { chars:chars1 } = splitText('.home__profession-1', { chars: true })
const { chars:chars2 } = splitText('.home__profession-2', { chars: true })



animate(chars1, {
  y: [
    { to: ['100%', '0%'] },
    { to: '-100%', delay:4000, ease: 'in(3)' }
  ],
  duration: 900,
  ease: 'out(3)',
  delay: stagger(80),
  loop: true,
});

animate(chars2, {
  y: [
    { to: ['100%', '0%'] },
    { to: '-100%', delay:4000, ease: 'in(3)' }
  ],
  duration: 900,
  ease: 'out(3)',
  delay: stagger(80),
  loop: true,
});



/*=============== SWIPER PROJECTS ===============*/
const swiperProjects = new Swiper('.projects__swiper', {
  loop: true,
  spaceBetween: 24,
  slidesPerView: 'auto',
  grabCursor: true,
  speed: 600,

 
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },

  autoplay: {
  delay: 3000,
  disbleOnInteraction: false,
}
});



/*=============== WORK TABS ===============*/
const tabs = document.querySelectorAll('[data-target]'),
      tabContents = document.querySelectorAll('[data-content]')

tabs.forEach((tab) => {
  tab.addEventListener('click' , () => {
    const targetSelector = tab.dataset.target,
          targetContent = document.querySelector(targetSelector)

    // disable 
    tabContents.forEach((content) => content.classList.remove('work-active'))
    tabs.forEach((t) => t.classList.remove('work-active'))

    // active
    tab.classList.add('work-active')
    targetContent.classList.add('work-active')

  })
})

/*=============== SERVICES ACCORDION ===============*/
const servicesButtons = document.querySelectorAll('.services__button')

servicesButtons.forEach(buttton => {
  // add 
  const heightInfo = document.querySelector('.services__info')
  heightInfo.style.height = heightInfo.scrollHeight + 'px'

  buttton.addEventListener('click', () =>{
    const servicesCards = document.querySelectorAll('.services__card'),
          currentCard = buttton.parentNode,
          currentInfo = currentCard.querySelector('.services__info'),
          isCardOpen = currentCard.classList.contains('services-open')

    // close all
    servicesCards.forEach(card => {
      card.classList.replace('services-open', 'services-close')
      
      const info = card.querySelector('.services__info')
            info.style.height = '0'
    })

    // open 
    if(!isCardOpen){
      currentCard.classList.replace('services-close', 'services-open')
      currentInfo.style.height = currentInfo.scrollHeight + 'px'
    }
  })
})

/*=============== TESTIMONIALS OF DUPLICATE CARDS ===============*/


/*=============== COPY EMAIL IN CONTACT ===============*/
const copyBtn = document.getElementById('contact-btn'),
      copyEmail = document.getElementById('contact-email').textContent

copyBtn.addEventListener('click', () => {
  // use copy
  navigator.clipboard.writeText(copyEmail).then(() => {
    copyBtn.innerHTML = 'Email copied <i class="ri-check-line"></i>'

    // restore
    setTimeout(() => {
      copyBtn.innerHTML = ' Copy email <i class="ri-file-copy-line"></i>'
    }, 2000)
  })
})      

/*=============== CURRENT YEAR OF THE FOOTER ===============*/ 
const textYear = document.getElementById('footer__year'),
      currentYear = new Data.getFullYear()

      // Each year
textYear.textContent = currentYear

/*=============== SCROLL SECTIONS ACTIVE LINK ===============*/
const sections = document.querySelectorAll('section[id]')

const scrollActive = () => {
  // we get the position by scrolling
  const scrollY = window.scrollY

  sections.forEach(section => {
    const id = section.id,// id of each 
          top = section.offsetTop - 50, //id of each section
          height = section.offsetHeight, // element
          link = document.querySelector('.nav__menu a[href*=' + id  + ']') //id nav

    if(!link) return
    
    link.classList.toggle('active-link', scrollY > top && scrollY <= top + height)
  })
}
window.addEventListener('scroll', scrollActive)

/*=============== CUSTOM CURSOR ===============*/


/* Hide custom cursor on links */


/*=============== SCROLL REVEAL ANIMATION ===============*/