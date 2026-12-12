# PocketPOS — Mobile POS & Inventory System

## Quick Setup (5 Minutes)

1. **Database:** Create a free project on [Supabase](https://supabase.com), open **SQL Editor**, paste the code from `database.sql`, and click **Run**.
2. **Staff Account:** Go to **Authentication -> Users -> Add user** and create an email & password for your cashier login.
3. **Connect Keys:** Go to **Project Settings -> API**, copy your **Project URL** and **anon public key**, and paste them into `config.js`.
4. **Go Live:** Upload this folder to any free HTTPS host (**Vercel**, **Netlify**, or **GitHub Pages**). *(HTTPS is required for the camera barcode scanner.)*
