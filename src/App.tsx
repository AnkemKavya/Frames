import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { WishlistProvider } from './context/WishlistContext';
import { OrderBagProvider } from './context/OrderBagContext';
import { ToastProvider } from './context/ToastContext';
import { RootLayout } from './layouts/RootLayout';

// Eagerly loaded home page for fastest LCP
import { HomePage } from './pages/HomePage';

// Lazy-loaded pages
const ShopPage = lazy(() => import('./pages/ShopPage').then(m => ({ default: m.ShopPage })));
const CollectionsPage = lazy(() => import('./pages/CollectionsPage').then(m => ({ default: m.CollectionsPage })));
const ProductDetailPage = lazy(() => import('./pages/ProductDetailPage').then(m => ({ default: m.ProductDetailPage })));
const WishlistPage = lazy(() => import('./pages/WishlistPage').then(m => ({ default: m.WishlistPage })));
const OrderBagPage = lazy(() => import('./pages/OrderBagPage').then(m => ({ default: m.OrderBagPage })));
const PreviewViewerPage = lazy(() => import('./pages/PreviewViewerPage').then(m => ({ default: m.PreviewViewerPage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then(m => ({ default: m.AboutPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then(m => ({ default: m.ContactPage })));
const CustomHubPage = lazy(() => import('./pages/CustomHubPage').then(m => ({ default: m.CustomHubPage })));

// Lazy-loaded 3D customizers
const PosterCustomizer = lazy(() => import('./pages/customizers/PosterCustomizer').then(m => ({ default: m.PosterCustomizer })));
const SplitPosterCustomizer = lazy(() => import('./pages/customizers/SplitPosterCustomizer').then(m => ({ default: m.SplitPosterCustomizer })));
const StickersCustomizer = lazy(() => import('./pages/customizers/StickersCustomizer').then(m => ({ default: m.StickersCustomizer })));
const RetroPrintsCustomizer = lazy(() => import('./pages/customizers/RetroPrintsCustomizer').then(m => ({ default: m.RetroPrintsCustomizer })));
const PocketPhotosCustomizer = lazy(() => import('./pages/customizers/PocketPhotosCustomizer').then(m => ({ default: m.PocketPhotosCustomizer })));
const PhotoboothCustomizer = lazy(() => import('./pages/customizers/PhotoboothCustomizer').then(m => ({ default: m.PhotoboothCustomizer })));
const PhotoFrameCustomizer = lazy(() => import('./pages/customizers/PhotoFrameCustomizer').then(m => ({ default: m.PhotoFrameCustomizer })));

// Loading spinner fallback
const PageLoadingFallback: React.FC = () => (
  <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 space-y-4">
    <div className="w-10 h-10 border-3 border-[#E7DFC6] border-t-[#C85A32] rounded-full animate-spin" />
    <p className="text-xs font-semibold uppercase tracking-widest text-[#8C827A]">
      Loading Studio Canvas...
    </p>
  </div>
);

export function App() {
  return (
    <WishlistProvider>
      <OrderBagProvider>
        <ToastProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<RootLayout />}>
              <Route index element={<HomePage />} />
              <Route
                path="shop"
                element={
                  <Suspense fallback={<PageLoadingFallback />}>
                    <ShopPage />
                  </Suspense>
                }
              />
              <Route
                path="shop/:category"
                element={
                  <Suspense fallback={<PageLoadingFallback />}>
                    <ShopPage />
                  </Suspense>
                }
              />
              <Route
                path="collections"
                element={
                  <Suspense fallback={<PageLoadingFallback />}>
                    <CollectionsPage />
                  </Suspense>
                }
              />
              <Route
                path="collections/:id"
                element={
                  <Suspense fallback={<PageLoadingFallback />}>
                    <ShopPage />
                  </Suspense>
                }
              />
              <Route
                path="custom"
                element={
                  <Suspense fallback={<PageLoadingFallback />}>
                    <CustomHubPage />
                  </Suspense>
                }
              />
              <Route
                path="product/:id"
                element={
                  <Suspense fallback={<PageLoadingFallback />}>
                    <ProductDetailPage />
                  </Suspense>
                }
              />
              <Route
                path="wishlist"
                element={
                  <Suspense fallback={<PageLoadingFallback />}>
                    <WishlistPage />
                  </Suspense>
                }
              />
              <Route
                path="order-bag"
                element={
                  <Suspense fallback={<PageLoadingFallback />}>
                    <OrderBagPage />
                  </Suspense>
                }
              />
              <Route
                path="preview/:imageId"
                element={
                  <Suspense fallback={<PageLoadingFallback />}>
                    <PreviewViewerPage />
                  </Suspense>
                }
              />
              <Route
                path="about"
                element={
                  <Suspense fallback={<PageLoadingFallback />}>
                    <AboutPage />
                  </Suspense>
                }
              />
              <Route
                path="contact"
                element={
                  <Suspense fallback={<PageLoadingFallback />}>
                    <ContactPage />
                  </Suspense>
                }
              />

              {/* Dedicated 3D Customizer Routes (All 7 Formats) */}
              <Route
                path="custom/poster"
                element={
                  <Suspense fallback={<PageLoadingFallback />}>
                    <PosterCustomizer />
                  </Suspense>
                }
              />
              <Route
                path="custom/split-poster"
                element={
                  <Suspense fallback={<PageLoadingFallback />}>
                    <SplitPosterCustomizer />
                  </Suspense>
                }
              />
              <Route
                path="custom/stickers"
                element={
                  <Suspense fallback={<PageLoadingFallback />}>
                    <StickersCustomizer />
                  </Suspense>
                }
              />
              <Route
                path="custom/retro-prints"
                element={
                  <Suspense fallback={<PageLoadingFallback />}>
                    <RetroPrintsCustomizer />
                  </Suspense>
                }
              />
              <Route
                path="custom/pocket-photos"
                element={
                  <Suspense fallback={<PageLoadingFallback />}>
                    <PocketPhotosCustomizer />
                  </Suspense>
                }
              />
              <Route
                path="custom/photobooth"
                element={
                  <Suspense fallback={<PageLoadingFallback />}>
                    <PhotoboothCustomizer />
                  </Suspense>
                }
              />
              <Route
                path="custom/frames"
                element={
                  <Suspense fallback={<PageLoadingFallback />}>
                    <PhotoFrameCustomizer />
                  </Suspense>
                }
              />

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </ToastProvider>
      </OrderBagProvider>
    </WishlistProvider>
  );
}

export default App;
