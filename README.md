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

GitHub deposunu Vercel’e Vite projesi olarak bağlayın. Canlı sitenin Public Key ve Voice Agent ID değerleri `.env.production` dosyasında bulunur. Retell’de izinli alan adı `tech-ist-ai.vercel.app` olarak ayarlanmıştır. Başka bir ortamda farklı değerler kullanmak için Vercel **Settings → Environment Variables** bölümünde `VITE_RETELL_PUBLIC_KEY` ve `VITE_RETELL_AGENT_ID` değişkenlerini ayarlayıp yeni bir deployment başlatın. Preview dağıtımlarında görüşme yapacaksanız ilgili preview alan adını Public Key’de izinli alanlara alın.

Eski `VITE_RETELL_API_KEY` değişkenini Vercel ayarlarından kaldırın ve daha önce yayımlanan gizli API anahtarını Retell Dashboard’dan iptal edin.

Üretim derlemesini yerelde doğrulamak için `npm run build` çalıştırın.

[Retell tarayıcı araması kılavuzu](https://docs.retellai.com/deploy/web-call) · [Public Key ayarları](https://docs.retellai.com/accounts/public-keys)
