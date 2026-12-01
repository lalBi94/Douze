import { extendTheme } from "@mui/joy/styles";

const systemFont =
    '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';

// Palette rose : modifier ces valeurs suffit à changer l'identité du site.
const rose = {
    50: "#fdf1f4",
    100: "#fbe1e7",
    200: "#f7c3d1",
    300: "#f09ab2",
    400: "#e46d91",
    500: "#be3a65",
    600: "#a52c52",
    700: "#8a2444",
    800: "#6e1d36",
    900: "#55162a",
};

// Neutres légèrement chauds pour accompagner le rose sans le concurrencer.
const neutral = {
    50: "#faf8f8",
    100: "#f4f0f1",
    200: "#e9e2e4",
    300: "#d8cdd0",
    400: "#b4a6aa",
    500: "#8a7a7e",
    600: "#6b5d61",
    700: "#514549",
    800: "#383033",
    900: "#241e20",
};

export const theme = extendTheme({
    fontFamily: {
        body: systemFont,
        display: systemFont,
        code: '"SFMono-Regular", Consolas, "Liberation Mono", Menlo, monospace',
    },
    radius: {
        xs: "4px",
        sm: "6px",
        md: "8px",
        lg: "10px",
        xl: "12px",
    },
    colorSchemes: {
        light: {
            palette: {
                primary: rose,
                neutral,
                background: {
                    body: "#faf8f8",
                    surface: "#ffffff",
                    level1: "#f4f0f1",
                    level2: "#e9e2e4",
                    level3: "#d8cdd0",
                },
            },
        },
        dark: {
            palette: {
                primary: rose,
                neutral,
                background: {
                    body: "#1a1517",
                    surface: "#221b1e",
                    level1: "#2a2225",
                    level2: "#33292c",
                    level3: "#3d3135",
                },
            },
        },
    },
    components: {
        JoyIconButton: {
            styleOverrides: {
                root: {
                    borderRadius: "6px",
                },
            },
        },
        JoyInput: {
            styleOverrides: {
                root: {
                    borderRadius: "6px",
                },
            },
        },
        JoyLink: {
            styleOverrides: {
                root: {
                    textDecoration: "none",
                    "&:hover": {
                        textDecoration: "underline",
                        textUnderlineOffset: "3px",
                    },
                },
            },
        },
    },
});
