"""Upload team-only replay (Drive) links to the private worker's D1. They never go in this public repo.

Edit work/replay.json (gitignored):  {"folder": "<Drive folder URL>", "events": {"<eventId>": "<Drive file URL>"}}
Then from the repo root:  python3 scripts/replay_put.py
"""
import json, os, subprocess, tempfile
root = os.path.join(os.path.dirname(__file__), '..')
doc = json.load(open(os.path.join(root, 'work', 'replay.json')))
doc = {'folder': doc.get('folder', ''), 'events': doc.get('events', {})}
val = json.dumps(doc, ensure_ascii=False).replace("'", "''")
sql = "INSERT INTO wish (code, doc, updated) VALUES ('__replay__', '%s', 0) ON CONFLICT(code) DO UPDATE SET doc = excluded.doc;" % val
with tempfile.NamedTemporaryFile('w', suffix='.sql', delete=False) as f:
    f.write(sql)
subprocess.run(['npx', 'wrangler', 'd1', 'execute', 'neurips2026', '--remote', '-y', '--file=' + f.name], cwd=os.path.join(root, 'mcp'), check=True)
os.unlink(f.name)
print('uploaded', len(doc['events']), 'event links; folder', 'set' if doc['folder'] else 'empty')
