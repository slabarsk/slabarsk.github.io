# Sıla Barışık

## İletişim formunu yayınlama

GitHub Pages ön yüzü sunar. E-postayı Cloudflare Worker üzerinden Resend gönderir.

1. Worker dizininde `npx wrangler login` ile kişisel Cloudflare hesabınıza bağlanın ve `CLOUDFLARE_ACCOUNT_ID` ortam değişkenini bu hesabın kimliğine ayarlayın.
2. `npx wrangler secret put RESEND_API_KEY` ile gönderim anahtarını kaydedin. Gönderici adresi Worker yapılandırmasındaki `CONTACT_FROM` değeridir.
3. `npx wrangler deploy` ile Worker'ı yayınlayın.
4. Ana sayfadaki formun `action` değerini yayınlanan Worker adresinin sonuna `/api/contact` ekleyerek güncelleyin. Aynı dosyadaki `connect-src` listesine Worker'ın HTTPS origin'ini ekleyip siteyi yayınlayın.
