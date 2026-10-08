with open('d:/Projects/cafe/metallist/index.html', 'r', encoding='utf-8') as f:
    content = f.read()

content = content.replace(
    '<img src="assets/img/clients/suryadev.png" alt="Suryadev Alloys and Power">\n                        </div>',
    '<img src="assets/img/clients/suryadev.png" alt="Suryadev Alloys and Power">\n                        </div>\n                        <p class="lp-card-name">Suryadev Alloys</p>'
)

content = content.replace(
    '<img src="assets/img/clients/shyam_steel.png" alt="Shyam Steel">\n                        </div>',
    '<img src="assets/img/clients/shyam_steel.png" alt="Shyam Steel">\n                        </div>\n                        <p class="lp-card-name">Shyam Steel</p>'
)

content = content.replace(
    '<img src="assets/img/clients/lalbaba.png" alt="Lal Baba Engineering" style="max-height: 50px; width: auto; object-fit: contain;">\n                      </div>',
    '<img src="assets/img/clients/lalbaba.png" alt="Lal Baba Engineering" style="max-height: 50px; width: auto; object-fit: contain;">\n                      </div>\n                      <p class="lp-card-name">Lal Baba Engineering</p>'
)

content = content.replace(
    '<img src="assets/img/clients/tata_steel.png" alt="Tata Steel">\n                        </div>',
    '<img src="assets/img/clients/tata_steel.png" alt="Tata Steel">\n                        </div>\n                        <p class="lp-card-name">Tata Steel</p>'
)

content = content.replace(
    '<img src="assets/img/clients/facor.png" alt="Facor" style="max-height: 50px; width: auto; object-fit: contain;">\n                      </div>',
    '<img src="assets/img/clients/facor.png" alt="Facor" style="max-height: 50px; width: auto; object-fit: contain;">\n                      </div>\n                      <p class="lp-card-name">Facor</p>'
)

content = content.replace(
    '<img src="assets/img/clients/rungta_group.png" alt="Rungta Mines">\n                        </div>',
    '<img src="assets/img/clients/rungta_group.png" alt="Rungta Mines">\n                        </div>\n                        <p class="lp-card-name">Rungta Mines</p>'
)

with open('d:/Projects/cafe/metallist/index.html', 'w', encoding='utf-8') as f:
    f.write(content)
