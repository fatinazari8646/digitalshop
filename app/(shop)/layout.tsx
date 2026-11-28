import { CartProvider } from '@/components/cart';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { getSettings } from '@/lib/data';

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  const settings = getSettings();
  return (
    <CartProvider>
      <Header siteName={settings.site_name} />
      <main className="flex-1">{children}</main>
      <Footer settings={settings} />
    </CartProvider>
  );
}
