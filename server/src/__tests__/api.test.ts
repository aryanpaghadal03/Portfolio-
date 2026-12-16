import request from 'supertest';
import mongoose from 'mongoose';
import app from '../app.js';
import { seedDatabase } from '../utils/seed.js';
import { EmbeddedMongoServer } from '../utils/embeddedMongo.js';
import { ContactMessage } from '../models/ContactMessage.js';

let mongoServer: EmbeddedMongoServer;

beforeAll(async () => {
  process.env.NODE_ENV = 'test';
  mongoServer = new EmbeddedMongoServer({ dbName: 'portfolio_test' });
  const uri = await mongoServer.start();
  await mongoose.connect(uri);
  await seedDatabase();
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

describe('Portfolio MERN API', () => {
  it('GET /health returns ok and connected database', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
    expect(res.body.database).toBe('connected');
  });

  it('GET /api/resume downloads Aryan_Paghadal_Resume.pdf', async () => {
    const res = await request(app).get('/api/resume');
    expect(res.status).toBe(200);
    expect(res.headers['content-disposition']).toContain('Aryan_Paghadal_Resume.pdf');
    expect(res.headers['content-type']).toContain('application/pdf');
  });

  it('GET /api/profile returns seeded Aryan Paghadal profile', async () => {
    const res = await request(app).get('/api/profile');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.name).toBe('Aryan Paghadal');
    expect(res.body.data.email).toBe('aryanpaghadal3@gmail.com');
  });

  it('GET /api/projects returns seeded projects, featured filter, and single project', async () => {
    const allRes = await request(app).get('/api/projects');
    expect(allRes.status).toBe(200);
    expect(allRes.body.data.length).toBe(4);

    const featuredRes = await request(app).get('/api/projects/featured');
    expect(featuredRes.status).toBe(200);
    expect(featuredRes.body.data.length).toBeGreaterThanOrEqual(2);

    const mobileRes = await request(app).get('/api/projects?category=mobile');
    expect(mobileRes.status).toBe(200);
    expect(mobileRes.body.data.some((p: { title: string }) => p.title.includes('Flare'))).toBe(true);

    const firstId = allRes.body.data[0]._id;
    const singleRes = await request(app).get(`/api/projects/${firstId}`);
    expect(singleRes.status).toBe(200);
    expect(singleRes.body.data._id).toBe(firstId);
  });

  it('GET /api/skills returns seeded skills', async () => {
    const res = await request(app).get('/api/skills');
    expect(res.status).toBe(200);
    expect(res.body.data.length).toBe(27);
  });

  it('GET /api/experience returns seeded internship experience', async () => {
    const res = await request(app).get('/api/experience');
    expect(res.status).toBe(200);
    expect(res.body.data.some((e: { company: string }) => e.company.includes('IBM SkillsBuild'))).toBe(
      true
    );
  });

  it('POST /api/contact validates and persists contact messages in MongoDB', async () => {
    const invalidRes = await request(app).post('/api/contact').send({
      name: 'A',
      email: 'bad-email',
      subject: 'Hi',
      message: 'short',
    });
    expect(invalidRes.status).toBe(422);

    const validRes = await request(app).post('/api/contact').send({
      name: 'Recruiter',
      email: 'recruiter@company.com',
      subject: 'Full Stack Opportunity',
      message: 'Hi Aryan, we loved your MERN projects and would like to connect.',
    });
    expect(validRes.status).toBe(201);
    const createdId = validRes.body.data._id;

    const saved = await ContactMessage.findById(createdId);
    expect(saved).not.toBeNull();
    expect(saved?.email).toBe('recruiter@company.com');
  });
});
