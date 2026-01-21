import os
import re

GUIDES_DIR = r"d:\GDrive\StemStacks\stem-stacks-21\stem-stacks\src\content\docs\guides"
COMPONENTS_DIR = r"d:\GDrive\StemStacks\stem-stacks-21\stem-stacks\src\components"

# Targets to fix
TARGET_COMPONENTS = {
    "BlockExample.astro": "BlockExample.astro",
    "BlockCode.astro": "BlockCode.astro"
}

# regex seemed fine in theory, but let's see result.
# Actually, I'll rewrite the whole function to iterate lines and use simple string replacement IF regex fails.
# But for now, let's relax regex.
IMPORT_REGEX = re.compile(r"import\s+(BlockExample|BlockCode)\s+from\s+['\"](.+?)['\"]")


def get_correct_relpath(guide_path, component_name):
    target_path = os.path.join(COMPONENTS_DIR, component_name)
    guide_dir = os.path.dirname(guide_path)
    rel_path = os.path.relpath(target_path, guide_dir).replace("\\", "/")
    return rel_path

def fix_imports_in_file(file_path):
    print(f"Checking {os.path.basename(file_path)}...")
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()

    modified = False

    def replace_import(match):
        nonlocal modified
        
        prefix = match.group(1)
        component = match.group(2)
        current_path = match.group(3)
        suffix = match.group(4)
        
        target_name = TARGET_COMPONENTS.get(component)
        if not target_name:
            return match.group(0)

        correct_path = get_correct_relpath(file_path, target_name)
        clean_current = current_path.strip()
        
        # Debug comparison
        print(f"DEBUG: {component} - Current: '{clean_current}' vs Target: '{correct_path}'")
        
        if clean_current != correct_path:
            print(f"Fixing {component} in {os.path.basename(file_path)}")
            print(f"  Old: {clean_current}")
            print(f"  New: {correct_path}")
            modified = True
            return f"{prefix}{correct_path}{suffix}"
            
        return match.group(0)

    new_content = IMPORT_REGEX.sub(replace_import, content)
    
    if modified:
        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print("File updated.")

def main():
    print("Scanning for component import errors...")
    for root, dirs, files in os.walk(GUIDES_DIR):
        for file in files:
            if file.endswith(".mdx"):
                fix_imports_in_file(os.path.join(root, file))
    print("Scan complete.")

if __name__ == "__main__":
    main()
