"""Prepara una copia versionada. No hace push ni publica en GitHub Pages."""
from pathlib import Path
import argparse, json, re, shutil, datetime
root = Path(__file__).resolve().parents[1]
p = argparse.ArgumentParser()
p.add_argument('canal', choices=['beta','produccion'])
p.add_argument('destino', type=Path)
p.add_argument('--version', default='1.0')
p.add_argument('--compilacion', type=int, default=1)
args = p.parse_args()
if args.compilacion < 1 or not re.fullmatch(r'\d+\.\d+(?:\.\d+)?',args.version):
    p.error('Versión o compilación inválida')
beta = args.canal == 'beta'
label = ('Beta ' if beta else '') + args.version
dest = args.destino.resolve()
if dest.is_relative_to(root/'fotos') or dest.exists():
    p.error('Usa una carpeta nueva fuera de fotos')
page = (root/'index.html').read_text(encoding='utf-8')
config = dict(version=label,compilacion=args.compilacion,canal=args.canal,fecha=datetime.date.today().isoformat())
page, count = re.subn(r'window.VERSION_APP=Object.freeze\(\{[^}]+\}\);',
                      'window.VERSION_APP=Object.freeze('+json.dumps(config)+');',page)
if count != 1:
    raise ValueError('Falta la versión de la guía')
manifest = json.loads((root/'manifest.webmanifest').read_text())
if not beta:
    page = page.replace('Guía CM Beta','CozuMellow Like a Local').replace('u.dt+" · Beta"','u.dt')
    manifest.update(name='CozuMellow Like a Local',short_name='CozuMellow Like a Local')
dest.mkdir(parents=True)
(dest/'index.html').write_text(page, encoding='utf-8')
(dest/'manifest.webmanifest').write_text(json.dumps(manifest,indent=2,ensure_ascii=False)+'\n',encoding='utf-8')
for name in ['sw.js','apple-touch-icon.png','icon-192.png','icon-512.png','cartel-qr.webp']:
    shutil.copyfile(root/name,dest/name)
shutil.copytree(root/'fotos',dest/'fotos')
print(label, args.compilacion)
