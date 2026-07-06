import { APIRequestContext } from '@playwright/test';
import { ShopUser } from '../types/ShopUser';

export class ShopApiClient {
  constructor(private request: APIRequestContext) {}

  async getProducts() {
    const res = await this.request.get('/api/productsList');
    return res.json();
  }

  async searchProducts(keyword: string) {
    const res = await this.request.post('/api/searchProduct', {
      form: {
        search_product: keyword,
      },
    });

    return res.json();
  }
  async createAccount(user: ShopUser): Promise<void> {
    await this.request.post('/api/createAccount', {
      form: {
        name: user.name,
        email: user.email,
        password: user.password,
        title: 'Mr',
        birth_date: '1',
        birth_month: '1',
        birth_year: '2000',
        firstname: user.firstName,
        lastname: user.lastName,
        company: 'Test',
        address1: user.address,
        country: user.country,
        state: user.state,
        city: user.city,
        zipcode: user.zip,
        mobile_number: user.mobile,
      },
    });
  }

  async deleteAccount(email: string, password: string): Promise<void> {
    await this.request.post('/api/deleteAccount', {
      form: {
        email,
        password,
      },
    });
  }

  async verifyLogin(email: string, password: string): Promise<boolean> {
    const res = await this.request.post('/api/verifyLogin', {
      form: {
        email,
        password,
      },
    });

    const body = await res.json();
    return body?.responseCode === 200;
  }
}