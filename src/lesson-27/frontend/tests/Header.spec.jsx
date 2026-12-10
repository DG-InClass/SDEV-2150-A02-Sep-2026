// tests/Header.spec.jsx
import { MemoryRouter } from 'react-router';
import { test, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Header from '../src/components/Header';
import  { renderWithProviders } from './vitest-helpers';

test('renders the application title', () => {
    // Arrange
    renderWithProviders(
        <MemoryRouter>
            <Header />
        </MemoryRouter>
    );
    // Act
    const title = screen.queryByText("NAIT Resource Directory");
    // Assert
    expect(title).toBeDefined();
});
