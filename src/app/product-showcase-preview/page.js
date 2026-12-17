import ProductShowcase from '@/components/productShowcase/ProductShowcase';

export const metadata = {
  title: 'Product Showcase Preview',
  robots: { index: false, follow: false },
};

export default function Page() {
  return <ProductShowcase />;
}
