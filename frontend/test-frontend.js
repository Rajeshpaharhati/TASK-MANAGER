const axios = require('axios');

(async () => {
  try {
    const api = axios.create({ baseURL: 'http://localhost:5000/api/v1' });

    const loginRes = await api.post('/auth/login', {
      email: 'test2@example.com',
      password: '123456'
    });

    console.log('login', loginRes.data);

    const token = loginRes.data.token;
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;

    const createRes = await api.post('/tasks', { title: 'from-frontend-test' });
    console.log('create', createRes.data);

    const tasksRes = await api.get('/tasks');
    console.log('tasks', tasksRes.data);
  } catch (e) {
    if (e.response) console.error('err', e.response.status, e.response.data);
    else console.error(e);
  }
})();
