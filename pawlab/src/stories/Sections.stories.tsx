import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { fn } from "storybook/test";

import { type ColorId, PRODUCTS } from "../data/products";
import { About as AboutSection } from "../sections/About";
import { Faq as FaqSection } from "../sections/Faq";
import { Footer as FooterSection } from "../sections/Footer";
import { Header as HeaderSection } from "../sections/Header";
import { Hero as HeroSection } from "../sections/Hero";
import { Highlight as HighlightSection } from "../sections/Highlight";
import { Marquee as MarqueeSection } from "../sections/Marquee";
import { Newsletter as NewsletterSection } from "../sections/Newsletter";
import { Reviews as ReviewsSection } from "../sections/Reviews";
import { type SelectedColors, Shop as ShopSection } from "../sections/Shop";

const meta = { title: "Sektionen", parameters: { layout: "fullscreen", docs: { story: { inline: false, height: "720px" } } } } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

function ShopWithState() {
    const [colors, setColors] = useState(() => Object.fromEntries(PRODUCTS.map((product) => [product.id, product.defaultColor])) as SelectedColors);
    return <ShopSection colors={colors} onColorChange={(id, color: ColorId) => setColors({ ...colors, [id]: color })} onOpen={fn()} onAdd={fn()} />;
}

export const Header: Story = { render: () => <HeaderSection cartCount={3} onOpenCart={fn()} /> };
export const Hero: Story = { render: () => <HeroSection /> };
export const Marquee: Story = { name: "Laufband", render: () => <MarqueeSection /> };
export const Shop: Story = { render: () => <ShopWithState /> };
export const Highlight: Story = { name: "Produkt-Highlight", render: () => <HighlightSection onOpen={fn()} /> };
export const About: Story = { name: "Über uns", render: () => <AboutSection /> };
export const Reviews: Story = { name: "Testberichte", render: () => <ReviewsSection /> };
export const Faq: Story = { name: "FAQ", render: () => <FaqSection /> };
export const Newsletter: Story = { render: () => <NewsletterSection /> };
export const Footer: Story = { render: () => <FooterSection onOpenInfo={fn()} /> };
