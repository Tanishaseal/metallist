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

track_html = f'''        <div class="client-marquee-container">
          <div class="client-marquee-track">
            <!-- First Set (All 20 Clients from Slide 15) -->
{items_html}
            <!-- Second Set (Duplicate for Infinite Scroll) -->
{items_html}
          </div>
        </div>
      </div>
    </section>'''

with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# Replace from <div class="client-marquee-container"> down to </section>
pattern = re.compile(r'<div class="client-marquee-container">.*?</section>', re.DOTALL)
content = pattern.sub(track_html, content)

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(content)

print("Clients restored successfully.")
