# Katkıda Bulunma Rehberi

GYMBRO projesine katkıda bulunmak istediğiniz için teşekkürler! Bu rehber, projeye nasıl katkıda bulunabileceğinizi açıklar.

## 🚀 Başlangıç

### Gereksinimler

- Node.js (v16 veya üzeri)
- npm veya yarn
- Git
- Expo CLI (frontend için)
- MongoDB (backend için)

### Kurulum

1. Repository'yi fork edin
2. Yerel makinenize klonlayın:
   ```bash
   git clone https://github.com/kullaniciadi/gymbro.git
   cd gymbro
   ```

3. Frontend bağımlılıklarını yükleyin:
   ```bash
   npm install
   ```

4. Backend bağımlılıklarını yükleyin:
   ```bash
   cd backend
   npm install
   ```

5. Environment dosyalarını oluşturun:
   ```bash
   # Root dizinde
   cp .env.example .env
   
   # Backend dizinde
   cd backend
   cp .env.example .env
   ```

## 🛠️ Geliştirme

### Frontend (React Native + Expo)

```bash
# Geliştirme sunucusunu başlatın
npm start

# Android emülatörde çalıştırın
npm run android

# iOS simülatörde çalıştırın
npm run ios

# Web'de çalıştırın
npm run web
```

### Backend (Node.js + Express)

```bash
cd backend

# Geliştirme sunucusunu başlatın
npm run dev

# Production sunucusunu başlatın
npm start
```

## 📝 Kod Yazma Kuralları

### Genel Kurallar

- **Türkçe yorumlar**: Kod içindeki yorumları Türkçe yazın
- **Türkçe commit mesajları**: Commit mesajlarını Türkçe yazın
- **Temiz kod**: Okunabilir ve anlaşılır kod yazın
- **TypeScript**: TypeScript kullanın ve tip güvenliğini sağlayın

### Dosya Adlandırma

- **PascalCase**: React bileşenleri için (örn: `HomeScreen.tsx`)
- **camelCase**: Fonksiyonlar ve değişkenler için (örn: `getUserData`)
- **kebab-case**: CSS sınıfları için (örn: `user-profile`)

### Commit Mesajları

Commit mesajlarınızı şu formatta yazın:

```
feat: yeni özellik eklendi
fix: hata düzeltildi
docs: dokümantasyon güncellendi
style: kod formatı düzeltildi
refactor: kod yeniden düzenlendi
test: test eklendi
chore: yapılandırma değişikliği
```

## 🐛 Hata Bildirimi

### Hata Raporlama

1. GitHub Issues'da yeni bir issue oluşturun
2. Hata başlığını açıklayıcı yazın
3. Hata açıklamasını detaylı yazın
4. Adımları tekrarlayın
5. Beklenen ve gerçek davranışı belirtin
6. Ekran görüntüleri ekleyin (varsa)
7. Sistem bilgilerini paylaşın

### Özellik İsteği

1. GitHub Issues'da yeni bir issue oluşturun
2. "Feature Request" etiketi ekleyin
3. Özelliği detaylı açıklayın
4. Kullanım senaryolarını belirtin
5. Varsa tasarım önerilerini ekleyin

## 🔄 Pull Request Süreci

### PR Oluşturma

1. Yeni bir branch oluşturun:
   ```bash
   git checkout -b feature/yeni-ozellik
   ```

2. Değişikliklerinizi yapın ve commit edin:
   ```bash
   git add .
   git commit -m "feat: yeni özellik eklendi"
   ```

3. Branch'inizi push edin:
   ```bash
   git push origin feature/yeni-ozellik
   ```

4. GitHub'da Pull Request oluşturun

### PR İnceleme Kriterleri

- [ ] Kod kalitesi standartlarına uygun
- [ ] Testler geçiyor
- [ ] Dokümantasyon güncellendi
- [ ] Linting hataları yok
- [ ] TypeScript tip güvenliği sağlandı
- [ ] Responsive tasarım uyumlu
- [ ] Accessibility standartlarına uygun

## 🧪 Test Yazma

### Frontend Testleri

```bash
# Testleri çalıştırın
npm test

# Test coverage raporu
npm run test:coverage
```

### Backend Testleri

```bash
cd backend

# Testleri çalıştırın
npm test

# Test coverage raporu
npm run test:coverage
```

## 📚 Dokümantasyon

### Kod Dokümantasyonu

- Fonksiyonları JSDoc ile dokümante edin
- Karmaşık algoritmaları açıklayın
- API endpoint'lerini dokümante edin

### README Güncellemeleri

- Yeni özellikler için README'yi güncelleyin
- Kurulum talimatlarını güncelleyin
- API dokümantasyonunu güncelleyin

## 🎨 Tasarım Kuralları

### UI/UX Prensipleri

- **Tutarlılık**: Tüm ekranlarda tutarlı tasarım
- **Erişilebilirlik**: Accessibility standartlarına uygun
- **Responsive**: Farklı ekran boyutlarına uyumlu
- **Performans**: Hızlı yükleme süreleri

### Renk Paleti

- **Primary**: #FF6B35 (Turuncu)
- **Secondary**: #4ECDC4 (Turkuaz)
- **Background**: #1A1A1A (Koyu) / #FFFFFF (Açık)
- **Surface**: #2D2D2D (Koyu) / #F8F9FA (Açık)

## 🔒 Güvenlik

### Güvenlik Kuralları

- Hassas bilgileri kodda saklamayın
- Environment değişkenlerini kullanın
- Input validation yapın
- SQL injection'a karşı koruma sağlayın
- XSS saldırılarına karşı koruma sağlayın

### Güvenlik Açığı Bildirimi

Güvenlik açığı bulursanız:
1. Doğrudan maintainer'a email gönderin
2. Public issue oluşturmayın
3. Detaylı açıklama yapın
4. Reproduction adımlarını belirtin

## 📞 İletişim

- **GitHub Issues**: Genel sorular ve hata bildirimi
- **Discussions**: Topluluk tartışmaları
- **Email**: Güvenlik açıkları için

## 🙏 Teşekkürler

GYMBRO projesine katkıda bulunan herkese teşekkürler! Sizin katkılarınız projeyi daha iyi hale getiriyor.

---

**Not**: Bu rehber sürekli güncellenmektedir. Önerileriniz için issue açabilirsiniz. 