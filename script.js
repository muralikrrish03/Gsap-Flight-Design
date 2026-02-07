 // Initialize Lenis
  const lenis = new Lenis({
    duration: 1.7,
    smooth: true,
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }

  requestAnimationFrame(raf);



document.addEventListener("DOMContentLoaded", (event) => {
  gsap.registerPlugin(ScrambleTextPlugin,ScrollTrigger)


  gsap.from('#title', {
    y: -100,
    opacity: 0,
    ease: 'expo.inOut'
  })

  gsap.from('.bounce', {
    delay: 0.5,
    y: -100,
    opacity: 0,
    ease: 'bounce',
    stagger: 0.5,
    repeat: -1,
    repeatDelay: 2
  } )

  gsap.from('.fadeup', {
    y: 100,
    opacity: 0,
    ease: 'expo.inOut',
    stagger: 0.06
  })

  gsap.to('.sramble-text', {
    scrollTrigger: {
        trigger: '#sec-2',
        start: '10% center',
        delay: 1,
        duration: 3,
    },
    scrambleText: 'Embark on a journey of discovery and excitement with Traverse Tours. We re not just another travel agency; we re your partners in exploration, dedicated to crafting unforgettable experiences that leave you breathless and inspired.',
  })

  gsap.to('#plane', {
    scrollTrigger: {
        trigger: '#plane',
        start: 'center center',
        end: '90% top',
        scrub: true,
        markers:true,
        pin: true,
    
    },
    x: '50vw',
       

  })


 });