import os
from PIL import Image, ImageEnhance

# Directory containing the team images
img_dir = "d:/Projects/cafe/metallist/assets/team/"

for filename in os.listdir(img_dir):
    if filename.endswith(".png"):
        img_path = os.path.join(img_dir, filename)
        img = Image.open(img_path)
        
        # Crop the frame (approx 15 pixels from all sides)
        # Assuming original is 470x465
        width, height = img.size
        left = 15
        top = 15
        right = width - 15
        bottom = height - 15
        img = img.crop((left, top, right, bottom))
        
        # Enhance quality (increase contrast and sharpness slightly)
        enhancer = ImageEnhance.Contrast(img)
        img = enhancer.enhance(1.1)
        
        enhancer = ImageEnhance.Sharpness(img)
        img = enhancer.enhance(1.2)
        
        img.save(img_path)
        print(f"Processed {filename}")
