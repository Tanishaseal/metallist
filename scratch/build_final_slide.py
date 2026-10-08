import os
from PIL import Image, ImageDraw, ImageFont

im = Image.open('extracted_slides/page_02_backup.png')

# 1. Update top bar: Replace 'Foreward' with 'Founder\'s Talk'
draw_im = ImageDraw.Draw(im)
draw_im.rectangle([(90, 70), (1200, 250)], fill=(255, 255, 255))
font_title = ImageFont.truetype('arialbd.ttf', 160)
draw_im.text((107, 63), "Founder's Talk", fill=(0, 0, 0), font=font_title)

# 2. Update the founder card on the right
card_x0, card_x1 = 2198, 2904
card_y0 = 343
card_y1 = 1555
card_w = card_x1 - card_x0
card_h = card_y1 - card_y0
radius = 45

# Create new card
new_card = Image.new('RGB', (card_w, card_h), (255, 255, 255))
orig_content = im.crop((card_x0, card_y0, card_x1, card_y0 + 1040))
new_card.paste(orig_content, (0, 0))

# Clear below 1040
card_draw = ImageDraw.Draw(new_card)
card_draw.rectangle([(0, 1040), (card_w, card_h)], fill=(255, 255, 255))

# Award badge box
badge_top = 1055
badge_bottom = 1180
badge_box = [(45, badge_top), (card_w - 45, badge_bottom)]
card_draw.rounded_rectangle(badge_box, radius=12, fill=(246, 248, 252), outline=(218, 224, 235), width=1)

# Red accent bar on the left edge of badge
card_draw.rounded_rectangle([(45, badge_top), (51, badge_bottom)], radius=3, fill=(218, 41, 28))

# Typography inside badge
font_award = ImageFont.truetype('arialbd.ttf', 24)
font_min = ImageFont.truetype('arial.ttf', 21)

card_draw.text((68, badge_top + 20), "Awarded the METALLURGIST oF THE YEAR, 1997", fill=(0, 32, 96), font=font_award)
card_draw.text((68, badge_top + 60), "Ministry of Steel & Mines, Government of India", fill=(80, 92, 110), font=font_min)

# Create rounded mask
mask = Image.new('L', (card_w, card_h), 0)
mask_draw = ImageDraw.Draw(mask)
mask_draw.rounded_rectangle([(0, 0), (card_w, card_h)], radius=radius, fill=255)

# Clear old card footprint in the blue banner
banner_color = (0, 32, 96)
draw_im.rectangle([(card_x0 - 5, 282), (card_x1 + 5, 1582)], fill=banner_color)

# Paste new card
im.paste(new_card, (card_x0, card_y0), mask)

# Save to extracted_slides/page_02.png
out_path = os.path.normpath('extracted_slides/page_02.png')
im.save(out_path)
print('Successfully saved updated page_02.png')
