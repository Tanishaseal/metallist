import os
import re
import json

with open('js/data.js', 'r', encoding='utf-8') as f:
    text = f.read()

# Let's extract the projects array from js/data.js
# Look for projects: [ ... ]
m = re.search(r'projects:\s*\[(.*?)\]\s*,\s*\n\s*(?:timeline|news|keyProjects|services|faqs)', text, re.DOTALL)
if m:
    proj_text = m.group(1)
    ids = re.findall(r'id:\s*[\'"]([^\'"]+)[\'"]', proj_text)
    clients = re.findall(r'client:\s*[\'"]([^\'"]+)[\'"]', proj_text)
    print(f"Total projects found in METALLIST_DATA.projects: {len(ids)}")
    print("Project IDs:", ids)
    print("\nLooking for specific IDs:")
    for test_id in ['rinl-vizag', 'hzl-cadmium', '16_8', '18_4', 'add_4', '18_6', '16_7', '18_5']:
        print(f"  {test_id}: {'FOUND' if test_id in ids else 'MISSING'}")
else:
    print("Could not isolate projects array via regex, let's find all project id matches")
    ids = re.findall(r'id:\s*[\'"]([^\'"]+)[\'"]', text)
    print("All IDs in file:", ids)
