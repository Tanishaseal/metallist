import re

clients = [
    ("assets/img/clients/arora_steel.png", "Arora Iron & Steel"),
    ("assets/img/clients/welspun.png", "Welspun Group"),
    ("assets/img/clients/sail.png", "SAIL"),
    ("assets/img/clients/hindustan_zinc.png", "Hindustan Zinc"),
    ("assets/img/clients/electrosteel.png", "Electrosteel"),
    ("assets/img/clients/arjas_steel.png", "Arjas Steel"),
    ("assets/img/clients/rinl_vizag.png", "RINL Vizag"),
    ("assets/img/clients/shyam_steel.png", "Shyam Steel"),
    ("assets/img/clients/sunflag_steel.png", "Sun Flag Steel"),
    ("assets/img/clients/shyam_metalics.png", "Shyam Metalics"),
    ("assets/img/clients/kec_international.png", "KEC International"),
    ("assets/img/clients/tata_steel.png", "Tata Steel"),
    ("assets/img/clients/vedanta_balco.png", "BALCO (Vedanta)"),
    ("assets/img/clients/rungta_group.png", "Rungta Group"),
    ("assets/img/clients/jsw_steel.png", "JSW Steel"),
    ("assets/img/clients/sbi.png", "State Bank of India"),
    ("assets/img/clients/suryadev.png", "Suryadev Alloys"),
    ("assets/img/clients/kj_steel.png", "KJ Steel"),
    ("assets/img/clients/ajar_amar.png", "Ajar Amar Steel"),
    ("assets/img/clients/nirmal.png", "Nirmal Group")
]

def make_item(img, alt):
    return f'''            <div class="marquee-logo-item">
              <div class="marquee-logo-wrapper">
                <img src="{img}" alt="{alt}">
              </div>
              <div class="marquee-name">{alt}</div>
            </div>'''

items_html = "\n".join([make_item(img, alt) for img, alt in clients])

full_carousel_html = f'''      <div style="position: absolute; bottom: 0; left: 0; width: 100%; z-index: 20;">
        <style>
          .client-marquee-container {{
            width: 100%;
            overflow: hidden;
            display: flex;
            padding: 1.5rem 0;
            position: relative;
          }}
          .client-marquee-container::before,
          .client-marquee-container::after {{
            display: none !important;
          }}
          .client-marquee-track {{
            display: flex;
            gap: 1.5rem;
            width: max-content;
            animation: scrollClients 45s linear infinite;
          }}
          .client-marquee-track:hover {{
            animation-play-state: paused;
          }}
          @keyframes scrollClients {{
            0% {{ transform: translateX(0); }}
            100% {{ transform: translateX(calc(-50% - 0.75rem)); }}
          }}
          .marquee-logo-item {{
            flex: 0 0 250px;
            height: 170px;
            background: #ffffff;
            border: 1px solid rgba(0, 0, 0, 0.08);
            border-radius: 12px;
            box-shadow: 0 4px 16px rgba(0, 0, 0, 0.03);
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            padding: 1.25rem 1rem 1rem;
            text-align: center;
            transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s ease;
            user-select: none;
            box-sizing: border-box;
          }}
          .marquee-logo-item:hover {{
            transform: translateY(-5px);
            border-color: #d92727;
            box-shadow: 0 10px 24px rgba(217, 39, 39, 0.08);
          }}
          .marquee-logo-wrapper {{
            height: 75px;
            display: flex;
            align-items: center;
            justify-content: center;
            width: 100%;
            margin-bottom: 0.75rem;
          }}
          .marquee-logo-wrapper img {{
            max-width: 165px;
            max-height: 65px;
            width: auto;
            height: auto;
            object-fit: contain;
            transition: transform 0.3s ease;
          }}
          .marquee-logo-item:hover .marquee-logo-wrapper img {{
            transform: scale(1.04);
          }}
          .marquee-name {{
            font-family: var(--font-heading);
            font-weight: 700;
            font-size: 1.05rem;
            color: #111827;
            margin: 0;
            line-height: 1.3;
          }}
        </style>
        <div class="client-marquee-container">
          <div class="client-marquee-track">
            <!-- First Set -->
{items_html}
            <!-- Second Set -->
{items_html}
          </div>
        </div>
      </div>'''

hero_end = f'''        <div class="hero-content-wrapper"
          style="display: flex; justify-content: flex-start; align-items: center; width: 100%; max-width: 1140px; margin: 0 auto; padding-left: 12%; gap: 2rem;">
          <!-- Hero Text & CTA -->
          <div class="hero-text-col" style="flex: 1; max-width: 650px;">

            <h1 class="hero-title">WE BELONG WHERE METAL DOES</h1>
            <p class="hero-subtitle">
              To Inception To Production To Customers ... We Manage Everything in Metal Industry.
            </p>

          </div>
        </div>
      </div>
{full_carousel_html}
    </section>'''

with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# Replace the messy block starting from <div class="hero-content-wrapper" to </section>
pattern = re.compile(r'<div class="hero-content-wrapper".*?</section>', re.DOTALL)
content = pattern.sub(hero_end, content)

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(content)

print("Restored and updated hero safely.")
