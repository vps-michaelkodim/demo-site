import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";

import { CompareBar } from "../components/CompareBar";
import { ComparisonTable } from "../components/ComparisonTable";
import { MaterialPicker } from "../components/MaterialPicker";
import { ProductCard } from "../components/ProductCard";
import { ProductGallery } from "../components/ProductGallery";
import { ProductOptions } from "../components/ProductOptions";
import { productById, type ProductId } from "../data/products";
import { defaultConfig } from "../lib/config";
import { findProducts, parseFilters } from "../lib/filters";

const meta: Meta = { title: "Produkte" };
export default meta;

type Story = StoryObj;

function Card({ id, query = "" }: { id: ProductId; query?: string }) {
    const filters = parseFilters(new URLSearchParams(query));
    const match = findProducts(filters).find((m) => m.product.id === id);
    return <div style={{ maxWidth: 420 }}>{match && <ProductCard match={match} filters={filters} />}</div>;
}

function Options({ id, rent }: { id: ProductId; rent?: boolean }) {
    const [config, setConfig] = useState(() => defaultConfig(productById(id)));
    return (
        <div style={{ maxWidth: 512 }}>
            <ProductOptions config={config} onChange={setConfig} rent={rent} />
        </div>
    );
}

function Woods() {
    const [wood, setWood] = useState("eiche");
    return (
        <div style={{ maxWidth: 420 }}>
            <MaterialPicker woods={productById("P01").woods} value={wood} onChange={setWood} legend="Holz" />
        </div>
    );
}

export const Karte: Story = { name: "Produktkarte", render: () => <Card id="P01" /> };
export const KarteMiete: Story = { name: "Produktkarte zur Miete", render: () => <Card id="P04" query="modus=mieten" /> };
export const KarteGefiltert: Story = { name: "Produktkarte mit Breitenfilter", render: () => <Card id="P06" query="breite=180" /> };
export const KarteVergleich: Story = { name: "Produktkarte im Vergleich", parameters: { compare: ["P02"] }, render: () => <Card id="P02" /> };
export const Holz: Story = { name: "Holzauswahl", render: () => <Woods /> };
export const Optionen: Story = { name: "Konfiguration mit Preis je Größe", render: () => <Options id="P06" /> };
export const OptionenPlaetze: Story = { name: "Konfiguration je Platz", render: () => <Options id="P04" /> };
export const OptionenMiete: Story = { name: "Konfiguration zur Miete", render: () => <Options id="P06" rent /> };
export const Galerie: Story = { render: () => <div style={{ maxWidth: 800 }}><ProductGallery product={productById("P03")} wood="ahorn" /></div> };
export const GalerieAnderesHolz: Story = { name: "Galerie mit anderem Holz", render: () => <div style={{ maxWidth: 800 }}><ProductGallery product={productById("P03")} wood="eiche" /></div> };
export const Leiste: Story = { name: "Vergleichsleiste", parameters: { compare: ["P01", "P02"] }, render: () => <CompareBar /> };
export const LeisteEins: Story = { name: "Vergleichsleiste mit einem Modell", parameters: { compare: ["P01"] }, render: () => <CompareBar /> };
export const Vergleich: Story = { name: "Vergleichstabelle", render: () => <ComparisonTable products={(["P01", "P02", "P06"] as const).map(productById)} onRemove={() => {}} /> };
