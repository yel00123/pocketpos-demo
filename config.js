// POCKETPOS DEMO MODE (LocalStorage Sandbox for Client Trials)
const DEMO_SEED_PRODUCTS = [
  { id: "1", name: "Bottled Water 500ml", barcode: "4800016644801", category: "Beverages", price: 20.00, stock: 45 },
  { id: "2", name: "3-in-1 Coffee Twin Pack", barcode: "4800361390812", category: "Beverages", price: 15.00, stock: 80 },
  { id: "3", name: "Sardines in Tomato Sauce", barcode: "4800092110515", category: "Canned Goods", price: 26.00, stock: 30 },
  { id: "4", name: "Instant Pancit Canton", barcode: "4807770270017", category: "Noodles", price: 16.00, stock: 60 },
  { id: "5", name: "Bath Soap 90g", barcode: "4800888142108", category: "Personal Care", price: 38.00, stock: 4 }
];

function getDemoStore(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) {
      localStorage.setItem(key, JSON.stringify(fallback));
      return fallback;
    }
    return JSON.parse(raw);
  } catch (e) {
    return fallback;
  }
}

const PocketDB = {
  getSession() {
    try {
      return JSON.parse(sessionStorage.getItem("pocketpos_session"));
    } catch (e) {
      return null;
    }
  },

  setSession(session) {
    if (session) {
      sessionStorage.setItem("pocketpos_session", JSON.stringify(session));
    } else {
      sessionStorage.removeItem("pocketpos_session");
    }
  },

  async signIn(email, password) {
    if (!email || !password) throw new Error("Enter any demo email and password.");
    const session = { access_token: "demo-token", user: { email } };
    this.setSession(session);
    getDemoStore("pocketpos_demo_products", DEMO_SEED_PRODUCTS);
    getDemoStore("pocketpos_demo_sales", []);
    return session;
  },

  signOut() {
    this.setSession(null);
  },

  async query(table, method = "GET", { query = "", body = null } = {}) {
    if (table === "products") {
      let items = getDemoStore("pocketpos_demo_products", DEMO_SEED_PRODUCTS);

      if (method === "GET") {
        const barcodeMatch = query.match(/barcode=eq\.([^&]+)/);
        if (barcodeMatch) {
          const code = decodeURIComponent(barcodeMatch[1]);
          return items.filter(p => p.barcode === code);
        }
        const searchMatch = query.match(/name\.ilike\.%25([^%&]+)%25/);
        if (searchMatch) {
          const q = decodeURIComponent(searchMatch[1]).toLowerCase();
          return items.filter(p => p.name.toLowerCase().includes(q) || (p.barcode && p.barcode.includes(q)));
        }
        return items;
      }

      if (method === "POST" && Array.isArray(body)) {
        const newItem = { ...body[0], id: String(Date.now()) };
        items.unshift(newItem);
        localStorage.setItem("pocketpos_demo_products", JSON.stringify(items));
        return [newItem];
      }

      if (method === "PATCH") {
        const idMatch = query.match(/id=eq\.([^&]+)/);
        if (idMatch) {
          items = items.map(p => p.id === idMatch[1] ? { ...p, ...body } : p);
          localStorage.setItem("pocketpos_demo_products", JSON.stringify(items));
        }
        return items;
      }

      if (method === "DELETE") {
        const idMatch = query.match(/id=eq\.([^&]+)/);
        if (idMatch) {
          items = items.filter(p => p.id !== idMatch[1]);
          localStorage.setItem("pocketpos_demo_products", JSON.stringify(items));
        }
        return [];
      }
    }

    if (table === "sales") {
      let sales = getDemoStore("pocketpos_demo_sales", []);
      if (method === "GET") return sales;
      if (method === "POST" && Array.isArray(body)) {
        const newSale = { ...body[0], id: "SALE-" + Date.now(), created_at: new Date().toISOString() };
        sales.unshift(newSale);
        localStorage.setItem("pocketpos_demo_sales", JSON.stringify(sales));
        return [newSale];
      }
    }
    return [];
  }
};
