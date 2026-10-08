import os

files = ['index.html', 'about.html', 'projects.html', 'team.html', 'services.html', 'contact.html', 'faq.html']
for f in files:
    with open(f, 'r', encoding='utf-8') as fp:
        c = fp.read()
    
    # In footer quick links
    # Look for <li><a href="contact.html">Contact Us</a></li> inside <footer>
    footer_idx = c.find('<footer')
    if footer_idx != -1:
        before_footer = c[:footer_idx]
        footer_content = c[footer_idx:]
        
        target = '<li><a href="contact.html">Contact Us</a></li>'
        replacement = '<li><a href="contact.html">Contact Us</a></li>\n            <li><a href="faq.html">FAQ</a></li>'
        
        if target in footer_content and '<li><a href="faq.html">FAQ</a></li>' not in footer_content:
            footer_content = footer_content.replace(target, replacement, 1)
            with open(f, 'w', encoding='utf-8') as fp:
                fp.write(before_footer + footer_content)
            print(f'Updated footer in {f}')
        else:
            print(f'Skipped or already present in {f}')
