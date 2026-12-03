document.addEventListener('DOMContentLoaded', function () {
      const carousel = document.getElementById('lpCarousel');
      if (carousel) {
        const cards = Array.from(carousel.querySelectorAll('.lp-card'));
        const paginationContainer = document.querySelector('.lp-pagination');
        const prevBtn = document.getElementById('lpPrevBtn');
        const nextBtn = document.getElementById('lpNextBtn');
        const wrapper = carousel.closest('.lp-carousel-wrapper');
        const totalSlides = cards.length;
        if (totalSlides === 0) return;

        // Ensure dots match cards exactly
        if (paginationContainer) {
          paginationContainer.innerHTML = '';
          for (let i = 0; i < totalSlides; i++) {
            const dot = document.createElement('button');
            dot.type = 'button';
            dot.className = 'lp-dot' + (i === 0 ? ' active' : '');
            dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
            dot.addEventListener('click', () => {
              goToSlide(i);
              startAutoPlay();
            });
            paginationContainer.appendChild(dot);
          }
        }
        const dots = paginationContainer ? Array.from(paginationContainer.querySelectorAll('.lp-dot')) : [];

        let currentIndex = 0;
        let timer = null;
        let isTransitioning = false;

        function updateSlidePosition(index, animated = true) {
          if (animated) {
            carousel.classList.add('is-transitioning');
            carousel.classList.remove('is-dragging');
          } else {
            carousel.classList.remove('is-transitioning');
          }
          carousel.style.transform = `translate3d(-${index * 100}%, 0, 0)`;

          cards.forEach((c, i) => {
            c.classList.toggle('active', i === index);
            c.tabIndex = i === index ? 0 : -1;
            c.setAttribute('aria-hidden', String(i !== index));
          });
          dots.forEach((d, i) => d.classList.toggle('active', i === index));
        }

        function goToSlide(index) {
          if (isTransitioning) return;
          isTransitioning = true;
          currentIndex = (index + totalSlides) % totalSlides;
          updateSlidePosition(currentIndex, true);
          setTimeout(() => { isTransitioning = false; }, 420);
        }

        function nextSlide() {
          goToSlide(currentIndex + 1);
        }

        function prevSlide() {
          goToSlide(currentIndex - 1);
        }

        function startAutoPlay() {
          stopAutoPlay();
          if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && !wrapper?.contains(document.activeElement)) timer = setInterval(nextSlide, 3500);
        }

        function stopAutoPlay() {
          if (timer) clearInterval(timer);
        }

        if (prevBtn) {
          prevBtn.addEventListener('click', (e) => {
            e.preventDefault();
            prevSlide();
            startAutoPlay();
          });
        }

        if (nextBtn) {
          nextBtn.addEventListener('click', (e) => {
            e.preventDefault();
            nextSlide();
            startAutoPlay();
          });
        }

        if (wrapper) {
          wrapper.addEventListener('mouseenter', stopAutoPlay);
          wrapper.addEventListener('focusin', stopAutoPlay);
          wrapper.addEventListener('focusout', () => setTimeout(startAutoPlay, 0));
          wrapper.addEventListener('mouseleave', startAutoPlay);
        }

        // Fluid touch drag tracking
        let startX = 0;
        let startY = 0;
        let currentDragX = 0;
        let isDragging = false;
        let isHorizontalSwipe = null;
        let hasMoved = false;

        carousel.addEventListener('touchstart', (e) => {
          if (e.touches.length !== 1) return;
          startX = e.touches[0].clientX;
          startY = e.touches[0].clientY;
          currentDragX = 0;
          isDragging = true;
          isHorizontalSwipe = null;
          hasMoved = false;
          stopAutoPlay();
        }, { passive: true });

        carousel.addEventListener('touchmove', (e) => {
          if (!isDragging || e.touches.length !== 1) return;
          const deltaX = e.touches[0].clientX - startX;
          const deltaY = e.touches[0].clientY - startY;

          // Determine swipe axis on initial movement
          if (isHorizontalSwipe === null) {
            if (Math.abs(deltaX) > 8 || Math.abs(deltaY) > 8) {
              isHorizontalSwipe = Math.abs(deltaX) > Math.abs(deltaY);
            }
          }

          if (isHorizontalSwipe) {
            if (e.cancelable) e.preventDefault();
            hasMoved = true;
            currentDragX = deltaX;
            carousel.classList.remove('is-transitioning');
            carousel.classList.add('is-dragging');
            const wrapperWidth = wrapper ? wrapper.offsetWidth : carousel.offsetWidth;
            const dragPercent = (deltaX / wrapperWidth) * 100;
            carousel.style.transform = `translate3d(calc(-${currentIndex * 100}% + ${dragPercent}%), 0, 0)`;
          }
        }, { passive: false });

        carousel.addEventListener('touchend', (e) => {
          if (!isDragging) return;
          isDragging = false;
          carousel.classList.remove('is-dragging');

          if (isHorizontalSwipe && hasMoved) {
            const wrapperWidth = wrapper ? wrapper.offsetWidth : carousel.offsetWidth;
            const threshold = Math.min(60, wrapperWidth * 0.18);
            if (currentDragX < -threshold) {
              nextSlide();
            } else if (currentDragX > threshold) {
              prevSlide();
            } else {
              updateSlidePosition(currentIndex, true);
            }
          }

          startAutoPlay();
        }, { passive: true });

        cards.forEach(card => {
          card.setAttribute('role', 'link');
          card.setAttribute('aria-label', 'View project: ' + card.querySelector('img').alt);
          card.addEventListener('keydown', e => { if (e.key === 'Enter') { hasMoved = false; card.click(); } });
          card.addEventListener('click', (e) => {
            if (hasMoved) {
              e.preventDefault();
              e.stopImmediatePropagation();
            }
          }, true);
        });

        updateSlidePosition(0, false);
        startAutoPlay();
      }
    });
  