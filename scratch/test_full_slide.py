from PIL import Image, ImageDraw, ImageFont
import numpy as np

# Load fresh original
im = Image.open('extracted_slides/page_02.png')

# Card coordinates in original image:
# card_x0 = 2198, card_x1 = 2904
# card_y0 = 343, original card ended around 1418
# Banner y range is 282 to 1582. Top margin of card was 343 - 282 = 61px.
# Bottom margin can also be ~60px, so card ends at 1582 - 60 = 1522.
card_x0, card_x1 = 2198, 2904
card_y0 = 343
card_y1 = 1525
card_w = card_x1 - card_x0
card_h = card_y1 - card_y0

# Crop the original card content from original image before modifying anything:
# Original card content: photo is from (0, 0) down to ~1035 relative to card_y0.
orig_card_content = im.crop((card_x0, card_y0, card_x1, card_y0 + 1035))

# Corner radius: original card has radius ~45
radius = 45

# Create new card image with white background
new_card = Image.new('RGB', (card_w, card_h), (255, 255, 255))
# Paste the top part of the card (photo and existing text)
new_card.paste(orig_card_content, (0, 0))

# Clear any bottom edge artifacts from the old crop
card_draw = ImageDraw.Draw(new_card)
card_draw.rectangle([(0, 1025), (card_w, card_h)], fill=(255, 255, 255))

# Let's inspect existing text positions in card:
# Somnath Guha: y ~ 858
# Founder Director: y ~ 938
# Email: somnath@metalist.co.in: y ~ 991 (ends around 1026)

# Now let's draw:
# A stylish separator or badge
card_draw.line([(65, 1050), (card_w - 65, 1050)], fill=(230, 233, 238), width=2)

navy = (0, 32, 96)
muted = (100, 110, 125)

# Text:
# "Awarded the METALLURGIST oF THE YEAR, 1997"
# "Ministry of Steel & Mines, Government of India"
font_award = ImageFont.truetype('arialbd.ttf', 24)
font_ministry = ImageFont.truetype('arial.ttf', 22)

card_draw.text((65, 1070), "Awarded the METALLURGIST oF THE YEAR, 1997", fill=navy, font=font_award)
card_draw.text((65, 1108), "Ministry of Steel & Mines, Government of India", fill=muted, font=font_ministry)

# Create rounded mask for new card
mask = Image.new('L', (card_w, card_h), 0)
mask_draw = ImageDraw.Draw(mask)
mask_draw.rounded_rectangle([(0, 0), (card_w, card_h)], radius=radius, fill=255)

# Fill the area on im with the dark blue banner color
banner_color = (0, 32, 96)
draw_im = ImageDraw.Draw(im)
draw_im.rectangle([(card_x0 - 5, 282), (card_x1 + 5, 1582)], fill=banner_color)

# Paste the new card onto im
im.paste(new_card, (card_x0, card_y0), mask)

# Also update title: Replace 'Foreward' with 'Founder\'s Talk'
draw_im.rectangle([(90, 70), (1200, 250)], fill=(255, 255, 255))
font_title = ImageFont.truetype('arialbd.ttf', 160)
draw_im.text((107, 63), "Founder's Talk", fill=(0, 0, 0), font=font_title)

# Save card preview and whole slide preview
im.crop((card_x0 - 20, card_y0 - 20, card_x1 + 20, card_y1 + 40)).save('scratch/card_perfect_preview.png')
im.save('scratch/page_02_preview.png')
print('Saved scratch/card_perfect_preview.png and scratch/page_02_preview.png')
