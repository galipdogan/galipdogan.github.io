Portföy Projesi Faz & Task Listesi
Faz 0 — Mimari Plan ve Temel Şablonlar
[x] SOLID + Clean Architecture katman sınırlarının ve klasör yapısının netleştirilmesi

[x] Prisma şeması (AdminUser, Session, Profile, Project, Post) taslağının hazırlanması

[x] Yerel PostgreSQL için docker-compose.yml taslağının hazırlanması ve ZIP paketinin oluşturulması

[ ] Ortam değişkeni doğrulama (src/infrastructure/config/env.ts) ve /api/health sağlık kontrolü tasarımının netleştirilmesi

Faz 1 — Auth + Session + /admin Koruma Akışı (Sıradaki Adım)
[~] E-posta/şifre doğrulama, şifre hash (Argon2/bcrypt) ve Session (tokenHash + expiresAt) akışının tasarlanması

[ ] HttpOnly / Secure / SameSite cookie yönetimi, oturum yenileme/kapatma (login/logout) ve brute-force/rate-limit önlemlerinin belirlenmesi

[ ] /admin rotaları, Server Action'lar ve API route'ları için katmanlı yetkilendirme (guard) akışının tanımlanması

Faz 2 — Domain, Use-Case ve Prisma Repository Katmanı
[ ] Profile, Project, Post ve AdminUser entity/value-object kurallarının ve repository arayüzlerinin belirlenmesi

[ ] CRUD, taslak/yayın (DRAFT -> PUBLISHED), sıralama ve slug üretme use-case'lerinin planlanması

[ ] Prisma repository implementasyonları ve seed/migration akışının kurgulanması

Faz 3 — multipart/form-data Dosya Yükleme ve Disk Saklama
[ ] IFileStorage portu ve LocalDiskFileStorage adaptörünün tasarlanması

[ ] Dosya boyutu limiti, MIME/magic-byte doğrulaması, UUID/güvenli adlandırma ve path-traversal korumasının netleştirilmesi

[ ] Yüklenen görsellerin kalıcı disk/volume ve sunum (Nginx / static / route) kurgusunun belirlenmesi

Faz 4 — Public Portföy ve Admin Dashboard Arayüzleri
[ ] Public sayfalar (ana sayfa, projeler/case study, yazılar, hakkımda) ve önbellekleme/revalidate stratejisinin planlanması

[ ] Admin panel ekranları (giriş, profil, proje/yazı editörü, medya yükleme) ve form/validation akışlarının tasarlanması

Faz 5 — Tam Docker Stack ve VPS / Kendi Sunucu Geçişi
[ ] Çok aşamalı (multi-stage) Dockerfile ve üretim docker-compose.prod.yml (Next.js + PostgreSQL + Reverse Proxy + Persistent Volumes) kurgusu

[ ] TLS/HTTPS, güvenlik başlıkları, loglama, healthcheck ve otomatik PostgreSQL + upload backup stratejisinin netleştirilmesi