import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Cart from '../pages/Cart';
import { mockProduct, renderWithProviders } from './testUtils';

describe('Cart', () => {
    test('renders empty cart state', () => {
        renderWithProviders(<Cart />);

        expect(screen.getByText(/beach bummer/i)).toBeInTheDocument();
        expect(screen.getByText(/your cart is empty/i)).toBeInTheDocument();
        expect(screen.getByRole('link', { name: /shop now/i})).toBeInTheDocument();
    });

    test('updates quantity when increase button is clicked', async () => {
        const user = userEvent.setup();

        renderWithProviders(<Cart />, {
            cart: [
                {
                    ...mockProduct,
                    quantity: 1,
                },
            ],
        });

        await user.click(screen.getByRole('button', { name: /increase quantity/i }));

        expect(screen.getByDisplayValue('2')).toBeInTheDocument();
        expect(screen.getByText(/order summary/i)).toBeInTheDocument();
        expect(screen.getByText(/total items/i)).toBeInTheDocument();
    });
});