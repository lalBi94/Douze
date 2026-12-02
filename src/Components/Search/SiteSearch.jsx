import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    Box,
    Button,
    IconButton,
    Input,
    Modal,
    ModalDialog,
    Stack,
    Typography,
} from "@mui/joy";
import { ArrowUpRight, Search, X } from "lucide-react";
import { searchPages, searchSite } from "../../data/search";

const RESULTS_ID = "douze-search-results";

function Kbd({ children, sx }) {
    return (
        <Box
            component="kbd"
            sx={{
                display: "inline-flex",
                alignItems: "center",
                px: 0.5,
                fontFamily: "code",
                fontSize: "xs",
                lineHeight: 1.4,
                color: "text.secondary",
                bgcolor: "background.level1",
                border: "1px solid",
                borderColor: "divider",
                borderRadius: "4px",
                ...sx,
            }}
        >
            {children}
        </Box>
    );
}

export default function SiteSearch() {
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState("");
    const [active, setActive] = useState(0);
    const navigate = useNavigate();

    const results = useMemo(() => searchSite(query), [query]);
    const items = query.trim() ? results : searchPages;

    useEffect(() => {
        const shortcut = (event) => {
            if (
                (event.ctrlKey || event.metaKey) &&
                !event.altKey &&
                event.key.toLowerCase() === "k"
            ) {
                event.preventDefault();
                setOpen((value) => !value);
            }
        };

        document.addEventListener("keydown", shortcut);
        return () => document.removeEventListener("keydown", shortcut);
    }, []);

    useEffect(() => {
        if (!open) return;
        setQuery("");
        setActive(0);
    }, [open]);

    useEffect(() => {
        setActive(0);
    }, [query]);

    useEffect(() => {
        if (!open) return;
        document
            .getElementById(`douze-search-result-${active}`)
            ?.scrollIntoView({ block: "nearest" });
    }, [active, open, query]);

    const choose = (item) => {
        if (!item) return;
        setOpen(false);

        if (item.key) {
            navigate(`${item.route}?cheat=${encodeURIComponent(item.key)}`);
        } else {
            navigate(item.route);
        }
    };

    const handleKeyDown = (event) => {
        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();

            if (items.length === 0) return;

            setActive(
                (value) =>
                    (value + (event.key === "ArrowDown" ? 1 : -1) + items.length) %
                    items.length
            );
        } else if (event.key === "Enter") {
            event.preventDefault();
            choose(items[active]);
        }
    };

    return (
        <>
            <Button
                variant="outlined"
                color="neutral"
                size="sm"
                onClick={() => setOpen(true)}
                aria-label="Rechercher sur le site (Ctrl K)"
                aria-haspopup="dialog"
                aria-expanded={open}
                aria-controls="douze-search-dialog"
                sx={{
                    minHeight: 32,
                    px: 1,
                    fontWeight: 400,
                    color: "text.secondary",
                    borderColor: "divider",
                    bgcolor: "background.body",
                    "&:hover": {
                        bgcolor: "background.level1",
                        borderColor: "neutral.400",
                    },
                }}
            >
                <Search size={15} aria-hidden="true" />
                <Box
                    component="span"
                    sx={{ ml: 0.75, display: { xs: "none", sm: "inline" } }}
                >
                    Rechercher
                </Box>
                <Kbd
                    sx={{
                        ml: 1.5,
                        display: { xs: "none", md: "inline-flex" },
                        bgcolor: "background.level1",
                        border: "1px solid",
                        borderColor: "divider",
                        boxShadow: "none",
                        color: "text.secondary",
                    }}
                >
                    Ctrl K
                </Kbd>
            </Button>

            <Modal open={open} onClose={() => setOpen(false)}>
                <ModalDialog
                    id="douze-search-dialog"
                    aria-label="Rechercher sur Douze"
                    sx={{
                        width: "min(680px, calc(100% - 32px))",
                        p: 0,
                        overflow: "hidden",
                        bgcolor: "background.surface",
                        border: "1px solid",
                        borderColor: "divider",
                        borderRadius: "md",
                    }}
                >
                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1,
                            px: 2,
                            py: 1.25,
                            borderBottom: "1px solid",
                            borderColor: "divider",
                        }}
                    >
                        <Search size={18} aria-hidden="true" />
                        <Input
                            autoFocus
                            variant="plain"
                            placeholder="Compétence, argent, motherlode, favoris…"
                            value={query}
                            onChange={(event) => setQuery(event.target.value)}
                            onKeyDown={handleKeyDown}
                            slotProps={{
                                input: {
                                    "aria-label":
                                        "Rechercher une triche ou une page",
                                    role: "combobox",
                                    "aria-autocomplete": "list",
                                    "aria-expanded": open,
                                    "aria-controls": RESULTS_ID,
                                    "aria-activedescendant": items[active]
                                        ? `douze-search-result-${active}`
                                        : undefined,
                                },
                            }}
                            sx={{
                                flex: 1,
                                "--Input-paddingInline": "0",
                                "--Input-radius": "0",
                            }}
                        />
                        {query && (
                            <Button
                                variant="plain"
                                color="neutral"
                                size="sm"
                                onClick={() => {
                                    setQuery("");
                                    setActive(0);
                                }}
                            >
                                Effacer
                            </Button>
                        )}
                        <IconButton
                            variant="plain"
                            color="neutral"
                            size="sm"
                            onClick={() => setOpen(false)}
                            aria-label="Fermer la recherche"
                        >
                            <X size={18} />
                        </IconButton>
                    </Box>

                    <Box
                        sx={{
                            px: 2,
                            py: 0.75,
                            borderBottom: "1px solid",
                            borderColor: "divider",
                        }}
                    >
                        <Typography
                            level="body-xs"
                            textColor="text.secondary"
                            role="status"
                            aria-live="polite"
                        >
                            {query.trim()
                                ? `${items.length} résultat${
                                      items.length > 1 ? "s" : ""
                                  }`
                                : "Pages et commandes principales"}
                        </Typography>
                    </Box>

                    <Box
                        component="ul"
                        id={RESULTS_ID}
                        role="listbox"
                        aria-label="Résultats de recherche"
                        sx={{
                            listStyle: "none",
                            m: 0,
                            p: 1,
                            maxHeight: "min(55vh, 420px)",
                            overflowY: "auto",
                        }}
                    >
                        {items.map((item, index) => (
                            <Box
                                component="li"
                                key={item.key || item.route}
                                id={`douze-search-result-${index}`}
                                role="option"
                                aria-selected={index === active}
                                onMouseEnter={() => setActive(index)}
                                onMouseDown={(event) => event.preventDefault()}
                                onClick={() => choose(item)}
                                sx={{
                                    display: "flex",
                                    alignItems: "flex-start",
                                    gap: 1.5,
                                    px: 1.25,
                                    py: 1,
                                    cursor: "pointer",
                                    borderRadius: "sm",
                                    bgcolor:
                                        index === active
                                            ? "background.level1"
                                            : "transparent",
                                    "&:hover": {
                                        bgcolor: "background.level1",
                                    },
                                }}
                            >
                                <Box sx={{ flex: 1, minWidth: 0 }}>
                                    <Stack
                                        direction="row"
                                        spacing={1}
                                        alignItems="baseline"
                                    >
                                        <Typography
                                            level="title-sm"
                                            sx={{
                                                color:
                                                    index === active
                                                        ? "primary.plainColor"
                                                        : "text.primary",
                                            }}
                                        >
                                            {item.title}
                                        </Typography>
                                        <Typography
                                            level="body-xs"
                                            textColor="text.secondary"
                                        >
                                            {item.category}
                                        </Typography>
                                    </Stack>

                                    {item.code && (
                                        <Typography
                                            level="body-xs"
                                            sx={{
                                                mt: 0.25,
                                                fontFamily: "code",
                                                color: "primary.plainColor",
                                            }}
                                        >
                                            {item.code}
                                        </Typography>
                                    )}

                                    <Typography
                                        level="body-xs"
                                        textColor="text.secondary"
                                        sx={{
                                            mt: 0.25,
                                            overflow: "hidden",
                                            textOverflow: "ellipsis",
                                            whiteSpace: "nowrap",
                                        }}
                                    >
                                        {item.description}
                                    </Typography>
                                </Box>

                                <ArrowUpRight
                                    size={15}
                                    aria-hidden="true"
                                    style={{
                                        flexShrink: 0,
                                        marginTop: 4,
                                        opacity: 0.55,
                                    }}
                                />
                            </Box>
                        ))}

                        {items.length === 0 && (
                            <Box component="li" sx={{ px: 1.25, py: 2 }}>
                                <Typography
                                    level="body-sm"
                                    textColor="text.secondary"
                                >
                                    Aucun résultat. Essayez « argent »,
                                    « compétence » ou « motherlode ».
                                </Typography>
                            </Box>
                        )}
                    </Box>

                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            flexWrap: "wrap",
                            gap: 1,
                            px: 2,
                            py: 1.25,
                            borderTop: "1px solid",
                            borderColor: "divider",
                            bgcolor: "background.body",
                        }}
                    >
                        <Typography
                            level="body-xs"
                            textColor="text.secondary"
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 0.5,
                            }}
                        >
                            <Kbd>↑</Kbd>
                            <Kbd>↓</Kbd> parcourir
                            <Kbd>Entrée</Kbd> ouvrir
                            <Kbd>Échap</Kbd> fermer
                        </Typography>
                        <Typography level="body-xs" textColor="text.secondary">
                            Recherche locale
                        </Typography>
                    </Box>
                </ModalDialog>
            </Modal>
        </>
    );
}
