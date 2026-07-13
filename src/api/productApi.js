const BASE_URL = 'https://dummyjson.com';

export async function fetchProducts({ search = '', category = '' } = {}) {
  let url = `${BASE_URL}/products?limit=30`;

  if (category) {
    url = `${BASE_URL}/products/category/${encodeURIComponent(category)}`;
  } else if (search.trim()) {
    url = `${BASE_URL}/products/search?q=${encodeURIComponent(search.trim())}`;
  }

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Gagal memuat produk (status ${res.status})`);
  }
  const data = await res.json();
  return data.products || [];
}

export async function fetchCategories() {
  const res = await fetch(`${BASE_URL}/products/categories`);
  if (!res.ok) {
    throw new Error('Gagal memuat kategori');
  }
  const data = await res.json();
  // DummyJSON returns array of { slug, name, url }
  return data.map((c) => (typeof c === 'string' ? c : c.slug));
}

export async function fetchProductById(id) {
  const res = await fetch(`${BASE_URL}/products/${id}`);
  if (!res.ok) {
    throw new Error('Gagal memuat detail produk');
  }
  return res.json();
}
