# Nuri

Uykusuz bir kedi olan tamirci Nuri'nin kısa video serisi. Yeni çıkan cihazları ve arabaları, her gün yaşadığımız küçük anlardan yola çıkarak anlatır.

## Karakter

Koyu füme tüy, beyaz ağız çevresi, yarı kapalı kehribar gözler, mor göz altları. Kırışık açık mavi gömlek, cebinde tornavida duran haki kargo pantolon, eski kırmızı spor ayakkabı. Kulağında küçük bir çentik var. Hevesle atılır, sonra yorgun olduğunu hatırlar.

- `karakter/nuri-3d.png`: gerçekçi 3D karikatür tasarımı (yapay zekâ ile üretildi)
- `3d/`: Nuri'nin ve dükkânın kodla yapılmış, hareket edebilen 3D hâli. Kredi, hazır model ya da internet gerekmez, görüntüyü ekran kartı üretir
- `karakter/2d/`: Arsevan Studio için çizilen, yürüyen ve konuşan 2D hâli

## Değişmeyen kurallar

1. Nuri her bölümde aynıdır.
2. Her konunun kendi mekânı, görselleri ve kamera hareketleri vardır.
3. Misafir konuya göre seçilir, art arda aynı misafir gelmez. Kamera misafire yaklaşır, Nuri onu izleyiciye tanıtır.

## Bölümler

- `bolumler/01-hayalet-titresim/`: metin, kamera planı ve 2D görseller

`.mjs` dosyaları Arsevan Studio'nun `dosyalar` klasöründe çalışır; tek başına çalışmaz.

## 3D görüntü üretme

`3d` klasörü Arsevan Studio'nun içindeki `nuri/3d` yolunda durmalı, çünkü onun tarayıcı bağlantısını ve video birleştiricisini kullanır.

```powershell
node uret.mjs resim cikti/resim.png 1080 32
node uret.mjs video titresim.mjs cikti/video.mp4 1080 14
```

`nuri.frag` modeli, malzemeyi ve ışığı, `poz.mjs` duruşu, `titresim.mjs` hareketi tutar.
