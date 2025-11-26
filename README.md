# TrendAgency Time Tracker (with user & project management)

4 sosyal medya uzmanı + 1 admin için proje/süre takip uygulaması.

## Kullanıcılar (seed ile otomatik gelir)

**Admin**

- Email: `can@trendagency.co.uk`
- Şifre: `passTAword123`

**Uzmanlar**

- `metehan@trendagency.co.uk` – şifre: `password123`
- `caner.kocabiyik@trendbasket.net` – şifre: `password123`
- `burak.varal@trendbasket.net` – şifre: `password123`
- `sena.demirci@trendbasket.net` – şifre: `password123`

## Başlangıç projeleri

- EuroLeague Türkiye
- Mythos Cards
- EuroCup
- TrendBasket
- eFIBA
- PBM
- Diğer ajans işleri

Hepsi başlangıçta **aktif** ve tüm kullanıcılara atanmış durumda.

## Özellikler

### Çalışanlar

- `/login` ile giriş yapar.
- `/dashboard` ekranında:
  - Proje seçip **Start / Stop** ile zaman kaydı oluşturur.
  - Bugünkü girişleri ve toplam süreyi görür.
- Sadece **active** kullanıcılar giriş yapabilir.
- Sadece **active** projeler proje listesinde görünür.

### Admin

- Admin kullanıcı: `can@trendagency.co.uk`
- `/admin` sayfasında:

1. **Haftalık özet (Pazartesi–Pazar)**  
   - Kullanıcı + proje bazlı toplam süre tablosu.

2. **Project management**  
   - Yeni proje ekleme (isim + client).  
   - Projeyi Active / Inactive yapma:  
     - Inactive projeler çalışanların proje listesinden kaybolur.  
     - Eski kayıtlar ve raporlar silinmez.

3. **User management**  
   - Yeni kullanıcı ekleme:
     - İsim, email, şifre, admin mi değil mi.
     - Kullanıcı otomatik olarak tüm **aktif** projelere atanır.
   - Kullanıcıyı Active / Inactive yapma:
     - Inactive kullanıcı **giriş yapamaz**.
     - Eski zaman kayıtları raporlarda kalır.
   - Admin kendini pasif yapamaz (güvenlik).

## Teknik

- Next.js 14 (App Router)
- PostgreSQL + Prisma
- Vercel build script'i:
  - `prisma db push` → tablo oluşturma / güncelleme
  - `prisma db seed` → kullanıcı + projeleri ekleme (sadece ilk seferde)
  - `next build` → uygulamayı derleme

Lokal terminal kullanmak zorunda değilsin:

1. Bu projeyi GitHub'a yükle.
2. Vercel'de yeni proje oluştur ve bu repoyu bağla.
3. Vercel Postgres oluştur, connection string'i `DATABASE_URL` environment variable olarak ekle.
4. Deploy et – veritabanı ve seed otomatik çalışır.
