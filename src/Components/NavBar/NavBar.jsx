import { Link as RouterLink, useLocation } from "react-router-dom";
import { Box, IconButton, Link, Sheet, Stack } from "@mui/joy";
import { useColorScheme } from "@mui/joy/styles";
import { Heart, Moon, Sun } from "lucide-react";
import SiteSearch from "../Search/SiteSearch";

const links = [
    { to: "/Simflouz", label: "Simflouz" },
    { to: "/Personnage", label: "Personnage" },
    { to: "/Construction", label: "Construction" },
    { to: "/Like", label: "Favoris", icon: Heart },
];

export default function NavBar() {
    const { pathname } = useLocation();
    const { mode, setMode } = useColorScheme();
    const isDark = mode === "dark";

    return (
        <Sheet
            component="header"
            sx={{
                position: "sticky",
                top: 0,
                zIndex: 10,
                borderBottom: "1px solid",
                borderColor: "divider",
                bgcolor: "background.surface",
            }}
        >
            <Box
                sx={{
                    maxWidth: 920,
                    mx: "auto",
                    px: { xs: 2, sm: 3 },
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    columnGap: 3,
                    rowGap: 0.5,
                    py: { xs: 1, sm: 0 },
                    minHeight: { sm: 56 },
                }}
            >
                <Link
                    component={RouterLink}
                    to="/"
                    underline="none"
                    sx={{
                        color: "text.primary",
                        fontWeight: 700,
                        fontSize: "lg",
                        letterSpacing: "-0.02em",
                        order: 1,
                    }}
                >
                    Douze
                </Link>

                <Stack
                    direction="row"
                    spacing={0.5}
                    alignItems="center"
                    sx={{ ml: { xs: "auto", sm: 0 }, order: { xs: 2, sm: 3 } }}
                >
                    <SiteSearch />

                    <IconButton
                        variant="plain"
                        color="neutral"
                        size="sm"
                        onClick={() => setMode(isDark ? "light" : "dark")}
                        aria-label={
                            isDark
                                ? "Passer au thème clair"
                                : "Passer au thème sombre"
                        }
                    >
                        {isDark ? <Sun size={17} /> : <Moon size={17} />}
                    </IconButton>
                </Stack>

                <Box
                    component="nav"
                    sx={{
                        order: { xs: 3, sm: 2 },
                        display: "flex",
                        flexWrap: "wrap",
                        alignItems: "center",
                        gap: { xs: 2, sm: 2.5 },
                        width: { xs: "100%", sm: "auto" },
                        ml: { sm: "auto" },
                        pb: { xs: 0.5, sm: 0 },
                    }}
                >
                    {links.map(({ to, label, icon: Icon }) => {
                        const active =
                            pathname === to ||
                            (to === "/Simflouz" && pathname === "/");

                        return (
                            <Link
                                key={to}
                                component={RouterLink}
                                to={to}
                                aria-current={active ? "page" : undefined}
                                underline="none"
                                sx={{
                                    display: "inline-flex",
                                    alignItems: "center",
                                    gap: 0.5,
                                    py: 1,
                                    fontSize: "sm",
                                    fontWeight: active ? 600 : 400,
                                    color: active
                                        ? "primary.plainColor"
                                        : "text.secondary",
                                    "&:hover": {
                                        color: "text.primary",
                                        textDecoration: "none",
                                    },
                                }}
                            >
                                {Icon && <Icon size={15} />}
                                {label}
                            </Link>
                        );
                    })}
                </Box>
            </Box>
        </Sheet>
    );
}
