import os
import shutil

ASSETS_DIR = r"d:\GDrive\StemStacks\stem-stacks-21\stem-stacks\src\content\docs\assets"
# We need a valid source image. 
# Based on find_by_name, this file seems to exist in the generated structure, 
# but we need to find one that is NOT 0/1 bytes.
# Let's assume we can use one of the existing valid images.
# I will try to find a valid one dynamically.

def get_valid_placeholder():
    for root, dirs, files in os.walk(ASSETS_DIR):
        for file in files:
            if file.endswith(".webp") or file.endswith(".png"):
                path = os.path.join(root, file)
                if os.path.getsize(path) > 1000: # Explicitly > 1KB
                    print(f"Found valid placeholder source: {path}")
                    return path
    return None

def fix_images():
    placeholder = get_valid_placeholder()
    if not placeholder:
        print("CRITICAL: No valid placeholder image found in assets directory!")
        return

    print("Scanning for invalid images...")
    count = 0
    for root, dirs, files in os.walk(ASSETS_DIR):
        for file in files:
            if file.endswith(".webp") or file.endswith(".png"):
                path = os.path.join(root, file)
                try:
                    size = os.path.getsize(path)
                    if size < 100: # invalid if too small
                        print(f"Replacing invalid image ({size} bytes): {path}")
                        shutil.copy(placeholder, path)
                        count += 1
                except Exception as e:
                    print(f"Error checking {path}: {e}")
    
    print(f"Replaced {count} invalid images.")

if __name__ == "__main__":
    fix_images()
