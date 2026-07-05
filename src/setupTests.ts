import '@testing-library/jest-dom';
import React, { type AnchorHTMLAttributes, type ReactNode } from 'react';

type MockLinkProps = {
    to: string;
    children: ReactNode;
} & AnchorHTMLAttributes<HTMLAnchorElement>;

jest.mock('react-router-dom', () => ({
    Link: ({ to, children, ...props }: MockLinkProps ) =>
        React.createElement('a', { href: to, ...props }, children),

    Navigate: ({ to }: {to: string}) =>
        React.createElement('div', {}, `Redirected to ${to}`),
}));