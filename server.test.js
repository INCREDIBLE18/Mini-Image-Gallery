const request = require('supertest');
const { app, server } = require('./server');

describe('Image Gallery API', () => {
  afterAll((done) => {
    server.close(done);
  });

  describe('POST /upload', () => {
    it('should upload a valid image', async () => {
      const response = await request(app)
        .post('/upload')
        .attach('image', Buffer.from('fake-image-data'), 'test.jpg')
        .set('Content-Type', 'multipart/form-data');

      expect(response.status).toBe(201);
      expect(response.body).toHaveProperty('id');
      expect(response.body).toHaveProperty('filename', 'test.jpg');
    });

    it('should reject upload without file', async () => {
      const response = await request(app)
        .post('/upload')
        .set('Content-Type', 'multipart/form-data');

      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('error');
    });

    it('should reject files larger than 3MB', async () => {
      const largeBuffer = Buffer.alloc(4 * 1024 * 1024);
      const response = await request(app)
        .post('/upload')
        .attach('image', largeBuffer, 'large.jpg')
        .set('Content-Type', 'multipart/form-data');

      expect(response.status).toBe(500);
    });
  });

  describe('GET /images', () => {
    it('should return list of images', async () => {
      const response = await request(app).get('/images');

      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
    });
  });

  describe('DELETE /images/:id', () => {
    it('should delete an existing image', async () => {
      const uploadResponse = await request(app)
        .post('/upload')
        .attach('image', Buffer.from('test-data'), 'delete-test.jpg');

      const imageId = uploadResponse.body.id;

      const deleteResponse = await request(app).delete(`/images/${imageId}`);
      expect(deleteResponse.status).toBe(200);
      expect(deleteResponse.body).toHaveProperty('message');
    });

    it('should return 404 for non-existent image', async () => {
      const response = await request(app).delete('/images/99999');
      expect(response.status).toBe(404);
    });
  });
});
