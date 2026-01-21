import os
import re

GUIDES_DIR = r"d:\GDrive\StemStacks\stem-stacks-21\stem-stacks\src\content\docs\guides"

# Regex to capture hrefs in LinkCards (or general hrefs if we want be aggressive)
# href="/blocks/..."
HREF_REGEX = re.compile(r'(href=["\'])(.*?)(["\'])')

def fix_link(path):
    # 1. Replace backslashes
    new_path = path.replace("\\", "/")
    
    # 2. Add /guides prefix if missing and it points to our content roots
    # Assumes content roots are blocks, gadgets, widgets
    if new_path.startswith("/blocks") or new_path.startswith("/gadgets") or new_path.startswith("/widgets"):
        new_path = "/guides" + new_path
        
    return new_path

def process_file(file_path):
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    modified = False
    
    def replace_match(match):
        nonlocal modified
        prefix = match.group(1)
        url = match.group(2)
        suffix = match.group(3)
        
        fixed_url = fix_link(url)
        
        if url != fixed_url:
            print(f"Fixing link in {os.path.basename(file_path)}")
            print(f"  Old: {url}")
            print(f"  New: {fixed_url}")
            modified = True
            return f"{prefix}{fixed_url}{suffix}"
        return match.group(0)

    new_content = HREF_REGEX.sub(replace_match, content)
    
    if modified:
        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"Updated {file_path}")

def main():
    print("Fixing index links...")
    for root, dirs, files in os.walk(GUIDES_DIR):
        for file in files:
            if file == "index.mdx":
                process_file(os.path.join(root, file))
    print("Done.")

if __name__ == "__main__":
    main()
