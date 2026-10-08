import re

with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Align text slightly to center vertically
# Change align-items: flex-end; to align-items: center;
# in hero-content-wrapper
wrapper_pattern = re.compile(r'style="display: flex; justify-content: flex-start; align-items: flex-end; width: 100%; max-width: 1140px; margin: 0 auto; padding-left: 12%; gap: 2rem;"')
content = wrapper_pattern.sub(r'style="display: flex; justify-content: flex-start; align-items: center; width: 100%; max-width: 1140px; margin: 0 auto; padding-left: 12%; gap: 2rem;"', content)

# 2. Extract the carousel block
carousel_pattern = re.compile(r'(\s*<div style="width: 100%; margin-top: 3rem;">\s*<style>.*?</style>\s*<div class="client-marquee-container">.*?</div>\s*</div>\s*</div>\s*</div>)', re.DOTALL)
# Wait, the structure inside is:
# <div style="width: 100%; margin-top: 3rem;">
#   <style>...</style>
#   <div class="client-marquee-container">
#      <div class="client-marquee-track">...</div>
#   </div>
# </div>
# Let's write a safer regex based on start and end
start_marker = '<div style="width: 100%; margin-top: 3rem;">'
# We'll find this start, then find the end of the hero section
hero_end_marker = '    </section>\n\n    <!-- 2. METRICS BANNER -->'
# Actually, it's easier to just capture everything from start_marker up to the closing tags of hero text col.
# Let's find exactly the block to move.
block_pattern = re.compile(r'(<div style="width: 100%; margin-top: 3rem;">.*?</div>\s*</div>\s*</div>)\s*</div>\s*</div>\s*</div>\s*</div>\s*</section>', re.DOTALL)

# Let's just find the start of the block and the start of the end of the hero section.
match = re.search(r'(<div style="width: 100%; margin-top: 3rem;">.*?</div>\s*</div>\s*</div>)\s*</div>\s*</div>\s*</div>\s*</section>', content, re.DOTALL)

# Let's do it safely:
idx_start = content.find(start_marker)
# Find the next </div> that matches this. There's <style>, <div container>, <div track>, clients..., </div>, </div>, </div>
# Instead of regex parsing HTML, let's just use string split or finding the end of the track.
idx_track_end = content.find('<!-- Second Set (Duplicate for Infinite Scroll) -->', idx_start)
idx_after_track_end = content.find('</div>', idx_track_end)
idx_after_container_end = content.find('</div>', idx_after_track_end + 1)
idx_after_wrapper_end = content.find('</div>', idx_after_container_end + 1)

block_end = idx_after_wrapper_end + 6
carousel_block = content[idx_start:block_end]

# Verify we got the whole block:
if 'class="client-marquee-container"' in carousel_block and 'class="client-marquee-track"' in carousel_block:
    print("Found carousel block successfully.")
else:
    print("Failed to correctly identify carousel block bounds.")
    exit(1)

# Remove the block from its current location
content = content[:idx_start] + content[block_end:]

# Wrap it with absolute positioning
new_carousel_block = f"""
      <div style="position: absolute; bottom: 0; left: 0; width: 100%; z-index: 20;">
{carousel_block}
      </div>
"""

# Now find the end of the hero section to insert it right before </section>
hero_end_idx = content.find('</section>\n\n    <!-- 2. METRICS BANNER -->')
if hero_end_idx == -1:
    print("Failed to find hero section end.")
    exit(1)

content = content[:hero_end_idx] + new_carousel_block + content[hero_end_idx:]

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(content)
print("Updated successfully.")
