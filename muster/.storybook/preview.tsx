import "@fontsource-variable/manrope";
import "@dextinity/ui/css";
import "@dextinity/ui/css/icons";
import "../src/styles/global.css";

import { Theme } from "@dextinity/ui";
import type { Preview } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";

import type { ProductId } from "../src/data/products";
import { type SavedItem, StoreProvider } from "../src/lib/store";

const preview: Preview = {
    tags: ["autodocs"],
    parameters: {
        layout: "padded",
        backgrounds: { options: { paper: { name: "Off-White", value: "#FAFCFA" }, sage: { name: "Salbei", value: "#E2EBE3" }, forest: { name: "Waldgrün", value: "#184C3A" } } },
        options: { storySort: { order: ["Willkommen", "Grundlagen", "Bausteine", "Produkte", "Beratung", "Anfrage", "Rahmen", "Seiten"] } },
        a11y: { test: "error" },
    },
    initialGlobals: { backgrounds: { value: "paper" } },
    decorators: [
        // Page stories render the whole app, which brings its own theme and store.
        (Story, { parameters }) => (
            <MemoryRouter key={parameters.path as string} initialEntries={[(parameters.path as string | undefined) ?? "/"]}>
                {parameters.path ? (
                    <Story />
                ) : (
                    <Theme brand="muster" colorScheme="light" density="comfortable">
                        <StoreProvider initialItems={(parameters.items as SavedItem[] | undefined) ?? []} initialCompare={(parameters.compare as ProductId[] | undefined) ?? []}>
                            <Story />
                        </StoreProvider>
                    </Theme>
                )}
            </MemoryRouter>
        ),
    ],
};

export default preview;
