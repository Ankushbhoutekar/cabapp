# 🚗 CabApp — Zero API Keys Required

A complete, fully working cab booking app. **No API keys needed** — everything runs locally.

---

## 🚀 Run in 3 Steps

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Open in browser
# http://localhost:3000
```

That's it! No `.env` setup, no accounts, no configuration.

---

## 🔑 Demo Login

Click the quick login buttons on the sign-in page, or use:

| Role | Email | Password |
|------|-------|----------|
| 🧑 Rider | rider@demo.com | demo1234 |
| 🚗 Driver | driver@demo.com | demo1234 |

You can also register a new account — it saves locally in your browser.

---

## 📱 Pages & Features

| Page | URL | What You Can Do |
|------|-----|----------------|
| Landing | `/` | Marketing page |
| Sign In | `/auth/login` | Login with demo or custom account |
| Register | `/auth/register` | Create rider or driver account |
| Dashboard | `/dashboard` | Stats, quick book, recent rides |
| Book a Ride | `/booking` | Full 4-step booking with location autocomplete, ride type, fare estimate, promo code (RIDE10), live countdown ETA |
| Driver Mode | `/driver` | Toggle online, accept/decline requests, complete ride flow |
| Ride History | `/history` | Filter rides, rate drivers, download receipts |
| Payments | `/payment` | Add/remove cards, view transactions |
| Settings | `/settings` | Notifications, language, dark mode |
| Support | `/support` | FAQ, submit tickets |

---

## 🗺️ Map

The app uses a beautiful **mock map** — no Google Maps API key needed.
When you're ready to add real maps:
1. Get a key from https://console.cloud.google.com
2. Add `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_key` to a `.env.local` file
3. Replace `MockMap` component with the full `GoogleMap` component

---

## 🔄 To Add Real APIs Later

| Feature | Service | What to Do |
|---------|---------|-----------|
| Auth | Replace local auth with **Clerk** | Install `@clerk/nextjs`, wrap layout |
| Database | **Supabase** | Replace mock data with DB queries |
| Payments | **Stripe** | Add PaymentIntent API route |
| Maps | **Google Maps** | Add API key + swap MockMap |
| Real-time | **Socket.IO** | Use the included `server.js` |

---

## 🛠️ Tech Stack

- **Next.js 14** — framework
- **React 18** — UI
- **TypeScript** — type safety
- **Tailwind CSS** — styling
- **Lucide React** — icons
- **Zustand** — state (optional)
- **react-hot-toast** — notifications
- **Browser localStorage** — auth persistence

---

## 💡 Promo Code

Try **`RIDE10`** on the booking confirm step for a 10% discount!
