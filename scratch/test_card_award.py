from PIL import Image, ImageDraw, ImageFont
import numpy as np

# Load original
im = Image.open('extracted_slides/page_02.png')

# Card in original image is at x: 2198 to 2904, y: 350 to 1400
# Background color of banner is [0, 32, 96]
banner_color = (0, 32, 96)
card_x0, card_x1 = 2198, 2904
card_y0 = 350
# Extend card down to y=1520 (banner ends at 1582)
card_y1 = 1520
radius = 45 # card corner radius

# Let's inspect the corner radius of the card
# Create a high-res card mask with rounded corners
mask = Image.new('L', (card_x1 - card_x0, card_y1 - card_y0), 0)
mask_draw = ImageDraw.Draw(mask)
mask_draw.rounded_rectangle([(0, 0), (card_x1 - card_x0, card_y1 - card_y0)], radius=radius, fill=255)

# First fill the area where old card bottom was with banner_color
draw = ImageDraw.Draw(im)
draw.rectangle([(card_x0 - 5, 1350), (card_x1 + 5, 1550)], fill=banner_color)

# Create new card image
card_img = Image.new('RGB', (card_x1 - card_x0, card_y1 - card_y0), (255, 255, 255))

# Paste original card content up to y=1030 (which contains photo and Somnath Guha, Founder Director, Email)
orig_card = im.crop((card_x0, card_y0, card_x1, card_y0 + 1030))
card_img.paste(orig_card, (0, 0))

# Now draw the award text in the card
card_draw = ImageDraw.Draw(card_img)

# Colors
navy = (0, 32, 96)
gold = (198, 40, 40) # or primary red / dark navy

# Let's add a neat divider line
card_draw.line([(65, 1045), (640, 1045)], fill=(220, 224, 230), width=2)

# Text lines
font_award = ImageFont.truetype('arialbd.ttf', 24)
font_ministry = ImageFont.truetype('arial.ttf', 23)

card_draw.text((65, 1060), "Awarded the METALLURGIST oF THE YEAR, 1997", fill=navy, font=font_award)
card_draw.text((65, 1095), "Ministry of Steel & Mines, Government of India", fill=(70, 80, 95), font=font_ministry)

# Paste new card onto im using mask
im.paste(card_img, (card_x0, card_y0), mask)

# Save card preview
im.crop((card_x0 - 20, card_y0 - 20, card_x1 + 20, card_y1 + 40)).save('scratch/card_extended_preview.png')
print('Saved scratch/card_extended_preview.png')
