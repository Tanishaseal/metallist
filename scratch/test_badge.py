from PIL import Image, ImageDraw, ImageFont

im = Image.open('extracted_slides/page_02_backup.png')

card_x0, card_x1 = 2198, 2904
card_y0 = 343
card_y1 = 1530
card_w = card_x1 - card_x0
card_h = card_y1 - card_y0
radius = 45

# 1. Clean elegant badge block
card = Image.new('RGB', (card_w, card_h), (255, 255, 255))
orig_content = im.crop((card_x0, card_y0, card_x1, card_y0 + 1040))
card.paste(orig_content, (0, 0))

draw = ImageDraw.Draw(card)
# Let's draw a light tinted container for the award
badge_box = [(40, 1055), (card_w - 40, 1195)]
draw.rounded_rectangle(badge_box, radius=12, fill=(245, 247, 252), outline=(215, 222, 235), width=1)

# Inside the badge box:
font_award = ImageFont.truetype('arialbd.ttf', 24)
font_min = ImageFont.truetype('arial.ttf', 21)

# Red accent left bar
draw.rounded_rectangle([(40, 1055), (46, 1195)], radius=3, fill=(218, 41, 28))

draw.text((65, 1080), "Awarded the METALLURGIST oF THE YEAR, 1997", fill=(0, 32, 96), font=font_award)
draw.text((65, 1125), "Ministry of Steel & Mines, Government of India", fill=(90, 100, 120), font=font_min)

card.save('scratch/card_with_badge.png')
print('Saved scratch/card_with_badge.png')
