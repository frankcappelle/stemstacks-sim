import os
import re
import shutil

GUIDES_DIR = r"d:\GDrive\StemStacks\stem-stacks-21\stem-stacks\src\content\docs\guides"
ASSETS_DIR = r"d:\GDrive\StemStacks\stem-stacks-21\stem-stacks\src\content\docs\assets"

# Regex for asset links
# ![alt](path) or import ... from 'path'
# Actually we mostly care about 'import ... from "path"' for valid assets in current boilerplate
LINK_REGEX = re.compile(r"(import\s+.*?\s+from\s+['\"])(.*?)(['\"])")
IMAGE_REGEX = re.compile(r"(src=['\"])(.*?)(['\"])") # In case of direct src usage in Image tag if imports used raw string

# We need a valid source image (webp) and valid source forth (md)
# I will use these specific paths if they exist, otherwise I'll create generic content.
PLACEHOLDER_IMAGE_SRC = r"d:\GDrive\StemStacks\stem-stacks-21\stem-stacks\src\content\docs\assets\blocks\gadgets\rc-servo\block-design-rc-servo.webp"
PLACEHOLDER_FORTH_SRC = r"d:\GDrive\StemStacks\stem-stacks-21\stem-stacks\src\content\docs\assets\blocks\comparison\begin-until\block-forth-begin-until.md"

def ensure_file_exists(target_path, type='image'):
    if os.path.exists(target_path):
        return
        
    print(f"Creating placeholder for missing asset: {target_path}")
    os.makedirs(os.path.dirname(target_path), exist_ok=True)
    
    if type == 'image':
        # Copy placeholder if exists, else create blank
        if os.path.exists(PLACEHOLDER_IMAGE_SRC):
             shutil.copy(PLACEHOLDER_IMAGE_SRC, target_path)
        else:
             # Create simple valid webp? Hard. Create empty file or text.
             # Better to search for ANY valid webp in assets.
             # For now, just create a dummy file to stop build error
             with open(target_path, 'wb') as f:
                 f.write(b'Placeholder Image') 
    else:
        # Forth/MD file
        content = """---
title: Placeholder Code
draft: true
---

\\ Placeholder for missing code
: placeholder ;
"""
        with open(target_path, 'w', encoding='utf-8') as f:
            f.write(content)

def check_file(file_path):
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()

    # Find imports
    for match in LINK_REGEX.finditer(content):
        path = match.group(2)
        # Check if it looks like an asset import
        # Usually ends with webp, png, md?raw
        if not (path.endswith('.webp') or path.endswith('.png') or path.endswith('.md?raw')):
            continue
            
        # Clean path (remove ?raw)
        clean_path = path.split('?')[0]
        
        # Resolve path relative to file_path
        # file_path: .../guides/dir/file.mdx
        # path: ../../../assets/...
        
        guide_dir = os.path.dirname(file_path)
        abs_target = os.path.normpath(os.path.join(guide_dir, clean_path))
        
        if path.endswith('.md?raw'):
            ensure_file_exists(abs_target, type='text')
        else:
            ensure_file_exists(abs_target, type='image')

def main():
    print("Checking for missing updated assets...")
    # Update placeholder sources dynamically if hardcoded ones fail?
    # Assume script runs with valid env.
    
    for root, dirs, files in os.walk(GUIDES_DIR):
        for file in files:
            if file.endswith(".mdx"):
                check_file(os.path.join(root, file))
    print("Done.")

if __name__ == "__main__":
    main()
