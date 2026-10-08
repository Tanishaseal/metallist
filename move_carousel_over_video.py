import re

with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# Locate the whole clients strip
pattern = re.compile(r'(<section class="clients-strip" id="clients".*?</section>)', re.DOTALL)
match = pattern.search(content)

if not match:
    print("Clients strip not found")
    exit(1)

clients_strip = match.group(1)

# Remove the clients strip from its current position
content = content.replace(clients_strip, '')

# Modify the clients strip:
# 1. Remove the header
header_pattern = re.compile(r'<div style="text-align: center; margin-bottom: 2\.5rem;">.*?</div>', re.DOTALL)
clients_strip = header_pattern.sub('', clients_strip)

# 2. Change the wrapping <section> to a transparent <div>
# Let's just remove the <section class="clients-strip"...> and <div class="container"> completely, or replace them.
# The strip currently looks like:
# <section class="clients-strip" ...>
#   <div class="container">
#     <style>...</style>
#     <div class="client-marquee-container">...
#     </div>
#   </div>
# </section>

# Let's extract everything inside <div class="container">...</div>
inner_pattern = re.compile(r'<section class="clients-strip"[^>]*>\s*<div class="container">(.*)</div>\s*</section>', re.DOTALL)
inner_match = inner_pattern.search(clients_strip)

if inner_match:
    inner_content = inner_match.group(1).strip()
else:
    print("Inner content not matched")
    exit(1)

# Now, we need to remove the gradient masks in the style block.
# We can do this by setting display: none; for ::before and ::after.
# The style has:
# .client-marquee-container::before,
# .client-marquee-container::after { ... }
# Let's add display: none; right after {
style_mod_pattern = re.compile(r'(\.client-marquee-container::before,\s*\.client-marquee-container::after\s*\{)')
inner_content = style_mod_pattern.sub(r'\1\n            display: none !important;', inner_content)

# We wrap inner_content in a simple div with margin-top.
new_carousel_block = f"""
            <div style="width: 100%; margin-top: 3rem;">
              {inner_content}
            </div>
"""

# Insert it immediately after the hero-subtitle
hero_insert_pattern = re.compile(r'(<p class="hero-subtitle">.*?</p>)', re.DOTALL)
if not hero_insert_pattern.search(content):
    print("Could not find hero subtitle")
    exit(1)

content = hero_insert_pattern.sub(lambda m: m.group(1) + new_carousel_block, content, count=1)

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(content)

print("Moved carousel into hero text column over video")
