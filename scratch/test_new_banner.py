import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont

# Load fresh original backup
im = Image.open('extracted_slides/page_02_backup.png')

# 1. We want to crop from y=282 to 1582 (the entire blue banner)
# Size is 3000 x 1300
banner = im.crop((0, 282, 3000, 1582))
bw, bh = banner.size # 3000 x 1300

# Inside banner coordinates:
# The card was at original x: 2198 to 2904, original y: 343 to 1418
# In banner coordinates (subtract 282 from y):
card_x0 = 2198
card_x1 = 2904
card_y0 = 343 - 282  # 61
card_y1 = 1418 - 282 # 1136
card_w = card_x1 - card_x0 # 706
card_h = card_y1 - card_y0 # 1075
radius = 45

# Let's crop original photo and Somnath Guha text:
# In original card: photo is from 0 to 816
# Somnath Guha is at y: 858 to 908
# Old Founder Director started at y: 938
orig_card_top = im.crop((card_x0, 343, card_x1, 343 + 920))

# Create new card image
new_card = Image.new('RGB', (card_w, card_h), (255, 255, 255))
# Paste photo and 'Somnath Guha'
new_card.paste(orig_card_top, (0, 0))

# Now in the space below 'Somnath Guha' (y: 920 to 1075):
# We place the award text:
# "Awarded the METALLURGIST oF THE YEAR, 1997"
# "Ministry of Steel & Mines, Government of India"
card_draw = ImageDraw.Draw(new_card)

# Let's test a clean, elegant layout:
# Option 1: with a subtle badge or divider
# Let's test font sizes
font_award = ImageFont.truetype('arialbd.ttf', 24)
font_min = ImageFont.truetype('arial.ttf', 22)

# Spacing:
# Somnath Guha text ends around 908
# Let's add the badge box or clean text
badge_top = 930
badge_bottom = 1045
badge_box = [(45, badge_top), (card_w - 45, badge_bottom)]
card_draw.rounded_rectangle(badge_box, radius=10, fill=(246, 248, 252), outline=(218, 224, 235), width=1)
# Red accent on left edge
card_draw.rounded_rectangle([(45, badge_top), (51, badge_bottom)], radius=3, fill=(218, 41, 28))

card_draw.text((68, badge_top + 18), "Awarded the METALLURGIST oF THE YEAR, 1997", fill=(0, 32, 96), font=font_award)
card_draw.text((68, badge_top + 55), "Ministry of Steel & Mines, Government of India", fill=(80, 92, 110), font=font_min)

# Rounded mask for card
mask = Image.new('L', (card_w, card_h), 0)
mask_draw = ImageDraw.Draw(mask)
mask_draw.rounded_rectangle([(0, 0), (card_w, card_h)], radius=radius, fill=255)

# Paste new card onto banner
banner.paste(new_card, (card_x0, card_y0), mask)

banner.save('scratch/banner_new_preview.png')
print('Saved scratch/banner_new_preview.png')
