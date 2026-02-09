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
sidebar:
  order: 10
---

import {{ Aside, Card, CardGrid, Icon }} from '@astrojs/starlight/components';
import {{ Image }} from 'astro:assets';
import BlockExample from '{relative_root}components/BlockExample.astro';
import BlockCode from '{relative_root}components/BlockCode.astro';
import forthCode from './block-forth-{block_id}.forth?raw';

The {title} gadget allows you to {description}.

## Hardware Setup

1.  **Locate Port**: Find a free Port (e.g., **Port 1**) on your StemCube Controller.
2.  **Connect**: Plug the {title} into the port.
3.  **Secure**: Ensure the connector clicks into place.


### StemCube Connections

<br />

<Image src={{import('./stemcube-setup-{block_id}.webp')}} alt="StemCube Connection Setup" style="border-radius: 16px; border: 2px solid black; margin-left: 40px;" />


## Using the Gadget

To {description}, you use the "{title}" block in your main program.

### Step-by-Step Implementation

<BlockExample gadget="{block_id}" />

### Code / Logic

<BlockCode code={{forthCode}} />

## Challenge

<Aside type="tip" title="Try this!">
   Can you use the {title} gadget to create something even more complex?
</Aside>
"""

DUMMY_FORTH_CODE = """\\ Example Forth Code for {title}
: main
  \\ Your code here
;
"""

def parse_structure(file_path):
    with open(file_path, 'r', encoding='utf-8') as f:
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
        
        depth = len(current_path)
        relative_root = '../' * (depth + 1)
        
        create_guide(current_path, block_id, file_name, relative_root, base_category)

def create_guide(path_list, block_id, file_name, relative_root, base_category):
    # Paths (Colocated)
    guide_dir = os.path.join(BASE_DOCS_DIR, *path_list)
    guide_file = os.path.join(guide_dir, file_name)
    
    # 1. Create Directory
    os.makedirs(guide_dir, exist_ok=True)
    
    title = block_id.replace('-', ' ').title()
    
    # 2. Create Asset Placeholders in the same directory
    assets_to_create = [
        f"stemcube-setup-{block_id}.webp",
        f"block-design-{block_id}.webp",
        f"block-dictionary-{block_id}.webp",
        f"block-setup-{block_id}.webp"
    ]
    
    for asset in assets_to_create:
        dest_path = os.path.join(guide_dir, asset)
        if not os.path.exists(dest_path):
            if os.path.exists(PLACEHOLDER_IMAGE_SRC):
                shutil.copy(PLACEHOLDER_IMAGE_SRC, dest_path)
            else:
                with open(dest_path, 'wb') as f:
                    f.write(b'\0')

    # 3. Create Forth File
    forth_file = os.path.join(guide_dir, f"block-forth-{block_id}.forth")
    if not os.path.exists(forth_file):
        with open(forth_file, 'w', encoding='utf-8') as f:
            f.write(DUMMY_FORTH_CODE.format(title=title))

    # 4. Create Guide File if it doesn't exist
    if not os.path.exists(guide_file):
        description = f"control the {title}"
        
        content = TEMPLATE.format(
            title=title,
            description=description,
            block_id=block_id,
            relative_root=relative_root
        )
        
        with open(guide_file, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Created guide: {guide_file}")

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
