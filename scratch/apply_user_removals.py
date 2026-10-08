import os
from PIL import Image, ImageDraw, ImageFont

# Load original backup
im = Image.open('extracted_slides/page_02_backup.png')

# 1. Crop to the blue banner (removes top white bar with Founder's Talk & Logo, and bottom white bar)
banner = im.crop((0, 282, 3000, 1582))
bw, bh = banner.size # 3000 x 1300

# 2. Rebuild the founder card without "Founder Director" and without "Email"
card_x0 = 2198
card_x1 = 2904
card_y0 = 343 - 282  # 61
card_y1 = 1418 - 282 # 1136
card_w = card_x1 - card_x0 # 706
card_h = card_y1 - card_y0 # 1075
radius = 45

# Crop photo and "Somnath Guha" text only (up to y=920 from card top)
orig_card_top = im.crop((card_x0, 343, card_x1, 343 + 920))

new_card = Image.new('RGB', (card_w, card_h), (255, 255, 255))
new_card.paste(orig_card_top, (0, 0))

# Draw the award distinction under Somnath Guha
card_draw = ImageDraw.Draw(new_card)

badge_top = 932
badge_bottom = 1052
badge_box = [(40, badge_top), (card_w - 40, badge_bottom)]
card_draw.rounded_rectangle(badge_box, radius=10, fill=(246, 248, 252), outline=(218, 224, 235), width=1)
# Red accent bar on the left edge
card_draw.rounded_rectangle([(40, badge_top), (46, badge_bottom)], radius=3, fill=(218, 41, 28))

# Typography
font_award = ImageFont.truetype('arialbd.ttf', 24)
font_min = ImageFont.truetype('arial.ttf', 22)

card_draw.text((65, badge_top + 20), "Awarded the METALLURGIST oF THE YEAR, 1997", fill=(0, 32, 96), font=font_award)
card_draw.text((65, badge_top + 60), "Ministry of Steel & Mines, Government of India", fill=(80, 92, 110), font=font_min)

# Rounded mask for card
mask = Image.new('L', (card_w, card_h), 0)
mask_draw = ImageDraw.Draw(mask)
mask_draw.rounded_rectangle([(0, 0), (card_w, card_h)], radius=radius, fill=255)

# Paste new card onto banner
banner.paste(new_card, (card_x0, card_y0), mask)

# Save to extracted_slides/page_02.png
out_path = os.path.normpath('extracted_slides/page_02.png')
banner.save(out_path)
print("Successfully generated and saved extracted_slides/page_02.png")
