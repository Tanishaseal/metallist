import cv2
import numpy as np
import os

img_path = 'extracted_slides/page_15.png'
out_dir = 'assets/img/clients'

if not os.path.exists(out_dir):
    os.makedirs(out_dir)

# Read image
img = cv2.imread(img_path)
if img is None:
    print(f"Error: Could not read image at {img_path}")
    exit(1)

# Major clients list based on slide 15 (4 rows x 5 columns)
clients_info = [
    # Row 0
    {'id': 'arora_steel', 'name': 'Arora Iron & Steel', 'r': 0, 'c': 0, 'boxed': False},
    {'id': 'welspun', 'name': 'Welspun Group', 'r': 0, 'c': 1, 'boxed': False},
    {'id': 'sail', 'name': 'SAIL', 'r': 0, 'c': 2, 'boxed': False},
    {'id': 'hindustan_zinc', 'name': 'Hindustan Zinc', 'r': 0, 'c': 3, 'boxed': False},
    {'id': 'electrosteel', 'name': 'Electrosteel', 'r': 0, 'c': 4, 'boxed': False},
    # Row 1
    {'id': 'arjas_steel', 'name': 'Arjas Steel', 'r': 1, 'c': 0, 'boxed': False},
    {'id': 'rinl_vizag', 'name': 'RINL Vizag', 'r': 1, 'c': 1, 'boxed': False},
    {'id': 'shyam_steel', 'name': 'Shyam Steel', 'r': 1, 'c': 2, 'boxed': True},
    {'id': 'sunflag_steel', 'name': 'Sun Flag Steel', 'r': 1, 'c': 3, 'boxed': False},
    {'id': 'shyam_metalics', 'name': 'Shyam Metalics', 'r': 1, 'c': 4, 'boxed': True},
    # Row 2
    {'id': 'kec_international', 'name': 'KEC International', 'r': 2, 'c': 0, 'boxed': False},
    {'id': 'tata_steel', 'name': 'Tata Steel', 'r': 2, 'c': 1, 'boxed': False},
    {'id': 'vedanta_balco', 'name': 'BALCO (Vedanta)', 'r': 2, 'c': 2, 'boxed': False},
    {'id': 'rungta_group', 'name': 'Rungta Group', 'r': 2, 'c': 3, 'boxed': False},
    {'id': 'jsw_steel', 'name': 'JSW Steel', 'r': 2, 'c': 4, 'boxed': False},
    # Row 3
    {'id': 'sbi', 'name': 'State Bank of India', 'r': 3, 'c': 0, 'boxed': True},
    {'id': 'suryadev', 'name': 'Suryadev Alloys', 'r': 3, 'c': 1, 'boxed': False},
    {'id': 'kj_steel', 'name': 'KJ Steel', 'r': 3, 'c': 2, 'boxed': False},
    {'id': 'ajar_amar', 'name': 'Ajar Amar Steel', 'r': 3, 'c': 3, 'boxed': False},
    {'id': 'nirmal', 'name': 'Nirmal Group', 'r': 3, 'c': 4, 'boxed': False},
]

rows = [(250, 590), (590, 970), (970, 1300), (1300, 1670)]
cols = [(50, 650), (650, 1210), (1210, 1820), (1820, 2300), (2300, 2980)]

for item in clients_info:
    r = item['r']
    c = item['c']
    y1, y2 = rows[r]
    x1, x2 = cols[c]
    cell = img[y1:y2, x1:x2]
    gray = cv2.cvtColor(cell, cv2.COLOR_BGR2GRAY)
    mask = gray < 248
    if np.any(mask):
        ys, xs = np.where(mask)
        if item['boxed']:
            min_y = y1 + ys.min()
            max_y = y1 + ys.max() + 1
            min_x = x1 + xs.min()
            max_x = x1 + xs.max() + 1
        else:
            pad_y = 12
            pad_x = 16
            min_y = max(0, y1 + ys.min() - pad_y)
            max_y = min(img.shape[0], y1 + ys.max() + 1 + pad_y)
            min_x = max(0, x1 + xs.min() - pad_x)
            max_x = min(img.shape[1], x1 + xs.max() + 1 + pad_x)
        
        cropped = img[min_y:max_y, min_x:max_x]
        filename = f"{out_dir}/{item['id']}.png"
        cv2.imwrite(filename, cropped)
        print(f"Extracted {item['name']} -> {filename} ({cropped.shape[1]}x{cropped.shape[0]})")
    else:
        print(f"Warning: No content found for {item['id']}")

print(f"Total logos extracted: {len(clients_info)}")
