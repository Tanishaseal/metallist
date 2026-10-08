from PIL import Image, ImageDraw, ImageFont

# Load original backup
im = Image.open('extracted_slides/page_02_backup.png')

# 1. Update top bar: Replace 'Foreward' with 'Founder\'s Talk'
draw_im = ImageDraw.Draw(im)
draw_im.rectangle([(90, 70), (1200, 250)], fill=(255, 255, 255))
font_title = ImageFont.truetype('arialbd.ttf', 160)
draw_im.text((107, 63), "Founder's Talk", fill=(0, 0, 0), font=font_title)

# 2. Update the founder card on the right
card_x0, card_x1 = 2198, 2904
card_y0 = 343
card_y1 = 1522
card_w = card_x1 - card_x0
card_h = card_y1 - card_y0
radius = 45

# Create new card
new_card = Image.new('RGB', (card_w, card_h), (255, 255, 255))
# Copy original card content up to y=1040 (preserves complete Email line)
orig_content = im.crop((card_x0, card_y0, card_x1, card_y0 + 1040))
new_card.paste(orig_content, (0, 0))

# Clear any area below 1040
card_draw = ImageDraw.Draw(new_card)
card_draw.rectangle([(0, 1040), (card_w, card_h)], fill=(255, 255, 255))

# Subtle divider line
card_draw.line([(65, 1052), (card_w - 65, 1052)], fill=(225, 230, 238), width=2)

# Award typography
navy = (0, 32, 96)
muted = (90, 100, 115)
font_award = ImageFont.truetype('arialbd.ttf', 24)
font_ministry = ImageFont.truetype('arial.ttf', 22)

card_draw.text((65, 1068), "Awarded the METALLURGIST oF THE YEAR, 1997", fill=navy, font=font_award)
card_draw.text((65, 1104), "Ministry of Steel & Mines, Government of India", fill=muted, font=font_ministry)

# Create rounded mask
mask = Image.new('L', (card_w, card_h), 0)
mask_draw = ImageDraw.Draw(mask)
mask_draw.rounded_rectangle([(0, 0), (card_w, card_h)], radius=radius, fill=255)

# Clear old card footprint in the blue banner
banner_color = (0, 32, 96)
draw_im.rectangle([(card_x0 - 5, 282), (card_x1 + 5, 1582)], fill=banner_color)

# Paste new card
im.paste(new_card, (card_x0, card_y0), mask)

import os
out_path = os.path.normpath('extracted_slides/page_02.png')
im.save(out_path)
print('Successfully generated extracted_slides/page_02.png')
