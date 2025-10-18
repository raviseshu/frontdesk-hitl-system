const API_BASE = `http://localhost:${process.env.PORT || 3000}/api`;

class APIClient {
  async request(endpoint, options={}) {
    const res = await fetch(API_BASE + endpoint, {
      headers: {'Content-Type':'application/json'},
      ...options
    });
    if (!res.ok) throw new Error(`API error ${res.status}`);
    return res.json();
  }
  getPending() { return this.request('/requests/pending'); }
  resolve(id, answer, sup='sup1') {
    return this.request(`/requests/${id}/resolve`, {
      method:'POST',
      body: JSON.stringify({answer, supervisor_id:sup})
    });
  }
  getResolved() { return this.request('/requests?status=resolved'); }
  getKB() { return this.request('/knowledge'); }
}
const api = new APIClient();