export function demoAccounts() {
  return {
    client: {
      email: String(process.env.CLIENT_EMAIL || "pacienti@luminadental.example").trim().toLowerCase(),
      password: String(process.env.CLIENT_PASSWORD || "klient2026"),
    },
    admin: {
      email: String(process.env.ADMIN_EMAIL || "").trim().toLowerCase(),
      password: String(process.env.ADMIN_PASSWORD || ""),
      configured: !!(process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD),
    },
  };
}
