import os
import re

BASE_DOCS_DIR = r"d:\GDrive\StemStacks\stem-stacks-21\stem-stacks\src\content\docs\guides\gadgets"

TEMPLATE_START = """---
1: title: {title}
2: description: {description}
3: sidebar:
4:   order: 10
5: ---
6: 
7: import {{ Aside, Card, CardGrid, Icon }} from '@astrojs/starlight/components';
8: import {{ Image }} from 'astro:assets';
9: import BlockExample from '{relative_root}components/BlockExample.astro';
10: import BlockCode from '{relative_root}components/BlockCode.astro';
11: import forthCode from './block-forth-{block_id}.forth?raw';
12: 
13: The **{bold_title}** gadget allows you to {short_description}.
14: 
15: ## Hardware Setup
16: 
17: 1.  **Locate Port**: Find a free Port (e.g., **Port 1**) on your StemCube Controller.
18: 2.  **Connect**: Plug the {bold_title} into the port.
19: 3.  **Secure**: Ensure the connector clicks into place.
20: 
21: ### StemCube Connections
22: 
23: <br />
24: 
25: <Image src={{import('./stemcube-{block_id}.webp')}} alt="StemCube Connection Setup" style="border-radius: 16px; border: 2px solid black; margin-left: 40px;" />
26: 
27: ## Using the Gadget
28: 
29: To {short_description}, you use the "{title_no_using}" block in your main program.
30: 
31: ### Design Tab
32: 
33: <Image src={{import('./block-design-{block_id}.webp')}} alt="StemCube Design" />
34: 
35: ### MyDictionary Tab
36: 
37: <Image src={{import('./block-dictionary-{block_id}.webp')}} alt="StemCube Dictionary" />
38: 
39: ### Setup Tab
40: 
41: <Image src={{import('./block-setup-{block_id}.webp')}} alt="StemCube Step-by-Step" />
42: 
43: ### Step-by-Step Implementation
"""

TEMPLATE_END = """
<BlockExample gadget="{block_id}" />

### Code / Logic

<BlockCode code={{forthCode}} />

## Challenge

<Aside type="tip" title="Try this!">
   {challenge_text}
</Aside>
"""

def update_guide(file_path):
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()

    # Get block_id from filename
    block_id = os.path.basename(file_path).replace('.mdx', '')
    
    # Extract existing info
    title_match = re.search(r'title: (.*)', content)
    title = title_match.group(1) if title_match else block_id.replace('-', ' ').title()
    title_no_using = title.replace("Using the ", "")
    bold_title = title_no_using
    
    desc_match = re.search(r'description: (.*)', content)
    description = desc_match.group(1) if desc_match else f"Learn how to use the {title_no_using} gadget."
    
    # Try to find a short description from the first paragraph
    short_desc_match = re.search(rf'The \*\*{bold_title}\*\* gadget allows you to (.*?)\.', content)
    if not short_desc_match:
        short_desc_match = re.search(rf'The \*\*{bold_title}\*\* gadget allows your StemStacks projects to (.*?)\.', content)
    
    short_description = short_desc_match.group(1) if short_desc_match else description.lower().replace("learn how to ", "")

    challenge_match = re.search(r'<Aside type="tip" title="Try this!">(.*?)</Aside>', content, re.DOTALL)
    challenge_text = challenge_match.group(1).strip() if challenge_match else f"Can you use the {title_no_using} gadget to create something even more complex?"

    # Relative root depth
    # path is src/content/docs/guides/gadgets/X/X.mdx
    # depth is 5 folders deep from src
    relative_root = '../../../../../'

    new_content = TEMPLATE_START.format(
        title=title,
        description=description,
        relative_root=relative_root,
        block_id=block_id,
        bold_title=bold_title,
        short_description=short_description,
        title_no_using=title_no_using
    ) + TEMPLATE_END.format(
        block_id=block_id,
        challenge_text=challenge_text
    )

    # Some cleanup for the line numbers in f-string template
    new_content = re.sub(r'^\d+: ', '', new_content, flags=re.MULTILINE)

    with open(file_path, 'w', encoding='utf-8') as f:
        f.write(new_content)
    print(f"Standardized: {file_path}")

def main():
    # Update all mdx files in gadgets
    for root, dirs, files in os.walk(BASE_DOCS_DIR):
        for file in files:
            if file.endswith('.mdx'):
                update_guide(os.path.join(root, file))

if __name__ == "__main__":
    main()
