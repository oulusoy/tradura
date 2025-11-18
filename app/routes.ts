// ============================================
// app/routes.ts - Route Configuration
// ============================================
import { type RouteConfig, route, layout, index } from '@react-router/dev/routes';

export default [
    // Public Routes
    route('login', './routes/login.tsx'),
    route('logout', './routes/logout.tsx'),
    route('unauthorized', './routes/unauthorized.tsx'),

    // Protected Routes mit Layout
    layout('./routes/_app.tsx', [
        index('./routes/order.tsx'),
        route('lager', './routes/lager.tsx'),
        route('customer', './routes/customer.tsx'),
        route('product', './routes/product.tsx'),

        route('personal', './routes/staff.tsx', [
            route('create', './routes/action/staff.create.tsx')
        ]),
    ])
] satisfies RouteConfig;