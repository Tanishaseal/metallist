document.addEventListener('DOMContentLoaded', () => {
  const teamGridContainer = document.getElementById('teamGridContainer');
  const modalOverlay = document.getElementById('teamModalOverlay');
  const modalContent = document.getElementById('teamModalContent');
  const modalClose = document.getElementById('teamModalClose');

  if (!teamGridContainer) return;

  // Extended CV details from centralized METALLIST_DATA
  const extendedCVs = window.METALLIST_DATA?.extendedCVs || {};


  function renderTeamGrid() {
    teamGridContainer.innerHTML = '';
    METALLIST_DATA.directors.forEach((director) => {
      const card = document.createElement('div');
      card.className = 'team-grid-card';
      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `View executive profile for ${director.name}`);
      
      // Store director data for click handler
      card.dataset.director = JSON.stringify(director);

      card.innerHTML = `
        <img src="${director.image}" alt="${director.name}" class="team-grid-card-bg">
        <div class="team-grid-overlay"></div>
        <div class="team-grid-content">
          <div class="team-grid-badge">${director.designationBadge}</div>
          <h3 class="team-grid-name">${director.name}</h3>
          <div class="team-grid-role">${director.role}</div>
          <p class="team-grid-snippet">${director.shortBio}</p>
        </div>
        <div class="team-grid-arrow">↗</div>
      `;

      card.addEventListener('click', () => {
        openModal(director);
      });

      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openModal(director);
        }
      });

      teamGridContainer.appendChild(card);
    });
  }

  let savedScrollY = 0;
  let previousFocus = null;
  const modalBox = document.getElementById('teamModal');
  modalBox.setAttribute('role', 'dialog');
  modalBox.setAttribute('aria-modal', 'true');
  modalBox.setAttribute('aria-labelledby', 'teamModalTitle');
  modalOverlay.inert = true;

  function lockBodyScroll() {
    savedScrollY = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
    document.documentElement.classList.add('modal-locked');
    document.body.classList.add('modal-locked');
    document.body.style.position = 'fixed';
    document.body.style.top = `-${savedScrollY}px`;
    document.body.style.left = '0';
    document.body.style.right = '0';
    document.body.style.width = '100%';
    document.body.style.overflow = 'hidden';
  }

  function unlockBodyScroll() {
    document.documentElement.classList.remove('modal-locked');
    document.body.classList.remove('modal-locked');
    document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.left = '';
    document.body.style.right = '';
    document.body.style.width = '';
    document.body.style.overflow = '';
    window.scrollTo(0, savedScrollY);
  }

  function openModal(director) {
    previousFocus = document.activeElement;
    const cv = extendedCVs[director.id];
    
    // Fallback to data.js if not present in extended CVs
    let educationHTML = (cv && cv.education) ? cv.education : `<p>${director.academics || 'Degree in Metallurgical / Mechanical Engineering.'}</p>`;
    let experienceHTML = (cv && cv.experience) ? cv.experience : `<p>${director.experience || director.shortBio || ''}</p>`;
    let backgroundHTML = (cv && cv.background) ? cv.background : (director.achievements && Array.isArray(director.achievements) ? `<ul>${director.achievements.map(a => `<li>${a}</li>`).join('')}</ul>` : `<p>${director.shortBio || ''}</p>`);

    modalContent.innerHTML = `
      <div class="modal-header">
        <img src="${director.image}" alt="${director.name}">
        <div>
          <h3 class="modal-title" id="teamModalTitle">${director.name}</h3>
          <div class="modal-role">${director.role} &mdash; ${director.designationBadge}</div>
        </div>
      </div>
      
      <div class="modal-section">
        <h4>Education</h4>
        ${educationHTML}
      </div>

      <div class="modal-section">
        <h4>Experience</h4>
        ${experienceHTML}
      </div>

      <div class="modal-section">
        <h4>Professional Background</h4>
        ${backgroundHTML}
      </div>

      <div style="margin-top: 2rem; padding-top: 1.5rem; border-top: 1px solid rgba(0,0,0,0.08); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
        <span style="font-size: 0.88rem; color: var(--color-text-muted);">Shareable permanent URL</span>
        <a href="team-detail.html?id=${encodeURIComponent(director.id)}" class="btn-primary" style="font-size: 0.88rem; padding: 0.55rem 1.25rem; text-decoration: none; border-radius: 6px;">
          Open Dedicated Profile Page ↗
        </a>
      </div>
    `;

    const modalBox = document.getElementById('teamModal');
    if (modalBox) modalBox.scrollTop = 0;

    modalOverlay.classList.add('active');
    modalOverlay.inert = false;
    lockBodyScroll();
    modalClose.focus();
  }

  function closeModal() {
    modalOverlay.classList.remove('active');
    modalOverlay.inert = true;
    unlockBodyScroll();
    previousFocus?.focus({ preventScroll: true });
  }

  modalClose.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });
  
  // Prevent touch propagation from overlay backdrop to background page
  modalOverlay.addEventListener('touchmove', (e) => {
    if (e.target === modalOverlay) {
      e.preventDefault();
    }
  }, { passive: false });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab' && modalOverlay.classList.contains('active')) {
      const controls = [...modalBox.querySelectorAll('button, a[href], [tabindex="0"]')];
      const first = controls[0], last = controls[controls.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
      closeModal();
    }
  });

  // Render on load
  if (typeof METALLIST_DATA !== 'undefined' && METALLIST_DATA.directors) {
    renderTeamGrid();
  }
});
