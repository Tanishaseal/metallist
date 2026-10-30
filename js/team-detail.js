/**
 * METALLIST CONSULTANTS - TEAM MEMBER DETAIL CONTROLLER
 * Dynamically loads and renders dedicated executive profile pages into #profile-container
 * Structured as specified: Academics, Experience, and Professional Achievements
 */

document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('profile-container');
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const directors = window.METALLIST_DATA ? window.METALLIST_DATA.directors : [];
  let member = null;

  if (params.has('id') && params.get('id').trim() !== '') {
    const rawId = params.get('id').trim().toLowerCase();
    member = directors.find(m => 
      m.id.toLowerCase() === rawId || 
      m.name.toLowerCase().includes(rawId.replace(/-/g, ' '))
    );

    if (!member) {
      document.title = 'Profile Not Found | Metalist Consultants';
      container.innerHTML = `
        <div style="background: #ffffff; border: 1px solid var(--color-border); border-radius: var(--radius-lg); padding: 3.5rem 2rem; text-align: center; box-shadow: var(--shadow-sm);">
          <div style="font-size: 3rem; margin-bottom: 1rem;">🔍</div>
          <h2 style="font-family: var(--font-heading); font-size: 1.8rem; font-weight: 800; color: var(--color-text-main); margin-bottom: 0.75rem;">Profile Not Found</h2>
          <p style="color: var(--color-text-muted); font-size: 1.05rem; max-width: 500px; margin: 0 auto 2rem; line-height: 1.6;">
            The requested executive profile could not be located in our directory.
          </p>
          <a href="team.html" class="btn-primary" style="display: inline-flex; align-items: center; gap: 0.5rem; text-decoration: none;">
            Return to Team Directory
          </a>
        </div>
      `;
      return;
    }
  } else {
    member = directors.find(m => m.id === 'somnath-guha') || directors[0] || null;
  }

  if (!member) {
    container.innerHTML = '<div style="text-align: center; padding: 3rem;"><p>No executive profiles available.</p><a href="team.html" class="btn-primary">Return to Team</a></div>';
    return;
  }

  document.title = `${member.name} - ${member.role} | Metalist Consultants`;

  // Extended CV details from centralized METALLIST_DATA
  const extendedCVs = window.METALLIST_DATA?.extendedCVs || {};


  const cv = extendedCVs[member.id];
  const educationHTML = cv ? cv.education : (member.academics || 'Degree in Metallurgical / Mechanical Engineering.');
  const experienceHTML = cv ? cv.experience : `<p style="margin: 0; line-height: 1.6;">${member.experience || ''}</p>`;

  let backgroundHTML = '';
  if (cv && cv.background) {
    backgroundHTML = `<div style="margin: 0; line-height: 1.6;">${cv.background}</div>`;
  } else if (member.achievements && member.achievements.length > 0) {
    backgroundHTML = `<ul style="padding-left: 1.25rem; margin: 0; line-height: 1.6;">${member.achievements.map(a => `<li style="margin-bottom: 0.5rem;">${a}</li>`).join('')}</ul>`;
  }

  let conglomeratesHTML = '';
  if (member.conglomerates && member.conglomerates.length > 0) {
    conglomeratesHTML = `
      <div style="margin-top: 2rem; padding-top: 1.5rem; border-top: 1px solid rgba(0,0,0,0.06);">
        <h4 style="font-size: 0.85rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: var(--color-text-muted); margin-bottom: 0.75rem;">Prior Leadership & Associations</h4>
        <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
          ${member.conglomerates.map(c => `
            <span style="background: rgba(15, 23, 42, 0.06); color: #1e293b; padding: 0.35rem 0.85rem; border-radius: 6px; font-size: 0.85rem; font-weight: 600; border: 1px solid rgba(0,0,0,0.08);">${c}</span>
          `).join('')}
        </div>
      </div>
    `;
  }

  container.innerHTML = `
    <div style="background: #ffffff; border: 1px solid var(--color-border); border-radius: var(--radius-lg); padding: 2.5rem; box-shadow: var(--shadow-sm);">
      <!-- Header Profile Card -->
      <div style="display: flex; gap: 2rem; align-items: center; flex-wrap: wrap; margin-bottom: 2rem; padding-bottom: 1.75rem; border-bottom: 2px solid rgba(0,0,0,0.06);">
        <img src="${member.image}" alt="${member.name} - ${member.role}" style="width: 140px; height: 140px; border-radius: 50%; object-fit: cover; border: 4px solid var(--color-primary); box-shadow: 0 4px 14px rgba(229, 46, 45, 0.2);">
        <div style="flex: 1; min-width: 250px;">
          <div style="display: inline-block; background: rgba(229, 46, 45, 0.1); color: var(--color-primary); font-size: 0.8rem; font-weight: 700; text-transform: uppercase; padding: 0.25rem 0.75rem; border-radius: 20px; letter-spacing: 0.05em; margin-bottom: 0.5rem;">${member.designationBadge}</div>
          <h1 style="font-family: var(--font-heading); font-size: 2.2rem; font-weight: 800; color: var(--color-text-main); margin-bottom: 0.25rem; line-height: 1.2;">${member.name}</h1>
          <div style="font-size: 1.15rem; font-weight: 600; color: var(--color-primary); margin-bottom: 0.75rem;">${member.role}</div>
          <div style="display: flex; gap: 1.5rem; flex-wrap: wrap; color: var(--color-text-muted); font-size: 0.9rem;">
            <span>📍 ${member.location || 'Kolkata, India'}</span>
            <a href="mailto:${member.email}" style="color: var(--color-text-muted); text-decoration: none;">✉️ ${member.email}</a>
          </div>
        </div>
      </div>

      <!-- Bio / Overview -->
      <div style="margin-bottom: 2rem;">
        <p style="font-size: 1.05rem; line-height: 1.7; color: var(--color-text-main); margin: 0;">${member.shortBio}</p>
      </div>

      <!-- Education Section -->
      <div style="margin-bottom: 2rem;">
        <h3 style="font-family: var(--font-heading); font-size: 1.25rem; font-weight: 700; color: var(--color-primary); margin-bottom: 0.75rem; border-bottom: 1px solid rgba(229, 46, 45, 0.2); padding-bottom: 0.4rem;">Education & Credentials</h3>
        <div style="color: var(--color-text-muted); font-size: 0.95rem; line-height: 1.6;">${educationHTML}</div>
      </div>

      <!-- Experience Section -->
      <div style="margin-bottom: 2rem;">
        <h3 style="font-family: var(--font-heading); font-size: 1.25rem; font-weight: 700; color: var(--color-primary); margin-bottom: 0.75rem; border-bottom: 1px solid rgba(229, 46, 45, 0.2); padding-bottom: 0.4rem;">Professional Experience</h3>
        <div style="color: var(--color-text-muted); font-size: 0.95rem; line-height: 1.6;">${experienceHTML}</div>
      </div>

      <!-- Professional Background Section -->
      <div style="margin-bottom: 1rem;">
        <h3 style="font-family: var(--font-heading); font-size: 1.25rem; font-weight: 700; color: var(--color-primary); margin-bottom: 0.75rem; border-bottom: 1px solid rgba(229, 46, 45, 0.2); padding-bottom: 0.4rem;">Professional Background</h3>
        <div style="color: var(--color-text-muted); font-size: 0.95rem; line-height: 1.6;">${backgroundHTML}</div>
      </div>

      ${conglomeratesHTML}
    </div>
  `;
});
