import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ProductCard from '../components/ProductCard';
import { mockProduct, renderWithProviders } from './testUtils';

describe('ProductCard', () => {
    test('renders product information', () => {
        renderWithProviders(<ProductCard product={mockProduct} />);

        expect(screen.getByText('Perfect Left')).toBeInTheDocument();
        expect(screen.getByText('$34.00')).toBeInTheDocument();
        expect(screen.getByText(/soaked/i)).toBeInTheDocument();
        expect(screen.getByText('Sea Salt')).toBeInTheDocument();
        expect(screen.getByText('Driftwood')).toBeInTheDocument();
        expect(screen.getByText('White Musk')).toBeInTheDocument();
        expect(screen.getByRole('link', { name: /view details/i })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /add to cart/i })).toBeInTheDocument();
    });

    test('shows quantity controls after product is added to cart', async () => {
        const user = userEvent.setup();

        renderWithProviders(<ProductCard product={mockProduct} />);

        await user.click(screen.getByRole('button', { name: /add to cart/i }));

        expect(screen.queryByRole('button', { name: /add to cart/i })).not.toBeInTheDocument();
        expect(screen.getByDisplayValue('1')).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /increase quantity/i })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /decrease quantity/i })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /remove from cart/i })).toBeInTheDocument();
    });
});