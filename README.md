# Bit Collector 🚀

Bit Collector, nadir Pokémon kartları, Magic The Gathering ürünleri ve kapalı kutu (sealed) koleksiyon ürünleri için tasarlanmış **premium bir açık artırma ve pazar yeri (marketplace)** platformudur.

## 🌟 Özellikler
- **Premium Kullanıcı Deneyimi:** Fintech sınıfı, modern ve temiz bir e-ticaret arayüzü.
- **Canlı Müzayedeler:** Nadir kartlar için gerçek zamanlı teklif verme simülasyonu.
- **Dijital Klasör (Binder):** Kullanıcıların kendi koleksiyonlarını dijital olarak saklayıp sergileyebileceği yönetim paneli.
- **Gelişmiş Checkout Akışı:** Tek sayfalık modern ödeme arayüzü, SMS onaylı referans sistemi ve cüzdan (bakiye) yönetimi.
- **Güvenli Pazar Yeri:** Doğrulanmış satıcılar, derecelendirilmiş (PSA/BGS/CGC) kartlar.

## 🛠️ Teknolojiler
- **Framework:** [Next.js 14+] (App Router & Turbopack)
- **Styling:** Tailwind CSS (Custom Design System)
- **Icons:** Lucide React
- **Animations:** Framer Motion
- **State Management:** React Context API
- **Toasts/Notifications:** Sonner

## 🚀 Kurulum (Local Development)

Projenin yerel bilgisayarınızda çalıştırılması için aşağıdaki adımları izleyin:

```bash
# 1. Repoyu klonlayın
git clone https://github.com/yourusername/bit-collector.git

# 2. Proje dizinine girin
cd bit-collector

# 3. Bağımlılıkları yükleyin
npm install

# 4. Geliştirme sunucusunu başlatın
npm run dev
```

Sunucu başladığında tarayıcınızdan `http://localhost:3000` adresine giderek projeyi görüntüleyebilirsiniz.

## 📦 Dağıtım (Deployment)
Bu proje **Vercel** üzerinde barındırılmak üzere optimize edilmiştir.
- GitHub reponuzu Vercel'e bağlayın.
- Framework Preset olarak `Next.js` seçin.
- Çevre değişkenlerini (Environment Variables) `.env.example` dosyasındaki gibi yapılandırın (Şu an için zorunlu değişken bulunmamaktadır).
- Deploy butonuna tıklayın.

## 📝 Çevre Değişkenleri
Projede yer alan örnek çevre değişkenleri yapısı için `.env.example` dosyasını inceleyebilirsiniz.

---
*Tasarlanmış ve Geliştirilmiştir. Tüm hakları saklıdır.*
