import { Theme } from "@dextinity/ui";
import { useEffect, useRef } from "react";
import { Route, Routes, useLocation, useNavigationType } from "react-router";

import styles from "./App.module.css";
import { Chatbot } from "./components/Chatbot";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { CHATBOT } from "./lib/chatbot";
import { StoreProvider } from "./lib/store";
import { About } from "./pages/About";
import { Catalog } from "./pages/Catalog";
import { Compare } from "./pages/Compare";
import { Home } from "./pages/Home";
import { Inquiry, Thanks } from "./pages/Inquiry";
import { Imprint, Privacy } from "./pages/Legal";
import { NotFound } from "./pages/NotFound";
import { Planning } from "./pages/Planning";
import { ProductDetail } from "./pages/ProductDetail";
import { Rental } from "./pages/Rental";
import { Saved } from "./pages/Saved";

/** Starts new pages at the top and moves the focus there. Going back keeps the scroll position of the browser. */
function useRouteFocus() {
    const main = useRef<HTMLElement>(null);
    const { pathname, state } = useLocation();
    const type = useNavigationType();
    const first = useRef(true);
    useEffect(() => {
        if (first.current) {
            first.current = false;
            return;
        }
        if (type === "POP") return;
        window.scrollTo(0, (state as { scrollTo?: number } | null)?.scrollTo ?? 0);
        main.current?.focus({ preventScroll: true });
    }, [pathname]);
    return main;
}

export function App() {
    const main = useRouteFocus();
    return (
        <Theme brand="muster" colorScheme="light" density="comfortable" className={styles.theme}>
            <StoreProvider>
                <a href="#inhalt" className={styles.skip}>
                    Zum Inhalt springen
                </a>
                <Header />
                <main id="inhalt" ref={main} tabIndex={-1}>
                    <Routes>
                        <Route index element={<Home />} />
                        <Route path="schreibtische" element={<Catalog />} />
                        <Route path="schreibtische/:slug" element={<ProductDetail />} />
                        <Route path="bueromoebel-mieten" element={<Rental />} />
                        <Route path="bueroplanung" element={<Planning />} />
                        <Route path="ueber-muster" element={<About />} />
                        <Route path="merkliste" element={<Saved />} />
                        <Route path="vergleich" element={<Compare />} />
                        <Route path="anfrage" element={<Inquiry />} />
                        <Route path="anfrage/danke" element={<Thanks />} />
                        <Route path="impressum" element={<Imprint />} />
                        <Route path="datenschutz" element={<Privacy />} />
                        <Route path="*" element={<NotFound />} />
                    </Routes>
                </main>
                <Footer />
                {CHATBOT && <Chatbot config={CHATBOT} />}
            </StoreProvider>
        </Theme>
    );
}
