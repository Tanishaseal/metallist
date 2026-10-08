import cv2
import numpy as np
import glob

img_path = r"d:\Projects\cafe\metallist\assets\team\somnath_guha.png"
img = cv2.imread(img_path)

# Let's check a column (e.g., x=20, which is on the left background) for all y in top 150
print("Left edge background colors (BGR):")
for y in range(0, 150, 5):
    print(f"y={y}: {img[y, 20]}")

# Let's check a column on the right background (x=440)
print("\nRight edge background colors (BGR):")
for y in range(0, 150, 5):
    print(f"y={y}: {img[y, 440]}")
