import re

with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# Pattern 1: `${title}${subtitle ? ` - ${subtitle}` : ''}...`
pattern1 = r'`\$\{title\}\$\{subtitle \? ` - `\$\{subtitle\}` : ''\}`([^`]+)`'
replacement1 = r'(t, s) => `${t}${s ? ` - ${s}` : ''}\1`'

# Pattern 2: `${title}${subtitle ? ` (${subtitle})` : ''}...`
pattern2 = r'`\$\{title\}\$\{subtitle \? ` \(`\$\{subtitle\}`\) : ''\}`([^`]+)`'
replacement2 = r'(t, s) => `${t}${s ? ` (${s})` : ''}\1`'

# Pattern 3: `${subtitle || 'this genre'}` or `${subtitle || 'story'}`
pattern3 = r'\$\{subtitle \|\| \'([^\']+)\'\}'
replacement3 = r'${s || \'\1\'}'

content = re.sub(pattern1, replacement1, content)
content = re.sub(pattern2, replacement2, content)
content = re.sub(pattern3, replacement3, content)

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(content)

print("Conversion complete!")
