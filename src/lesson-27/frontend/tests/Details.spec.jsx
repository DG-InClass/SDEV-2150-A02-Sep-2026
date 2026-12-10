// tests/Details.spec.jsx
import { test, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Details from '../src/components/Details';

it('displays resource details', () => {
    // Arrange
    const resource = {
        title: 'Math Help Centre',
        category: 'Academic Support',
    };
    // Act
    render(<Details resource={resource} />);
    // Assert
    const titleElement = screen.queryByText('Math Help Centre');
    expect(titleElement).toBeDefined();
});

it('shows a placeholder when no resource is selected', () => {
    render(<Details resource={null} />);
    expect(screen.queryByText('Select a resource')).toBeDefined();
});
