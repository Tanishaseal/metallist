import cv2
import numpy as np
from PIL import Image

# Load the cropped yellow box or shyam_crop from slide 15
img = cv2.imread('scratch/yellow_box_cropped.png', cv2.IMREAD_UNCHANGED)
h, w, _ = img.shape
print(f"Image shape: {h}x{w}")

# The background color is approximately [6, 203, 255] in BGR
# Let's sample corners
corner_colors = [img[0, 0], img[0, w-1], img[h-1, 0], img[h-1, w-1]]
bg_bgr = np.mean(corner_colors, axis=0)
print(f"Background BGR: {bg_bgr}")

# Let's inspect the emblem center coordinates
# In yellow_box_cropped (306x493):
# Emblem is roughly y: 50 to 140, x: 215 to 275
# Let's find the exact bounding box of the emblem
diff = np.linalg.norm(img.astype(float) - bg_bgr.astype(float), axis=2)
# Emblem is non-bg in the top half
emblem_mask = (diff > 25) & (np.arange(h)[:, None] < 140)
ey, ex = np.where(emblem_mask)
print(f"Emblem bbox: x={ex.min()}..{ex.max()}, y={ey.min()}..{ey.max()}")

# Emblem center:
cx = (ex.min() + ex.max()) // 2
cy = (ey.min() + ey.max()) // 2
emblem_radius = max((ex.max() - ex.min()), (ey.max() - ey.min())) // 2 + 2
print(f"Emblem center: ({cx}, {cy}), radius: {emblem_radius}")

# Test 1: Color distance based transparency
# Any pixel close to bg_bgr should become transparent, UNLESS it is inside the emblem's circular core!
# The emblem core is a circle of radius ~30 around (cx, cy)
Y, X = np.ogrid[:h, :w]
dist_from_emblem_center = np.sqrt((X - cx)**2 + (Y - cy)**2)
# Inner emblem core where yellow should remain:
# Let's check radius of the yellow circle inside the red ring of emblem
emblem_core_mask = dist_from_emblem_center <= 28

# Calculate alpha:
# Distance from background color
color_dist = np.linalg.norm(img.astype(float) - bg_bgr.astype(float), axis=2)

# If it's inside emblem core, it stays opaque (alpha = 255)
# Otherwise, if color_dist < threshold, it is transparent (alpha = 0)
# With smooth antialiasing transition between threshold_low and threshold_high
thresh_low = 15.0
thresh_high = 45.0

alpha = np.clip((color_dist - thresh_low) / (thresh_high - thresh_low) * 255, 0, 255).astype(np.uint8)
alpha[emblem_core_mask] = 255

# Also remove yellow spill / defringe from semi-transparent edges:
# For RGB, where alpha > 0, we can defringe against yellow
rgba = cv2.cvtColor(img, cv2.COLOR_BGR2BGRA)
rgba[:, :, 3] = alpha

# Crop tightly around foreground content with reasonable margin
fg_y, fg_x = np.where(alpha > 10)
crop_margin = 15
y0 = max(0, fg_y.min() - crop_margin)
y1 = min(h, fg_y.max() + crop_margin)
x0 = max(0, fg_x.min() - crop_margin)
x1 = min(w, fg_x.max() + crop_margin)

cropped_rgba = rgba[y0:y1, x0:x1]

cv2.imwrite('scratch/shyam_transparent_test1.png', cropped_rgba)
print("Saved scratch/shyam_transparent_test1.png")
