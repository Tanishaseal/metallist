import cv2
import numpy as np
import os

img_path = r"d:\Projects\cafe\metallist\extracted_slides\page_21.png"
output_dir = r"d:\Projects\cafe\metallist\scratch\crops"

if not os.path.exists(output_dir):
    os.makedirs(output_dir)

# Read image
img = cv2.imread(img_path)
gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)

# Thresholding to find rectangles (assuming images are darker/lighter than background)
# We can use Canny edge detection
edges = cv2.Canny(gray, 50, 150)

# Dilate to close gaps
kernel = np.ones((5,5), np.uint8)
dilated = cv2.dilate(edges, kernel, iterations=2)

# Find contours
contours, _ = cv2.findContours(dilated, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)

count = 0
for i, c in enumerate(contours):
    x, y, w, h = cv2.boundingRect(c)
    # Filter based on area to avoid tiny contours or the whole page
    area = w * h
    if 10000 < area < (img.shape[0]*img.shape[1]*0.9): 
        # Extract the region
        roi = img[y:y+h, x:x+w]
        cv2.imwrite(os.path.join(output_dir, f"crop_{count}_{w}x{h}.png"), roi)
        count += 1
        print(f"Found crop {count}: x={x}, y={y}, w={w}, h={h}")

print(f"Total crops found: {count}")
