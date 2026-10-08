import os

with open('rollback_temp.html', 'r', encoding='utf-8') as f:
    content = f.read()

with open('original_strip.html', 'r', encoding='utf-8') as f:
    original_strip = f.read()

# Find the insertion point
insertion_marker = '''          <a href="team.html" class="btn-primary"
            style="padding: 1rem 2rem; font-size: 1.1rem;">To know more about the entire team →</a>
        </div>
      </div>
    </section>'''

if insertion_marker in content:
    content = content.replace(insertion_marker, insertion_marker + '\n\n' + original_strip)
else:
    print("Insertion marker not found!")
    exit(1)

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(content)

print("Rollback complete")
