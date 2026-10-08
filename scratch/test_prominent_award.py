from PIL import Image, ImageDraw, ImageFont
import numpy as np

# Load original backup
im = Image.open('extracted_slides/page_02_backup.png')

# Banner crop
banner_orig = im.crop((0, 282, 3000, 1582))

card_x0 = 2198
card_x1 = 2904
card_y0 = 343 - 282  # 61
# Extend card down to y=1220 (leaving 80px bottom margin in banner of 1300 height)
card_y1 = 1220
card_w = card_x1 - card_x0 # 706
card_h = card_y1 - card_y0 # 1159
radius = 45

# Crop photo and Somnath Guha (up to y=915 from card top)
orig_card_top = im.crop((card_x0, 343, card_x1, 343 + 915))

# ----------------- VARIATION 1: Big Bold Callout Box with Red Left Accent -----------------
card1 = Image.new('RGB', (card_w, card_h), (255, 255, 255))
card1.paste(orig_card_top, (0, 0))
d1 = ImageDraw.Draw(card1)

box_top = 930
box_bot = 1120
box_rect = [(35, box_top), (card_w - 35, box_bot)]
# Light clean background with subtle border
d1.rounded_rectangle(box_rect, radius=12, fill=(247, 249, 253), outline=(210, 218, 230), width=1)
# 6px red accent bar
d1.rounded_rectangle([(35, box_top), (43, box_bot)], radius=3, fill=(218, 41, 28))

# Typography: Much bigger!
font_title1 = ImageFont.truetype('arialbd.ttf', 31)
font_sub1 = ImageFont.truetype('arial.ttf', 24)

# Line 1: Awarded the METALLURGIST oF THE YEAR, 1997
# At size 31, width of 'Awarded the METALLURGIST oF THE YEAR, 1997' is ~730 which exceeds card!
# Let's break it into 2 lines for maximum impact and huge legibility:
# "Awarded the"
# "METALLURGIST OF THE YEAR, 1997"
# "Ministry of Steel & Mines, Government of India"
font_lead = ImageFont.truetype('arial.ttf', 22)
font_award_huge = ImageFont.truetype('arialbd.ttf', 33)
font_sub_big = ImageFont.truetype('arial.ttf', 24)

d1.text((65, box_top + 16), "Awarded the", fill=(100, 110, 125), font=font_lead)
d1.text((65, box_top + 46), "METALLURGIST OF THE YEAR, 1997", fill=(0, 32, 96), font=font_award_huge)
d1.text((65, box_top + 98), "Ministry of Steel & Mines, Government of India", fill=(70, 80, 95), font=font_sub_big)

card1.save('scratch/opt1_card.png')

# ----------------- VARIATION 2: 2-Line High-Impact with Bold 1997 -----------------
card2 = Image.new('RGB', (card_w, card_h), (255, 255, 255))
card2.paste(orig_card_top, (0, 0))
d2 = ImageDraw.Draw(card2)

# If 2 lines:
# "Awarded the METALLURGIST oF THE YEAR, 1997"
# Let's see max font size that fits in 1 line:
# w of 'Awarded the METALLURGIST oF THE YEAR, 1997' at size 26 is ~613px
# With card width 706, margins 40px each side -> 626px!
box_top2 = 935
box_bot2 = 1110
box_rect2 = [(30, box_top2), (card_w - 30, box_bot2)]
d2.rounded_rectangle(box_rect2, radius=12, fill=(244, 247, 252), outline=(205, 215, 230), width=1)
d2.rounded_rectangle([(30, box_top2), (38, box_bot2)], radius=3, fill=(218, 41, 28))

f_line1 = ImageFont.truetype('arialbd.ttf', 26)
f_line2 = ImageFont.truetype('arial.ttf', 24)

d2.text((58, box_top2 + 28), "Awarded the METALLURGIST oF THE YEAR, 1997", fill=(0, 32, 96), font=f_line1)
d2.text((58, box_top2 + 76), "Ministry of Steel & Mines, Government of India", fill=(70, 80, 100), font=f_line2)

card2.save('scratch/opt2_card.png')

# ----------------- VARIATION 3: Premium Gold & Navy Medal Style -----------------
card3 = Image.new('RGB', (card_w, card_h), (255, 255, 255))
card3.paste(orig_card_top, (0, 0))
d3 = ImageDraw.Draw(card3)

box_top3 = 930
box_bot3 = 1125
box_rect3 = [(35, box_top3), (card_w - 35, box_bot3)]
d3.rounded_rectangle(box_rect3, radius=14, fill=(255, 255, 255), outline=(218, 41, 28), width=2)

# Small badge tag at top of box: "HONOR & RECOGNITION"
tag_rect = [(55, box_top3 - 12), (280, box_top3 + 12)]
d3.rounded_rectangle(tag_rect, radius=6, fill=(218, 41, 28))
f_tag = ImageFont.truetype('arialbd.ttf', 14)
d3.text((68, box_top3 - 9), "HONOUR & RECOGNITION", fill=(255, 255, 255), font=f_tag)

d3.text((55, box_top3 + 26), "Awarded the", fill=(100, 110, 125), font=font_lead)
d3.text((55, box_top3 + 56), "METALLURGIST OF THE YEAR, 1997", fill=(0, 32, 96), font=font_award_huge)
d3.text((55, box_top3 + 106), "Ministry of Steel & Mines, Government of India", fill=(60, 70, 85), font=font_sub_big)

card3.save('scratch/opt3_card.png')
print('Generated all 3 test cards')
