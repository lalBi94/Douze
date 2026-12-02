import { useEffect, useRef, useState } from "react";
import {
    Box,
    IconButton,
    Stack,
    Tooltip,
    Typography,
} from "@mui/joy";
import { Check, Copy, Heart, Zap } from "lucide-react";
import clipboardCopy from "clipboard-copy";
import { ws, initWS } from "./ws";

// Une seule socket par onglet, ouverte dès qu'une carte est chargée.
if (!ws.current) {
    initWS();
}

const readLikes = () => {
    try {
        const stored = JSON.parse(localStorage.getItem("douze.like"));
        return Array.isArray(stored) ? stored : [];
    } catch {
        return [];
    }
};

/**
 * @param {{title:string,code:HTMLElement,desc:string,meta:string,highlighted?:boolean}} props
 */
export default function CheatMesh({
    title,
    code,
    desc,
    meta,
    highlighted = false,
}) {
    const articleRef = useRef(null);
    const codeRef = useRef(null);
    const [liked, setLiked] = useState(false);
    const [copied, setCopied] = useState(false);
    const [flash, setFlash] = useState(false);

    useEffect(() => {
        setLiked(readLikes().includes(meta));
    }, [meta]);

    useEffect(() => {
        if (!highlighted) return;

        articleRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "center",
        });
        setFlash(true);

        const timer = window.setTimeout(() => setFlash(false), 1800);

        return () => window.clearTimeout(timer);
    }, [highlighted]);

    const handleGetCommand = () => {
        let all = codeRef.current;
        let command = all.querySelector("code").innerText;

        if (all.querySelectorAll("select").length === 1) {
            command += ` ${all.querySelectorAll("select")[0].value}`;
        } else if (all.querySelectorAll("select").length === 2) {
            command += ` ${all.querySelectorAll("select")[0].value}`;
            command += ` ${all.querySelectorAll("select")[1].value}`;
        }

        if (all.querySelectorAll("input").length === 1) {
            command += ` ${all.querySelectorAll("input")[0].value}`;
        } else if (all.querySelectorAll("input").length === 2) {
            command += ` ${all.querySelectorAll("input")[0].value}`;
            command += ` ${all.querySelectorAll("input")[1].value}`;
        }

        return command;
    };

    const handleCopy = async () => {
        const command = handleGetCommand();

        await clipboardCopy(command);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1200);
    };

    const handleLike = () => {
        const data = readLikes();
        const updated = data.includes(meta)
            ? data.filter((item) => item !== meta)
            : [...data, meta];

        localStorage.setItem("douze.like", JSON.stringify(updated));
        setLiked(updated.includes(meta));
    };

    const handleSendCommandToGame = () => {
        const command = handleGetCommand();

        if (ws.current && ws.current.readyState === WebSocket.OPEN && command) {
            ws.current.send(command);
        }
    };

    return (
        <Box
            component="article"
            ref={articleRef}
            id={meta ? `cheat-${meta}` : undefined}
            sx={{
                py: 2.5,
                borderTop: "1px solid",
                borderColor: "divider",
                borderRadius: "sm",
                bgcolor: flash ? "primary.softBg" : "transparent",
                outline: "2px solid",
                outlineColor: flash ? "primary.400" : "transparent",
                outlineOffset: "2px",
                transition:
                    "background-color 200ms ease, outline-color 200ms ease",
                "&:first-of-type": { borderTop: 0 },
            }}
        >
            <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={1.5}
                alignItems={{ sm: "flex-start" }}
            >
                <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Typography
                        level="title-md"
                        sx={{ fontWeight: 600, mb: 1 }}
                    >
                        {title}
                    </Typography>

                    <Box
                        ref={codeRef}
                        onClick={handleCopy}
                        title="Cliquer pour copier"
                        sx={{
                            display: "flex",
                            flexWrap: "wrap",
                            alignItems: "center",
                            gap: 1,
                            px: 1.25,
                            py: 1,
                            bgcolor: "background.level1",
                            border: "1px solid",
                            borderColor: copied ? "primary.400" : "divider",
                            borderRadius: "sm",
                            fontFamily: "code",
                            fontSize: "sm",
                            cursor: "copy",
                            transition:
                                "border-color 120ms ease, background-color 120ms ease",
                            "& code": {
                                fontFamily: "inherit",
                                fontSize: "inherit",
                                color: "text.primary",
                                bgcolor: "transparent",
                            },
                            "& input, & select": {
                                fontFamily: "inherit",
                                fontSize: "inherit",
                                color: "text.primary",
                                bgcolor: "background.surface",
                                border: "1px solid",
                                borderColor: "divider",
                                borderRadius: "4px",
                                px: 0.75,
                                py: 0.25,
                            },
                            "& input": {
                                width: "7rem",
                                "&::placeholder": {
                                    color: "text.secondary",
                                },
                            },
                            "& select": {
                                cursor: "pointer",
                            },
                            "& input:focus-visible, & select:focus-visible": {
                                outline: "2px solid",
                                outlineColor: "primary.400",
                                outlineOffset: "1px",
                            },
                        }}
                    >
                        {code}
                    </Box>

                    {desc && (
                        <Typography
                            level="body-sm"
                            textColor="text.secondary"
                            sx={{ mt: 1 }}
                        >
                            {desc}
                        </Typography>
                    )}
                </Box>

                <Stack
                    direction="row"
                    spacing={0.25}
                    sx={{ flexShrink: 0, mt: { xs: 0.5, sm: 0 } }}
                >
                    <Tooltip title={copied ? "Copié" : "Copier"}>
                        <IconButton
                            variant="plain"
                            color={copied ? "success" : "neutral"}
                            size="sm"
                            onClick={handleCopy}
                            aria-label="Copier la commande"
                        >
                            {copied ? (
                                <Check size={17} />
                            ) : (
                                <Copy size={17} />
                            )}
                        </IconButton>
                    </Tooltip>

                    <Tooltip
                        title={
                            liked
                                ? "Retirer des favoris"
                                : "Ajouter aux favoris"
                        }
                    >
                        <IconButton
                            variant="plain"
                            color={liked ? "danger" : "neutral"}
                            size="sm"
                            onClick={handleLike}
                            aria-pressed={liked}
                            aria-label={
                                liked
                                    ? "Retirer des favoris"
                                    : "Ajouter aux favoris"
                            }
                        >
                            <Heart
                                size={17}
                                fill={liked ? "currentColor" : "none"}
                            />
                        </IconButton>
                    </Tooltip>

                    <Tooltip title="Envoyer au jeu">
                        <IconButton
                            variant="plain"
                            color="primary"
                            size="sm"
                            onClick={handleSendCommandToGame}
                            aria-label="Envoyer la commande au jeu"
                        >
                            <Zap size={17} />
                        </IconButton>
                    </Tooltip>
                </Stack>
            </Stack>
        </Box>
    );
}
