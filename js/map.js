/**
 * METALLIST CONSULTANTS - INTERACTIVE LEAFLET MAP ENGINE
 */

document.addEventListener('DOMContentLoaded', () => {
  initProjectMap();
});

function initProjectMap() {
  const mapContainer = document.getElementById('leafletMap');
  const detailsPanel = document.getElementById('mapDetailsPanel');
  const locationsList = document.getElementById('mapLocationsList');

  if (!mapContainer || !detailsPanel || !locationsList || !window.METALLIST_DATA) return;

  const projects = window.METALLIST_DATA.projects;

  let map = null;
  const hasLeaflet = typeof L !== 'undefined';

  if (hasLeaflet) {
    try {
      // Define bounding box for India
      const indiaBounds = L.latLngBounds(
        L.latLng(6.0, 68.0), // SouthWest
        L.latLng(37.0, 97.5) // NorthEast
      );

      const isMobile = window.innerWidth <= 768;
      const initialZoom = isMobile ? 4 : 5;

      // Initialize Leaflet Map (Centered on India and locked)
      map = L.map('leafletMap', {
        zoomControl: true,
        scrollWheelZoom: true,
        maxBounds: indiaBounds,
        maxBoundsViscosity: 1.0, // Hard bounce on edges
        minZoom: 3.5
      }).setView([22.5, 78.9], initialZoom);
      
      map.fitBounds(indiaBounds);

      L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}', {
        attribution: 'Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ',
        maxZoom: 16
      }).addTo(map);
    } catch (e) {
      console.warn('Leaflet map initialization warning:', e);
      map = null;
    }
  } else {
    mapContainer.innerHTML = `
      <div style="height: 100%; display: flex; align-items: center; justify-content: center; text-align: center; color: #64748b; padding: 2rem; flex-direction: column;">
        <h4 style="font-size: 1.25rem; font-weight: 700; color: #1e293b; margin-bottom: 0.5rem;">Interactive Map View</h4>
        <p style="max-width: 320px; font-size: 0.9rem; line-height: 1.5;">Map tiles unavailable. Please browse all project locations and engineering scopes in the directory list.</p>
      </div>
    `;
  }

  // Group projects by state
  const statesGroup = {};
  projects.forEach(proj => {
    if (!statesGroup[proj.state]) {
      statesGroup[proj.state] = [];
    }
    statesGroup[proj.state].push(proj);
  });

  let activeState = null;
  let activeProjectId = null;

  const urlParams = new URLSearchParams(window.location.search);
  const urlProjectId = urlParams.get('id');
  if (urlProjectId) {
    const rawId = urlProjectId.trim();
    // Support aliases for canonical SEO/user links
    const projectAliases = {
      'rinl-vizag': '17_1',
      'hzl-cadmium': '16_2',
      'tata-steel-ludhiana': '18_1'
    };
    const targetId = projectAliases[rawId.toLowerCase()] || rawId;

    const proj = projects.find(p => 
      p.id === targetId || 
      p.id.toLowerCase() === targetId.toLowerCase() ||
      p.client.toLowerCase().includes(rawId.toLowerCase())
    );

    if (proj) {
      activeProjectId = proj.id;
      activeState = proj.state;
      
      // Automatically scroll to the map section with an offset for the fixed header
      setTimeout(() => {
        const mapSection = document.querySelector('.projects-interactive-section');
        if (mapSection) {
          const y = mapSection.getBoundingClientRect().top + window.scrollY - 84;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }, 80);
    }
  }
  const projectMarkers = {};

  // Custom Icons for Metalist (Live vs Inactive)
  const activeIcon = hasLeaflet ? L.divIcon({
    className: 'custom-leaflet-icon',
    html: `<div style="position: relative; background-color: #10B981; width: 16px; height: 16px; border-radius: 50%; border: 3px solid #FFF; box-shadow: 0 2px 5px rgba(0,0,0,0.4);"><div class="pulsing-live-ring"></div></div>`,
    iconSize: [22, 22],
    iconAnchor: [11, 11]
  }) : null;

  const inactiveIcon = hasLeaflet ? L.divIcon({
    className: 'custom-leaflet-icon',
    html: `<div style="background-color: #6B7280; width: 16px; height: 16px; border-radius: 50%; border: 3px solid #FFF; box-shadow: 0 2px 5px rgba(0,0,0,0.4);"></div>`,
    iconSize: [22, 22],
    iconAnchor: [11, 11]
  }) : null;

  // Create markers if map is available
  if (map && hasLeaflet) {
    projects.forEach(proj => {
      const marker = L.marker([proj.lat, proj.lng], {
        icon: proj.isLive ? activeIcon : inactiveIcon,
        title: proj.client
      }).addTo(map);
      
      // Add tooltip with city name
      marker.bindTooltip(`<b>${proj.city}</b><br>${proj.client}`, {
        direction: 'top',
        offset: [0, -10]
      });
      
      marker.on('click', () => {
        setActive(proj.state, proj.id);
      });
      
      projectMarkers[proj.id] = marker;
    });
  }

  function renderList() {
    locationsList.innerHTML = '';
    
    // Sort states alphabetically
    const sortedStates = Object.keys(statesGroup).sort();
    
    sortedStates.forEach(state => {
      const stateGroupDiv = document.createElement('div');
      stateGroupDiv.className = 'map-state-group';
      stateGroupDiv.style.marginBottom = '1rem';
      
      const stateHeader = document.createElement('div');
      stateHeader.className = `map-state-header ${state === activeState && !activeProjectId ? 'active' : ''}`;
      stateHeader.tabIndex = 0;
      stateHeader.setAttribute('role', 'button');
      stateHeader.addEventListener('keydown', activateWithKeyboard);
      stateHeader.style.padding = '0.5rem 1rem';
      stateHeader.style.cursor = 'pointer';
      stateHeader.style.fontWeight = 'bold';
      stateHeader.style.backgroundColor = (state === activeState && !activeProjectId) ? '#f3f4f6' : 'transparent';
      stateHeader.style.borderRadius = '8px';
      stateHeader.innerHTML = `${state}`;
      
      stateHeader.addEventListener('click', () => {
        setActive(state, null);
      });
      
      stateGroupDiv.appendChild(stateHeader);
      
      // Clients under state
      const clientsList = document.createElement('div');
      clientsList.className = 'map-clients-list';
      clientsList.style.paddingLeft = '1rem';
      clientsList.style.marginTop = '0.5rem';
      
      statesGroup[state].forEach(proj => {
        const clientItem = document.createElement('div');
        clientItem.className = `map-client-item ${proj.id === activeProjectId ? 'active' : ''}`;
        clientItem.tabIndex = 0;
        clientItem.setAttribute('role', 'button');
        clientItem.addEventListener('keydown', activateWithKeyboard);
        clientItem.style.padding = '0.4rem 1rem';
        clientItem.style.cursor = 'pointer';
        clientItem.style.fontSize = '0.9rem';
        const isLive = proj.isLive;
        const textColor = isLive ? '#10B981' : '#4b5563';
        clientItem.style.color = proj.id === activeProjectId ? textColor : textColor;
        clientItem.style.fontWeight = proj.id === activeProjectId ? '800' : (isLive ? '600' : '400');
        clientItem.style.borderLeft = proj.id === activeProjectId ? ('3px solid ' + textColor) : '3px solid transparent';
        
        const liveIndicator = isLive ? ' <span style="font-size:0.7em; vertical-align:middle; color:#10B981;" class="pulsing-live-dot-inline">●</span>' : '';
        let displayName = proj.client;
        if (!displayName.toLowerCase().includes(proj.city.toLowerCase())) {
            displayName += ', ' + proj.city;
        }
        clientItem.innerHTML = displayName + liveIndicator;
        
        clientItem.addEventListener('click', (e) => {
          e.stopPropagation();
          setActive(state, proj.id);
        });
        
        clientsList.appendChild(clientItem);
      });
      
      stateGroupDiv.appendChild(clientsList);
      locationsList.appendChild(stateGroupDiv);
    });
  }

  function formatDescriptionHtml(rawDesc) {
    if (!rawDesc) return '';

    // Split paragraphs if double <br> exists
    const sections = rawDesc.split(/<br\s*\/?>\s*<br\s*\/?>/gi).map(s => s.trim()).filter(Boolean);

    return sections.map(section => {
      // Split each section by single <br>
      const lines = section.split(/<br\s*\/?>/gi).map(s => s.trim()).filter(Boolean);

      return lines.map(line => {
        const isBullet = /^[•\-\*]/.test(line);
        const cleanText = line.replace(/^[•\-\*\s]+/, '').trim();

        if (isBullet) {
          return `
            <div class="desc-bullet-row">
              <span class="desc-bullet-dot"></span>
              <span class="desc-bullet-text">${cleanText}</span>
            </div>
          `;
        } else {
          return `
            <div class="desc-paragraph">
              ${cleanText}
            </div>
          `;
        }
      }).join('');
    }).join('');
  }

  function renderDetails() {
    let projsToShow = [];
    if (activeProjectId) {
      projsToShow = projects.filter(p => p.id === activeProjectId);
    } else if (activeState) {
      projsToShow = statesGroup[activeState];
    }
    
    // Set background to pleasant yellow for the details card
    detailsPanel.style.backgroundColor = '#FEF08A';
    detailsPanel.style.overflowY = 'auto';
    detailsPanel.style.display = 'flex';
    detailsPanel.style.position = 'relative';
    detailsPanel.style.flexDirection = 'column';

    if (projsToShow.length === 0) {
      detailsPanel.style.justifyContent = 'center';
      detailsPanel.style.padding = '2rem 1.5rem';
      detailsPanel.innerHTML = `
        <div style="height: 100%; display: flex; align-items: center; justify-content: center; text-align: center; color: #4b5563; font-size: 1.05rem; padding: 1.5rem; flex-direction: column;">
          <h3 style="font-size: 1.4rem; font-weight: 800; color: #000; margin-bottom: 1rem; font-family: var(--font-heading);">Explore Our Projects</h3>
          <p>Select any project or location from the map or sidebar to inspect its engineering scope and status.</p>
        </div>
      `;
      return;
    }

    // Use flex-start so content starts at top and scrollbar NEVER clips top content
    detailsPanel.style.justifyContent = 'flex-start';
    detailsPanel.style.padding = '1.75rem 1.4rem';
    detailsPanel.scrollTop = 0;

    let html = '';
    
    projsToShow.forEach((proj, index) => {
      const liveBadge = proj.isLive 
        ? `<div style="display: inline-flex; align-items: center; background-color: #D1FAE5; color: #065F46; border: 1px solid #A7F3D0; padding: 4px 14px; border-radius: 9999px; font-size: 0.85rem; font-weight: 800; margin-bottom: 1.15rem;"><div class="pulsing-live-dot" style="width: 8px; height: 8px; background-color: #10B981; border-radius: 50%; margin-right: 7px;"></div>LIVE</div>` 
        : '';
        
      const isLast = index === projsToShow.length - 1;
      const formattedDesc = formatDescriptionHtml(proj.description);

      html += `
        <div class="project-details-content" style="display: flex; flex-direction: column; align-items: center; justify-content: flex-start; text-align: center; margin-bottom: ${isLast ? '0.5rem' : '2.25rem'}; padding-bottom: ${isLast ? '0.5rem' : '2rem'}; ${isLast ? '' : 'border-bottom: 1px solid rgba(0,0,0,0.15);'}; width: 100%;">
          <h3 class="detail-project-title" style="font-size: 1.35rem; font-weight: 800; color: #0f172a; margin-bottom: ${proj.isLive ? '0.65rem' : '1.15rem'}; line-height: 1.35; font-family: var(--font-heading); text-align: center; width: 100%;">${proj.client}</h3>
          ${liveBadge}
          <div style="width: 100%; display: flex; flex-direction: column;">
            <strong style="display: block; margin-bottom: 0.95rem; font-size: 0.82rem; text-transform: uppercase; letter-spacing: 0.07em; color: #111827; text-align: center;">Project Scope & Description:</strong>
            <div style="width: 100%; padding: 0 0.25rem;">
              ${formattedDesc}
            </div>
          </div>
        </div>
      `;
    });
    
    detailsPanel.innerHTML = html;
  }

  function updateMapBounds() {
    if (!map || typeof L === 'undefined') return;

    let projsToShow = [];
    if (activeProjectId) {
      projsToShow = projects.filter(p => p.id === activeProjectId);
    } else if (activeState) {
      projsToShow = statesGroup[activeState];
    }
    
    if (projsToShow.length === 0) return;
    
    if (projsToShow.length === 1) {
      const p = projsToShow[0];
      map.flyTo([p.lat, p.lng], 9, { duration: 0.45 });
    } else {
      const lats = projsToShow.map(p => p.lat);
      const lngs = projsToShow.map(p => p.lng);
      
      const bounds = L.latLngBounds(
        [Math.min(...lats), Math.min(...lngs)],
        [Math.max(...lats), Math.max(...lngs)]
      );
      
      if (bounds.getNorthEast().equals(bounds.getSouthWest())) {
        map.flyTo([projsToShow[0].lat, projsToShow[0].lng], 9, { duration: 0.45 });
      } else {
        map.flyToBounds(bounds, { padding: [40, 40], duration: 0.5, maxZoom: 9 });
      }
    }
  }

  function setActive(state, projectId) {
    const focused = document.activeElement;
    const restoreFocus = locationsList.contains(focused);
    activeState = state;
    activeProjectId = projectId;
    
    renderList();
    if (restoreFocus) locationsList.querySelector('.map-client-item.active, .map-state-header.active')?.focus({ preventScroll: true });
    renderDetails();
    updateMapBounds();

    // Scroll active item smoothly into view within the sidebar
    setTimeout(() => {
      const activeEl = locationsList.querySelector('.map-client-item.active, .map-state-header.active');
      if (activeEl) {
        activeEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
    }, 40);

    // On mobile devices, smoothly align details panel into view when clicked
    if (window.innerWidth <= 1024 && (projectId || state)) {
      setTimeout(() => {
        detailsPanel.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }, 120);
    }
  }

  function activateWithKeyboard(event) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      event.currentTarget.click();
    }
  }

  // Initial render
  renderList();
  renderDetails();
  
  // Give leaflet minimal time to initialize before flying to bounds
  setTimeout(() => {
    updateMapBounds();
  }, 60);
}
