(function() {
      const checkAndRedirect = (isActive) => {
        if (isActive === false && !window.location.pathname.includes('under-construction')) {
          window.location.replace('under-construction.html');
        }
      };

      // If running locally, avoid network fetch to prevent 404 console errors and latency
      const isLocal = window.location.protocol === 'file:' || 
                      window.location.hostname === 'localhost' || 
                      window.location.hostname === '127.0.0.1' ||
                      window.location.hostname === '::1' ||
                      window.location.hostname === '[::1]';
      if (isLocal) {
        checkAndRedirect(window.ENV_CONFIG?.IS_WEBSITE_ACTIVE);
        return;
      }

      // On Vercel, fetch with a fast abort timeout
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 5000);

        fetch('/api/config', { cache: 'no-store', signal: controller.signal })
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
