import { TOURS_MOCK } from './cards.mjs';

const Wallet = {
  total: 230000000,
  sheba: 'IR-0000-0000-2000-3333-8888',
  cardNumber: '5695-8963-4545-4111',
};

export const USER_DATA = {
  id: 1,
  name: 'مریم صادقی',
  firstname: 'مریم',
  lastname: 'صادقی',
  phone: '09143469788',
  phoneVerified: true,
  email: 'sbdofje@gmail.com',
  emailVerified: true,
  birthdate: new Date().toString(),
  cover: 'https://picsum.photos/1200/400?seed=yo',
  profile: 'https://randomuser.me/api/portraits/women/28.jpg',
  wallet: Wallet,
  gender: 'female',
  tours: TOURS_MOCK(2),
};
