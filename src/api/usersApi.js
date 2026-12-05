const BASE_URL = 'https://jsonplaceholder.typicode.com';

async function fetchJSON(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }
  return response.json();
}

export async function getUsers() {
  return fetchJSON(`${BASE_URL}/users`);
}

export async function getUser(id) {
  if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
    throw new Error('Invalid user ID');
  }
  return fetchJSON(`${BASE_URL}/users/${encodeURIComponent(id)}`);
}
