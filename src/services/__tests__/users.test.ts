import { describe, it, expect, vi } from 'vitest';
import api from '../api';
import { getUsers } from '../users';

vi.mock('../api', () => ({
  default: {
    get: vi.fn(),
  },
}));

describe('users service', () => {
  it('sends default sorting parameters (id desc) to server when fetching users', async () => {
    // Mock response structure from axios
    (api.get as any).mockResolvedValue({
      data: [
        { id: 1, name: 'A', description: '', photo: '' },
        { id: 2, name: 'B', description: '', photo: '' },
      ],
      headers: { 'x-total-count': '2' },
    });

    const res = await getUsers({ page: 2, limit: 5 });

    expect(api.get).toHaveBeenCalledTimes(1);
    const [url, config] = (api.get as any).mock.calls[0];
    expect(url).toBe('/users');
    expect(config.params._page).toBe(2);
    expect(config.params._limit).toBe(5);
    expect(config.params._sort).toBe('id');
    expect(config.params._order).toBe('desc');
    expect(res.total).toBe(2);
    expect(Array.isArray(res.data)).toBeTruthy();
  });
});
