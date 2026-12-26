
const API_URL = 'http://localhost:5000';

export async function getDonations() {
  const response = await fetch(`${API_URL}/api/donations`);
  if (!response.ok) throw new Error('Unable to fetch donations');
  return response.json();
}

export async function addDonation(donation) {
  const response = await fetch(`${API_URL}/api/donations`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(donation),
  });

  if (!response.ok) throw new Error('Unable to add donation');
  return response.json();
}

export async function updateDonation(id, status) {
  const response = await fetch(`${API_URL}/api/donations/${id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ status }),
  });

  if (!response.ok) throw new Error('Unable to update donation');
  return response.json();
}
