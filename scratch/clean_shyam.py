import cv2
import numpy as np
from PIL import Image

# Load original shyam_steel image
img = cv2.imread('assets/img/clients/shyam_steel.png')
h, w, _ = img.shape
print(f"Loaded shyam_steel.png: {w}x{h}")

# Background color in BGR: [6, 203, 255]
bg_bgr = np.array([6, 203, 255], dtype=np.float32)

# Create an alpha channel initialized to 0 (fully transparent)
alpha = np.zeros((h, w), dtype=np.uint8)
out_bgr = img.copy()

# 1. PROCESS TEXT AREA (y >= 135)
# In text area, all foreground is black.
# Color is BGR. Let's compute darkness/distance from yellow:
text_y_split = 135

# Color distance from yellow background
diff_from_bg = np.linalg.norm(img.astype(np.float32) - bg_bgr, axis=2)

# For y >= text_y_split:
# If diff_from_bg is small (< 15), it is pure background -> alpha = 0
# If pixel is dark, foreground is black (0, 0, 0)
# Let's compute gray intensity (0 = black, 255 = white)
gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
# In yellow background: gray is ~ 195 (since 0.299*255 + 0.587*203 + 0.114*6 = 196)
# Black text has gray < 50
# Anti-aliasing goes from gray ~ 196 down to 0
text_alpha = np.clip((190.0 - gray[text_y_split:, :]) / 170.0 * 255.0, 0, 255).astype(np.uint8)
alpha[text_y_split:, :] = text_alpha

# Make all text pixels in RGB pure black to eliminate any yellow fringe completely!
out_bgr[text_y_split:, :] = [0, 0, 0]

# 2. PROCESS EMBLEM AREA (y < text_y_split)
# The emblem has:
# - Blue outer star tips
# - Red circle
# - Yellow core with red star
# Let's find the emblem center and radius:
emblem_mask = (diff_from_bg[:text_y_split, :] > 25)
ey, ex = np.where(emblem_mask)
cx = int(round((ex.min() + ex.max()) / 2.0))
cy = int(round((ey.min() + ey.max()) / 2.0))
print(f"Emblem center: ({cx}, {cy})")

# Outside emblem boundary, background is yellow.
# Let's use flood-fill from (0,0) to identify the outer background in the top region
flood_mask = np.zeros((text_y_split + 2, w + 2), dtype=np.uint8)
# We can flood fill on diff_from_bg < 30
is_bg = (diff_from_bg[:text_y_split, :] < 30).astype(np.uint8) * 255

# Connected components from edges
cv2.floodFill(is_bg, flood_mask, (0, 0), 128)
cv2.floodFill(is_bg, flood_mask, (w - 1, 0), 128)

# Pixels marked 128 are outer background!
is_outer_bg = (is_bg == 128)

# Compute alpha for emblem:
# If is_outer_bg, alpha depends on diff_from_bg:
# For pixels close to emblem edge:
emblem_diff = diff_from_bg[:text_y_split, :]
emblem_alpha = np.clip((emblem_diff - 12.0) / 35.0 * 255.0, 0, 255).astype(np.uint8)

# Inside the emblem (not outer bg), alpha is 255!
emblem_alpha[~is_outer_bg] = 255

alpha[:text_y_split, :] = emblem_alpha

# Defringe emblem edge pixels against yellow background:
# Where 0 < alpha < 255, recover true foreground color:
# F = (C - (1 - a)*B) / a
a_float = alpha[:text_y_split, :].astype(np.float32) / 255.0
mask_blend = (a_float > 0.05) & (a_float < 0.95) & is_outer_bg
for c in range(3):
    channel = out_bgr[:text_y_split, :, c].astype(np.float32)
    defringed = (channel - (1.0 - a_float) * bg_bgr[c]) / np.maximum(a_float, 0.1)
    out_bgr[:text_y_split, :, c] = np.where(mask_blend, np.clip(defringed, 0, 255), channel).astype(np.uint8)

# Combine into BGRA
bgra = cv2.merge([out_bgr[:, :, 0], out_bgr[:, :, 1], out_bgr[:, :, 2], alpha])

# Tightly crop to non-zero alpha with small padding
y_indices, x_indices = np.where(alpha > 5)
padding = 10
y0 = max(0, y_indices.min() - padding)
y1 = min(h, y_indices.max() + padding + 1)
x0 = max(0, x_indices.min() - padding)
x1 = min(w, x_indices.max() + padding + 1)

cropped_bgra = bgra[y0:y1, x0:x1]

cv2.imwrite('scratch/shyam_clean_transparent.png', cropped_bgra)
print(f"Saved scratch/shyam_clean_transparent.png: {cropped_bgra.shape[1]}x{cropped_bgra.shape[0]}")
