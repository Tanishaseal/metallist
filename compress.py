import imageio
import numpy as np
import cv2

print("Reading headervideo.mp4...")
reader = imageio.get_reader('headervideo.mp4')
metadata = reader.get_meta_data()
fps = metadata.get('fps', 30)

print(f"Original metadata: {metadata}")

print("Compressing...")
writer = imageio.get_writer('headervideo_compressed.mp4', fps=fps, quality=3)

for frame in reader:
    h, w = frame.shape[:2]
    if w > 1280:
        new_w = 1280
        new_h = int((h / w) * new_w)
        frame = cv2.resize(frame, (new_w, new_h))
    writer.append_data(frame)

writer.close()
print("Done compressing!")
