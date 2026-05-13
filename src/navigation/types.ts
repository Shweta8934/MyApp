export type RootStackParamList = {
  Splash: undefined;
  Login: undefined;
  Dashboard: undefined;
  ProductDetail: {
    id: string;
    name: string;
    price: string;
    ml: string;
    color: string;
    category: 'Serum' | 'Cleanser' | 'Toner' | 'Moisturizer';
  };
  Profile: undefined;
};
