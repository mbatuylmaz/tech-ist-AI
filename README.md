# call.ai

Retell AI Voice Agent ile tarayıcı üzerinden sesli görüşme başlatan React ve Vite uygulaması.

## Yerel kurulum

1. Retell Dashboard’da **API Keys → Public Keys** bölümünde bir Public Key oluşturun. İzinli alan adlarına yerel test için `localhost`, yayın için sitenizin alan adını ekleyin. Bu kurulum, Google reCAPTCHA etkin olmayan bir Public Key kullanır.
2. Kullanmak istediğiniz Retell Voice Agent’ın ID’sini kopyalayın. Web sitesinde kullanmak istediğiniz agent sürümünü Retell Dashboard’dan yayınlayın.
3. Proje klasöründe bağımlılıkları kurun ve yerel ayar dosyasını oluşturun.

   ```bash
   npm ci
   cp .env.example .env.local
   ```

4. `.env.local` dosyasındaki `VITE_RETELL_PUBLIC_KEY` ve `VITE_RETELL_AGENT_ID` değerlerini kendi bilgilerinizle değiştirin. Vite, `VITE_` değişkenlerini tarayıcı paketine ekler. Bu dosyada yalnızca Public Key kullanın.
5. `npm run dev` ile uygulamayı açın. `http://localhost:5173` adresinde **Start** düğmesine basın ve mikrofon iznini verin. Desteklenen tarayıcı ortamı HTTPS veya localhost’tur.

## Vercel’de yayınlama

GitHub deposunu Vercel’e Vite projesi olarak bağlayın. **Settings → Environment Variables** bölümünde Production için `VITE_RETELL_PUBLIC_KEY` ve `VITE_RETELL_AGENT_ID` değerlerini ekleyin. Eski `VITE_RETELL_API_KEY` değişkenini kaldırın ve Retell Dashboard’dan daha önce yayımlanan gizli API anahtarını iptal edin.

Ortam değişkenlerini kaydettikten sonra yeni bir deployment başlatın. Vite, bu değerleri derleme sırasında okur. Preview dağıtımlarında görüşme yapacaksanız o ortama da değişkenleri ekleyin ve ilgili preview alan adını Public Key’de izinli alanlara alın.

Üretim derlemesini yerelde doğrulamak için `npm run build` çalıştırın.

[Retell tarayıcı araması kılavuzu](https://docs.retellai.com/deploy/web-call) · [Public Key ayarları](https://docs.retellai.com/accounts/public-keys)
