import cv2
import numpy as np
import os
import glob

# Paths
slide_path = r"d:\Projects\cafe\metallist\extracted_slides\page_21.png"
assets_dir = r"d:\Projects\cafe\metallist\assets\team"
output_dir = r"d:\Projects\cafe\metallist\scratch\matched_crops"
if not os.path.exists(output_dir):
    os.makedirs(output_dir)

# Read the slide
slide_img = cv2.imread(slide_path)
if slide_img is None:
    print("Could not read slide.")
    exit()

# The centers from face detection
face_centers = [
    (291, 306), (1337, 360), (2227, 351),
    (293, 879), (1324, 844), (2229, 858),
    (303, 1343), (1337, 1351), (2244, 1349)
]

# We will extract a bounding box around each face center.
# The user wants "all their body parts to be inside with a black background".
# Looking at typical slides, the image itself might be around 600x600.
# Let's crop 500x500 around the face center, but shifted down so the body is included.
crop_w = 460
crop_h = 460

crops = []
for cx, cy in face_centers:
    # Shift center down to include more body and less empty space above head
    cy_shifted = cy + 40
    x1 = max(0, cx - crop_w // 2)
    x2 = min(slide_img.shape[1], cx + crop_w // 2)
    y1 = max(0, cy_shifted - crop_h // 2 + 20) 
    y2 = min(slide_img.shape[0], cy_shifted + crop_h // 2 + 20)
    
    crop = slide_img[y1:y2, x1:x2]
    # Ensure all crops are exactly crop_w x crop_h by padding if necessary (shouldn't be needed here)
    crops.append(crop)

# Now, we compare each crop to the existing images in assets/team
existing_images = glob.glob(os.path.join(assets_dir, "*.png"))

for crop_idx, crop in enumerate(crops):
    best_match = None
    best_score = float('inf')
    
    # Calculate histogram for the crop
    crop_hsv = cv2.cvtColor(crop, cv2.COLOR_BGR2HSV)
    crop_hist = cv2.calcHist([crop_hsv], [0, 1], None, [50, 60], [0, 180, 0, 256])
    cv2.normalize(crop_hist, crop_hist, 0, 1, cv2.NORM_MINMAX)
    
    for img_path in existing_images:
        existing = cv2.imread(img_path)
        if existing is None: continue
        
        # Calculate histogram for existing image
        existing_hsv = cv2.cvtColor(existing, cv2.COLOR_BGR2HSV)
        existing_hist = cv2.calcHist([existing_hsv], [0, 1], None, [50, 60], [0, 180, 0, 256])
        cv2.normalize(existing_hist, existing_hist, 0, 1, cv2.NORM_MINMAX)
        
        # Compare using Bhattacharyya distance
        score = cv2.compareHist(crop_hist, existing_hist, cv2.HISTCMP_BHATTACHARYYA)
        
        if score < best_score:
            best_score = score
            best_match = img_path
            
    name = os.path.basename(best_match)
    print(f"Crop {crop_idx} matches {name} with score {best_score}")
    # Save the crop with the matched name
    cv2.imwrite(os.path.join(output_dir, name), crop)

print("Matching and extraction complete.")
