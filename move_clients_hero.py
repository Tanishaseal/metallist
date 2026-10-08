import re

with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Extract the clients strip
pattern = re.compile(r'(<section class="clients-strip" id="clients">.*?</section>)', re.DOTALL)
match = pattern.search(content)
if not match:
    print("Could not find clients-strip")
    exit(1)

clients_strip = match.group(1)

# 2. Remove it from its original location
content = content.replace(clients_strip, '')

# 3. Add styling to the clients_strip to position it at the bottom of the hero video
# We'll inject inline styles into the <section> tag
styled_clients_strip = clients_strip.replace(
    '<section class="clients-strip" id="clients">',
    '<section class="clients-strip" id="clients" style="position: absolute; bottom: 0; left: 0; width: 100%; z-index: 20; background: rgba(255, 255, 255, 0.92); backdrop-filter: blur(8px); padding-top: 2rem; padding-bottom: 1rem; border-top: 1px solid rgba(255,255,255,0.3);">'
)
# Also change the gradient colors to match the new background
styled_clients_strip = styled_clients_strip.replace('#f8f9fa', 'rgba(255,255,255,0)') # We can just remove the gradient or make it transparent to rgba(255,255,255,0.92)
# Wait, if we use rgba(255,255,255,0.92) as gradient, it will fade to transparent. Let's replace #f8f9fa with rgba(248, 249, 250, 0.92) or just use white.
# Actually, let's replace `background: linear-gradient(to right, #f8f9fa 0%, transparent 100%);` with a white fade
styled_clients_strip = styled_clients_strip.replace('#f8f9fa', 'rgba(255, 255, 255, 1)')


# 4. Insert it at the bottom of the hero section
# The hero section ends with:
#         </div>
#       </div>
#     </section>
# Before the closing </section> of the hero, we insert the styled_clients_strip
hero_end_pattern = re.compile(r'(</section>\s*<!-- 2\. METRICS BANNER -->)')
if not hero_end_pattern.search(content):
    print("Could not find the end of hero section")
    exit(1)

content = hero_end_pattern.sub(f'{styled_clients_strip}\n    \\1', content)

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(content)

print("Moved clients strip to hero section")
