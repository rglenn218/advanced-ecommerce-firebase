import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ProductCard from '../components/ProductCard';
import Cart from '../pages/Cart';
import { mockProduct, renderWithProviders } from './testUtils';

describe('Cart integration', () => {
    test('updates cart when a product is added from ProductCard', async () => {
        const user = userEvent.setup();

        renderWithProviders(
            <>
                <ProductCard product={mockProduct} />
                <Cart />
            </>
        );

        expect(screen.getByText(/your cart is empty/i)).toBeInTheDocument();

        await user.click(screen.getByRole('button', {name: /add to cart/i}));

        expect(screen.queryByText(/your cart is empty/i)).not.toBeInTheDocument();
        expect(screen.getByText(/order summary/i)).toBeInTheDocument();
        expect(screen.getByText(/subtotal/i)).toBeInTheDocument();
        expect(screen.getByRole('link', { name: /proceed to checkout/i})).toBeInTheDocument();
    });
});