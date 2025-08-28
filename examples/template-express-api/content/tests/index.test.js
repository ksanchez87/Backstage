const request = require('supertest');
const app = require('../src/index');

describe('${{ values.name }} API', () => {
  const BASE_PATH = '${{ values.basePath }}';

  describe('Health Check', () => {
    it('should return health status', async () => {
      const response = await request(app)
        .get(`${BASE_PATH}/health`)
        .expect(200);

      expect(response.body).toHaveProperty('status', 'OK');
      expect(response.body).toHaveProperty('service', '${{ values.name }}');
      expect(response.body).toHaveProperty('version', '${{ values.version }}');
    });
  });

  describe('Root Endpoint', () => {
    it('should return API information', async () => {
      const response = await request(app).get(`${BASE_PATH}/`).expect(200);

      expect(response.body).toHaveProperty('message');
      expect(response.body).toHaveProperty('version', '${{ values.version }}');
      expect(response.body).toHaveProperty('basePath', BASE_PATH);
      expect(response.body).toHaveProperty('endpoints');
    });
  });

  describe('Items API', () => {
    it('should return all items', async () => {
      const response = await request(app)
        .get(`${BASE_PATH}/api/items`)
        .expect(200);

      expect(response.body).toHaveProperty('items');
      expect(Array.isArray(response.body.items)).toBe(true);
      expect(response.body.items.length).toBeGreaterThan(0);
    });

    it('should return item by ID', async () => {
      const response = await request(app)
        .get(`${BASE_PATH}/api/items/1`)
        .expect(200);

      expect(response.body).toHaveProperty('id', 1);
      expect(response.body).toHaveProperty('name');
      expect(response.body).toHaveProperty('description');
    });

    it('should create new item', async () => {
      const newItem = {
        name: 'Test Item',
        description: 'Test Description',
        category: 'test',
      };

      const response = await request(app)
        .post(`${BASE_PATH}/api/items`)
        .send(newItem)
        .expect(201);

      expect(response.body).toHaveProperty('id');
      expect(response.body).toHaveProperty('name', newItem.name);
      expect(response.body).toHaveProperty('description', newItem.description);
      expect(response.body).toHaveProperty('createdAt');
    });

    it('should return 400 for missing required fields', async () => {
      const invalidItem = {
        name: 'Test Item',
        // Missing description
      };

      await request(app)
        .post(`${BASE_PATH}/api/items`)
        .send(invalidItem)
        .expect(400);
    });
  });

  describe('Error Handling', () => {
    it('should return 404 for non-existent endpoints', async () => {
      await request(app).get(`${BASE_PATH}/non-existent`).expect(404);
    });
  });
});
