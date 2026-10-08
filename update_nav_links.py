import os
import glob

directory = 'd:/Projects/cafe/metallist'

for file_path in glob.glob(os.path.join(directory, '*.html')):
    with open(file_path, 'r', encoding='utf-8') as file:
        content = file.read()
    
    # Replace desktop nav link
    content = content.replace('<a href="team.html" class="nav-link">Team</a>', '<a href="team.html" class="nav-link">Our Team</a>')
    content = content.replace('<a href="team.html" class="nav-link active">Team</a>', '<a href="team.html" class="nav-link active">Our Team</a>')
    
    # Replace mobile nav link
    content = content.replace('<a href="team.html" class="mobile-nav-link">5. Team & Leadership</a>', '<a href="team.html" class="mobile-nav-link">5. Our Team</a>')
    content = content.replace('<a href="team.html" class="mobile-nav-link active">5. Team & Leadership</a>', '<a href="team.html" class="mobile-nav-link active">5. Our Team</a>')
    
    # Also update footer links if needed
    content = content.replace('<li><a href="team.html">Team</a></li>', '<li><a href="team.html">Our Team</a></li>')
    
    with open(file_path, 'w', encoding='utf-8') as file:
        file.write(content)

print("Navigation links updated successfully.")
