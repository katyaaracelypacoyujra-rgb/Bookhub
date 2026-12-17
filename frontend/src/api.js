const URL = import.meta.env.PROD ? '/api/libros' : 'http://localhost:4000/api/libros';

export async function api(ruta = '', method = 'GET', body) {
  const res = await fetch(URL + ruta, {
    method,
    headers: body && { 'Content-Type': 'application/json' },
    body: body && JSON.stringify(body),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error);
  return data;
}
