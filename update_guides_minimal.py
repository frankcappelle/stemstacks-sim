import os
import re

BASE_DOCS_DIR = r"d:\GDrive\StemStacks\stem-stacks-21\stem-stacks\src\content\docs\guides\gadgets"

def update_guide(file_path):
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()

    # Get block_id from filename or path
    block_id = os.path.basename(os.path.dirname(file_path))
    
    # Target strings to remove
    target1 = f"<Image src={{import('./block-build-{block_id}.webp')}} alt=\"StemCube Build\" />"
    # Fallback for different quote styles if any
    target2 = f"<Image src={{import('./block-build-{block_id}.webp')}} alt='StemCube Build' />"
    
    # Also handle the markdown-like syntax that might have been accidentally created
    # like <Image src={import('./block-build-dc-motors.webp')} alt="StemCube Build" />
    
    new_content = content.replace(target1, "")
    new_content = new_content.replace(target2, "")
    
    # Remove excessive newlines if we left any
    new_content = re.sub(r'\n{3,}', '\n\n', new_content)

    if new_content != content:
        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"Updated: {file_path}")

def main():
    for root, dirs, files in os.walk(BASE_DOCS_DIR):
        for file in files:
            if file.endswith('.mdx'):
                update_guide(os.path.join(root, file))

if __name__ == "__main__":
    main()
