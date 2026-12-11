/**
 * METALLIST CONSULTANTS - MAIN JS CONTROLLER
 * Header, Mobile Navigation, News Card Ticker, and UI Interactions
 */

document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initMobileNav();
  initHeroNewsTicker();
  initFastNavigation();
  initImageErrorHandling();
});

/**
 * Header scroll shadow and state
 */
function initHeader() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  let lastScrollY = window.scrollY;
  const delta = 15;
  let ticking = false;

  const updateHeader = () => {
    const currentScrollY = window.scrollY;
    
    // Smooth solid background on scroll
    if (currentScrollY > 15) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Don't hide if mobile drawer is open
    const isDrawerOpen = header.classList.contains('drawer-open');

    // Smooth auto-hide only on sustained downward scroll past the hero (> 250px)
    if (currentScrollY > 250 && !isDrawerOpen) {
      if (currentScrollY - lastScrollY > delta) {
        // Scrolling down
        header.classList.add('header-hidden');
        lastScrollY = currentScrollY;
      } else if (lastScrollY - currentScrollY > delta) {
        // Scrolling up
        header.classList.remove('header-hidden');
        lastScrollY = currentScrollY;
      }
    } else {
      header.classList.remove('header-hidden');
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

  toggleBtn.setAttribute('aria-controls', drawer.id);
  toggleBtn.setAttribute('aria-expanded', 'false');
  drawer.inert = true;

  const closeDrawer = () => {
    const header = document.querySelector('.site-header');
    drawer.classList.remove('open');
    drawer.inert = true;
    toggleBtn.setAttribute('aria-expanded', 'false');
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
      drawer.inert = false;
      toggleBtn.setAttribute('aria-expanded', 'true');
      toggleBtn.focus();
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
      toggleBtn.focus();
    }
    if (e.key === 'Tab' && drawer.classList.contains('open')) {
      const links = [...drawer.querySelectorAll('a')];
      const first = links[0];
      const last = links[links.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault(); toggleBtn.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault(); toggleBtn.focus();
      } else if (document.activeElement === toggleBtn) {
        e.preventDefault(); (e.shiftKey ? last : first).focus();
      }
    }
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1024 && drawer.classList.contains('open')) closeDrawer();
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
  if (!newsItems.length) return;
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
      const dot = document.createElement('button');
      dot.type = 'button';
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
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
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
  newsCard.addEventListener('focusin', () => { isPaused = true; });
  newsCard.addEventListener('focusout', (event) => { isPaused = newsCard.contains(event.relatedTarget); });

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
 * Instant Link Prefetching & Snappy Navigation
 * Cuts down perceived page load time to near zero by prefetching on hover / touchstart
 */
function initFastNavigation() {
  const prefetched = new Set();

  function prefetch(url) {
    if (!url || prefetched.has(url) || url.startsWith('#') || url.startsWith('mailto:') || url.startsWith('tel:') || window.location.protocol === 'file:') return;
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


/**
 * Image Error Auto-Recovery & Graceful Fallback
 * Prevents broken image icons across all devices by retrying once with cache-busting,
 * and if unavailable, showing a clean company badge rather than a broken icon.
 */
function initImageErrorHandling() {
  window.addEventListener('error', (e) => {
    if (e.target && e.target.tagName === 'IMG' && !e.target.closest('.leaflet-container')) {
      const img = e.target;
      if (!img.dataset.retried) {
        img.dataset.retried = '1';
        setTimeout(() => {
          const raw = img.src.split('?')[0];
          img.src = raw + '?r=' + Date.now();
        }, 300);
      } else {
        const alt = img.alt || 'Partner';
        const parent = img.parentElement;
        if (parent && !parent.querySelector('.logo-fallback-badge')) {
          img.style.display = 'none';
          const badge = document.createElement('div');
          badge.className = 'logo-fallback-badge';
          badge.textContent = alt;
          parent.appendChild(badge);
        }
      }
    }
  }, true);
}
