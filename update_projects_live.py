import re

with open('js/data.js', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Remove Collaborative project text from RINL Vizag
content = content.replace("RINL Vizag (Collaborative Project with IIT, Kgp.) India", "RINL Vizag")

# 2. Add isLive: true to the 6 projects and update descriptions
# Rail Wheel Factory
content = re.sub(
    r"(client:\s*'Rail Wheel Factory \(Indian Railways\)'.*?)}",
    r"\1, isLive: true }",
    content
)

# TATA Steel, Tarapur
content = re.sub(
    r"(client:\s*'TATA Steel, Tarapur'.*?)}",
    r"\1, isLive: true }",
    content
)

# FACOR, Odisha
content = re.sub(
    r"(client:\s*'FACOR, Odisha'.*?)}",
    r"\1, isLive: true }",
    content
)

# Shyam Steel, Mejia
content = re.sub(
    r"(client:\s*'Shyam Steel, Mejia'.*?)}",
    r"\1, isLive: true }",
    content
)

# Ajar Amar Concast Steel, Ludhiana
content = re.sub(
    r"(client:\s*'Ajar Amar Concast Steel, Ludhiana'.*?)}",
    r"\1, isLive: true }",
    content
)

# Rungta Mines, Ltd., Dhenkanal
# We also need to change its description
content = re.sub(
    r"client:\s*'Rungta Mines, Ltd., Dhenkanal'.*?description:\s*'.*?'",
    r"client: 'Rungta Mines, Ltd., Dhenkanal', state: 'Odisha', city: 'Dhenkanal', lat: 20.6631, lng: 85.5960, description: 'Consultancy & Detailed Engineering service for Blast Furnace and Sinter Plant'",
    content
)
content = re.sub(
    r"(client:\s*'Rungta Mines, Ltd., Dhenkanal'.*?)}",
    r"\1, isLive: true }",
    content
)

# 3. Add Grant Thornton project
grant_thornton_entry = "    { id: 'add_grant_thornton', client: 'Grant Thornton', state: 'Chattisgarh', city: 'Raipur', lat: 21.2514, lng: 81.6296, description: 'Technical feasibility of 9MTPA Iron Ore Processing Plant and 9MTPA Pellet Plant', isLive: true },"

# Insert it at the end of the projects list (before the trailing empty project or at the end of the list)
# Find the end of the projects array
match = re.search(r"export const projects = \[\s*([\s\S]*?)\n  \];", content)
if match:
    projects_block = match.group(1)
    new_projects_block = projects_block + "\n" + grant_thornton_entry
    content = content.replace(projects_block, new_projects_block)

with open('js/data.js', 'w', encoding='utf-8') as f:
    f.write(content)

print("Updated data.js")
