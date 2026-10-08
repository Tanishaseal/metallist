from PIL import Image, ImageDraw, ImageFont
import numpy as np

# Load original page_02
im = Image.open('extracted_slides/page_02.png')

# 1. Update top bar: Replace 'Foreward' with 'Founder\'s Talk'
# Original Foreward is x: 107 to 802, y: 93 to 211
draw = ImageDraw.Draw(im)
draw.rectangle([(100, 70), (1200, 250)], fill=(255, 255, 255))

font_title = ImageFont.truetype('arialbd.ttf', 160)
draw.text((107, 63), "Founder's Talk", fill=(0, 0, 0), font=font_title)

im.crop((80, 50, 1500, 260)).save('scratch/founders_talk_title.png')
print('Saved scratch/founders_talk_title.png')
