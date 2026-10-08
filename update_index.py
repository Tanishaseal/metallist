import sys

with open('index.html', 'r', encoding='utf-8') as f:
    lines = f.readlines()

start = 472
end = 573

new_html = """                  <div class="lp-card" onclick="window.location.href='projects.html?id=16_8'">
                    <div class="lp-card-content">
                      <div class="lp-card-logo">
                        <img src="assets/img/clients/suryadev.png" alt="Suryadev Alloys and Power">
                      </div>
                    </div>
                  </div>

                  <div class="lp-card" onclick="window.location.href='projects.html?id=18_4'">
                    <div class="lp-card-content">
                      <div class="lp-card-logo">
                        <img src="assets/img/clients/shyam_steel.png" alt="Shyam Steel">
                      </div>
                    </div>
                  </div>

                  <div class="lp-card" onclick="window.location.href='projects.html?id=add_4'">
                    <div class="lp-card-content">
                      <div class="lp-card-logo text-logo">
                        <span style="font-family: var(--font-heading); font-weight: 800; font-size: 1.4rem; color: #1e293b; letter-spacing: 0.5px;">LAAL BABA</span>
                      </div>
                    </div>
                  </div>
                  
                  <div class="lp-card" onclick="window.location.href='projects.html?id=18_6'">
                    <div class="lp-card-content">
                      <div class="lp-card-logo">
                        <img src="assets/img/clients/tata_steel.png" alt="Tata Steel">
                      </div>
                    </div>
                  </div>

                  <div class="lp-card" onclick="window.location.href='projects.html?id=16_7'">
                    <div class="lp-card-content">
                      <div class="lp-card-logo text-logo">
                        <span style="font-family: var(--font-heading); font-weight: 800; font-size: 1.5rem; color: #0f172a; letter-spacing: 1px;">FACOR</span>
                      </div>
                    </div>
                  </div>

                  <div class="lp-card" onclick="window.location.href='projects.html?id=18_5'">
                    <div class="lp-card-content">
                      <div class="lp-card-logo">
                        <img src="assets/img/clients/rungta_group.png" alt="Rungta Mines">
                      </div>
                    </div>
                  </div>
"""

lines = lines[:start] + [new_html] + lines[end:]

with open('index.html', 'w', encoding='utf-8') as f:
    f.writelines(lines)
