/**
 * METALLIST CONSULTANTS - MAIN JS CONTROLLER
 * Header, Mobile Navigation, News Card Ticker, and UI Interactions
 */

document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initMobileNav();
  initHeroNewsTicker();
  initZoomDetector();
  initFastNavigation();
});

/**
 * Header scroll shadow and state
 */
function initHeader() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  let lastScrollY = window.scrollY;
  const delta = 20; // 20px threshold avoids micro-jitter on touch screens
  let ticking = false;

  const updateHeader = () => {
    const currentScrollY = window.scrollY;
    
    // Add scrolled class for background change
    if (currentScrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Don't hide if drawer is open
    const isDrawerOpen = header.classList.contains('drawer-open');

    // Hide header on scroll down, show on scroll up with hysteresis
    if (Math.abs(currentScrollY - lastScrollY) > delta) {
      if (currentScrollY > lastScrollY && currentScrollY > 120 && !isDrawerOpen) {
        // Scrolling down
        header.classList.add('header-hidden');
      } else if (currentScrollY < lastScrollY || currentScrollY <= 40 || isDrawerOpen) {
        // Scrolling up (or drawer is open, or near top)
        header.classList.remove('header-hidden');
      }
      lastScrollY = currentScrollY;
    }
    ticking = false;
  };

  const onScroll = () => {
    if (!ticking) {
      window.requestAnimationFrame(updateHeader);
      ticking = true;
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  updateHeader();
}

/**
 * Mobile Navigation Drawer
 */
function initMobileNav() {
  const toggleBtn = document.querySelector('.mobile-toggle');
  const drawer = document.querySelector('.mobile-drawer');
  if (!toggleBtn || !drawer) return;

  const closeDrawer = () => {
    const header = document.querySelector('.site-header');
    drawer.classList.remove('open');
    toggleBtn.classList.remove('is-active');
    if (header) header.classList.remove('drawer-open');
    document.body.style.overflow = '';
  };

  toggleBtn.addEventListener('click', () => {
    const isOpen = drawer.classList.contains('open');
    const header = document.querySelector('.site-header');
    if (isOpen) {
      closeDrawer();
    } else {
      drawer.classList.add('open');
      toggleBtn.classList.add('is-active');
      if (header) header.classList.add('drawer-open');
      document.body.style.overflow = 'hidden';
    }
  });

  // Close when clicking links
  drawer.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeDrawer);
  });

  // Close when pressing Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) {
      closeDrawer();
    }
  });
}

/**
 * Bechtel-Style Continuous News Ticker on Hero
 * Automatically changes small news card continuously with smooth transition
 */
function initHeroNewsTicker() {
  const newsCard = document.getElementById('heroNewsCard');
  if (!newsCard || !window.METALLIST_DATA || !window.METALLIST_DATA.projects) return;

  // Filter projects by Live status and take up to 5
  let newsItems = window.METALLIST_DATA.projects.filter(p => p.isLive === true).slice(0, 5);
  if (newsItems.length === 0) {
    newsItems = window.METALLIST_DATA.projects.slice(0, 5);
  }
  let currentIndex = 0;
  let timer = null;
  let isPaused = false;

  const track = document.getElementById('heroNewsTrack');
  const dotsContainer = newsCard.querySelector('.news-dots');
  const arrowBtn = document.getElementById('heroNewsCta');
  const prevBtn = newsCard.querySelector('.news-widget-nav.prev');
  const nextBtn = newsCard.querySelector('.news-widget-nav.next');

  if (!track) return;

  // Build slides
  track.innerHTML = '';
  newsItems.forEach((item, idx) => {
    const slide = document.createElement('div');
    slide.className = 'news-card-slide';
    
    const defaultImages = [
      'assets/img/hero_blast_furnace.jpg',
      'assets/img/hero_smart_plant.jpg'
    ];
    const imageSrc = item.image || defaultImages[idx % defaultImages.length];

    slide.innerHTML = `
      <div class="news-card-image-wrap">
        <img src="${imageSrc}" alt="Metalist News" class="news-card-img">
        <span class="news-tag-badge">LIVE PROJECT</span>
      </div>
      <h3 class="news-headline" style="font-size: 1.15rem; line-height: 1.35; margin-bottom: 0;">${item.client || item.title}</h3>
    `;
    track.appendChild(slide);
  });

  // Build dots
  if (dotsContainer) {
    dotsContainer.innerHTML = '';
    newsItems.forEach((_, idx) => {
      const dot = document.createElement('span');
      dot.className = `news-dot ${idx === 0 ? 'active' : ''}`;
      dot.setAttribute('aria-label', `News slide ${idx + 1}`);
      dot.addEventListener('click', () => {
        goToSlide(idx);
      });
      dotsContainer.appendChild(dot);
    });
  }

  function renderSlide(index) {
    const item = newsItems[index];
    if (!item) return;

    track.style.transform = `translateX(-${index * 100}%)`;
    if (arrowBtn) arrowBtn.href = `projects.html?id=${item.id}`;

    // Update dots
    if (dotsContainer) {
      dotsContainer.querySelectorAll('.news-dot').forEach((d, idx) => {
        d.classList.toggle('active', idx === index);
      });
    }
  }

  function nextSlide() {
    currentIndex = (currentIndex + 1) % newsItems.length;
    renderSlide(currentIndex);
  }

  function prevSlide() {
    currentIndex = (currentIndex - 1 + newsItems.length) % newsItems.length;
    renderSlide(currentIndex);
  }

  function goToSlide(index) {
    currentIndex = index;
    renderSlide(currentIndex);
    resetTimer();
  }

  function startTimer() {
    stopTimer();
    timer = setInterval(() => {
      if (!isPaused) {
        nextSlide();
      }
    }, 4500); // changes smoothly every 4.5 seconds
  }

  function stopTimer() {
    if (timer) clearInterval(timer);
  }

  function resetTimer() {
    startTimer();
  }

  // Hover pauses ticker so reader can review news
  newsCard.addEventListener('mouseenter', () => { isPaused = true; });
  newsCard.addEventListener('mouseleave', () => { isPaused = false; });

  if (nextBtn) {
    nextBtn.addEventListener('click', (e) => {
      e.preventDefault();
      nextSlide();
      resetTimer();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', (e) => {
      e.preventDefault();
      prevSlide();
      resetTimer();
    });
  }

  // Initial render & run
  renderSlide(0);
  startTimer();
}

/**
 * Browser Zoom Level Detection & Helper
 * Checks if browser zoom is set to < 82% or > 135% which causes miniaturized/oversized nav and cards
 */
function initZoomDetector() {
  if (sessionStorage.getItem('dismissedZoomNotice') === 'true') return;

  function checkZoom() {
    let zoomRatio = 1;
    if (window.outerWidth && window.innerWidth) {
      zoomRatio = window.outerWidth / window.innerWidth;
    }

    const existingNotice = document.getElementById('zoomNotice');

    // Detect if browser zoom is significantly off 100%
    if (zoomRatio < 0.82 || zoomRatio > 1.35) {
      const zoomPct = Math.round(zoomRatio * 100);
      if (!existingNotice) {
        const banner = document.createElement('div');
        banner.id = 'zoomNotice';
        banner.className = 'zoom-notice-banner';
        banner.innerHTML = `
          <span>🔍 Browser zoom is set to <strong>${zoomPct}%</strong> (${zoomRatio < 0.85 ? 'zoomed out' : 'zoomed in'}). Press <kbd>Ctrl</kbd> + <kbd>0</kbd> to restore 100% view.</span>
          <button class="btn-close-zoom" id="closeZoomNotice" aria-label="Dismiss">&times;</button>
        `;
        document.body.appendChild(banner);

        const closeBtn = document.getElementById('closeZoomNotice');
        if (closeBtn) {
          closeBtn.addEventListener('click', () => {
            banner.remove();
            sessionStorage.setItem('dismissedZoomNotice', 'true');
          });
        }
      } else {
        const strong = existingNotice.querySelector('strong');
        if (strong) strong.textContent = `${zoomPct}%`;
      }
    } else {
      if (existingNotice) {
        existingNotice.remove();
      }
    }
  }

  window.addEventListener('resize', checkZoom);
  window.addEventListener('keydown', (e) => {
    if (e.ctrlKey && (e.key === '0' || e.code === 'Digit0' || e.code === 'Numpad0')) {
      setTimeout(checkZoom, 400);
    }
  });

  setTimeout(checkZoom, 600);
}

/**
 * Instant Link Prefetching & Snappy Navigation
 * Cuts down perceived page load time to near zero by prefetching on hover / touchstart
 */
function initFastNavigation() {
  const prefetched = new Set();

  function prefetch(url) {
    if (!url || prefetched.has(url) || url.startsWith('#') || url.startsWith('mailto:') || url.startsWith('tel:')) return;
    try {
      const parsed = new URL(url, window.location.href);
      if (parsed.origin !== window.location.origin) return;
      prefetched.add(url);
      const link = document.createElement('link');
      link.rel = 'prefetch';
      link.href = url;
      document.head.appendChild(link);
    } catch (e) {}
  }

  const handlePointer = (e) => {
    const a = e.target.closest('a');
    if (a && a.href) {
      prefetch(a.href);
    }
  };

  document.addEventListener('mouseover', handlePointer, { passive: true });
  document.addEventListener('touchstart', handlePointer, { passive: true });
}
