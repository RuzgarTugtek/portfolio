import React, { useState, useEffect } from 'react';
import {
  Calendar,
  Clock,
  Users,
  MapPin,
  Utensils,
  CheckCircle2,
  X,
  Download,
  Trash2,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import { DemoReservation, Lang, MenuDish } from '../types/portfolio';
import { RESTAURANT_MENU } from '../data/demosData';
import { buildReservationIcs } from '../utils/icsGenerator';

interface RestaurantDemoProps {
  lang: Lang;
}

const STORAGE_KEY = 'ruzgar_demo_restaurant_bookings_v1';

export const RestaurantDemo: React.FC<RestaurantDemoProps> = ({ lang }) => {
  const [category, setCategory] = useState<'all' | 'starters' | 'mains' | 'desserts'>('all');
  const [dietaryFilter, setDietaryFilter] = useState<'all' | 'gf' | 'veg' | 'signature'>('all');
  const [selectedDish, setSelectedDish] = useState<MenuDish | null>(null);

  // Reservation state
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];
  const [guestName, setGuestName] = useState('');
  const [guests, setGuests] = useState(2);
  const [date, setDate] = useState(tomorrow);
  const [time, setTime] = useState('20:00');
  const [seating, setSeating] = useState<'dining' | 'terrace' | 'private'>('dining');
  const [note, setNote] = useState('');
  const [formError, setFormError] = useState('');
  const [bookings, setBookings] = useState<DemoReservation[]>([]);

  // Private event estimator
  const [eventGuests, setEventGuests] = useState(14);
  const [menuTier, setMenuTier] = useState<'standard' | 'tasting'>('tasting');

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setBookings(JSON.parse(saved));
    } catch {
      // ignore storage errors
    }
  }, []);

  const persistBookings = (next: DemoReservation[]) => {
    setBookings(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const filteredMenu = RESTAURANT_MENU.filter((dish) => {
    const catOk = category === 'all' || dish.category === category;
    const dietOk = dietaryFilter === 'all' || dish.dietary.includes(dietaryFilter);
    return catOk && dietOk;
  });

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (guestName.trim().length < 2) {
      setFormError(
        lang === 'tr'
          ? 'Lütfen en az 2 karakterlik bir misafir adı girin.'
          : 'Please enter a guest name with at least 2 characters.'
      );
      return;
    }
    if (!date) {
      setFormError(lang === 'tr' ? 'Lütfen geçerli bir tarih seçin.' : 'Please select a valid date.');
      return;
    }
    setFormError('');

    const newRecord: DemoReservation = {
      id: `RES-${Math.floor(1000 + Math.random() * 9000)}`,
      name: guestName.trim(),
      guests,
      date,
      time,
      seating,
      note: note.trim(),
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    persistBookings([newRecord, ...bookings]);
    setGuestName('');
    setNote('');
  };

  const downloadIcs = (res: DemoReservation) => {
    const icsContent = buildReservationIcs(res);
    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${res.id}-aurelia-demo.ics`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const estimatedTotal = eventGuests * (menuTier === 'tasting' ? 1450 : 980);

  return (
    <div className="overflow-hidden rounded-2xl border border-amber-500/25 bg-[#0D0B0A] text-stone-100 shadow-2xl">
      {/* Top Restaurant Brand Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-800/90 bg-[#120F0D] px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full border border-amber-500/40 bg-amber-500/10 text-amber-400">
            <Utensils className="h-4 w-4" />
          </div>
          <div>
            <div className="font-serif text-lg font-bold tracking-wider text-amber-100">
              AURELIA & OAK
            </div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-amber-400/90">
              {lang === 'tr'
                ? 'KURGUSAL MARKA · PORTFÖY DEMO SİTESİ'
                : 'FICTIONAL BRAND · PORTFOLIO DEMO SITE'}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs text-stone-300">
          <a href="#aurelia-menu" onClick={event => { event.preventDefault(); document.getElementById('aurelia-menu')?.scrollIntoView({ block: 'start' }); }} className="hover:text-amber-300">
            {lang === 'tr' ? 'Tadım Menüsü' : 'Tasting Menu'}
          </a>
          <a href="#aurelia-gallery" onClick={event => { event.preventDefault(); document.getElementById('aurelia-gallery')?.scrollIntoView({ block: 'start' }); }} className="hover:text-amber-300">
            {lang === 'tr' ? 'Atmosfer' : 'Atmosphere'}
          </a>
          <a
            href="#aurelia-booking" onClick={event => { event.preventDefault(); document.getElementById('aurelia-booking')?.scrollIntoView({ block: 'start' }); }}
            className="rounded-full bg-amber-500 px-4 py-1.5 font-semibold text-stone-950 transition hover:bg-amber-400"
          >
            {lang === 'tr' ? 'Masa Ayırt (Demo)' : 'Reserve Table (Demo)'}
          </a>
        </div>
      </div>

      {/* Cinematic Editorial Hero with High-Res Restaurant Photo */}
      <div className="restaurant-editorial relative min-h-[520px] overflow-hidden border-b border-stone-800">
        <img
          src="images/restaurant/interior.webp"
          alt="Aurelia & Oak Fine Dining Atmosphere"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D0B0A] via-[#0D0B0A]/50 to-transparent" />

        <div className="relative mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <span className="inline-block rounded-full border border-amber-400/40 bg-amber-500/15 px-3 py-1 font-mono text-[11px] tracking-widest text-amber-300">
            {lang === 'tr'
              ? 'ODUN ATEŞİ & MEVSİMSEL ANADOLU GASTRONOMİSİ'
              : 'WOOD-FIRED & SEASONAL ANATOLIAN GASTRONOMY'}
          </span>
          <h2 className="mt-4 max-w-2xl font-serif text-3xl font-bold leading-tight text-white sm:text-5xl">
            {lang === 'tr'
              ? 'Mevsimin sofrası.'
              : 'A table for the season.'}
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-stone-300">
            {lang === 'tr'
              ? 'Odun ateşi, mevsiminde ürünler ve paylaşmalık tabaklar. Menüyü inceleyin veya örnek rezervasyon akışını deneyin.'
              : 'Wood fire, seasonal ingredients and plates for sharing. Explore the menu or try the sample booking flow.'}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-6 text-xs text-stone-300">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-amber-400" />
              <span>{lang === 'tr' ? 'Salı – Pazar · 17:00 – 00:30' : 'Tue – Sun · 17:00 – 00:30'}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-amber-400" />
              <span>{lang === 'tr' ? 'Örnek Lokasyon · Portföy Demosu' : 'Sample Venue · Portfolio Demo'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Section with Real Photography & Filters */}
      <div id="aurelia-menu" className="mx-auto max-w-6xl px-6 py-14">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="font-mono text-xs tracking-widest text-amber-400">
              {lang === 'tr' ? 'ŞEFİN SEÇKİSİ' : "CHEF'S SELECTION"}
            </div>
            <h3 className="mt-1 font-serif text-2xl font-bold text-white sm:text-3xl">
              {lang === 'tr' ? 'Mevsimsel Tadım ve Ana Yemek Menüsü' : 'Seasonal Tasting & Main Menu'}
            </h3>
          </div>

          {/* Category & Dietary Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {(
              [
                ['all', lang === 'tr' ? 'Tümü' : 'All'],
                ['starters', lang === 'tr' ? 'Başlangıçlar' : 'Starters'],
                ['mains', lang === 'tr' ? 'Ana Yemekler' : 'Mains'],
                ['desserts', lang === 'tr' ? 'Tatlılar' : 'Desserts'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setCategory(key)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                  category === key
                    ? 'bg-amber-500 text-stone-950'
                    : 'border border-stone-700 bg-stone-900 text-stone-300 hover:border-amber-500/50'
                }`}
              >
                {label}
              </button>
            ))}

            <select
              value={dietaryFilter}
              onChange={(e) => setDietaryFilter(e.target.value as typeof dietaryFilter)}
              className="rounded-full border border-stone-700 bg-stone-900 px-3.5 py-1.5 text-xs text-stone-200 focus:border-amber-500 focus:outline-none"
              aria-label="Diyet Filtresi"
            >
              <option value="all">{lang === 'tr' ? 'Tüm Diyetler' : 'All Dietary'}</option>
              <option value="signature">{lang === 'tr' ? 'İmza Tabaklar' : 'Signature Dishes'}</option>
              <option value="gf">{lang === 'tr' ? 'Glutensiz' : 'Gluten-Free'}</option>
              <option value="veg">{lang === 'tr' ? 'Vejetaryen' : 'Vegetarian'}</option>
            </select>
          </div>
        </div>

        {/* Menu Cards Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredMenu.map((dish) => (
            <div
              key={dish.id}
              onClick={() => setSelectedDish(dish)}
              className="group cursor-pointer overflow-hidden rounded-2xl border border-stone-800 bg-[#14110F] transition hover:border-amber-500/50"
            >
              <div className="relative h-48 overflow-hidden bg-stone-900">
                <img
                  src={dish.image}
                  alt={dish.name[lang]}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute right-3 top-3 rounded-full bg-stone-950/85 px-3 py-1 font-mono text-xs font-bold text-amber-300 backdrop-blur">
                  ₺{dish.price}
                </div>
              </div>

              <div className="p-5">
                <div className="flex flex-wrap gap-1.5">
                  {dish.dietary.map((tag) => (
                    <span
                      key={tag}
                      className="rounded bg-amber-500/15 px-2 py-0.5 font-mono text-[10px] uppercase text-amber-300"
                    >
                      {tag === 'gf'
                        ? lang === 'tr'
                          ? 'Glutensiz'
                          : 'Gluten-Free'
                        : tag === 'veg'
                        ? lang === 'tr'
                          ? 'Vejetaryen'
                          : 'Vegetarian'
                        : lang === 'tr'
                        ? 'Şef İmzası'
                        : 'Signature'}
                    </span>
                  ))}
                  <span className="rounded bg-stone-800 px-2 py-0.5 font-mono text-[10px] text-stone-400">
                    {dish.prepTime}
                  </span>
                </div>

                <h4 className="mt-2.5 font-serif text-lg font-bold text-white group-hover:text-amber-200">
                  {dish.name[lang]}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-stone-400">
                  {dish.shortDesc[lang]}
                </p>

                <div className="mt-4 font-mono text-[11px] font-semibold text-amber-400">
                  {lang === 'tr' ? 'İçerik & Eşleşme Detayı →' : 'Ingredients & Pairing →'}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dish Detail Modal */}
        {selectedDish && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            onClick={() => setSelectedDish(null)}
          >
            <div
              className="max-w-lg overflow-hidden rounded-2xl border border-amber-500/40 bg-[#151210] text-stone-100 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-56">
                <img
                  src={selectedDish.image}
                  alt={selectedDish.name[lang]}
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelectedDish(null)}
                  className="absolute right-3 top-3 rounded-full bg-black/70 p-2 text-white hover:bg-black"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <h4 className="font-serif text-xl font-bold text-white">
                    {selectedDish.name[lang]}
                  </h4>
                  <span className="font-mono text-base font-bold text-amber-400">
                    ₺{selectedDish.price}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-stone-300">
                  {selectedDish.shortDesc[lang]}
                </p>

                <div className="mt-4 space-y-2.5 rounded-xl border border-stone-800 bg-stone-950/70 p-4 text-xs">
                  <div>
                    <span className="font-semibold text-amber-300">
                      {lang === 'tr' ? 'İçindekiler: ' : 'Ingredients: '}
                    </span>
                    <span className="text-stone-300">{selectedDish.ingredients[lang]}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-amber-300">
                      {lang === 'tr' ? 'Eşleşme Önerisi: ' : 'Pairing Note: '}
                    </span>
                    <span className="text-stone-300">{selectedDish.pairing[lang]}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-rose-300">
                      {lang === 'tr' ? 'Alerjen Uyarısı: ' : 'Allergens: '}
                    </span>
                    <span className="text-stone-300">{selectedDish.allergens[lang]}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Gallery & About Strip */}
      <div id="aurelia-gallery" className="border-t border-stone-800 bg-[#110E0C] px-6 py-12">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="font-mono text-xs tracking-widest text-amber-400">
                {lang === 'tr' ? 'HİKAYEMİZ & MİMARİ' : 'STORY & ARCHITECTURE'}
              </div>
              <h3 className="mt-2 font-serif text-2xl font-bold text-white">
                {lang === 'tr'
                  ? '38 Kişilik Samimi Salon & Açık Mutfak Deneyimi'
                  : '38-Seat Intimate Dining Room & Open Hearth'}
              </h3>
              <p className="mt-3 text-xs leading-relaxed text-stone-300">
                {lang === 'tr'
                  ? 'Aurelia & Oak konsepti; yerel üreticilerden günlük tedarik edilen malzemeleri odun ateşi teknikleriyle birleştiren kurgusal bir gastronomi markasıdır. Müşterileriniz için bu alan gerçek işletme hikayeniz, şef profiliniz ve yüksek çözünürlüklü mekân galeri fotoğraflarınızla özelleştirilir.'
                  : 'Aurelia & Oak is a fictional gastronomy brand pairing locally sourced produce with open-fire techniques. For your business, this section is customized with your real brand story, team, and venue photography.'}
              </p>

              {/* Interactive Private Dining Calculator */}
              <div className="mt-5 rounded-xl border border-amber-500/30 bg-stone-950/90 p-4">
                <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-amber-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  {lang === 'tr'
                    ? 'Özel Grup / Etkinlik Bütçe Hesaplayıcı'
                    : 'Private Dining / Event Estimator'}
                </div>
                <div className="mt-3 flex items-center justify-between text-xs text-stone-300">
                  <span>
                    {lang === 'tr' ? `Misafir Sayısı: ${eventGuests} Kişi` : `Guests: ${eventGuests}`}
                  </span>
                  <input
                    type="range"
                    min={6}
                    max={30}
                    value={eventGuests}
                    onChange={(e) => setEventGuests(Number(e.target.value))}
                    className="w-32 accent-amber-500"
                  />
                </div>
                <div className="mt-2 flex gap-2">
                  <button
                    type="button"
                    onClick={() => setMenuTier('standard')}
                    className={`flex-1 rounded-lg py-1.5 text-[11px] font-medium ${
                      menuTier === 'standard'
                        ? 'bg-amber-500 text-stone-950'
                        : 'bg-stone-900 text-stone-300'
                    }`}
                  >
                    {lang === 'tr' ? '3 Aşamalı Menü' : '3-Course Menu'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setMenuTier('tasting')}
                    className={`flex-1 rounded-lg py-1.5 text-[11px] font-medium ${
                      menuTier === 'tasting'
                        ? 'bg-amber-500 text-stone-950'
                        : 'bg-stone-900 text-stone-300'
                    }`}
                  >
                    {lang === 'tr' ? '6 Aşamalı Tadım' : '6-Course Tasting'}
                  </button>
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-stone-800 pt-2.5 text-xs">
                  <span className="text-stone-400">
                    {lang === 'tr' ? 'Tahmini Organizasyon Tutarı:' : 'Estimated Package:'}
                  </span>
                  <span className="font-mono text-sm font-bold text-amber-300">
                    ₺{estimatedTotal.toLocaleString('tr-TR')}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:col-span-7">
              {RESTAURANT_MENU.map((item) => (
                <div
                  key={item.id}
                  onClick={() => setSelectedDish(item)}
                  className="cursor-pointer overflow-hidden rounded-xl border border-stone-800"
                >
                  <img
                    src={item.image}
                    alt={item.name[lang]}
                    loading="lazy"
                    className="h-32 w-full object-cover transition hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Local Demo Reservation Form & Saved Records */}
      <div id="aurelia-booking" className="border-t border-stone-800 bg-[#0D0B0A] px-6 py-14">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs text-amber-200">
            <strong>{lang === 'tr' ? 'Simülasyon Uyarısı:' : 'Simulation Notice:'}</strong>{' '}
            {lang === 'tr'
              ? 'Bu rezervasyon formu gerçek bir restorana bağlı değildir. Oluşturulan kayıtlar yalnızca tarayıcınızın yerel belleğinde (LocalStorage) saklanır ve .ics takvim dosyası indirme özelliğini test etmenizi sağlar.'
              : 'This booking form is not connected to a real restaurant. Submitted entries are saved strictly in your browser LocalStorage so you can test validation and .ics calendar export.'}
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Booking Form */}
            <form
              onSubmit={handleBookingSubmit}
              className="space-y-4 rounded-2xl border border-stone-800 bg-[#14110F] p-6 lg:col-span-6"
            >
              <h3 className="font-serif text-xl font-bold text-white">
                {lang === 'tr' ? 'Masa Rezervasyon Simülasyonu' : 'Table Reservation Simulation'}
              </h3>

              {formError && (
                <div className="flex items-center gap-2 rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-200">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              <div>
                <label htmlFor="aurelia-guest-name" className="block text-xs text-stone-400">
                  {lang === 'tr' ? 'Ad Soyad *' : 'Full Name *'}
                </label>
                <input
                  type="text"
                  id="aurelia-guest-name"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder={lang === 'tr' ? 'Örn: Deniz Korkmaz' : 'e.g. Alex Morgan'}
                  className="mt-1 w-full rounded-xl border border-stone-700 bg-stone-950 px-3.5 py-2.5 text-sm text-white focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <label htmlFor="aurelia-date" className="flex items-center gap-1 text-xs text-stone-400">
                    <Calendar className="h-3.5 w-3.5 text-amber-400" />
                    {lang === 'tr' ? 'Tarih' : 'Date'}
                  </label>
                  <input
                    type="date"
                    id="aurelia-date"
                  value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-stone-700 bg-stone-950 px-3 py-2 text-xs text-white focus:border-amber-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="aurelia-time" className="flex items-center gap-1 text-xs text-stone-400">
                    <Clock className="h-3.5 w-3.5 text-amber-400" />
                    {lang === 'tr' ? 'Saat' : 'Time'}
                  </label>
                  <select
                    id="aurelia-time"
                  value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-stone-700 bg-stone-950 px-3 py-2 text-xs text-white focus:border-amber-500 focus:outline-none"
                  >
                    {['18:30', '19:30', '20:00', '21:00', '22:00'].map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="aurelia-guests" className="flex items-center gap-1 text-xs text-stone-400">
                    <Users className="h-3.5 w-3.5 text-amber-400" />
                    {lang === 'tr' ? 'Kişi' : 'Guests'}
                  </label>
                  <select
                    id="aurelia-guests"
                  value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="mt-1 w-full rounded-xl border border-stone-700 bg-stone-950 px-3 py-2 text-xs text-white focus:border-amber-500 focus:outline-none"
                  >
                    {[1, 2, 3, 4, 5, 6, 8, 10].map((g) => (
                      <option key={g} value={g}>
                        {g} {lang === 'tr' ? 'Kişi' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs text-stone-400">
                  {lang === 'tr' ? 'Oturma Alanı' : 'Seating Area'}
                </label>
                <div className="mt-1 grid grid-cols-3 gap-2">
                  {(
                    [
                      ['dining', lang === 'tr' ? 'Ana Salon' : 'Main Dining'],
                      ['terrace', lang === 'tr' ? 'Teras' : 'Terrace'],
                      ['private', lang === 'tr' ? 'Özel Loca' : 'Private Room'],
                    ] as const
                  ).map(([val, lbl]) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setSeating(val)}
                      className={`rounded-xl border py-2 text-xs font-medium ${
                        seating === val
                          ? 'border-amber-500 bg-amber-500/20 text-amber-200'
                          : 'border-stone-800 bg-stone-950 text-stone-400'
                      }`}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="aurelia-note" className="block text-xs text-stone-400">
                  {lang === 'tr' ? 'Not / Alerji Bilgisi' : 'Dietary Note'}
                </label>
                <input
                  type="text"
                  id="aurelia-note"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder={lang === 'tr' ? 'İsteğe bağlı not...' : 'Optional note...'}
                  className="mt-1 w-full rounded-xl border border-stone-700 bg-stone-950 px-3.5 py-2 text-xs text-white focus:border-amber-500 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-amber-500 py-3 text-sm font-bold text-stone-950 transition hover:bg-amber-400"
              >
                {lang === 'tr' ? 'Demo Rezervasyonu Kaydet' : 'Save Demo Reservation'}
              </button>
            </form>

            {/* Saved Local Reservations */}
            <div className="rounded-2xl border border-stone-800 bg-[#14110F] p-6 lg:col-span-6">
              <div className="flex items-center justify-between">
                <h4 className="font-serif text-lg font-bold text-white">
                  {lang === 'tr'
                    ? `Yerel Demo Kayıtları (${bookings.length})`
                    : `Local Demo Records (${bookings.length})`}
                </h4>
                {bookings.length > 0 && (
                  <button
                    type="button"
                    onClick={() => persistBookings([])}
                    className="inline-flex items-center gap-1 text-xs text-rose-400 hover:underline"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    {lang === 'tr' ? 'Temizle' : 'Clear'}
                  </button>
                )}
              </div>

              {bookings.length === 0 ? (
                <div className="mt-8 rounded-xl border border-dashed border-stone-800 p-8 text-center text-xs text-stone-400">
                  {lang === 'tr'
                    ? 'Henüz yerel demo rezervasyonu oluşturulmadı. Soldaki formu doldurarak kayıt oluşturabilir ve .ics takvim davetiyesi indirebilirsiniz.'
                    : 'No local demo bookings yet. Submit the form on the left to test local persistence and .ics calendar download.'}
                </div>
              ) : (
                <div className="mt-4 space-y-3">
                  {bookings.map((bk) => (
                    <div
                      key={bk.id}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-stone-800 bg-stone-950 p-4"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                          <span className="font-semibold text-white">{bk.name}</span>
                          <span className="rounded bg-amber-500/15 px-2 py-0.5 font-mono text-[10px] text-amber-300">
                            {bk.id} · DEMO
                          </span>
                        </div>
                        <div className="mt-1 text-xs text-stone-400">
                          {bk.date} · {bk.time} · {bk.guests} {lang === 'tr' ? 'Kişi' : 'Guests'} ·{' '}
                          {bk.seating}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => downloadIcs(bk)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-1.5 font-mono text-xs text-amber-200 hover:bg-amber-500/20"
                      >
                        <Download className="h-3.5 w-3.5" />
                        .ICS Takvim
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
