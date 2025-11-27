export const config = {
  storageMode: (import.meta.env.VITE_STORAGE_MODE || 'localStorage') as 'localStorage' | 'supabase',
  supabase: {
    url: import.meta.env.VITE_SUPABASE_URL || '',
    key: import.meta.env.VITE_SUPABASE_ANON_KEY || '',
  },
  adminPassword: 'admin123', // En production, utiliser des variables d'environnement
};