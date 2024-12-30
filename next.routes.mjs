'use strict';

export const ROUTES = {
  home: '/',
  about: '/',
  contact: '/',
  blog: '/',
  visa: '/',
  tour: '/tour/2',
  hotel: '/hotel/2',
  tarry: '/',
  login: '/login',
  opt: '/login/otp',
  logout: '/',
  register: '/register',
  forgotPassword: '/forgot',
  forgotOtp: '/forgot/otp',
  search: {
    airOut: '/search/flight-out',
    airIn: '/search/flight-in',
    tour: '/search/tour',
    bus: '/search/bus',
    train: '/search/train',
    hotel: '/search/hotel',
    accommodation: '/search/accommodation',
  },
  ticket: {
    root: {
      flights: '/flights',
      bus: '/bus',
    },
    tabs: {
      passengers: '/passengers',
      pay: '/pay',
      confirm: '/confirm',
      issue: '/issue',
    },
  },
  dashboard: {
    root: '/dashboard',
    travels: '/dashboard/travels',
    passengers: '/dashboard/passengers',
    favorites: '/dashboard/favorites',
    support: '/dashboard/support',
    wallet: '/dashboard/wallet',
  },
};

export const SEARCH_ROUTES = {
  airOut: '/',
  airIn: '/flight-in',
  tour: '/tour',
  bus: '/bus',
  train: '/train',
  hotel: '/hotel',
  accommodation: '/accommodation',
};

export const EXTERNAL = {
  instagram: '/',
  telegram: '/',
  linkedIn: '/',
  facebook: '/',
};
