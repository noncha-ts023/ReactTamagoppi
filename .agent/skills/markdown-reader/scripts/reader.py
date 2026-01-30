# A simple script to help agents read markdown progressively
# Purpose: To reduce context consumption by reading only necessary sections.
import argparse
import os

def read_markdown_tree(filepath):
    """
    Reads only the headings of a markdown file to display structure.
    This helps agents navigate large files without loading full content.
    """
    if not os.path.exists(filepath):
        return "Error: File not found."
    
    tree_lines = []
    with open(filepath, 'r', encoding='utf-8') as f:
        for line in f:
            if line.strip().startswith('#'):
                tree_lines.append(line.strip())
    return "\n".join(tree_lines)

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Markdown Progressive Reader Skill")
    parser.add_argument("--tree", action="store_true", help="Show headings only (Low token usage)")
    parser.add_argument("file", type=str, help="Target markdown file path")
    args = parser.parse_args()
    
    if args.tree:
        print(read_markdown_tree(args.file))
    else:
        # Default behavior: read full content
        # In a full implementation, this would allow section-based reading.
        with open(args.file, 'r', encoding='utf-8') as f:
            print(f.read())
