"""Konuşmayı, efektleri ve müziği birleştirir; altyazıyı yazar: python karistir.py <bolum klasörü>"""
import json, sys, wave
from pathlib import Path
import numpy as np
import efekt as E
B = Path(sys.argv[1]); SR = 48000; Z = json.loads((B / 'zaman.json').read_text('utf8')); P = json.loads((B / 'efektler.json').read_text('utf8'))
with wave.open(str(B / 'konusma.wav')) as w: k = np.frombuffer(w.readframes(w.getnframes()), '<i2') / 32768
N = len(k); o = np.zeros((N, 2)); S = Z['satirlar']
def an(a):  # "satir.sozcuk+kayma" ya da saniye
    if not isinstance(a, str): return float(a)
    y, *d = a.replace('-', '+-').split('+'); i, j = map(int, y.split('.')); return S[i]['kelime'][j]['a'] + sum(map(float, d))
for e in P['efektler']:
    x = getattr(E, e['ses'])(**e.get('ayar', {})) * e.get('guc', .4); i = max(0, int(an(e['an']) * SR)); x = x[:max(0, N - i)]; p = e.get('yon', 0)
    o[i:i + len(x), 0] += x * np.sqrt((1 - p) / 2) * 1.2; o[i:i + len(x), 1] += x * np.sqrt((1 + p) / 2) * 1.2
v = np.convolve(np.abs(k), np.ones(9600) / 9600, 'same'); kis = 1 - .55 * np.clip(v / .05, 0, 1)  # konuşurken müzik kısılır
o += ((E.muzik(N / SR) * P.get('muzik', .16) * kis) + E.oda(N / SR) * .012)[:, None]; o += k[:, None] * .95
o = np.tanh(o * 1.1) * .9; o[-2400:] *= np.linspace(1, 0, 2400)[:, None]
with wave.open(str(B / 'ses.wav'), 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((o * 32767).astype('<i2').tobytes())
def zm(t): return f'{int(t // 3600)}:{int(t // 60 % 60):02d}:{t % 60:05.2f}'
g = []
for s in S:
    W, K, i = s['soz'].split(), s['kelime'], 0; assert len(W) == len(K), s['soz']
    while i < len(W):
        j = i + 1
        while j < len(W) and j - i < 4 and len(' '.join(W[i:j + 1])) <= 19 and W[j - 1][-1] not in '.,:': j += 1
        g.append([K[i]['a'], K[j - 1]['z'], ' '.join(W[i:j])]); i = j
for a, b in zip(g, g[1:]): a[1] = b[0] if b[0] - a[1] < .5 else a[1] + .2
V = P.get('vurgu', [])
def renk(t):
    for x in V: t = t.replace(x, '{\\c&H3FC8FF&}' + x + '{\\c&HFFFFFF&}')
    return t
(B / 'altyazi.ass').write_text('[Script Info]\nPlayResX: 1080\nPlayResY: 1920\nWrapStyle: 2\n\n[V4+ Styles]\nFormat: Name,Fontname,Fontsize,PrimaryColour,OutlineColour,BackColour,Bold,BorderStyle,Outline,Shadow,Alignment,MarginL,MarginR,MarginV\nStyle: A,Segoe UI Black,84,&H00FFFFFF,&H00201A18,&H80000000,0,1,8,3,2,60,60,440\n\n[Events]\nFormat: Layer,Start,End,Style,Text\n' + '\n'.join(f'Dialogue: 0,{zm(a)},{zm(b)},A,{{\\fscx88\\fscy88\\t(0,90,\\fscx100\\fscy100)}}{renk(t)}' for a, b, t in g), 'utf8')
print(round(N / SR, 2), 'sn', len(P['efektler']), 'efekt', len(g), 'altyazı')
