// Tests for src/services/redisService.ts

// Create a mock Redis client object that the RedisClient.getInstance().getClient() will return
const mockClient: any = {
  get: jest.fn(),
  set: jest.fn(),
  setEx: jest.fn(),
  del: jest.fn(),
  expire: jest.fn(),
  exists: jest.fn(),
};

// Mock the RedisClient module so RedisService will use our mock client
jest.mock('../../database/redisClient', () => ({
  RedisClient: {
    getInstance: () => ({
      getClient: () => mockClient,
    }),
  },
}));

// Import the service after mocking so it picks up the mocked client
const { RedisService } = require('../redisService');

describe('RedisService', () => {
  let service: typeof RedisService.prototype;

  beforeEach(() => {
    jest.clearAllMocks();
    // Obtain singleton instance (will use mocked RedisClient)
    service = RedisService.getInstance();
  });

  test('get returns stored value', async () => {
    mockClient.get.mockResolvedValue('value');
    const res = await service.get('key');
    expect(mockClient.get).toHaveBeenCalledWith('key');
    expect(res).toBe('value');
  });

  test('get returns null on redis error', async () => {
    mockClient.get.mockRejectedValue(new Error('boom'));
    const res = await service.get('key');
    expect(res).toBeNull();
  });

  test('set without expiration calls set and returns true', async () => {
    mockClient.set.mockResolvedValue('OK');
    const ok = await service.set('k', 'v');
    expect(mockClient.set).toHaveBeenCalledWith('k', 'v');
    expect(ok).toBe(true);
  });

  test('set with expiration calls setEx and returns true', async () => {
    mockClient.setEx.mockResolvedValue('OK');
    const ok = await service.set('k', 'v', 60);
    expect(mockClient.setEx).toHaveBeenCalledWith('k', 60, 'v');
    expect(ok).toBe(true);
  });

  test('set returns false on error', async () => {
    mockClient.set.mockRejectedValue(new Error('fail'));
    const ok = await service.set('k', 'v');
    expect(ok).toBe(false);
  });

  test('delete returns true on success', async () => {
    mockClient.del.mockResolvedValue(1);
    const ok = await service.delete('k');
    expect(mockClient.del).toHaveBeenCalledWith('k');
    expect(ok).toBe(true);
  });

  test('delete returns false on error', async () => {
    mockClient.del.mockRejectedValue(new Error('err'));
    const ok = await service.delete('k');
    expect(ok).toBe(false);
  });

  test('expire returns true on success', async () => {
    mockClient.expire.mockResolvedValue(1);
    const ok = await service.expire('k', 30);
    expect(mockClient.expire).toHaveBeenCalledWith('k', 30);
    expect(ok).toBe(true);
  });

  test('expire returns false on error', async () => {
    mockClient.expire.mockRejectedValue(new Error('err'));
    const ok = await service.expire('k', 30);
    expect(ok).toBe(false);
  });

  test('exists returns true when redis exists returns 1', async () => {
    mockClient.exists.mockResolvedValue(1);
    const res = await service.exists('k');
    expect(mockClient.exists).toHaveBeenCalledWith('k');
    expect(res).toBe(true);
  });

  test('exists returns false when redis exists returns 0', async () => {
    mockClient.exists.mockResolvedValue(0);
    const res = await service.exists('k');
    expect(res).toBe(false);
  });

  test('exists returns false on error', async () => {
    mockClient.exists.mockRejectedValue(new Error('err'));
    const res = await service.exists('k');
    expect(res).toBe(false);
  });
});
