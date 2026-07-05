import { screen, waitFor } from '@testing-library/react';
import AdminRoute from '../components/AdminRoute';
import { renderWithProviders } from './testUtils';
import { useAuth } from '../hooks/useAuth';
import { getUserProfile } from '../services/userService';

jest.mock('../hooks/useAuth', () => ({
    useAuth: jest.fn(),
}));

jest.mock('../services/userService', () => ({
    getUserProfile: jest.fn(),
}));

const mockUseAuth = useAuth as jest.MockedFunction<typeof useAuth>;
const mockGetUserProfile = getUserProfile as jest.MockedFunction<typeof getUserProfile>;

describe('AdminRoute', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    test('redirects unauthenticated users to login', async () => {
        mockUseAuth.mockReturnValue({
            currentUser: null,
            loading: false,
        });

        renderWithProviders(
            <AdminRoute>
                <p>Admin Dashboard</p>
            </AdminRoute>
        );

        expect(await screen.findByText(/redirected to \/login/i)).toBeInTheDocument();
    });

    test('shows access denied message for logged-in non-admin users', async () => {
        mockUseAuth.mockReturnValue({
            currentUser: { uid: 'user-123' } as never,
            loading: false,
        });

        mockGetUserProfile.mockResolvedValue({
            uid: 'user-123',
            email: 'user@test.com',
            name: {
                firstName: 'Test',
                lastName: 'User',
            },
            shippingAddress: {
                address1: '123 Test St',
                city: 'Test City',
                state: 'CA',
                zip: '90001',
            },
            favorites: [],
            isAdmin: false,
            createdAt: new Date(),
        });

        renderWithProviders(
            <AdminRoute>
                <p>Admin Dashboard</p>
            </AdminRoute>
        );

        await waitFor(() => {
            expect(
                screen.getByText(/sorry, you don't have access to this page/i)
            ).toBeInTheDocument();
        });

        expect(screen.getByRole('link', { name: /return home/i })).toBeInTheDocument();
    });

    test('renders admin content for logged-in admin users', async () => {
        mockUseAuth.mockReturnValue({
            currentUser: { uid: 'admin-123' } as never,
            loading: false,
        });

        mockGetUserProfile.mockResolvedValue({
            uid: 'admin-123',
            email: 'admin@test.com',
            name: {
                firstName: 'Admin',
                lastName: 'User',
            },
            shippingAddress: {
                address1: '123 Admin St',
                city: 'Admin City',
                state: 'CA',
                zip: '90001',
            },
            favorites: [],
            isAdmin: true,
            createdAt: new Date(),
        });

        renderWithProviders(
            <AdminRoute>
                <p>Admin Dashboard</p>
            </AdminRoute>
        );

        expect(await screen.findByText(/admin dashboard/i)).toBeInTheDocument();
    });
});