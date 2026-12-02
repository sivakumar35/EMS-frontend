export const API_BASE = import.meta.env.VITE_API_BASE_URL || '/api';

export const API_ENDPOINTS = {
  auth: {
    register: '/auth/register',
    login: '/auth/login',
    me: '/auth/me',
  },
  catalog: {
    categories: '/categories',
    services: '/services',
  },
  partners: {
    list: '/partners',
    apply: '/partners/apply',
    dashboard: '/partner/dashboard',
    availability: '/partner/availability',
    jobStatus: (id) => `/partner/jobs/${id}/status`,
  },
  bookings: {
    create: '/bookings',
    my: '/bookings/my',
    cancel: (id) => `/bookings/${id}/cancel`,
    review: (id) => `/bookings/${id}/review`,
  },
  admin: {
    stats: '/admin/stats',
    partners: '/admin/partners',
    verifyPartner: (id) => `/admin/partners/${id}/verify`,
    bookings: '/admin/bookings',
    assignBooking: (id) => `/admin/bookings/${id}/assign`,
    services: '/admin/services',
  },
};

export const CITIES = [
  { name: 'Machilipatnam', available: true },
  { name: 'Vijayawada (Coming Soon)', available: false },
  { name: 'Guntur (Coming Soon)', available: false },
  { name: 'Visakhapatnam (Coming Soon)', available: false },
];

export const TIME_SLOTS = [
  '09:00 AM - 10:00 AM',
  '10:00 AM - 11:00 AM',
  '12:00 PM - 01:00 PM',
  '02:00 PM - 03:00 PM',
  '04:00 PM - 05:00 PM',
  '06:00 PM - 07:00 PM',
];
