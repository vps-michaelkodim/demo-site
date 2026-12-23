import { addons } from "storybook/manager-api";
import { create } from "storybook/theming";

addons.setConfig({
    theme: create({
        base: "light",
        brandTitle: "Muster Storybook",
        colorPrimary: "#AD3F24",
        colorSecondary: "#184C3A",
        appBg: "#FAFCFA",
        appBorderRadius: 4,
        textColor: "#202820",
    }),
});
