window.addEventListener('DOMContentLoaded', function () {
  /* ---- PANORAMA DATA ---- */
  const panos = [
    './assets/images/panorama/image1.jpg',
    './assets/images/panorama/image2.jpg',
    './assets/images/panorama/image3.jpg'
  ];
  
  const loader = document.getElementById('loader');
  const slidesContainer = document.getElementById('slides');
  let viewers = [];
  let current = 0;
  
  /* ---- FULLSCREEN VR ---- */
  function setFullscreenDimensions() {
    const panoSlider = document.getElementById('pano-slider');
    if (panoSlider) {
      panoSlider.style.width = '100%';
      panoSlider.style.height = '100%';
      panoSlider.style.position = 'absolute';
      panoSlider.style.top = '0';
      panoSlider.style.left = '0';
    }
    
    if (slidesContainer) {
      slidesContainer.style.width = '100%';
      slidesContainer.style.height = '100%';
      slidesContainer.style.position = 'absolute';
      slidesContainer.style.top = '0';
      slidesContainer.style.left = '0';
    }
  }
  
  /* ---- CREATE SLIDES ---- */
  panos.forEach((img, i) => {
    const slide = document.createElement('div');
    slide.className = 'slide' + (i === 0 ? ' active' : '');
    slide.style.position = 'absolute';
    slide.style.width = '100%';
    slide.style.height = '100%';
    slide.style.top = '0';
    slide.style.left = '0';
    
    const panoDiv = document.createElement('div');
    panoDiv.className = 'pano';
    panoDiv.id = 'pano-' + i;
    panoDiv.style.position = 'absolute';
    panoDiv.style.width = '100%';
    panoDiv.style.height = '100%';
    panoDiv.style.top = '0';
    panoDiv.style.left = '0';
    
    slide.appendChild(panoDiv);
    slidesContainer.appendChild(slide);
  });
  
  const slides = document.querySelectorAll('.slide');
  
  /* ---- INIT PANORAMA ---- */
  function initPano(index) {
    if (viewers[index]) return;
    
    const panoElement = document.getElementById('pano-' + index);
    if (!panoElement) return;
    
    viewers[index] = pannellum.viewer('pano-' + index, {
      type: 'equirectangular',
      panorama: panos[index],
      autoLoad: true,
      showControls: false,
      showFullscreenCtrl: false,
      mouseZoom: false,
      keyboardZoom: false,
      deviceOrientation: false,
      autoRotate: 1.2,
      autoRotateInactivityDelay: 0,
      hfov: 120,  
      minHfov: 100,
      maxHfov: 140,      
      pitch: 0,
      yaw: 0
    });
    
    if (loader) {
      viewers[index].on('load', () => {
        loader.classList.add('hide');
        setTimeout(() => {
          if (viewers[index]) {
            viewers[index].resize();
          }
        }, 100);
      });
    }
  }
  
  /* ---- SLIDE SWITCH ---- */
  function showSlide(index) {
    const prev = current;
    current = (index + slides.length) % slides.length;

    if (viewers[prev]) {
      viewers[prev].stopAutoRotate();
    }

    slides[current].classList.add('active');
    initPano(current);

    requestAnimationFrame(() => {
      if (viewers[current]) {
        viewers[current].resize();
        viewers[current].startAutoRotate(1.2);
      }
    });

    setTimeout(() => {
      slides[prev].classList.remove('active');
    }, 500);
  }


  
  /* ---- AUTO SLIDE ---- */
  const AUTO_DELAY = 9000;
  let autoTimer = setInterval(() => {
    showSlide(current + 1);
  }, AUTO_DELAY);
  setFullscreenDimensions();
  initPano(0);
  
  let resizeTimeout;
  window.addEventListener('resize', function() {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      setFullscreenDimensions();
      viewers.forEach((viewer, index) => {
        if (viewer) {
          viewer.resize();
        }
      });
    }, 250);
  });

  setTimeout(() => {
    if (viewers[0]) {
      viewers[0].resize();
    }
  }, 500);
});
