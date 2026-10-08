import re

with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Extract the hero marquee block
marquee_match = re.search(r'(<!-- Clients Marquee in Hero -->\s*<div style="margin-top: 4rem;">\s*<h3.*?>Our Clients & Partners</h3>\s*(<style>.*?</style>)\s*(<div class="client-marquee-container">.*?</div>\s*</div>)\s*</div>)', content, re.DOTALL)
if not marquee_match:
    print("Could not find hero marquee")
    exit()

hero_marquee = marquee_match.group(1)
style_content = marquee_match.group(2)
marquee_container = marquee_match.group(3)

# Remove from hero section
content = content.replace(hero_marquee, '')

# 2. Reverse the styles
style_content = style_content.replace('background: linear-gradient(to right, rgba(15,23,42,0.8) 0%, transparent 100%);', 'background: linear-gradient(to right, #f8f9fa 0%, transparent 100%);')
style_content = style_content.replace('background: linear-gradient(to left, rgba(15,23,42,0.8) 0%, transparent 100%);', 'background: linear-gradient(to left, #f8f9fa 0%, transparent 100%);')
style_content = style_content.replace('height: 90px; padding: 1rem;', 'height: 120px;')
style_content = style_content.replace('width: 180px;', 'width: 220px;')

# 3. Recreate the original clients strip
original_strip = f'''    <!-- 6. CLIENTS STRIP -->
    <section class="clients-strip" id="clients">
      <div class="container">
        <div style="text-align: center; margin-bottom: 2.5rem;">
          <span class="section-tag">TRUSTED BY INDIA'S FINEST</span>
          <h2 class="section-title">Our Clients & Partners</h2>
        </div>
        {style_content}
        {marquee_container}
      </div>
    </section>

'''

# Insert it before <!-- 7. CTA STRIP --> or <!-- ================= SITE FOOTER ================= --> if CTA doesn't exist
if '<!-- 7.' in content:
    content = re.sub(r'(<!-- 7\..*?-->)', original_strip + r'\1', content)
elif '<!-- ================= SITE FOOTER ================= -->' in content:
    # Let's just find where we can put it. Let's look for "Timeline Carousel" or footer.
    # On index.html, there's "Timeline Carousel" <section class="section-padding section-grey">
    # Let's use a safe insertion point.
    pass

# We need to find the correct insertion point.
# Let's write the content and then I can manually insert it if the regex fails.
with open('rollback_temp.html', 'w', encoding='utf-8') as f:
    f.write(content)

with open('original_strip.html', 'w', encoding='utf-8') as f:
    f.write(original_strip)

print("Extracted for rollback")
