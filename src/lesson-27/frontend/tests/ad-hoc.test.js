// tests/ad-hoc.test.js
import { test, expect } from 'vitest';

test.skip('Computers can do math', () => {
    expect(5 + 7).toBe(12);
});

test.todo('Computers cannot do math involving some decimals', () => {
    // Arrange
    const first = 0.1, second = 0.2; // inputs
    const expected = 0.3;            // outputs
    // Act
    const actual = first + second;
    // Assert
    expect(actual).not.toBe(expected);
});
