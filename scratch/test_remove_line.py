import cv2
import numpy as np
import glob
import os

img_path = r"d:\Projects\cafe\metallist\assets\team\somnath_guha.png"
img = cv2.imread(img_path)

H, W, _ = img.shape
out = img.copy()

for y in range(0, 150):
    left_color = img[y, 5].astype(np.float32)
    right_color = img[y, W-6].astype(np.float32)
    
    for x in range(0, W):
        expected = left_color + (right_color - left_color) * (x / W)
        actual = img[y, x].astype(np.float32)
        
        # Calculate distance
        dist = np.linalg.norm(actual - expected)
        
        # If the pixel is close to the expected background gradient, set to dark
        if dist < 20:
            out[y, x] = [18, 18, 18] # dark background color

cv2.imwrite(r"d:\Projects\cafe\metallist\scratch\test_remove_line.png", out)
print("Done test on somnath_guha.png")
