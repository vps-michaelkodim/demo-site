import { useCallback, useState } from "react";

import { CartDrawer } from "./components/CartDrawer";
import { Checkout } from "./components/Checkout";
import { Dialog } from "./components/Dialog";
import { ProductDialog } from "./components/ProductDialog";
import { Toast, type ToastMessage } from "./components/Toast";
import { INFO_PAGES, type InfoPageId } from "./data/content";
import { getProduct, type ProductId, PRODUCTS } from "./data/products";
import { itemLabel, useCart } from "./lib/cart";
import { About } from "./sections/About";
import { Faq } from "./sections/Faq";
import { Footer } from "./sections/Footer";
import { Header } from "./sections/Header";
import { Hero } from "./sections/Hero";
import { Highlight } from "./sections/Highlight";
import { Marquee } from "./sections/Marquee";
import { Newsletter } from "./sections/Newsletter";
import { Reviews } from "./sections/Reviews";
import { type SelectedColors, Shop } from "./sections/Shop";

/** Only one dialog can be open at a time. */
type Overlay = { type: "product"; id: ProductId } | { type: "cart" } | { type: "checkout" } | { type: "info"; id: InfoPageId } | null;

const INITIAL_COLORS = Object.fromEntries(PRODUCTS.map((product) => [product.id, product.defaultColor])) as SelectedColors;

export function App() {
    const { count, dispatch } = useCart();
    const [colors, setColors] = useState(INITIAL_COLORS);
    const [overlay, setOverlay] = useState<Overlay>(null);
    const [toast, setToast] = useState<ToastMessage | null>(null);

    const close = () => setOverlay(null);
    const dismissToast = useCallback(() => setToast(null), []);

    const openCart = () => {
        setToast(null);
        setOverlay({ type: "cart" });
    };

    const goToShop = () => {
        close();
        // Wait until the dialog is closed, because an open dialog blocks scrolling.
        requestAnimationFrame(() => document.getElementById("shop")?.scrollIntoView());
    };

    const add = (id: ProductId, quantity = 1) => dispatch({ type: "add", item: { productId: id, color: colors[id], quantity } });

    const quickAdd = (id: ProductId) => {
        add(id);
        setToast({ id: Date.now(), text: `${itemLabel({ productId: id, color: colors[id] })} liegt im Warenkorb.` });
    };

    const setColor = (id: ProductId, color: SelectedColors[ProductId]) => setColors((current) => ({ ...current, [id]: color }));

    const openProduct = (id: ProductId) => {
        setToast(null);
        setOverlay({ type: "product", id });
    };

    const product = overlay?.type === "product" ? getProduct(overlay.id) : null;
    const info = overlay?.type === "info" ? INFO_PAGES[overlay.id] : null;

    return (
        <>
            <Header cartCount={count} onOpenCart={openCart} />
            <main>
                <Hero />
                <Marquee />
                <Shop colors={colors} onColorChange={setColor} onOpen={openProduct} onAdd={quickAdd} />
                <Highlight
                    onOpen={() => {
                        setColor("snack", "lavender");
                        openProduct("snack");
                    }}
                />
                <About />
                <Reviews />
                <Faq />
                <Newsletter />
            </main>
            <Footer onOpenInfo={(id) => setOverlay({ type: "info", id })} />

            <Toast message={toast} actionLabel="Ansehen" onAction={openCart} onDismiss={dismissToast} />

            {/* The order matters: a dialog closes and returns the focus before the next one opens. */}
            <ProductDialog
                product={product}
                color={product ? colors[product.id] : "tangerine"}
                onColorChange={(color) => product && setColor(product.id, color)}
                onAdd={(quantity) => {
                    if (!product) return;
                    add(product.id, quantity);
                    openCart();
                }}
                onClose={close}
            />
            <CartDrawer open={overlay?.type === "cart"} onClose={close} onCheckout={() => setOverlay({ type: "checkout" })} onGoToShop={goToShop} />
            <Checkout open={overlay?.type === "checkout"} onClose={close} onGoToShop={goToShop} />
            <Dialog open={info !== null} onClose={close} title={info?.label ?? ""} variant="small">
                <p style={{ padding: "0 1.5rem 2rem" }}>{info?.text}</p>
            </Dialog>
        </>
    );
}
