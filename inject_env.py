import glob

html_files = glob.glob('*.html')
html_files = [f for f in html_files if f != 'under-construction.html' and f != 'rollback_temp.html']

injection = '''
  <!-- Environment Config -->
  <script src="js/env-config.js"></script>
  <script>
    (function() {
      const checkAndRedirect = (isActive) => {
        if (isActive === false && !window.location.pathname.includes('under-construction')) {
          window.location.replace('/under-construction.html');
        }
      };

      // Try fetching from Vercel API first
      fetch('/api/config')
        .then(res => res.json())
        .then(data => {
          checkAndRedirect(data.IS_WEBSITE_ACTIVE);
        })
        .catch(err => {
          // Local fallback
          if (window.ENV_CONFIG) {
            checkAndRedirect(window.ENV_CONFIG.IS_WEBSITE_ACTIVE);
          }
        });
        
      // Also check local config immediately to avoid flash of content locally
      if (window.ENV_CONFIG && window.ENV_CONFIG.IS_WEBSITE_ACTIVE === false) {
         checkAndRedirect(false);
      }
    })();
  </script>
'''

for file in html_files:
    with open(file, 'r', encoding='utf-8') as f:
        content = f.read()
    
    if '<!-- Environment Config -->' not in content:
        content = content.replace('<head>', '<head>\n' + injection)
        with open(file, 'w', encoding='utf-8') as f:
            f.write(content)
