import React from 'react';
import { render, screen } from '@testing-library/react';
import { UsersProvider } from '../../context/UsersContext';
import UsersPage from '../UsersPage';

// Smoke test to ensure UsersPage renders
it('renders UsersPage with search and add button', () => {
  render(
    <UsersProvider>
      <UsersPage />
    </UsersProvider>
  );

  expect(screen.getByText('Agregar contacto')).toBeInTheDocument();
  expect(screen.getByPlaceholderText('Buscar contactos...')).toBeInTheDocument();
});
