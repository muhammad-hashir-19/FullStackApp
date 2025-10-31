
const request = require('supertest');
const express = require('express');

const app = express();
app.get('/api', (req, res) => res.status(200).send('Backend API running!'));

describe('GET /api', () => {
  it('should return 200 OK', async () => {
    const res = await request(app).get('/api');
    expect(res.statusCode).toEqual(200);
    expect(res.text).toEqual('Backend API running!');
  });

  it('should fail for unknown routes', async () => {
    const res = await request(app).get('/unknown');
    expect(res.statusCode).toEqual(404);
  });
});
