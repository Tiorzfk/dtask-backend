import { loginUser } from '../../src/services/userService.js';
import { ApiError } from '../../src/utils/ApiError.js';

describe('UserService', () => {
  test('should return mock token for valid credentials', async () => {
    const token = await loginUser({ username: 'admin', password: '123456' });
    expect(token).toBe('mock-token-123');
  });

  test('should throw ApiError for invalid credentials', async () => {
    await expect(loginUser({ username: 'wrong', password: 'pass' }))
      .rejects
      .toThrow(ApiError);
  });
});
