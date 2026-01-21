import os
import shutil

# Configuration
BASE_DOCS_DIR = r"d:\GDrive\StemStacks\stem-stacks-21\stem-stacks\src\content\docs\guides"
BASE_ASSETS_DIR = r"d:\GDrive\StemStacks\stem-stacks-21\stem-stacks\src\content\docs\assets"
STRUCTURE_FILE = r"d:\GDrive\StemStacks\stem-stacks-21\stem-stacks\guides_structure.txt"
# Use a known existing image as the placeholder source
PLACEHOLDER_IMAGE_SRC = r"d:\GDrive\StemStacks\stem-stacks-21\stem-stacks\src\content\docs\assets\blocks\gadgets\rc-servo\block-design-rc-servo.webp"

TEMPLATE = """---
title: {title}
description: {description}
---

import {{ Aside, Card, CardGrid, Icon }} from '@astrojs/starlight/components';
import {{ Image }} from 'astro:assets';
import BlockExample from '{relative_root}components/BlockExample.astro';
import BlockCode from '{relative_root}components/BlockCode.astro';
import forthCode from '{relative_assets}block-forth-{block_id}.md?raw';

The **{title}** block is a core block used for {description}

## Hardware Setup

This block is a software component and does not require specific hardware connections. However, it is used within the StemCube environment.

1.  **Locate Port**: N/A
2.  **Connect**: N/A
3.  **Secure**: N/A

<Aside type="note">
  This is a software-only block.
</Aside>

### StemCube Connections

<br />

<Image src={{import('{relative_assets}stemcube-{block_id}.webp')}} alt="StemCube Connection Setup" style="border-radius: 16px; border: 3px solid black; margin-left: 40px;" />


## Using the Block

To use this block, drag it from the **{category_title}** toolbox.

### The Block

<Image src={{import('{relative_assets}block-{block_id}.webp')}} alt="{title} Block" />

### Block Parameters

<CardGrid>
  <Card title="Parameter 1" icon="setting">
    Description of parameter 1.
  </Card>
</CardGrid>

## Example Activity: Using {title}

Let's create a simple program to demonstrate this block.

### Scenario
We will use the {title} block to perform a basic operation.

### Step-by-Step Implementation

<BlockExample gadget="{gadget_path}" />

### Code / Logic

<BlockCode code={{forthCode}} />

## Challenge

<Aside type="tip" title="Try this!">
  Can you use this block in a more complex way? Try combining it with other blocks!
</Aside>
"""

DUMMY_FORTH_CODE = """---
title: Forth Code Snippet
draft: true
---

\ Example Forth Code for {title}
: main
  \ Your code here
;
"""

def parse_structure(file_path):
    with open(file_path, 'r') as f:
        lines = f.readlines()

    root = {'name': 'root', 'children': [], 'level': -1}
    stack = [root]

    for line in lines:
        stripped = line.strip()
        if not stripped:
            continue
        
        # Calculate indentation level (2 spaces per level)
        indent = len(line) - len(line.lstrip())
        level = indent // 2
        
        node = {'name': stripped, 'children': []}
        
        # Adjust stack to find parent
        while stack[-1]['level'] >= level:
            stack.pop()
            
        stack[-1]['children'].append(node)
        node['level'] = level
        stack.append(node)
        
    return root

def process_node(node, current_path, base_category):
    name = node['name']
    
    # Skip root
    if name == 'root':
        for child in node['children']:
            process_node(child, [], "")
        return

    # Determine type
    if name.endswith('/'):
        # Directory
        dir_name = name.rstrip('/').lower()
        new_path = current_path + [dir_name]
        
        # If this is a top-level category (Blocks, Gadgets, Widgets), set it
        new_base_category = base_category
        if not base_category:
             new_base_category = dir_name

        for child in node['children']:
            process_node(child, new_path, new_base_category)
    elif name.endswith('.mdx'):
        # File
        file_name = name
        block_id = file_name.replace('.mdx', '')
        
        # Construct full directory path
        # Map root categories to lowercase for filesystem
        # e.g. Blocks -> blocks
        
        # Construct relative path for imports
        # We are in src/content/docs/guides/path/to/file.mdx
        # We need to get to src/content/docs/assets/path/to/file/
        
        # Calculate relative path back to root docs dir to find components
        # Depth = len(current_path) + 1 (guides)
        # Actually components are in src/components, so we need to go up from guides/path/to/
        # path is guides/cat/sub/file.mdx -> ../../../components
        
        depth = len(current_path)
        relative_root = '../' * (depth + 1) # +1 for indentation depth inside guides/
        
        # Assets are in src/content/docs/assets/path/to/block_id/
        # Existing structure seems to be assets/category/block_id
        # Let's mirror the guide structure in assets
        
        asset_path_list = current_path + [block_id]
        relative_assets_path = os.path.join(*asset_path_list).replace("\\", "/")
        
        # The import path in MDX is relative to the MDX file location
        # MDX: src/content/docs/guides/A/B.mdx
        # Assets: src/content/docs/assets/A/B/image.webp
        # Relative: ../../assets/A/B/image.webp
        
        # However, checking existing boilerplate...
        # import forthCode from '../../../assets/{category}/{block_id}/block-forth-{block_id}.md?raw';
        # It goes up to docs root, then into assets.
        
        rel_path_to_docs_root = '../' * (len(current_path))
        relative_assets_import = f"{rel_path_to_docs_root}../assets/{'/'.join(current_path)}/{block_id}/"

        create_guide(current_path, block_id, file_name, relative_root, relative_assets_import, base_category)

def create_guide(path_list, block_id, file_name, relative_root, relative_assets, base_category):
    # Paths
    # guides/category/subdirectory/
    guide_dir = os.path.join(BASE_DOCS_DIR, *path_list)
    guide_file = os.path.join(guide_dir, file_name)
    
    # assets/category/subdirectory/block_id/
    asset_dir = os.path.join(BASE_ASSETS_DIR, *path_list, block_id)
    
    # Validate Base Assets Dir exists
    if not os.path.exists(BASE_ASSETS_DIR):
         os.makedirs(BASE_ASSETS_DIR, exist_ok=True)

    # 1. Create Directories
    os.makedirs(guide_dir, exist_ok=True)
    os.makedirs(asset_dir, exist_ok=True)
    
    title = block_id.replace('-', ' ').title()
    
    # 2. Create Asset Placeholders
    assets_to_create = [
        f"stemcube-{block_id}.webp",
        f"block-{block_id}.webp"
    ]
    
    # Check if we have a valid source image
    # For now, just create empty files or copy if source exists
    # If source doesn't exist, we skip copying to avoid crashing, but warn
    
    for asset in assets_to_create:
        dest_path = os.path.join(asset_dir, asset)
        if not os.path.exists(dest_path):
            if os.path.exists(PLACEHOLDER_IMAGE_SRC):
                shutil.copy(PLACEHOLDER_IMAGE_SRC, dest_path)
                # print(f"Created asset: {dest_path}")
            else:
                # Create a dummy file if no placeholder source
                with open(dest_path, 'wb') as f:
                    f.write(b'\0')
                # print(f"Created empty asset: {dest_path}")

    # 3. Create Dummy Forth File
    forth_file = os.path.join(asset_dir, f"block-forth-{block_id}.md")
    if not os.path.exists(forth_file):
        with open(forth_file, 'w', encoding='utf-8') as f:
            f.write(DUMMY_FORTH_CODE.format(title=title))
        # print(f"Created forth code: {forth_file}")

    # 4. Create Guide File if it doesn't exist
    if not os.path.exists(guide_file):
        description = f"functionality for {title}"
        gadget_path = f"{'/'.join(path_list)}/{block_id}"
        
        content = TEMPLATE.format(
            title=title,
            description=description,
            category_title=base_category.capitalize() if base_category else "General",
            block_id=block_id,
            relative_root=relative_root,
            relative_assets=relative_assets,
            gadget_path=gadget_path
        )
        
        with open(guide_file, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Created guide: {guide_file}")
    else:
        # print(f"Guide already exists: {guide_file}")
        pass

def main():
    print("Reading structure from:", STRUCTURE_FILE)
    if not os.path.exists(STRUCTURE_FILE):
        print("Structure file not found!")
        return

    print("Parsing structure...")
    root = parse_structure(STRUCTURE_FILE)
    
    print("Generating guides...")
    process_node(root, [], "")
    
    print("\nGeneration complete.")

if __name__ == "__main__":
    main()
