# Ses

- `seslendir.py`: `metin.json` içindeki sözleri okur, `konusma.wav` ve `zaman.json` yazar. Ses modeli: [EMA Lightning](https://github.com/canberk7/ema-lightning), Apache-2.0.
- `efekt.py`: bütün efektler ve müzik hesapla üretilir, hazır ses dosyası yoktur.
- `karistir.py`: `efektler.json` içindeki yerleşimle hepsini birleştirir, `altyazi.ass` yazar.

Kurulum: `python -m venv ses/ortam`, sonra o ortamda `pip install torch --index-url https://download.pytorch.org/whl/cpu` ve `pip install ema-lightning==1.3.0`.

Sıra: `seslendir.py <bölüm>` → `karistir.py <bölüm>` → `node 3d/bolum-uret.mjs 3d/bolum-01.mjs <bölüm>`.
