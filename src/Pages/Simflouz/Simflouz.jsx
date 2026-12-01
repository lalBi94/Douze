import CheatMesh from "../../Components/CheatMesh/CheatMesh";
import CheatCommand from "../../Components/CheatMesh/CheatCommand";
import Layout from "./../../Layout/Layout";

export default function Simflouz({ data }) {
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
                        />
                    ))
                ) : (
                    <p style={{ color: "red" }}>Pas de code de triche</p>
                )
            ) : null}
        </Layout>
    );
}
