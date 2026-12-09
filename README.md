# RUZGAR DEV STUDIO — Yazılım Mühendisliği & Canlı Demo Portföyü

**Yusuf Rüzgar Tuğtekin** · Çukurova Üniversitesi Bilgisayar Mühendisliği 3. Sınıf Öğrencisi  
- **R10.net Profil:** `ruzgar_ceng` (`https://www.r10.net/profil/ruzgar_ceng`)  
- **GitHub:** `https://github.com/RuzgarTugtek`

---

## Proje Mimarisi ve Özellikler

Bu proje, potansiyel müşterilerin statik bir portföy üzerinde gerçek yazılım yeteneklerini deneyimleyebilmesi için **React 18 + TypeScript + Vite + Tailwind CSS** ile geliştirilmiştir. Harici ücretli API veya backend sunucusu gerektirmez.

### Doğrudan URL ile Erişilebilen Canlı Demolar
GitHub Pages üzerinde sayfa yenileme (404) hatası oluşmaması için hash yönlendirmesi kullanılmıştır:
1. **Ana Portföy & Teklif Oluşturucu:** `https://ruzgartugtek.github.io/portfolio/`
2. **Demo 1 — Aurelia & Oak (Restoran & Konaklama):** `https://ruzgartugtek.github.io/portfolio/#/demos/restaurant`
3. **Demo 2 — FlowForge Ops (Otomasyon & CSV Stüdyosu):** `https://ruzgartugtek.github.io/portfolio/#/demos/automation`
4. **Demo 3 — Kinetic Frame (Canvas & WebM Video Stüdyosu):** `https://ruzgartugtek.github.io/portfolio/#/demos/video`

---

## Windows Üzerinde Kurulum ve Çalıştırma

1. Bilgisayarınızda **Node.js (v18 veya v20 LTS)** kurulu olduğundan emin olun.
2. ZIP arşivini bir klasöre çıkartın.
3. **`KURULUM.bat`** dosyasına çift tıklayın (`npm install` işlemini otomatik çalıştırır).
4. Yerel geliştirme sunucusunu açmak için **`BASLAT.bat`** dosyasına çift tıklayın ve tarayıcıda `http://localhost:5173/portfolio/` adresini açın.
5. Yayına hazır statik derleme almak için **`BUILD.bat`** dosyasını çalıştırın (`dist/` klasörü üretilir).

---

## GitHub Pages (`RuzgarTugtek/portfolio`) Yayınlama Talimatları

1. GitHub üzerinde **`RuzgarTugtek/portfolio`** adında bir repository oluşturun (veya mevcut repository'yi kullanın).
2. Bu klasördeki tüm dosyaları `main` branch'ine yükleyin (`git push -u origin main`).
3. GitHub repository sayfasında **Settings → Pages → Build and deployment → Source** seçeneğini **GitHub Actions** olarak işaretleyin.
4. `.github/workflows/deploy.yml` iş akışı otomatik olarak çalışacak ve siteyi `https://ruzgartugtek.github.io/portfolio/` adresinde yayınlayacaktır.

---

## Şeffaflık ve Sınırlamalar

- **Simülasyon Bildirimi:** Restoran demosundaki masa rezervasyonları ve Otomasyon demosundaki Shopify → SMS akışı gerçek ticari sistemlere bağlı değildir; yalnızca tarayıcı içi (`LocalStorage`) prototiplerdir.
- **Tarayıcı Uyumluluğu (WebM Export):** Demo 3'teki `.webm` video dışa aktarımı tarayıcının yerleşik `HTMLCanvasElement.captureStream()` ve `MediaRecorder` API'lerini kullanır. Chromium tabanlı masaüstü tarayıcılarda (Chrome, Edge) tam desteklenir; bazı mobil veya Safari sürümlerinde tarayıcı kısıtlaması nedeniyle yalnızca `.json` proje çıktısı alınabilir.
