"""Package the Pot-App plugin into a .potext zip archive."""

import json
import os
import sys
import zipfile

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
os.chdir(SCRIPT_DIR)

with open("info.json", "r", encoding="utf-8") as f:
    data = json.load(f)

plugin_id = data["id"]
icon = data["icon"]
output = f"{plugin_id}.potext"

print(f"Plugin ID : {plugin_id}")
print(f"Icon file : {icon}")
print(f"Output    : {output}")

for f in ("info.json", "main.js", icon):
    if not os.path.isfile(f):
        sys.exit(f"ERROR: missing file: {f}")

if os.path.exists(output):
    os.remove(output)

with zipfile.ZipFile(output, "w", zipfile.ZIP_DEFLATED) as zf:
    for f in ("info.json", "main.js", icon):
        zf.write(f)
        size = os.path.getsize(f)
        print(f"  added: {f} ({size} bytes)")

total = os.path.getsize(output)
print(f"Done: {output} ({total} bytes)")
