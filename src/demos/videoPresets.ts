import type { VideoProject } from '../types/portfolio';

const cover = (name: string) => `images/${name}`;

export const VIDEO_PRESETS: VideoProject[] = [
  {
    id: 'studio-atelier',
    name: 'Atelier Vey — Koleksiyon / Collection',
    ratio: '1:1',
    scenes: [
      { id: 'vey-1', title: 'Şehirde bir sonbahar', subtitle: 'Atelier Vey · Dış giyim seçkisi', metricBadge: '01 / ATELIER VEY', durationSec: 2.8, bgColor: '#241c19', accentColor: '#eabf86', animation: 'zoom-in', imageDataUrl: cover('atelier/coat.webp') },
      { id: 'vey-2', title: 'Bir renk, bütün sahne', subtitle: 'Kırmızı maksi elbise · Örnek koleksiyon', metricBadge: '02 / SILHOUETTES', durationSec: 2.6, bgColor: '#3c1519', accentColor: '#ffb3a2', animation: 'pan-left', imageDataUrl: cover('atelier/dress.webp') },
      { id: 'vey-3', title: 'Koleksiyonu keşfedin', subtitle: 'Atelier Vey · Portföy mağaza demosu', metricBadge: '03 / THE ATELIER', durationSec: 2.2, bgColor: '#342a21', accentColor: '#efcf9d', animation: 'slide-up', imageDataUrl: cover('atelier/shirt.webp') }
    ]
  },
  {
    id: 'studio-shorts',
    name: '60 saniyede / In 60 seconds — Shorts',
    ratio: '9:16',
    scenes: [
      { id: 'shorts-1', title: 'Stok neden biter?', subtitle: '60 saniyede operasyon · Örnek senaryo', metricBadge: '01 / SORUN', durationSec: 2.2, bgColor: '#132220', accentColor: '#dcf880', animation: 'zoom-in' },
      { id: 'shorts-2', title: 'Üç gün kala fark edin', subtitle: 'Satış hızı ile mevcut stoğu karşılaştırın.', metricBadge: '02 / GÖSTERGE', durationSec: 2.6, bgColor: '#102d2c', accentColor: '#8bf6cd', animation: 'slide-up' },
      { id: 'shorts-3', title: 'Alarmı ekibe iletin', subtitle: 'Bir sonraki sipariş kararını geciktirmeyin.', metricBadge: '03 / AKSİYON', durationSec: 2.4, bgColor: '#25233a', accentColor: '#d5c9ff', animation: 'pan-left' }
    ]
  },
  {
    id: 'studio-company',
    name: 'Aurelia & Oak — Marka filmi / Brand film',
    ratio: '16:9',
    scenes: [
      { id: 'aurelia-1', title: 'Bir akşamın ritmi', subtitle: 'Aurelia & Oak · Kurgusal restoran marka filmi', metricBadge: 'AURELIA & OAK', durationSec: 3, bgColor: '#242219', accentColor: '#ecce93', animation: 'pan-left', imageDataUrl: cover('restaurant/interior.webp') },
      { id: 'aurelia-2', title: 'Her tabakta bir mevsim', subtitle: 'Mevsimsel menü · Örnek marka anlatısı', metricBadge: 'MUTFAKTAN', durationSec: 2.7, bgColor: '#23221a', accentColor: '#e8bf7a', animation: 'zoom-in', imageDataUrl: cover('restaurant/steak-photo.webp') },
      { id: 'aurelia-3', title: 'Sofrada görüşelim', subtitle: 'Menü ve rezervasyon · Portföy demosu', metricBadge: 'AURELIA & OAK', durationSec: 2.3, bgColor: '#191910', accentColor: '#e6c284', animation: 'slide-up', imageDataUrl: cover('restaurant/interior.webp') }
    ]
  }
];
