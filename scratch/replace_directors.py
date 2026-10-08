import os
import shutil

src_dir = r"d:\Projects\cafe\metallist\directors"
dest_dir = r"d:\Projects\cafe\metallist\assets\team"

mapping = {
    "anutosh.png": "anutosh_maitra.png",
    "arun basak.png": "arun_basak.png",
    "arupananda.png": "arupananda_bandyopadhyay.png",
    "bhola nath.png": "bhola_nath_sen.png",
    "dr sudhansu.png": "dr_sudhansu_chakravorty.png",
    "kushal saha.png": "kushal_saha.png",
    "rabindranath.png": "rabindranath_das.png",
    "somnath guha.png": "somnath_guha.png",
    "sumit guha.png": "sumit_guha.png"
}

for src_name, dest_name in mapping.items():
    src_path = os.path.join(src_dir, src_name)
    dest_path = os.path.join(dest_dir, dest_name)
    
    if os.path.exists(src_path):
        shutil.copy2(src_path, dest_path)
        print(f"Copied {src_name} -> {dest_name}")
    else:
        print(f"Source file not found: {src_path}")

print("Replacement complete.")
