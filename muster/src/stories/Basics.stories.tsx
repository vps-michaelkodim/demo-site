import type { Meta, StoryObj } from "@storybook/react-vite";

import { ButtonLink, TextLink } from "../components/ButtonLink";
import { DeskDrawing } from "../components/DeskDrawing";
import { DimensionLine } from "../components/DimensionLine";
import { Logo } from "../components/Logo";
import { Picture } from "../components/Picture";
import { PRODUCTS } from "../data/products";

const meta: Meta = { title: "Bausteine" };
export default meta;

type Story = StoryObj;

const onForest = { globals: { backgrounds: { value: "forest" } } };

export const LogoGruen: Story = { name: "Logo", render: () => <div style={{ width: 220, color: "var(--forest)" }}><Logo /></div> };

export const LogoHell: Story = { name: "Logo auf Grün", ...onForest, render: () => <div style={{ width: 220, color: "#F7F5EF" }}><Logo /></div> };

export const Links: Story = {
    name: "Buttons und Links",
    render: () => (
        <div className="actions">
            <ButtonLink to="/schreibtische">Schreibtische entdecken</ButtonLink>
            <ButtonLink to="/schreibtische" variant="outlined">
                Alle Schreibtische
            </ButtonLink>
            <TextLink to="/bueroplanung">Büro planen</TextLink>
        </div>
    ),
};

export const LinksHell: Story = {
    name: "Buttons und Links auf Grün",
    ...onForest,
    render: () => (
        <div className="actions">
            <ButtonLink to="/bueromoebel-mieten" inverted>
                Miete entdecken
            </ButtonLink>
            <TextLink to="/bueroplanung" inverted>
                Büro planen
            </TextLink>
        </div>
    ),
};

export const Masslinie: Story = {
    name: "Maßlinie",
    render: () => (
        <div style={{ maxWidth: 480 }}>
            <DimensionLine label="110 cm breit" />
        </div>
    ),
};

export const Zeichnungen: Story = {
    name: "Tischzeichnungen im selben Maßstab",
    render: () => (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 32 }}>
            {PRODUCTS.map((p) => (
                <figure key={p.id}>
                    <DeskDrawing product={p} span={240} title={`${p.name} von vorne`} />
                    <figcaption className="label">
                        {p.name}, {p.sizes[0].label}
                    </figcaption>
                </figure>
            ))}
        </div>
    ),
};

export const Bild: Story = { render: () => <div style={{ maxWidth: 640 }}><Picture name="liftwork-pro-raum" sizes="640px" /></div> };

export const BildFehlt: Story = { name: "Bild fehlt noch", render: () => <div style={{ maxWidth: 320 }}><Picture name="material-eiche" /></div> };
