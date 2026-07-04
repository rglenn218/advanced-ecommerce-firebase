import { render } from '@testing-library/react';
import { configureStore } from '@reduxjs/toolkit';
import { Provider } from 'react-redux';
import type { ReactElement, ReactNode } from 'react';
import cartReducer from '../features/cart/cartSlice';
import type { CartItem, Product } from '../types/Product';

export const mockProduct: Product = {
    id: 'perfect-left',
    name: 'Perfect Left',
    category: 'soaked',
    price: 34,
    description:
        'Sea salt, driftwood and white musk combine to invoke the kind of wave you dream about all summer.',
    notes: ['Sea Salt', 'Driftwood', 'White Musk'],
    image: '/images/products/perfect-left.png',
    graphic: '/images/graphics/perfect-left-graphic.png',
    burnTime: '55+ hours',
    weight: '12 oz',
};

type PreloadedState = {
    cart?: CartItem[];
};

export function renderWithProviders(
    ui: ReactElement,
    preloadedState: PreloadedState = {}
) {
    sessionStorage.clear();

    const store = configureStore({
        reducer: {
            cart: cartReducer,
        },
        preloadedState: {
            cart: preloadedState.cart ?? [],
        },
    });

    function Wrapper({ children }: { children: ReactNode }) {
        return <Provider store={store}>{children}</Provider>
    }

    return {
        store,
        ...render(ui, { wrapper: Wrapper })
    };
}