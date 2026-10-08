import re

with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

old_metrics = '''    <!-- 2. METRICS BANNER -->
    <section class="metrics-banner">
      <div class="container">
        <div class="metrics-grid">
          <div class="metric-item">
            <div class="metric-val">~130+</div>
            <div class="metric-label">Projects Handled</div>
            <div class="metric-sub">Till 2026 across Metals & Minerals</div>
          </div>
          <div class="metric-item">
            <div class="metric-val">~$450M</div>
            <div class="metric-label">Cumulative Project Value</div>
            <div class="metric-sub">USD managed from inception to plant</div>
          </div>
          <div class="metric-item">
            <div class="metric-val">15–2000</div>
            <div class="metric-label">Cr Project Range (INR)</div>
            <div class="metric-sub">CAPEX & OPEX strategic initiatives</div>
          </div>
          <div class="metric-item">
            <div class="metric-val">120+</div>
            <div class="metric-label">Specialist Engineers</div>
            <div class="metric-sub">Multidisciplinary technical force</div>
          </div>
          <div class="metric-item">
            <div class="metric-val">2011</div>
            <div class="metric-label">Year Founded</div>
            <div class="metric-sub">Headquartered in Kolkata, India</div>
          </div>
        </div>
      </div>
    </section>'''

new_metrics = '''    <!-- 2. METRICS BANNER -->
    <section class="metrics-banner" style="padding: 1.5rem 0;">
      <div class="container">
        <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center;">
          <div class="metrics-grid" style="flex: 1 1 70%; max-width: 73%; margin: 0;">
            <div class="metric-item">
              <div class="metric-val">2011</div>
              <div class="metric-label">Year Founded</div>
              <div class="metric-sub">Headquartered in Kolkata, India</div>
            </div>
            <div class="metric-item">
              <div class="metric-val">120+</div>
              <div class="metric-label">Specialist Engineers</div>
              <div class="metric-sub">Multidisciplinary technical force</div>
            </div>
            <div class="metric-item">
              <div class="metric-val">~130+</div>
              <div class="metric-label">Projects Handled</div>
              <div class="metric-sub">Till 2026 across Metals & Minerals</div>
            </div>
            <div class="metric-item">
              <div class="metric-val">~$450M</div>
              <div class="metric-label">Cumulative Project Value</div>
              <div class="metric-sub">USD managed from inception to plant</div>
            </div>
            <div class="metric-item">
              <div class="metric-val">15–2000</div>
              <div class="metric-label">Cr Project Range (INR)</div>
              <div class="metric-sub">CAPEX & OPEX strategic initiatives</div>
            </div>
          </div>
          <div id="metrics-future-content" style="flex: 0 0 25%;">
            <!-- Reserved 25% space on the right for future content -->
          </div>
        </div>
      </div>
    </section>'''

if old_metrics in content:
    content = content.replace(old_metrics, new_metrics)
    with open('index.html', 'w', encoding='utf-8') as f:
        f.write(content)
    print("Replaced successfully")
else:
    print("Could not find the target block")
