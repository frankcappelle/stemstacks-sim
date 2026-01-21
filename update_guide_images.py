import os
import glob

# Base paths
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DOCS_DIR = os.path.join(BASE_DIR, 'src', 'content', 'docs')
ASSETS_DIR = os.path.join(DOCS_DIR, 'assets')
GUIDES_DIR = os.path.join(DOCS_DIR, 'guides')

def find_asset_images():
    """Find all stemcube-*.webp images."""
    pattern = os.path.join(ASSETS_DIR, '**', 'stemcube-*.webp')
    return glob.glob(pattern, recursive=True)

def derive_guide_path(image_path):
    """
    Derive the MDX guide path from the image path.
    Example: .../assets/temperature-probe/temperature-probe/stemcube-temperature-probe.webp
    Target: .../guides/temperature-probe/temperature-probe.mdx
    """
    rel_path = os.path.relpath(image_path, ASSETS_DIR)
    parts = rel_path.split(os.sep)
    
    if len(parts) >= 2:
        category = parts[0]
        guide_name = parts[1]
        
        # Try direct match .mdx
        potential_path = os.path.join(GUIDES_DIR, category, f"{guide_name}.mdx")
        if os.path.exists(potential_path):
            return potential_path
            
        # Try wait-for-pulse mapping (special case)
        if guide_name == 'push-button-wait-for-pulse':
             potential_path = os.path.join(GUIDES_DIR, category, "wait-for-pulse.mdx")
             if os.path.exists(potential_path):
                return potential_path

    return None

def update_guide(guide_path, image_path):
    with open(guide_path, 'r', encoding='utf-8') as f:
        content = f.read()

    # Check if image is already linked
    filename = os.path.basename(image_path)
    if filename in content:
        print(f"Skipping {os.path.basename(guide_path)}: Image already present.")
        return

    # Check for Hardware Setup section
    if "## Hardware Setup" not in content:
        print(f"Skipping {os.path.basename(guide_path)}: No 'Hardware Setup' section.")
        return

    print(f"Updating {os.path.basename(guide_path)}...")

    # Construct the Relative Import Path
    # guides/category/guide.mdx -> assets/category/guide/image.webp
    # Relative path from guide dir to asset file
    guide_dir = os.path.dirname(guide_path)
    rel_image_path = os.path.relpath(image_path, guide_dir).replace(os.sep, '/')

    # Create the insertion block
    insertion = f"""
### StemCube Connections

<br />

<Image src={{import('{rel_image_path}')}} alt="StemCube Connection Setup" style="border-radius: 16px; border: 3px solid black; margin-left: 40px;" />

"""

    # Insert after Hardware Setup section steps (usually a list 1. 2. 3.)
    # We'll look for the next H2 header (##) or end of file
    lines = content.split('\n')
    found_hardware = False
    insert_index = -1

    for i, line in enumerate(lines):
        if "## Hardware Setup" in line:
            found_hardware = True
            continue
        
        if found_hardware:
            if line.strip().startswith("## "): # Next section
                insert_index = i
                break

    if insert_index == -1:
        insert_index = len(lines) # Append to end if no other sections

    # Insert logic
    lines.insert(insert_index, insertion)
    
    new_content = '\n'.join(lines)
    
    with open(guide_path, 'w', encoding='utf-8') as f:
        f.write(new_content)
    
    print(f"Updated {os.path.basename(guide_path)}")

def main():
    images = find_asset_images()
    print(f"Found {len(images)} images.")
    
    for image_path in images:
        guide_path = derive_guide_path(image_path)
        if guide_path:
            update_guide(guide_path, image_path)
        else:
            print(f"Could not find guide for {os.path.basename(image_path)}")

if __name__ == "__main__":
    main()
