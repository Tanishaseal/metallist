/**
 * METALLIST CONSULTANTS - CAROUSEL CONTROLLER
 * Bechtel-style Team Member Carousel (with hover popup & click-to-open new window)
 * and Projects Timeline Carousel
 */

document.addEventListener('DOMContentLoaded', () => {
  initTeamCarousel();
  initTimelineCarousel();
});

/**
 * Bechtel-Style Team Carousel
 */
function initTeamCarousel() {
  const track = document.getElementById('teamCarouselTrack');
  const counterElem = document.getElementById('teamCarouselCounter');
  const prevBtn = document.getElementById('teamCarouselPrev');
  const nextBtn = document.getElementById('teamCarouselNext');

  if (!track || !window.METALLIST_DATA || !window.METALLIST_DATA.directors) return;

  const directors = window.METALLIST_DATA.directors;
  const totalItems = directors.length;
  let currentIndex = 0;

  // Render cards
  track.innerHTML = '';
  directors.forEach((member, index) => {
    const card = document.createElement('div');
    card.className = 'team-card-item';
    card.setAttribute('data-id', member.id);
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', `View full profile of ${member.name}`);

    // Build hover popup HTML
    const popupHtml = `
      <div class="team-hover-popup" role="tooltip">
        <div class="popup-header">
          <div class="popup-name">${member.name}</div>
          <div class="popup-role">${member.role}</div>
        </div>
        ${member.academics ? `
        <div class="popup-section-title">Academics & Credentials</div>
        <div class="popup-text">${member.academics}</div>
        ` : ''}
        ${member.conglomerates && member.conglomerates.length > 0 ? `
        <div class="popup-section-title">Prior Leadership</div>
        <div class="popup-conglomerates-tags">
          ${member.conglomerates.map(c => `<span class="popup-tag">${c}</span>`).join('')}
        </div>
        ` : ''}
        <span class="popup-hint">Click card to open full profile in new tab ↗</span>
      </div>
    `;

    card.innerHTML = `
      <img src="${member.image}" alt="${member.name} - ${member.role}" class="team-card-bg" loading="lazy">
      <div class="team-card-overlay"></div>
      
      <div class="team-card-content">
        <h3 class="team-card-name">${member.name}</h3>
        <p class="team-card-snippet">${member.shortBio}</p>
      </div>

      ${popupHtml}
    `;

    // Click handler: opens in the same window as requested!
    card.addEventListener('click', () => {
      window.location.href = `team-detail.html?id=${encodeURIComponent(member.id)}`;
    });

    // Keyboard enter / space
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        window.location.href = `team-detail.html?id=${encodeURIComponent(member.id)}`;
      }
    });

    track.appendChild(card);
  });

  // Calculate visible items per viewport
  function getVisibleCount() {
    const w = window.innerWidth;
    if (w <= 640) return 1;
    if (w <= 1024) return 2;
    return 3;
  }

  function updateCarousel() {
    const visibleCount = getVisibleCount();
    const maxIndex = Math.max(0, totalItems - visibleCount);

    if (currentIndex > maxIndex) {
      currentIndex = maxIndex;
    }
    if (currentIndex < 0) {
      currentIndex = 0;
    }

    // Card width + gap
    const cards = track.querySelectorAll('.team-card-item');
    if (cards.length > 0) {
      const cardWidth = cards[0].offsetWidth;
      const gap = 32; // 2rem
      const moveX = (cardWidth + gap) * currentIndex;
      track.style.transform = `translateX(-${moveX}px)`;
    }

    // Counter display: e.g. "1 - 3 of 9"
    const startNum = currentIndex + 1;
    const endNum = Math.min(currentIndex + visibleCount, totalItems);
    if (counterElem) {
      counterElem.textContent = `${startNum} - ${endNum} of ${totalItems}`;
    }

    // Button states
    if (prevBtn) prevBtn.disabled = currentIndex === 0;
    if (nextBtn) nextBtn.disabled = currentIndex >= maxIndex;
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (currentIndex > 0) {
        currentIndex--;
        updateCarousel();
      }
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      const visibleCount = getVisibleCount();
      const maxIndex = Math.max(0, totalItems - visibleCount);
      if (currentIndex < maxIndex) {
        currentIndex++;
        updateCarousel();
      }
    });
  }

  // Handle window resize
  window.addEventListener('resize', () => {
    updateCarousel();
  }, { passive: true });

  // Initial update
  setTimeout(updateCarousel, 100);
}

/**
 * Projects Timeline Carousel (slide 14 milestone achievements)
 */
function initTimelineCarousel() {
  const track = document.getElementById('timelineTrack') || document.getElementById('timelineCarouselTrack');
  const prevBtn = document.getElementById('timelinePrev');
  const nextBtn = document.getElementById('timelineNext');

  if (!track || !window.METALLIST_DATA || !window.METALLIST_DATA.timeline) return;

  const timelineItems = window.METALLIST_DATA.timeline;
  let currentIndex = 0;

  track.innerHTML = '';
  timelineItems.forEach(item => {
    const card = document.createElement('div');
    card.className = 'timeline-card';
    card.innerHTML = `
      <div class="timeline-year-badge">${item.year}</div>
      <h4 class="timeline-title">${item.title}</h4>
      <div class="timeline-clients">${item.clients}</div>
      <p class="timeline-scope">${item.scope}</p>
      <div class="timeline-milestone">${item.milestone}</div>
    `;
    track.appendChild(card);
  });

  function getVisibleCount() {
    const w = window.innerWidth;
    if (w <= 640) return 1;
    if (w <= 1024) return 2;
    return 3;
  }

  function updateTimeline() {
    const visibleCount = getVisibleCount();
    const maxIndex = Math.max(0, timelineItems.length - visibleCount);
    if (currentIndex > maxIndex) currentIndex = maxIndex;
    if (currentIndex < 0) currentIndex = 0;

    const cards = track.querySelectorAll('.timeline-card');
    if (cards.length > 0) {
      const cardWidth = cards[0].offsetWidth;
      const gap = 28; // 1.75rem
      const moveX = (cardWidth + gap) * currentIndex;
      track.style.transform = `translateX(-${moveX}px)`;
    }

    if (prevBtn) prevBtn.disabled = currentIndex === 0;
    if (nextBtn) nextBtn.disabled = currentIndex >= maxIndex;
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (currentIndex > 0) {
        currentIndex--;
        updateTimeline();
      }
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      const visibleCount = getVisibleCount();
      const maxIndex = Math.max(0, timelineItems.length - visibleCount);
      if (currentIndex < maxIndex) {
        currentIndex++;
        updateTimeline();
      }
    });
  }

  window.addEventListener('resize', updateTimeline, { passive: true });
  setTimeout(updateTimeline, 150);
}
