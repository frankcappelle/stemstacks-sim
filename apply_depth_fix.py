import os
import re

GUIDES_DIR = r"d:\GDrive\StemStacks\stem-stacks-21\stem-stacks\src\content\docs\guides"

# Regex to find component imports
# import ... from '...components/...'
IMPORT_REGEX = re.compile(r"(import\s+.*?\s+from\s+['\"])(.*?)(components/.*?['\"])")

def fix_file(file_path):
    # Calculate depth relative to GUIDES_DIR
    rel_path = os.path.relpath(file_path, GUIDES_DIR)
    # e.g. blocks\math\math-int\file.mdx
    
    parts = rel_path.split(os.sep)
    # Depth is number of directories. len(parts) - 1 (filename)
    # But wait, rel_path includes filename? Yes.
    
    depth_in_guides = len(parts) - 1
    
    # Base hops from guides root to src:
    # guides -> docs (1) -> content (2) -> src (3)
    # So total hops = depth_in_guides + 3
    
    total_hops = depth_in_guides + 3
    correct_prefix = "../" * total_hops
    
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()

    modified = False

    def replace_import(match):
        nonlocal modified
        prefix = match.group(1) # import ... "
        current_rel = match.group(2) # ../../../ ??
        suffix = match.group(3) # components/BlockExample.astro"
        
        # We replace the middle part (../../) with correct_prefix
        if current_rel != correct_prefix:
            print(f"Fixing {os.path.basename(file_path)}")
            # print(f"  Old: {prefix}{current_rel}{suffix}")
            # print(f"  New: {prefix}{correct_prefix}{suffix}")
            modified = True
            return f"{prefix}{correct_prefix}{suffix}"
        return match.group(0)

    try:
        new_content = IMPORT_REGEX.sub(replace_import, content)
        if modified:
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(new_content)
            print(f"Updated {os.path.basename(file_path)}")
    except Exception as e:
        print(f"Error processing {file_path}: {e}")

def main():
    print("Applying depth-based fix...")
    for root, dirs, files in os.walk(GUIDES_DIR):
        for file in files:
            if file.endswith(".mdx"):
                fix_file(os.path.join(root, file))
    print("Done.")

if __name__ == "__main__":
    main()
