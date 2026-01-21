import os
import re

GUIDES_DIR = r"d:\GDrive\StemStacks\stem-stacks-21\stem-stacks\src\content\docs\guides"
ASSETS_DIR = r"d:\GDrive\StemStacks\stem-stacks-21\stem-stacks\src\content\docs\assets"

# Regex patterns
# 1. import ... from 'path'
IMPORT_PATTERN = re.compile(r"(import\s+.*?from\s+['\"])(.*?)(['\"])")
# 2. import('path')
DYNAMIC_IMPORT_PATTERN = re.compile(r"(import\(['\"])(.*?)(['\"][\)])")

def find_asset(filename):
    """Searches for filename in ASSETS_DIR recursively."""
    for root, dirs, files in os.walk(ASSETS_DIR):
        if filename in files:
            return os.path.join(root, filename)
    return None

def resolve_path(start_file, relative_path):
    """Resolves relative path from start_file."""
    start_dir = os.path.dirname(start_file)
    return os.path.normpath(os.path.join(start_dir, relative_path))

def get_relative_path(from_file, to_file):
    """Calculates relative path from from_file to to_file."""
    from_dir = os.path.dirname(from_file)
    return os.path.relpath(to_file, from_dir).replace("\\", "/")

def fix_file(file_path):
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()

    new_content = content
    modified = False

    def replace_link(match):
        nonlocal modified
        prefix = match.group(1)
        path = match.group(2)
        suffix = match.group(3)
        
        # Ignore external or absolute links (simplify)
        if path.startswith("http") or path.startswith("/"):
            return match.group(0)
            
        # Ignore non-asset links (e.g. components) for now, OR valid component links
        # But user asked to fix image and mdx links.
        # Check if it looks like an asset
        is_asset = False
        if "assets" in path or path.endswith(".png") or path.endswith(".webp") or path.endswith(".jpg") or path.endswith(".md") or path.endswith(".md?raw"):
            is_asset = True
        
        # If it imports a component, we should check that too, but priority is assets
        if "components" in path:
             # Logic for components?
             # e.g. ../../../../../components/BlockExample.astro
             # Let's try to resolve it.
             pass

        full_path = resolve_path(file_path, path.split('?')[0]) # remove query param for check
        
        if os.path.exists(full_path):
            return match.group(0) # It's good
        
        # It's broken. Try to find it.
        filename = os.path.basename(path.split('?')[0])
        print(f"Broken link in {os.path.basename(file_path)}: {path}")
        
        found_path = find_asset(filename)
        if found_path:
            # We found the file!
            rel_path = get_relative_path(file_path, found_path)
            # Restore query param if any
            if "?" in path:
                rel_path += "?" + path.split('?')[1]
                
            print(f"  -> Found at: {found_path}")
            print(f"  -> New relative path: {rel_path}")
            modified = True
            return f"{prefix}{rel_path}{suffix}"
        else:
            print(f"  -> Could not find asset: {filename}")
            return match.group(0)

    # 1. Fix standard imports
    new_content = IMPORT_PATTERN.sub(replace_link, new_content)
    # 2. Fix dynamic imports
    new_content = DYNAMIC_IMPORT_PATTERN.sub(replace_link, new_content)

    if modified:
        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"Updated {file_path}")

def main():
    print("Scanning guides for broken links...")
    for root, dirs, files in os.walk(GUIDES_DIR):
        for file in files:
            if file.endswith(".mdx"):
                fix_file(os.path.join(root, file))
    print("Scan complete.")

if __name__ == "__main__":
    main()
