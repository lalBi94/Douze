import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Typography } from "@mui/joy";
import CheatMesh from "../../Components/CheatMesh/CheatMesh";
import CheatCommand from "../../Components/CheatMesh/CheatCommand";
import Layout from "./../../Layout/Layout";

export default function Simflouz({ data }) {
    const [searchParams, setSearchParams] = useSearchParams();
    const highlightedKey = searchParams.get("cheat");

    useEffect(() => {
        if (!highlightedKey) return;

        const timer = window.setTimeout(() => {
            setSearchParams({}, { replace: true });
        }, 2400);

        return () => window.clearTimeout(timer);
    }, [highlightedKey, setSearchParams]);

    return (
        <Layout>
            {data ? (
                Object.keys(data).length > 0 ? (
                    Object.keys(data).map((key) => (
                        <CheatMesh
                            key={key}
                            meta={key}
                            title={data[key].title}
                            code={<CheatCommand cheat={data[key]} />}
                            desc={data[key].desc}
                            highlighted={key === highlightedKey}
                        />
                    ))
                ) : (
                    <Typography level="body-md" color="danger">
                        Pas de code de triche
                    </Typography>
                )
            ) : null}
        </Layout>
    );
}
