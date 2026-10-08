import os
from PIL import Image, ImageDraw, ImageFont

# Load original backup
im = Image.open('extracted_slides/page_02_backup.png')

# 1. Crop to the blue banner (removes top white bar and bottom white bar)
banner = im.crop((0, 282, 3000, 1582))
bw, bh = banner.size # 3000 x 1300

# 2. Rebuild the founder card
card_x0 = 2198
card_x1 = 2904
card_y0 = 343 - 282  # 61
card_y1 = 1215       # 933 (height 1154)
card_w = card_x1 - card_x0 # 706
card_h = card_y1 - card_y0 # 1154
radius = 45

# Crop photo and "Somnath Guha" text only (up to y=915 from card top)
orig_card_top = im.crop((card_x0, 343, card_x1, 343 + 915))

new_card = Image.new('RGB', (card_w, card_h), (255, 255, 255))
new_card.paste(orig_card_top, (0, 0))

# Draw the prominent, clean award showcase
card_draw = ImageDraw.Draw(new_card)

box_top = 840
box_bot = 1135
box_rect = [(32, box_top), (card_w - 32, box_bot)]

# Soft background and sleek border
card_draw.rounded_rectangle(box_rect, radius=12, fill=(247, 249, 253), outline=(208, 218, 232), width=1)
# 6px brand-red accent bar
card_draw.rounded_rectangle([(32, box_top), (40, box_bot)], radius=3, fill=(218, 41, 28))

# Typography
font_lead = ImageFont.truetype('arial.ttf', 32)
font_award = ImageFont.truetype('arialbd.ttf', 44)
font_min_bold = ImageFont.truetype('arialbd.ttf', 34)
font_min_reg = ImageFont.truetype('arial.ttf', 32)

navy = (0, 32, 96)
lead_color = (90, 100, 115)
min_color = (40, 50, 70)
gov_color = (110, 120, 135)

card_draw.text((62, box_top + 25), "Awarded the", fill=lead_color, font=font_lead)
card_draw.text((62, box_top + 70), "METALLURGIST OF", fill=navy, font=font_award)
card_draw.text((62, box_top + 120), "THE YEAR, 1997", fill=navy, font=font_award)
card_draw.text((62, box_top + 195), "Ministry of Steel & Mines", fill=min_color, font=font_min_bold)
card_draw.text((62, box_top + 235), "Government of India", fill=gov_color, font=font_min_reg)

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

banner.save('scratch/full_banner_prominent.png')
