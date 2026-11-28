import "dotenv/config";
import { db } from "../src/prisma/db";
import { ScryptPasswordHasher } from "../src/infrastructure/security/ScryptPasswordHasher";

async function seed() {
  const hasher = new ScryptPasswordHasher();
  const adminEmail = (process.env.ADMIN_EMAIL ?? "admin@galipdogan.local").trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD ?? "AdminDegistir2026!";
  const adminName = process.env.ADMIN_NAME ?? "Galip Doğan";

  const existingAdmin = await db.orm.public.AdminUser.where({ email: adminEmail }).first();

  if (!existingAdmin) {
    const passwordHash = await hasher.hash(adminPassword);
    await db.orm.public.AdminUser.create({
      email: adminEmail,
      name: adminName,
      passwordHash,
    });
    console.log(`Admin kullanıcısı oluşturuldu: ${adminEmail}`);
  } else {
    console.log(`Admin kullanıcısı zaten mevcut: ${adminEmail}`);
  }

  const existingProfile = await db.orm.public.Profile.first();
  if (!existingProfile) {
    await db.orm.public.Profile.create({
      fullName: adminName,
      headline: "Yazılım Mimarisi, Next.js, PostgreSQL & DevOps",
      bio: "Clean Architecture ve SOLID ilkelerine bağlı web sistemleri, sürdürülebilir veri modelleri ve Linux/Docker sunucu altyapıları geliştiriyorum.",
      location: "İzmir, Türkiye",
    });
    console.log("Başlangıç profil kaydı oluşturuldu.");
  }

  const existingPost = await db.orm.public.Post.where({ slug: "ilk-mimari-yazi" }).first();
  if (!existingPost) {
    const now = new Date();
    await db.orm.public.Post.create({
      title: "Clean Architecture ve İzole PostgreSQL ile Portföy Altyapısı",
      slug: "ilk-mimari-yazi",
      excerpt: "Katmanlı mimari, oturum güvenliği ve Docker izolasyonu ile sürdürülebilir bir kişisel platform kurgusu.",
      content: "Bu yazı, ilk yayınlandığında publishedAt değerini sabitleyen ve arşivleme için archivedAt kullanan modelin başlangıç kaydıdır.",
      tags: ["nextjs", "postgresql", "architecture"],
      status: "PUBLISHED",
      publishedAt: now,
      archivedAt: null,
    });
    console.log("Başlangıç blog yazısı oluşturuldu.");
  }

  console.log("Seed işlemi tamamlandı.");
}

seed()
  .catch((err) => {
    console.error("Seed hatası:", err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await db.close();
  });