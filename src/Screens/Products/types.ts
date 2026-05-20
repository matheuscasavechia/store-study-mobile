export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
}

export interface LayoutProps {
  products: Product[] | undefined;
}
