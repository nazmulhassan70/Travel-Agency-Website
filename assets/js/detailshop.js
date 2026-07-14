
  document.addEventListener('DOMContentLoaded', function() {
    // Quantity Selector
    const quantityWrapper = document.querySelector('.quantity-wrapper');
    if (quantityWrapper) {
      const buttons = quantityWrapper.querySelectorAll('button');
      const input = quantityWrapper.querySelector('input');
      
      if (buttons.length >= 2 && input) {
        const minusBtn = buttons[0];
        const plusBtn = buttons[1];

        minusBtn.addEventListener('click', () => {
          let val = parseInt(input.value) || 1;
          if (val > 1) input.value = val - 1;
        });

        plusBtn.addEventListener('click', () => {
          let val = parseInt(input.value) || 1;
          input.value = val + 1;
        });
      }
    }

    // Product Image Slider
    const largeImageContainer = document.querySelector('.product-image-large');
    if (largeImageContainer) {
      const mainImg = largeImageContainer.querySelector('img');
      const thumbnailContainer = largeImageContainer.nextElementSibling;
      
      if (mainImg && thumbnailContainer && thumbnailContainer.classList.contains('row')) {
        const thumbs = thumbnailContainer.querySelectorAll('img');
        
        thumbs.forEach(thumb => {
          thumb.style.cursor = 'pointer';
          thumb.addEventListener('click', function() {
            // Update main image source with a fade effect simulation
            mainImg.style.opacity = '0.5';
            setTimeout(() => {
                mainImg.src = this.src;
                mainImg.style.opacity = '1';
            }, 150);
            
            // Update active styling
            thumbs.forEach(t => {
              t.classList.add('opacity-75');
              t.classList.remove('border', 'border-shop', 'p-1');
            });
            this.classList.remove('opacity-75');
            this.classList.add('border', 'border-shop', 'p-1');
          });
        });
      }
    }
  });
