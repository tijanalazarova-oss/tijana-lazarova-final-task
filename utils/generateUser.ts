import { ShopUser } from '../types/ShopUser';

export function generateUser(): ShopUser {
  const id = Date.now();

  const password = `Pass_${id}`;

  return {
    name: `User${id}`,
    email: `user_${id}@test.com`,
    password,

    firstName: 'John',
    lastName: 'Doe',

    address: 'Street 123',
    country: 'United States',
    state: 'TestState',
    city: 'TestCity',
    zip: '10000',

    mobile: '0700000000',
  };
}