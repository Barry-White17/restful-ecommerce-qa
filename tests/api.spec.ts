import { test, expect } from '@playwright/test';

test.describe('RESTful E-Commerce API', () => {

  test('TC-HEALTH-01: API health check', async ({ request }) => {
    const response = await request.get('/health');

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.status).toBe('UP and Running');
    expect(body).toHaveProperty('uptime');
    expect(body).toHaveProperty('timestamp');
  });

  test('TC-AUTH-01: Authenticate with valid credentials', async ({ request }) => {
    const response = await request.post('/auth', {
      data: {
        username: process.env.AUTH_USERNAME,
        password: process.env.AUTH_PASSWORD
      }
    });

    expect(response.status()).toBe(201);

    const body = await response.json();

    expect(body).toHaveProperty('token');
    expect(typeof body.token).toBe('string');
    expect(body.token.length).toBeGreaterThan(0);
  });

test('TC-ORD-01: Create a valid order', async ({ request }) => {
  const order = {
    user_id: 'QA-USER-001',
    product_id: 'QA-PROD-001',
    product_name: 'QA Test Product',
    product_amount: 100,
    qty: 2,
    tax_amt: 20,
    total_amt: 220
  };

  const response = await request.post('/addOrder', {
    data: [order]
  });

  expect(response.status()).toBe(201);

  const body = await response.json();
  // expect(body.orders).toHaveLength(2);
  // expect(body.orders[0]).toMatchObject(order);
  expect(body.orders[0]).toHaveProperty('id');
});

test('TC-ORD-02: Reject an invalid order payload', async ({ request }) => {
  const response = await request.post('/addOrder', {
    data: [{ user_id: 'QA-USER-001' }]
  });

  expect(response.status()).toBe(400);
});

test('TC-ORD-03: Retrieve all orders', async ({ request }) => {
  const response = await request.get('/getAllOrders');

  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(Array.isArray(body.orders)).toBe(true);
});

test('TC-ORD-04: Retrieve an order by user ID', async ({ request }) => {
  const response = await request.get('/getOrder', {
    params: { user_id: 'QA-USER-001' }
  });

  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body.orders.length).toBeGreaterThan(0);
});

test('TC-ORD-06: Update an order with valid JWT', async ({ request }) => {
  const auth = await request.post('/auth', {
    data: {
      username: process.env.AUTH_USERNAME,
      password: process.env.AUTH_PASSWORD
    }
  });

  const { token } = await auth.json();

  const search = await request.get('/getOrder', {
    params: { user_id: 'QA-USER-001' }
  });

  const { orders } = await search.json();
  const orderId = orders[0].id;

  const response = await request.put(`/updateOrder/${orderId}`, {
    headers: { Authorization: `Bearer ${token}` },
    data: {
      ...orders[0],
      qty: 3,
      total_amt: 330
    }
  });

  expect(response.status()).toBe(200);
});

test('TC-ORD-07: Reject order update without JWT', async ({ request }) => {
  const response = await request.put('/updateOrder/1', {
    data: {}
  });

  expect([400, 403]).toContain(response.status());
});

test('TC-ORD-08: Partially update an order', async ({ request }) => {
  const auth = await request.post('/auth', {
    data: {
      username: process.env.AUTH_USERNAME,
      password: process.env.AUTH_PASSWORD
    }
  });

  const { token } = await auth.json();

  const search = await request.get('/getOrder', {
    params: { user_id: 'QA-USER-001' }
  });

  const { orders } = await search.json();
  const orderId = orders[0].id;

  const response = await request.patch(
    `/partialUpdateOrder/${orderId}`,
    {
      headers: { Authorization: `Bearer ${token}` },
      data: { qty: 4 }
    }
  );

  expect(response.status()).toBe(200);
});

test('TC-ORD-09: Reject empty partial update', async ({ request }) => {
  const auth = await request.post('/auth', {
    data: {
      username: process.env.AUTH_USERNAME,
      password: process.env.AUTH_PASSWORD
    }
  });

  const { token } = await auth.json();

  const response = await request.patch('/partialUpdateOrder/1', {
    headers: { Authorization: `Bearer ${token}` },
    data: {}
  });

  expect(response.status()).toBe(400);
});

test('TC-ORD-10: Delete an existing order', async ({ request }) => {
  const auth = await request.post('/auth', {
    data: {
      username: process.env.AUTH_USERNAME,
      password: process.env.AUTH_PASSWORD
    }
  });

  const { token } = await auth.json();

  const create = await request.post('/addOrder', {
    data: [{
      user_id: 'QA-DELETE-001',
      product_id: 'QA-DELETE-PROD',
      product_name: 'Deletion Test Product',
      product_amount: 50,
      qty: 1,
      tax_amt: 5,
      total_amt: 55
    }]
  });

  expect(create.status()).toBe(201);

  const { orders } = await create.json();
  const orderId = orders[0].id;

  const response = await request.delete(`/deleteOrder/${orderId}`, {
    headers: { Authorization: `Bearer ${token}` }
  });

  expect(response.status()).toBe(204);
});

test('TC-ORD-11: Delete all orders', async ({ request }) => {
  const auth = await request.post('/auth', {
    data: {
      username: process.env.AUTH_USERNAME,
      password: process.env.AUTH_PASSWORD
    }
  });

  const { token } = await auth.json();

  const response = await request.delete('/deleteAllOrders', {
    headers: { Authorization: `Bearer ${token}` }
  });

  expect([204, 404]).toContain(response.status());
});

test('TC-UPLOAD-01: Upload supported image with JWT', async ({ request }) => {
  const auth = await request.post('/auth', {
    data: {
      username: process.env.AUTH_USERNAME,
      password: process.env.AUTH_PASSWORD
    }
  });

  const { token } = await auth.json();

  const response = await request.post('/imageUpload', {
    headers: { Authorization: `Bearer ${token}` },
    multipart: {
      image: {
        name: 'test-image.png',
        mimeType: 'image/png',
        buffer: Buffer.from(
          'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jXioAAAAASUVORK5CYII=',
          'base64'
        )
      }
    }
  });

  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body.message).toBe('File uploaded successfully!');
  expect(body.file).toHaveProperty('originalName');
});

test('TC-UPLOAD-02: Reject unsupported file format', async ({ request }) => {
  const auth = await request.post('/auth', {
    data: {
      username: process.env.AUTH_USERNAME,
      password: process.env.AUTH_PASSWORD
    }
  });

  const { token } = await auth.json();

  const response = await request.post('/imageUpload', {
    headers: { Authorization: `Bearer ${token}` },
    multipart: {
      image: {
        name: 'test.txt',
        mimeType: 'text/plain',
        buffer: Buffer.from('not an image')
      }
    }
  });

  expect(response.status()).toBe(400);
});

test('TC-UPLOAD-04: Reject upload without authentication', async ({ request }) => {
  const response = await request.post('/imageUpload', {
    multipart: {
      image: {
        name: 'test.png',
        mimeType: 'image/png',
        buffer: Buffer.from('test')
      }
    }
  });

  expect([401, 403]).toContain(response.status());
});

test('TC-UPLOAD-03: Reject image exceeding 5MB', async ({ request }) => {
  const auth = await request.post('/auth', {
    data: {
      username: process.env.AUTH_USERNAME,
      password: process.env.AUTH_PASSWORD
    }
  });

  const { token } = await auth.json();

  const oversizedImage = Buffer.alloc(5 * 1024 * 1024 + 1);

  const response = await request.post('/imageUpload', {
    headers: { Authorization: `Bearer ${token}` },
    multipart: {
      image: {
        name: 'oversized.png',
        mimeType: 'image/png',
        buffer: oversizedImage
      }
    }
  });

  expect(response.status()).toBe(400);
});

});