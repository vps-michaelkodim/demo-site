import type { Meta, StoryObj } from "@storybook/react-vite";

import { App } from "../App";

const meta: Meta<typeof App> = { title: "Seiten", component: App, tags: ["!autodocs"], parameters: { layout: "fullscreen" } };
export default meta;

type Story = StoryObj<typeof meta>;

export const Startseite: Story = { parameters: { path: "/" } };
export const Uebersicht: Story = { name: "Übersicht", parameters: { path: "/schreibtische" } };
export const UebersichtGefiltert: Story = { name: "Übersicht mit Filter", parameters: { path: "/schreibtische?breite=120" } };
export const KeinTreffer: Story = { name: "Übersicht ohne Treffer", parameters: { path: "/schreibtische?breite=120&holz=nussbaum" } };
export const Modell: Story = { name: "Modellseite", parameters: { path: "/schreibtische/liftwork-pro" } };
export const ModellMiete: Story = { name: "Modellseite zur Miete", parameters: { path: "/schreibtische/teamblock-4?modus=mieten" } };
export const Miete: Story = { name: "Büromöbel mieten", parameters: { path: "/bueromoebel-mieten" } };
export const Planung: Story = { name: "Büroplanung", parameters: { path: "/bueroplanung" } };
export const Unternehmen: Story = { name: "Über Muster", parameters: { path: "/ueber-muster" } };
export const Merkliste: Story = { parameters: { path: "/merkliste" } };
export const Vergleich: Story = { parameters: { path: "/vergleich" } };
export const Anfrage: Story = { parameters: { path: "/anfrage" } };
export const Impressum: Story = { parameters: { path: "/impressum" } };
export const Datenschutz: Story = { parameters: { path: "/datenschutz" } };
export const NichtGefunden: Story = { name: "Seite nicht gefunden", parameters: { path: "/gibt-es-nicht" } };
