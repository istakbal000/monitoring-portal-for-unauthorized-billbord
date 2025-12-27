const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../server');
const PermittedBillboard = require('../models/PermittedBillboard');

// Test data
const testBillboard = {
  permitId: "TEST-001",
  owner: "Test Advertisers",
  location: {
    type: "Point",
    coordinates: [77.1025, 28.7041],
    address: "Test Location, New Delhi"
  },
  validFrom: new Date("2023-01-01").toISOString(),
  validUntil: new Date("2024-12-31").toISOString(),
  isActive: true
};

// Admin token (you'll need to replace this with a valid token)
const ADMIN_TOKEN = "user_1755671061455_myq5ox2ou";

describe('Billboard API Tests', () => {
  beforeAll(async () => {
    // Connect to test database
    await mongoose.connect(process.env.MONGO_URI_TEST, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
  });

  afterAll(async () => {
    // Clean up database
    await PermittedBillboard.deleteMany({});
    await mongoose.connection.close();
  });

  describe('POST /api/permitted-billboards', () => {
    it('should create a new permitted billboard', async () => {
      const res = await request(app)
        .post('/api/permitted-billboards')
        .set('Authorization', `Bearer ${ADMIN_TOKEN}`)
        .send(testBillboard);
      
      expect(res.statusCode).toEqual(201);
      expect(res.body).toHaveProperty('permitId', testBillboard.permitId);
    });

    it('should not allow duplicate permit IDs', async () => {
      const res = await request(app)
        .post('/api/permitted-billboards')
        .set('Authorization', `Bearer ${ADMIN_TOKEN}`)
        .send(testBillboard);
      
      expect(res.statusCode).toEqual(400);
    });
  });

  describe('GET /api/permitted-billboards', () => {
    it('should get all permitted billboards', async () => {
      const res = await request(app)
        .get('/api/permitted-billboards')
        .set('Authorization', `Bearer ${ADMIN_TOKEN}`);
      
      expect(res.statusCode).toEqual(200);
      expect(Array.isArray(res.body)).toBeTruthy();
      expect(res.body.length).toBeGreaterThan(0);
    });
  });

  describe('GET /api/permitted-billboards/:id', () => {
    let billboardId;

    beforeAll(async () => {
      // Create a test billboard to get ID
      const billboard = new PermittedBillboard(testBillboard);
      const saved = await billboard.save();
      billboardId = saved._id;
    });

    it('should get a single billboard by ID', async () => {
      const res = await request(app)
        .get(`/api/permitted-billboards/${billboardId}`)
        .set('Authorization', `Bearer ${ADMIN_TOKEN}`);
      
      expect(res.statusCode).toEqual(200);
      expect(res.body).toHaveProperty('_id', billboardId.toString());
    });
  });

  describe('PUT /api/permitted-billboards/:id', () => {
    let billboardId;

    beforeAll(async () => {
      // Create a test billboard to update
      const billboard = new PermittedBillboard(testBillboard);
      const saved = await billboard.save();
      billboardId = saved._id;
    });

    it('should update a billboard', async () => {
      const updates = { isActive: false };
      const res = await request(app)
        .put(`/api/permitted-billboards/${billboardId}`)
        .set('Authorization', `Bearer ${ADMIN_TOKEN}`)
        .send(updates);
      
      expect(res.statusCode).toEqual(200);
      expect(res.body).toHaveProperty('isActive', false);
    });
  });

  describe('DELETE /api/permitted-billboards/:id', () => {
    let billboardId;

    beforeEach(async () => {
      // Create a test billboard to delete
      const billboard = new PermittedBillboard(testBillboard);
      const saved = await billboard.save();
      billboardId = saved._id;
    });

    it('should delete a billboard', async () => {
      const res = await request(app)
        .delete(`/api/permitted-billboards/${billboardId}`)
        .set('Authorization', `Bearer ${ADMIN_TOKEN}`);
      
      expect(res.statusCode).toEqual(200);
      expect(res.body).toHaveProperty('message', 'Permitted billboard removed');
    });
  });
});
