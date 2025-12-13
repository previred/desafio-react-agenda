import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { UsersProvider, useUsersContext } from '../UsersContext';
import * as usersApi from '../../services/users';

vi.mock('../../services/users');

function TestComponent() {
  const { state, reload } = useUsersContext();
  return (
    <div>
      <div data-testid="loading">{String(state.loading)}</div>
      <div data-testid="total">{state.total}</div>
      <button onClick={() => reload()}>Reload</button>
    </div>
  );
}

describe('UsersContext', () => {
  it('loads users on init and shows data', async () => {
    // @ts-ignore
    usersApi.getUsers.mockResolvedValue({
      data: [{ id: 1, name: 'abc', description: 'd', photo: 'p' }],
      total: 1,
    });

    render(
      <UsersProvider>
        <TestComponent />
      </UsersProvider>
    );

    await waitFor(() => expect(screen.getByTestId('total').textContent).toBe('1'));
  });
});
