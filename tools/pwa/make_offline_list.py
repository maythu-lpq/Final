"""Rewrites the OFFLINE_FILES list in tutor-sw.js from `git ls-files` (run from the repo root after adding files).
Bump OFFLINE ('ochem-offline-vN') in tutor-sw.js when you want phones to drop the old cache."""
import subprocess, json, re
files = subprocess.check_output(['git', 'ls-files'], text=True).split()
keep = [f for f in files if (not f.startswith(('tools/', 'raw/', 'logs/', '.')) and not f.endswith(('.py', '.md'))) or f.startswith('wiki/')]
keep = sorted(set(k for k in keep if k not in ('tutor-sw.js',)) | {'./'})
s = open('tutor-sw.js').read()
s = re.sub(r'/\*FILES\*/.*?/\*END\*/', '/*FILES*/' + json.dumps(keep, indent=1) + '/*END*/', s, flags=re.S)
open('tutor-sw.js', 'w').write(s)
print(len(keep), 'files')
