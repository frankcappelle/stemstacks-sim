import os

BASE_DOCS_DIR = r"d:\GDrive\StemStacks\stem-stacks-21\stem-stacks\src\content\docs\guides\gadgets"

def is_junk(file_path):
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Check for the boilerplate "Overview" junk
    if "title: Overview" in content and "The **Overview** gadget" in content:
        return True
    return False

def main():
    for root, dirs, files in os.walk(BASE_DOCS_DIR):
        for file in files:
            if file == "index.mdx":
                path = os.path.join(root, file)
                if is_junk(path):
                    print(f"Deleting junk: {path}")
                    os.remove(path)

if __name__ == "__main__":
    main()
