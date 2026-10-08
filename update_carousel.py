import re

with open('index.html', 'r', encoding='utf-8') as f:
    html = f.read()

# Remove old progress bars
html = html.replace('<div class="lp-progress-bar"><div class="lp-progress-fill"></div></div>', '')

# Insert the pagination dots block below the carousel
carousel_end_idx = html.find('</div>\n              </div>\n            </div>\n          </div>')
if carousel_end_idx != -1:
    pagination_html = '''
              <div class="lp-pagination" style="display: flex; justify-content: center; gap: 8px; margin-top: 1rem;">
                <div class="lp-dot active"></div>
                <div class="lp-dot"></div>
                <div class="lp-dot"></div>
                <div class="lp-dot"></div>
                <div class="lp-dot"></div>
                <div class="lp-dot"></div>
              </div>
'''
    html = html[:carousel_end_idx] + '</div>' + pagination_html + '              </div>\n            </div>\n          </div>' + html[carousel_end_idx+len('</div>\n              </div>\n            </div>\n          </div>'):]

# Also shrink the width to avoid collision
html = html.replace('<div class="lp-carousel-wrapper">', '<div class="lp-carousel-wrapper" style="width: 85%; margin: 0 auto; padding-top: 0.5rem;">')

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(html)
