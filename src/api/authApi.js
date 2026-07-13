const BASE_URL = 'https://dummyjson.com';

export async function loginUser(username, password) {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password, expiresInMins: 60 }),
  });

  if (!res.ok) {
    throw new Error('Username atau password salah');
  }
  return res.json();
}

export async function registerUser({ name, email, password }) {
  // DummyJSON tidak benar-benar menyimpan user baru secara permanen,
  // endpoint /users/add hanya mensimulasikan proses pembuatan akun.
  const res = await fetch(`${BASE_URL}/users/add`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      firstName: name,
      email,
      password,
      username: email.split('@')[0],
    }),
  });

  if (!res.ok) {
    throw new Error('Gagal mendaftarkan akun');
  }
  return res.json();
}
