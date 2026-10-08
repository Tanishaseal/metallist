import cv2
import numpy as np

img_path = r"d:\Projects\cafe\metallist\assets\team\somnath_guha.png"
img = cv2.imread(img_path)

# Let's check the row y=58 across x to see where the head starts
print("Row y=58 BGR values across x:")
for x in range(0, 460, 20):
    print(f"x={x}: {img[58, x]}")
