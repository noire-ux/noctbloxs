CLUBKIT SCRIPT EDITOR (Vercel + Roblox Open Cloud)

1. Creator Hub > Credentials > Create API Key
   - API system: "universe-place-instances" (Instance read + write), pilih game kamu.
2. Roblox Studio: aktifkan Team Create untuk game itu (Home > Team Create).
3. Upload folder ini ke Vercel (GitHub / vercel CLI), lalu isi Environment Variables:
   ROBLOX_API_KEY   = API key dari langkah 1
   UNIVERSE_ID      = Universe ID game (Creator Hub > Creations > menu game)
   PLACE_ID         = Start Place ID game
   ADMIN_PASSWORD   = password bebas untuk login web
4. Buka website, login, pilih service (mis. ServerScriptService), edit script, Simpan.

Catatan: script yang sedang terbuka di Studio tidak bisa diubah; hanya Script/LocalScript/ModuleScript
(+ Folder baru); maks 200.000 byte per script; API masih beta. API key hanya ada di server (env Vercel).
