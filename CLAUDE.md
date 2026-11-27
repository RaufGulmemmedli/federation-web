# 3D Dancer Landing Page — layihə konteksti

Bu fayl claude.ai-dakı söhbətdən köçürülüb. Oradan qaldığımız yerdən davam edirik.

## Müəllim kimi necə işləməli
- Azərbaycan dilində danış.
- **Qısa, addım-addım** izah et, uzun danışma. Bir dəfəyə bir mərhələ.
- İstifadəçi developerdir (ML engineer), amma Blender-də beginner-dir.
- Blender interfeysi Azərbaycan dilindədir (Blender 5.3.0). Menyu adlarını Azərbaycanca yaz, lazım olanda ingiliscəsini mötərizədə ver.
- İstifadəçi screenshot göndərəndə ona uyğun növbəti addımı de.

### Blender-in Azərbaycan dilindəki adları (təsdiqlənib)
| Azərbaycanca | İngiliscə |
|---|---|
| Fayl · Redaktə · Render · Pəncərə · Kömək | File · Edit · Render · Window · Help |
| Tərtibat · Modelləşdirmə · Kölgələndirmə · Animasiya | Layout · Modeling · Shading · Animation (tablar) |
| Obyekt rejimi · Görünüş · Seçilmiş · Əlavə et · Obyekt | Object Mode · View · Select · Add · Object |
| Transformasiya: Mövqe · Fırlanma · Miqyas | Location · Rotation · Scale |
| Material önizləməsi (2) · Bərk (6) · Tel çərçivə (4) · İşlənmiş (8) | Material Preview · Solid · Wireframe · Rendered |
| Hərəkət redaktoru | Action Editor |
| Kadr sürəti · Kadr aralığı · Başlanğıc · Son | Frame Rate · Frame Range · Start · End |
| Səhnə kolleksiyası | Scene Collection (Outliner) |

## Layihənin məqsədi
Next.js landing page: fotorealistik kişi obrazı modern rəqs edir, rəqs animasiyası **scroll progress** ilə idarə olunur. Arxa planda gözəl 3D mühit, işıq və effektlər olacaq.

Stack: Blender → GLB → Next.js + React + React Three Fiber (drei) + GSAP ScrollTrigger.

## Hazırda edilənlər ✅
1. Model: **RenderPeople** pulsuz "Rigged People" → `rp_eric_rigged_001` (kişi, ağ köynək, qara jilet, qalstuk). İstifadə olunan fayl: `rp_eric_rigged_001_yup_t.fbx`.
2. **Mixamo**-ya yükləndi (skelet tanındı) → animasiya: **Hip Hop Dancing** (414 kadr, 30 FPS) → FBX Binary, With Skin.
3. Blender-ə import edildi: Kadr sürəti 30, Son = 414. Action adı `dance` olaraq dəyişdirildi.
4. Export: `dancer.glb` (6,38 MB), glTF Binary, +Y Up, JPEG teksturalar.
5. gltf-viewer.donmccurdy.com-da yoxlanıldı: model + teksturalar görünür, clip-lər: `dance` ✅ və artıq `mixamo.com` clip-i (zərərsizdir, kodda adla `dance` seçilir).

Qeyd: Armature obyektinin miqyası 0.01-dir (Mixamo cm vahidi), viewer-də ölçü düzgün görünür.

## Next.js inteqrasiyası (yazılıb, hələ test olunmayıb)
- `npm i three @react-three/fiber @react-three/drei gsap` və `npm i -D @types/three`
- `public/models/dancer.glb`
- `components/DancerScene.tsx`: R3F Canvas, `useGLTF` + `useAnimations`; action play edilir, `paused = true`; hər kadrda `action.time = damp(progress) * duration` və `mixer.update(0)`. İşıq: ambient, directional (kölgə), bənövşəyi spotLight, `Environment preset="city"`, `ContactShadows`, fog.
- `app/dancer/page.tsx`: 500vh section, sticky 100vh canvas; GSAP ScrollTrigger (`start: 'top top'`, `end: 'bottom bottom'`, `scrub: true`), `onUpdate` → `progress.current = self.progress`. `DancerScene` `next/dynamic` ilə `ssr: false` yüklənir.

## Növbəti addımlar
1. `npm run dev` → `/dancer` səhifəsini işə salıb yoxla, xətaları düzəlt.
2. Kamera/kompozisiyanı ayarla (model mərkəzdə, hündürlük ~1.8 m).
3. Vizual keyfiyyət: arxa plan mühiti, işıqlandırma (rim light), post-processing (`@react-three/postprocessing`: bloom, vignette, tone mapping), dəri materialı (MeshPhysicalMaterial: sheen, roughness).
4. Performans: lazım olsa `gltf-transform` ilə teksturaları 2k/WebP et, meshopt/draco sıxılma.
5. Sonra (istəyə bağlı): istifadəçi öz adamını telefonla skan etmək istəyir (KIRI Engine Photo Scan → Blender-də Decimate → Mixamo → eyni pipeline). Hələlik təxirə salınıb.

## Fayl strukturu (istifadəçinin kompüterində)
```
dancer-project/
├── dancer.blend      (hazırda "Adsız" adı ilə saxlanılıb, adını dəyişmək lazımdır)
├── 01_model/         (RenderPeople)
├── 02_mixamo/        (Hip Hop Dancing.fbx)
└── 03_export/        (dancer.glb)
```
