import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import img from "../../assets/Image (85).png";
import img2 from "../../assets/Buttons Container.png";
import { useTranslation } from "react-i18next";


export default function SectionA2() {
    const { t, i18n } = useTranslation();
    function TranslateClick(lang) {
        i18n.changeLanguage(lang);
    }
    return (
        <>
            <Box sx={{ width: "100%", height: "auto", border: "1px solid #1F1F1F", padding: "15px", marginTop: "20px", borderRadius: "24px" }}>
                <Box sx={{ width: "100%", height: "156px", backgroundColor: "#1A1A1A", display: "flex", alignItems: "center", paddingLeft: "15px", borderRadius: "24px" }}>
                    <Typography sx={{ color: "#F9EFEC", fontSize: { xs: "20px", lg: "40px" }, fontWeight: "600" }}>
                        {t("E.teamTitle")}
                    </Typography>
                </Box>
                <Box sx={{ width: "100%", height: "auto", marginTop: "20px", display: "flex", flexDirection: { xs: "column", lg: "row" }, justifyContent: "space-between", gap: { xs: "20px" } }}>
                    <Box sx={{ width: { xs: "100%", lg: "24%" }, height: "368px", backgroundColor: "#1A1A1A", borderRadius: "24px", padding: "25px" }}>
                        <Typography sx={{ color: "#F9EFEC", fontSize: { xs: "20px", lg: "24px" }, fontWeight: "500", textAlign: "center" }}>
                            {t("E.team1Name")}
                        </Typography>
                        <Typography sx={{ color: "#B3B3B2", fontSize: { xs: "20px", lg: "18px" }, fontWeight: "500", textAlign: "center" }}>
                            {t("E.team1Role")}
                        </Typography>
                        <Box><img src={img} style={{ marginTop: "25px" }} alt="" /></Box>
                        <Box><img src={img2} style={{ marginTop: "25px" }} alt="" /></Box>
                    </Box>
                    <Box sx={{ width: { xs: "100%", lg: "24%" }, height: "368px", backgroundColor: "#1A1A1A", borderRadius: "24px", padding: "25px" }}>
                        <Typography sx={{ color: "#F9EFEC", fontSize: { xs: "20px", lg: "24px" }, fontWeight: "500", textAlign: "center" }}>
                            {t("E.team2Name")}
                        </Typography>
                        <Typography sx={{ color: "#B3B3B2", fontSize: { xs: "20px", lg: "18px" }, fontWeight: "500", textAlign: "center" }}>
                            {t("E.team2Role")}
                        </Typography>
                        <Box><img src={img} style={{ marginTop: "25px" }} alt="" /></Box>
                        <Box><img src={img2} style={{ marginTop: "25px" }} alt="" /></Box>
                    </Box>
                    <Box sx={{ width: { xs: "100%", lg: "24%" }, height: "368px", backgroundColor: "#1A1A1A", borderRadius: "24px", padding: "25px" }}>
                        <Typography sx={{ color: "#F9EFEC", fontSize: { xs: "20px", lg: "24px" }, fontWeight: "500", textAlign: "center" }}>
                            {t("E.team3Name")}
                        </Typography>
                        <Typography sx={{ color: "#B3B3B2", fontSize: { xs: "20px", lg: "18px" }, fontWeight: "500", textAlign: "center" }}>
                            {t("E.team3Role")}
                        </Typography>
                        <Box><img src={img} style={{ marginTop: "25px" }} alt="" /></Box>
                        <Box><img src={img2} style={{ marginTop: "25px" }} alt="" /></Box>
                    </Box>
                    <Box sx={{ width: { xs: "100%", lg: "24%" }, height: "368px", backgroundColor: "#1A1A1A", borderRadius: "24px", padding: "25px" }}>
                        <Typography sx={{ color: "#F9EFEC", fontSize: { xs: "20px", lg: "24px" }, fontWeight: "500", textAlign: "center" }}>
                            {t("E.team4Name")}
                        </Typography>
                        <Typography sx={{ color: "#B3B3B2", fontSize: { xs: "20px", lg: "18px" }, fontWeight: "500", textAlign: "center" }}>
                            {t("E.team4Role")}
                        </Typography>
                        <Box><img src={img} style={{ marginTop: "25px" }} alt="" /></Box>
                        <Box><img src={img2} style={{ marginTop: "25px" }} alt="" /></Box>
                    </Box>

                </Box>
            </Box>

        </>
    )
}
