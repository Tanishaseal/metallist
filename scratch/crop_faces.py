import cv2
import numpy as np
import os

img_path = r"d:\Projects\cafe\metallist\extracted_slides\page_21.png"
output_dir = r"d:\Projects\cafe\metallist\scratch\crops_grid"
if not os.path.exists(output_dir):
    os.makedirs(output_dir)

img = cv2.imread(img_path)
H, W = img.shape[:2]
print(f"Image size: {W}x{H}")

# Let's find horizontal and vertical lines to determine the grid
gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
edges = cv2.Canny(gray, 50, 150, apertureSize=3)

lines = cv2.HoughLinesP(edges, 1, np.pi/180, threshold=100, minLineLength=100, maxLineGap=10)
if lines is not None:
    print(f"Found {len(lines)} lines")

# Since we know rough coordinates, let's define the 3x3 centers
x_centers = [500, 1500, 2500] # Approximate
y_centers = [400, 900, 1400]

# Let's use a Haar cascade to find faces
face_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_default.xml')
faces = face_cascade.detectMultiScale(gray, 1.1, 4)

print(f"Found {len(faces)} faces.")
for i, (x, y, w, h) in enumerate(faces):
    print(f"Face {i}: x={x}, y={y}, w={w}, h={h}")

    # Let's try to extract a nicely framed portrait
    # Face is just the face, we want shoulders and head
    # Let's define the bounding box for the portrait:
    # head top is slightly above face
    # body is below face
    # We can use the face coordinates to crop the image
    center_x = x + w//2
    
    # We want a standard size, e.g., 400x400 or 500x500
    crop_w = 400
    crop_h = 450
    
    x1 = max(0, center_x - crop_w//2)
    x2 = min(W, center_x + crop_w//2)
    y1 = max(0, y - int(h*0.8)) # Space above head
    y2 = min(H, y1 + crop_h)
    
    roi = img[y1:y2, x1:x2]
    cv2.imwrite(os.path.join(output_dir, f"face_{i}.png"), roi)
