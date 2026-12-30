"""Bütün efektler burada hesapla üretilir; hazır ses dosyası kullanılmaz. Her fonksiyon 48000 Hz tek kanal dizi döndürür."""
import numpy as np
SR = 48000; R = np.random.default_rng(7)
def z(s): return np.arange(int(s * SR)) / SR
def zarf(t, a, d): return np.clip(t / max(a, 1e-4), 0, 1) * np.exp(-np.maximum(t - a, 0) / d)
def kenar(x, a=.004, b=.02):
    n, m = int(a * SR), int(b * SR); x = x.copy(); x[:n] *= np.linspace(0, 1, n); x[-m:] *= np.linspace(1, 0, m); return x
def bant(x, lo, hi):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); return np.fft.irfft(X / np.sqrt(1 + (lo / np.maximum(f, 1)) ** 6) / np.sqrt(1 + (f / hi) ** 6), len(x))
def tepe(x, v=1.): return x * v / max(1e-6, np.abs(x).max())
def titresim(s=.42, kez=2, ara=.16):
    p = []
    for _ in range(kez):
        t = z(s); f = 168 + 5 * np.sin(2 * np.pi * 7 * t); w = 2 * np.pi * np.cumsum(f) / SR
        x = np.tanh(2.4 * np.sin(w)) + .5 * np.sin(2 * w) + .35 * np.sign(np.sin(w)) * R.random(len(t)); p += [kenar(bant(x, 110, 1500), .02, .05), np.zeros(int(ara * SR))]
    return tepe(np.concatenate(p))
def vuh(s=.38, yukari=True):
    t = z(s); n = R.standard_normal(len(t)); y = np.zeros_like(t); c = np.linspace(350, 2600, 12); c = c if yukari else c[::-1]
    for i, f in enumerate(c): y += bant(n, f * .75, f * 1.3) * np.exp(-((t / s - (i + .5) / 12) / .09) ** 2)
    return tepe(kenar(y * np.sin(np.pi * t / s) ** 1.2))
def pat(f=520, s=.13):
    t = z(s); return tepe(np.sin(2 * np.pi * np.cumsum(f * (.55 + 1.1 * t / s)) / SR) * zarf(t, .003, .035))
def yay(s=.55):
    t = z(s); f = 190 + 150 * t / s + 60 * np.sin(2 * np.pi * 17 * t) * np.exp(-t * 4); w = 2 * np.pi * np.cumsum(f) / SR; return tepe((np.sin(w) + .4 * np.sin(2.01 * w) + .2 * np.sin(3.02 * w)) * zarf(t, .004, .16))
def hayalet(s=1.7):
    t = z(s); f = 330 + 190 * np.sin(np.pi * t / s) + 11 * np.sin(2 * np.pi * 5.6 * t); w = 2 * np.pi * np.cumsum(f) / SR; x = np.sin(w) + .22 * np.sin(2 * w) + .06 * bant(R.standard_normal(len(t)), 700, 2400)
    y = x * np.sin(np.pi * t / s) ** .7; o = np.zeros(len(y) + SR // 2); o[:len(y)] = y
    for k, g in ((.11, .35), (.23, .22), (.37, .12)): d = int(k * SR); o[d:d + len(y)] += g * y
    return tepe(kenar(o, .02, .2))
def karton(s=.16, f=130):
    t = z(s); return tepe(bant(R.standard_normal(len(t)), 250, 2100) * zarf(t, .002, .03) + 2.2 * np.sin(2 * np.pi * f * t * (1 - .6 * t / s)) * zarf(t, .002, .05) * .5)
def hisir(s=.3):
    t = z(s); x = bant(R.standard_normal(len(t)), 1400, 6500) * (R.random(len(t) // 480 + 1).repeat(480)[:len(t)] ** 2); return tepe(kenar(x, .03, .1))
def tik(): t = z(.03); return tepe(np.sin(2 * np.pi * 2100 * t) * zarf(t, .0008, .004) + .5 * R.standard_normal(len(t)) * zarf(t, .0005, .002))
def zil():
    t = z(1.3); o = np.zeros(len(t) + SR // 5)
    for d, f in ((0, 987.8), (.13, 1318.5)):
        k = int(d * SR); o[k:k + len(t)] += sum(g * np.sin(2 * np.pi * f * h * t) * zarf(t, .002, dd) for h, g, dd in ((1, 1, .32), (2.76, .3, .12), (5.4, .12, .05)))
    return tepe(kenar(o))
def adim(): t = z(.12); return tepe(bant(R.standard_normal(len(t)), 90, 900) * zarf(t, .002, .022) + np.sin(2 * np.pi * 95 * t) * zarf(t, .002, .03))
def carpma(s=.7):  # şaşkınlık vurgusu: iki tahta tokmak
    t = z(s); return tepe(sum(np.sin(2 * np.pi * f * t) * zarf(np.maximum(t - d, 0) * (t >= d), .002, .11) * (t >= d) for f, d in ((311, 0), (466, 0), (294, .13), (440, .13))))
def oda(s):
    n = int(s * SR); return tepe(bant(R.standard_normal(n), 60, 420)) * .5
def muzik(s, bpm=92):  # dalgın bir pizzicato ezgi
    o = np.zeros(int((s + 2) * SR)); b = 60 / bpm / 2; nota = [45, 0, 57, 60, 52, 0, 57, 0, 43, 0, 55, 59, 50, 0, 55, 0, 41, 0, 53, 57, 48, 0, 53, 0, 40, 0, 52, 56, 47, 0, 59, 0]; ust = {4: 76, 6: 72, 12: 74, 15: 71, 20: 72, 22: 69, 27: 71, 30: 68}
    def tel(m, g, d): t = z(d * 4); f = 440 * 2 ** ((m - 69) / 12); return g * sum(np.sin(2 * np.pi * f * h * t) / h ** 1.6 * np.exp(-t / (d / h ** .6)) for h in range(1, 7)) * np.clip(t / .003, 0, 1)
    i = 0
    while i * b < s:
        k = int(i * b * SR); n = i % 32
        for m, g, d in ((nota[n], .8, .22), (ust.get(n, 0) if (i // 32) % 2 or n > 10 else 0, .42, .16)):
            if m: x = tel(m, g, d); e = min(len(o), k + len(x)); o[k:e] += x[:e - k]
        i += 1
    o = o[:int(s * SR)]; return kenar(tepe(o), .05, 1.2)
