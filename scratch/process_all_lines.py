import cv2
import numpy as np
import glob
import os

assets_dir = r"d:\Projects\cafe\metallist\assets\team"
images = glob.glob(os.path.join(assets_dir, "*.png"))

for img_path in images:
    img = cv2.imread(img_path)
    if img is None:
        continue
        
    H, W, _ = img.shape
    out = img.copy()
    
    # We only process the top 150 rows because that's where the line is
    for y in range(0, 150):
        # Sample the edges (inset by 5 pixels to avoid pure edge artifacts)
        left_color = img[y, 5].astype(np.float32)
        right_color = img[y, W-6].astype(np.float32)
        
        # Determine if this row has the brown line or just normal background
        # Normal background is dark, brown line has higher values (e.g., > 50)
        # But we can just apply the interpolation regardless, since background is flat anyway.
        
        for x in range(0, W):
            expected = left_color + (right_color - left_color) * (x / W)
            actual = img[y, x].astype(np.float32)
            
            dist = np.linalg.norm(actual - expected)
            
            # Use distance threshold 25. 
            # If pixel is part of the horizontal background gradient, erase it
            if dist < 25:
                # Replace with dark background
                out[y, x] = [18, 18, 18]
                
    # To smooth any jagged edges between erased background and hair, 
    # we could do a slight blur on the mask, but hard threshold usually looks okay 
    # if it's perfectly matching background.
    
    cv2.imwrite(img_path, out)
    print(f"Processed {os.path.basename(img_path)}")

print("All images processed.")
