import { useState } from "react";
import { Typography } from "@mui/joy";
import Layout from "./../../Layout/Layout";
import CheatMesh from "../../Components/CheatMesh/CheatMesh";
import CheatCommand from "../../Components/CheatMesh/CheatCommand";
import { findCheat } from "../../data/cheats";

const readLikes = () => {
    try {
        const stored = JSON.parse(localStorage.getItem("douze.like"));
        return Array.isArray(stored) ? stored : [];
    } catch {
        return [];
    }
};

export default function Like() {
    const [likes] = useState(readLikes);

    return (
        <Layout>
            {likes.length === 0 && (
                <Typography level="body-md" textColor="text.secondary">
                    Aucun favori pour le moment.
                </Typography>
            )}

            {likes.map((key) => {
                const cheat = findCheat(key);

                if (!cheat) return null;

                return (
                    <CheatMesh
                        key={key}
                        meta={key}
                        title={cheat.title}
                        code={<CheatCommand cheat={cheat} />}
                        desc={cheat.desc}
                    />
                );
            })}
        </Layout>
    );
}
