export const qk = {
  products: (p?: { q?: string; page?: number }) => ["products", p] as const,
};
