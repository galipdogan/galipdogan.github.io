# SOLID + Clean Architecture Klasör ve Katman Şablonu

## Mimari Nedenler
- **Bağımlılık Tersine Çevirme (DIP):** `domain` ve `application` katmanları Next.js, Prisma veya disk/HTTP detaylarını bilmez; yalnızca kendi tanımladıkları arayüzlere (`repositories`, `ports`) bağımlıdır.
- **IFileStorage Soyutlaması:** Dosya saklama mantığı `LocalDiskFileStorage` arkasında soyutlanır; ileride S3 veya başka bir nesne deposuna geçişte iş kuralları değişmez.
- **Tek Admin + Session Hash Güvenliği:** Veritabanında ham session token yerine `tokenHash` tutulur ve cookie `HttpOnly` + `Secure` + `SameSite` olarak yapılandırılır.

## Klasör Yapısı

```text
src/
├── domain/
│   ├── entities/
│   │   ├── Profile.ts
│   │   ├── Project.ts
│   │   ├── Post.ts
│   │   └── AdminUser.ts
│   ├── value-objects/
│   │   ├── Slug.ts
│   │   └── PublishStatus.ts
│   └── repositories/
│       ├── IProfileRepository.ts
│       ├── IProjectRepository.ts
│       ├── IPostRepository.ts
│       └── IAuthRepository.ts
├── application/
│   ├── ports/
│   │   ├── IPasswordHasher.ts
│   │   ├── ISessionManager.ts
│   │   └── IFileStorage.ts
│   ├── use-cases/
│   │   ├── auth/
│   │   ├── profile/
│   │   ├── projects/
│   │   ├── posts/
│   │   └── media/
│   └── dtos/
├── infrastructure/
│   ├── db/
│   │   ├── prisma.ts
│   │   └── repositories/
│   ├── security/
│   │   ├── Argon2OrBcryptHasher.ts
│   │   └── CookieSessionManager.ts
│   ├── storage/
│   │   └── LocalDiskFileStorage.ts
│   └── config/
│       └── env.ts
├── presentation/
│   ├── components/
│   └── view-models/
└── app/
    ├── (public)/
    ├── admin/
    └── api/
        ├── health/route.ts
        ├── auth/login/route.ts
        ├── auth/logout/route.ts
        └── media/upload/route.ts
```
