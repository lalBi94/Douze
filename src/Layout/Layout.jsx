import { Box } from "@mui/joy";
import NavBar from "../Components/NavBar/NavBar";

export default function Layout({ children }) {
    return (
        <>
            <NavBar />

            <Box
                component="main"
                sx={{
                    maxWidth: 920,
                    mx: "auto",
                    px: { xs: 2, sm: 3 },
                    py: { xs: 2, sm: 3 },
                }}
            >
                {children}
            </Box>
        </>
    );
}
