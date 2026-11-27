# AZDSF — Azərbaycan Rəqs İdmanı Federasiyası

Scroll ilə idarə olunan 3D rəqs animasiyası olan landing page.

## İşə salmaq

```powershell
npm run dev
```

Sonra http://localhost:3000 ünvanını aç.

## Necə işləyir

**Scroll → animasiya.** `components/hero.tsx` daxilində 500vh hündürlüyündə
bir "track" var, içində `sticky` 100vh canvas. GSAP ScrollTrigger scroll
faizini (`0…1`) `lib/scroll-progress.ts`-dəki tək obyektə yazır. React state
istifadə olunmur — hər kadrda yenidən render olmasın deyə.

**3D səhnə** (`components/dancer-scene.tsx`) həmin faizi oxuyur:

- `action.paused = true`, sonra hər kadrda `action.time = progress × duration`
  və `mixer.update(0)`. Yəni animasiyanın yeganə "saatı" scroll-dur.
- Kamera scroll boyu sola-sağa fırlanır, yaxınlaşır və aşağı enir.
- Model yüklənəndə avtomatik olaraq 1.78 m hündürlüyə uyğunlaşdırılır
  (Mixamo rig-i santimetrdədir), ayaqları `y = 0`-a oturur.
- Arxa plan: qövs üzrə düzülmüş "qüllələr" — additive blending ilə pəncərə
  işıqları. Kamera fırlananda parallaks verir.
- İşıq: kəhrəbə key (küçə lampası), soyuq rim (arxadan), `Environment`
  daxilində `Lightformer`-lər (CDN-dən HDRI yüklənmir).
- Canvas şəffafdır — böyük tipoqrafiya HTML qatında, canvas-ın altındadır,
  ona görə rəqqas sözü təbii şəkildə örtür.

**Mobil:** portret ekranda vertikal FOV kadrı daraldır, ona görə `CameraRig`
ekran nisbətinə baxıb kameranı geri çəkir.

### İkinci 3D bölmə — "Küçədən olimpiadaya"

`components/breaker.tsx` + `components/breaker-scene.tsx`. Hero-dan sonra,
İntizamlar bölməsindən əvvəl gəlir.

- Model `public/models/sport.glb` — riglənmiş foto-skan, `sport` klipi
  (2.17 s, 41 sümük). Klip tam qapanır, ona görə scroll onu bölmə boyu
  **üç dəfə** oynadır (`LOOPS = 3`) — hero ilə təxminən eyni sürət.
- Eyni zamanda fiqur yavaşca öz oxu ətrafında fırlanır (`-0.5` → `0.6`
  radian), ona görə hərəkəti müxtəlif bucaqdan görürsən.
- Masaüstündə sticky iki sütun (mətn solda, fiqur sağda); mobildə adi bölmə —
  mətn yuxarıda, fiqur altında.

#### `SPORT.glb` necə hazırlandı

86 MB GLB → Blender ilə Decimate 8% → teksturaların kiçildilməsi → WebP +
Draco:

```
1 499 920 üzlük  →  119 993 üzlük
teksturalar 4096 →  2048 (albedo) / 1024 (normal) / 512 (metal-roughness)
86.2 MB          →  1.69 MB
```

Draco dekoderi `public/draco/` qovluğundadır (CDN-dən yüklənmir),
`useGLTF(url, "/draco/")` onu oradan götürür.

#### Niyə skan teksturaları işlədilmir

Skan zamanı çəkiliş işığı albedo teksturasına "bişib" — paltar üzərində
narıncı ləkələr qalır və heç bir işıqlandırma rejimi onu düzəltmir. Ona görə
fiqur **gips heykəl** kimi işlənir: mat material (`CAST`), isti key işığı
soldan, soyuq rim sağ arxadan. Bu, həm də hero-dakı fotorealistik rəqqasla
kontrast yaradır.

Skanın öz teksturalarına qayıtmaq üçün `breaker-scene.tsx`-də:

```ts
const USE_SCAN_TEXTURE: boolean = true;
```

İşıqlandırma açıq rəngli heykəl üçün ayarlanıb, ona görə keçid edəndə key və
hemisphere işığını təxminən 2.5 dəfə artırmaq lazımdır.

**prefers-reduced-motion:** damping söndürülür, kamera parallaksı dayanır.
Scroll-un özü istifadəçi hərəkəti olduğu üçün scrub saxlanılır.

## Fayllar

| Fayl | Nə edir |
|---|---|
| `app/page.tsx` | Statik bölmələr (təqvim, intizamlar, qeydiyyat) |
| `components/hero.tsx` | Scroll track, sticky canvas, mətn qatları |
| `components/dancer-scene.tsx` | R3F səhnəsi: rəqqas, işıq, kamera, arxa plan |
| `components/breaker.tsx` | İkinci bölmə: mətn + scroll ilə oynayan fiqur |
| `components/breaker-scene.tsx` | R3F səhnəsi: skan edilmiş fiqur, heykəl materialı |
| `lib/scroll-progress.ts` | DOM və WebGL arasında paylaşılan `progress` dəyərləri |
| `lib/fit-to-height.ts` | Modeli 1.78 m-ə uyğunlaşdırma + dar ekran üçün kamera |
| `public/models/dancer.glb` | RenderPeople model + Mixamo `dance` klipi (6.4 MB) |
| `public/models/sport.glb` | Skan edilmiş riglənmiş fiqur + `sport` klipi (1.69 MB) |
| `public/draco/` | Draco dekoderi (yalnız `sport.glb` üçün lazımdır) |

## Dəyişdirilməli yerlər

Mətnlərdəki əlaqə məlumatları, yarış tarixləri və adlar **nümunə üçündür**:

- `app/page.tsx` — `CALENDAR`, `WORK`, `DISCIPLINES` massivləri, telefon,
  e-poçt, ünvan.
- `components/hero.tsx` — `BEATS` massivi (hər scroll mərhələsinin sözü və
  cümləsi).
- `components/breaker.tsx` — `CRITERIA` massivi və bölmə mətni.
- `app/globals.css` — rənglər `@theme inline` blokundadır.

## Növbəti addımlar (istəyə bağlı)

- `gltf-transform` ilə teksturaları WebP/2k edib GLB-ni ~2 MB-a endirmək.
- Yarış təqvimini CMS və ya JSON API-dən çəkmək.
- Nəticələr və idmançı reytinqi üçün ayrıca səhifə.
