from PIL import Image, ImageDraw, ImageFont

# Load original backup
im = Image.open('extracted_slides/page_02_backup.png')

card_x0, card_x1 = 2198, 2904
card_y0 = 343
card_y1 = 1522
card_w = card_x1 - card_x0
card_h = card_y1 - card_y0
radius = 45

# 1. Base card
base_card = Image.new('RGB', (card_w, card_h), (255, 255, 255))
# Copy original card content up to y=1040 to preserve complete Email line
orig_content = im.crop((card_x0, card_y0, card_x1, card_y0 + 1040))
base_card.paste(orig_content, (0, 0))

# Variation A: with separator line
card_a = base_card.copy()
draw_a = ImageDraw.Draw(card_a)
draw_a.line([(65, 1052), (card_w - 65, 1052)], fill=(225, 230, 238), width=2)
font_award = ImageFont.truetype('arialbd.ttf', 24)
font_ministry = ImageFont.truetype('arial.ttf', 22)
draw_a.text((65, 1068), "Awarded the METALLURGIST oF THE YEAR, 1997", fill=(0, 32, 96), font=font_award)
draw_a.text((65, 1104), "Ministry of Steel & Mines, Government of India", fill=(90, 100, 115), font=font_ministry)

# Variation B: without separator line, slightly more breathing room
card_b = base_card.copy()
draw_b = ImageDraw.Draw(card_b)
draw_b.text((65, 1060), "Awarded the METALLURGIST oF THE YEAR, 1997", fill=(0, 32, 96), font=font_award)
draw_b.text((65, 1098), "Ministry of Steel & Mines, Government of India", fill=(90, 100, 115), font=font_ministry)

card_a.save('scratch/card_variation_a.png')
card_b.save('scratch/card_variation_b.png')
print('Saved variations')
