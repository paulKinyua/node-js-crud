const request = require('supertest');
const app = require('../src/app');

describe('User API Endpoints', () => {
  
  test('GET /api/users - should return all users', async () => {
    const response = await request(app).get('/api/users');
    expect(response.statusCode).toBe(200);
    expect(response.body.success).toBe(true);
    expect(Array.isArray(response.body.data)).toBe(true);
  });

  test('POST /api/users - should create a new user', async () => {
    const newUser = {
      name: 'John Doe',
      email: 'john@example.com'
    };
    
    const response = await request(app)
      .post('/api/users')
      .send(newUser);
    
    expect(response.statusCode).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.data).toHaveProperty('id');
  });

  test('POST /api/users - should fail without required fields', async () => {
    const response = await request(app)
      .post('/api/users')
      .send({ name: 'John' }); // missing email
    
    expect(response.statusCode).toBe(400);
    expect(response.body.success).toBe(false);
  });

  test('GET /api/users/:id - should return a specific user', async () => {
    const response = await request(app).get('/api/users/1');
    expect([200, 404]).toContain(response.statusCode);
  });

  test('PUT /api/users/:id - should update a user', async () => {
    const updatedUser = {
      name: 'Jane Doe',
      email: 'jane@example.com'
    };
    
    const response = await request(app)
      .put('/api/users/1')
      .send(updatedUser);
    
    expect([200, 404]).toContain(response.statusCode);
  });

  test('DELETE /api/users/:id - should delete a user', async () => {
    const response = await request(app).delete('/api/users/999');
    expect([200, 404]).toContain(response.statusCode);
  });
});