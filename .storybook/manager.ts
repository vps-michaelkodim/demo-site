import { addons } from "storybook/manager-api";
import { create } from "storybook/theming";

addons.setConfig({
    theme: create({
        base: "light",
        brandTitle: "PAWLAB Storybook",
        colorPrimary: "#FF572F",
        colorSecondary: "#1C1C1C",
        appBg: "#F8F6F0",
        appBorderRadius: 12,
        textColor: "#1C1C1C",
    }),
});
