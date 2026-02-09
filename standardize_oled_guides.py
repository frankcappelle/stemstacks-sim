import os
import re

BASE_DOCS_DIR = r"d:\GDrive\StemStacks\stem-stacks-21\stem-stacks\src\content\docs\guides\gadgets\oled-display"

OLED_CONFIG = {
    "oled-println-string.mdx": ("Print Line", 10),
    "oled-print-string.mdx": ("Print String", 20),
    "oled-num.mdx": ("Print Number", 30),
    "oled-cls.mdx": ("Clear Screen", 40),
    "oled-show.mdx": ("Update Display", 50),
    "oled-pixel.mdx": ("Draw Pixel", 60),
    "oled-drawl.mdx": ("Draw Line", 70),
    "oled-rect.mdx": ("Draw Rectangle", 80),
    "oled-round-rect.mdx": ("Rounded Rectangle", 90),
    "oled-circle.mdx": ("Draw Circle", 100),
    "oled-setcursor.mdx": ("Set Cursor", 110),
    "oled-string-input.mdx": ("String Input", 120),
}

def update_oled_guide(file_path):
    file_name = os.path.basename(file_path)
    if file_name not in OLED_CONFIG:
        return

    label, order = OLED_CONFIG[file_name]

    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()

    # Update or insert sidebar block
    sidebar_pattern = r'sidebar:\n(  label: .*\n)?  order: \d+'
    new_sidebar = f'sidebar:\n  label: {label}\n  order: {order}'
    
    if re.search(sidebar_pattern, content):
        new_content = re.sub(sidebar_pattern, new_sidebar, content)
    else:
        # Fallback if sidebar block is missing or different
        # Let's just try to replace the frontmatter part
        new_content = re.sub(r'order: \d+', f'label: {label}\n  order: {order}', content)

    if new_content != content:
        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"Updated OLED: {file_name}")

def main():
    for file in os.listdir(BASE_DOCS_DIR):
        if file.endswith('.mdx'):
            update_oled_guide(os.path.join(BASE_DOCS_DIR, file))

if __name__ == "__main__":
    main()
