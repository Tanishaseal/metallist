import cv2
import numpy as np
import os
import shutil

img_path = r"d:\Projects\cafe\metallist\extracted_slides\page_21.png"

# Read image
img = cv2.imread(img_path)
gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)

# Threshold to find bright regions against a darker background
_, thresh = cv2.threshold(gray, 20, 255, cv2.THRESH_BINARY)
contours, _ = cv2.findContours(thresh, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)

# Find rectangles of similar size, probably 3x3 grid
boxes = []
for c in contours:
    x, y, w, h = cv2.boundingRect(c)
    area = w * h
    if 50000 < area < 1000000:
        # Check aspect ratio
        ratio = float(w) / h
        if 0.5 < ratio < 1.5:
            boxes.append((x, y, w, h))

# Sort boxes by y, then by x (to get them row by row, left to right)
# First sort by y to group by rows
boxes.sort(key=lambda b: b[1])

rows = []
current_row = []
last_y = -100
for b in boxes:
    if abs(b[1] - last_y) > 50:
        if current_row:
            current_row.sort(key=lambda x: x[0])
            rows.append(current_row)
        current_row = [b]
        last_y = b[1]
    else:
        current_row.append(b)
if current_row:
    current_row.sort(key=lambda x: x[0])
    rows.append(current_row)

sorted_boxes = []
for r in rows:
    for b in r:
        sorted_boxes.append(b)

print(f"Found {len(sorted_boxes)} boxes:")
for i, b in enumerate(sorted_boxes):
    print(f"Box {i}: x={b[0]}, y={b[1]}, w={b[2]}, h={b[3]}")
