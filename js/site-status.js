(function() {
      const checkAndRedirect = (isActive) => {
        if (isActive === false && !window.location.pathname.includes('under-construction')) {
          window.location.replace('under-construction.html');
        }
      };

      // Check local config immediately to avoid flash of content
      if (window.ENV_CONFIG && window.ENV_CONFIG.IS_WEBSITE_ACTIVE === false) {
         checkAndRedirect(false);
         return;
      }

      // If running locally, avoid network fetch to prevent 404 console errors and latency
      const isLocal = window.location.protocol === 'file:' || 
                      window.location.hostname === 'localhost' || 
                      window.location.hostname === '127.0.0.1' ||
                      window.location.hostname === '::1' ||
                      window.location.hostname === '[::1]' ||
                      window.location.port !== '';
      if (isLocal) return;

      // On Vercel, fetch with a fast abort timeout
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 1200);

        fetch('/api/config', { signal: controller.signal })
          .then(res => { if (!res.ok) throw new Error('Status unavailable'); return res.json(); })
          .then(data => {
            clearTimeout(timeoutId);
            checkAndRedirect(data.IS_WEBSITE_ACTIVE);
          })
          .catch(err => {
            if (window.ENV_CONFIG) {
              checkAndRedirect(window.ENV_CONFIG.IS_WEBSITE_ACTIVE);
            }
          }).finally(() => clearTimeout(timeoutId));
      } catch (e) {}
    })();
