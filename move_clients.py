import re

with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Extract the whole clients strip
# It starts at <!-- 6. CLIENTS STRIP --> and ends at </section> before <!-- 7. CTA STRIP -->
clients_match = re.search(r'(<!-- 6\. CLIENTS STRIP -->.*?</section>)', content, re.DOTALL)
if not clients_match:
    print("Could not find clients strip")
    exit()

clients_strip = clients_match.group(1)

# Remove original clients strip
content = content.replace(clients_strip, '')

# 2. Extract just the title and the container
# Actually we can restructure it to fit the hero theme
# Let's extract the style and the marquee container
style_match = re.search(r'(<style>.*?</style>)', clients_strip, re.DOTALL)
style_content = style_match.group(1) if style_match else ''

# Modify the fade gradients to match dark background (transparent to transparent or rgba to transparent)
style_content = style_content.replace('background: linear-gradient(to right, #f8f9fa 0%, transparent 100%);', 'background: linear-gradient(to right, rgba(15,23,42,0.8) 0%, transparent 100%);')
style_content = style_content.replace('background: linear-gradient(to left, #f8f9fa 0%, transparent 100%);', 'background: linear-gradient(to left, rgba(15,23,42,0.8) 0%, transparent 100%);')
# Optional: Make client cards slightly smaller or transparent for hero
style_content = style_content.replace('height: 120px;', 'height: 90px; padding: 1rem;')
style_content = style_content.replace('width: 220px;', 'width: 180px;')

marquee_match = re.search(r'(<div class="client-marquee-container">.*?</div>\s*</div>)', clients_strip, re.DOTALL)
marquee_content = marquee_match.group(1) if marquee_match else ''

if not marquee_content:
    print("Could not find marquee")
    exit()

# 3. Insert into hero section
hero_insertion_point = '''          </div>


        </div>
      </div>
    </section>'''

# Create the new block
new_block = f'''          </div>
        </div>
        
        <!-- Clients Marquee in Hero -->
        <div style="margin-top: 4rem;">
          <h3 style="color: rgba(255,255,255,0.7); font-size: 1rem; font-weight: 600; letter-spacing: 2px; text-transform: uppercase; margin-bottom: 1.5rem; text-align: center;">Our Clients & Partners</h3>
          {style_content}
          {marquee_content}
        </div>
        
      </div>
    </section>'''

content = content.replace(hero_insertion_point, new_block)

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(content)

print("Clients moved successfully")
