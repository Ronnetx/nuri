"""Metni Nuri'nin sesiyle okur: python seslendir.py <bolum klasörü>. metin.json içindeki satırları seslendirir, konusma.wav ve zaman.json yazar."""
import json, subprocess, sys, wave
from pathlib import Path
import numpy as np
from ema_lightning import EMA
B = Path(sys.argv[1]); m = json.loads((B / 'metin.json').read_text('utf8')); SR = 48000
FF = Path(__file__).resolve().parents[2] / 'parcalar/ffmpeg-9.1/ffmpeg.exe'
PERDE, RENK = m.get('perde', 0.66), m.get('renk', 0.84)  # perde: sesin kalınlığı, renk: gırtlağın büyüklüğü
def isle(x):
    # Sesi kalınlaştırır, süreyi korur; ardından hafif sıcaklık ve sıkıştırma
    f = f'rubberband=pitch={RENK}:formant=shifted:transients=crisp:window=short:pitchq=quality,rubberband=pitch={PERDE/RENK:.4f}:formant=preserved:transients=crisp:pitchq=quality,highpass=f=70,equalizer=f=180:t=q:w=1:g=2.5,equalizer=f=3200:t=q:w=1.2:g=2,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120:makeup=1.6'
    r = subprocess.run([str(FF), '-loglevel', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', f, '-f', 'f32le', '-'], input=x.astype('<f4').tobytes(), capture_output=True, check=True)
    return np.frombuffer(r.stdout, '<f4').copy()
def f0(x):
    v = []
    for i in range(0, len(x) - 4096, 2400):
        w = x[i:i + 4096] * np.hanning(4096)
        if np.sqrt((w ** 2).mean()) < 0.02: continue
        a = np.fft.irfft(np.abs(np.fft.rfft(w, 16384)) ** 2)[:1000]; k = 140 + a[140:900].argmax()
        if a[k] > 0.35 * a[0]: v.append(SR / k)
    return float(np.median(v)) if v else 0
e = EMA(device='cpu'); t = m.get('bas', 0.35); parca, zaman = [np.zeros(int(t * SR), 'f4')], []
for s in m['satirlar']:
    en = None
    for tohum in range(s.get('tohum', 1), s.get('tohum', 1) + 4):  # en az şaşan okumayı tut
        k = e.say(s['soz'], speed=s.get('hiz', m.get('hiz', 0.95)), seed=tohum); p = f0(np.asarray(k.audio))
        if en is None or abs(p - m.get('hedef', p)) < abs(en[1] - m.get('hedef', p)): en = (k, p)
    k, p = en; x = np.asarray(k.audio, 'f4'); g = np.where(np.abs(x) > 0.012)[0]; a, z = max(0, g[0] - 960), min(len(x), g[-1] + 2400); y = isle(x[a:z]); y *= 0.8 / max(0.05, np.abs(y).max())
    ke = [{'k': str(getattr(w, 'word', getattr(w, 'text', w[0] if isinstance(w, tuple) else w))), 'a': round(float(t) + float(getattr(w, 'start', 0)) - a / SR, 3) + 0.0, 'z': round(float(t) + float(getattr(w, 'end', 0)) - a / SR, 3)} for w in (k.words or [])]
    d = len(y) / SR; zaman.append({'soz': s['soz'], 'a': round(t, 3), 'z': round(t + d, 3), 'kelime': ke, 'f0': round(p), 'f0son': round(f0(y))})
    b = s.get('ara', 0.35); parca += [y, np.zeros(int(b * SR), 'f4')]; t += d + int(b * SR) / SR
o = np.concatenate(parca + [np.zeros(int(m.get('son', 0.8) * SR), 'f4')])
with wave.open(str(B / 'konusma.wav'), 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(o, -1, 1) * 32767).astype('<i2').tobytes())
n = SR // 24; agiz = [float(np.sqrt((o[i:i + n] ** 2).mean())) for i in range(0, len(o) - n + 1, n)]; q = np.percentile([v for v in agiz if v > .01], 92)
(B / 'zaman.json').write_text(json.dumps({'sure': round(len(o) / SR, 3), 'satirlar': zaman, 'agiz': [round(min(1, v / q), 3) for v in agiz]}, ensure_ascii=False, indent=1), 'utf8'); print(len(o) / SR); [print(z['a'], z['z'], z['f0'], z['f0son'], z['soz'], z['kelime'][:2]) for z in zaman]
