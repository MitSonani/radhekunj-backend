import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: false,
    environment: 'node',
    env: {
      NODE_ENV: 'test',
      DATABASE_URL: 'postgresql://ecommerce_user:ecomerce@localhost:5433/ecommerce_test',
      CORS_ORIGIN: 'http://localhost:3001',
      JWT_SECRET: 'test-jwt-secret',
      AWS_REGION: 'ap-south-1',
      AWS_ACCESS_KEY_ID: 'test-access-key',
      AWS_SECRET_ACCESS_KEY: 'test-secret-key',
      AWS_S3_BUCKET: 'test-category-images',
      RAZORPAY_KEY_ID: 'rzp_test_mock_id',
      RAZORPAY_KEY_SECRET: 'rzp_test_mock_secret',
      RAZORPAY_WEBHOOK_SECRET: 'rzp_webhook_secret',
    },
    setupFiles: ['./vitest.setup.ts'],
    include: ['src/**/*.test.ts'],
    fileParallelism: false,
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
    },
  },
});
