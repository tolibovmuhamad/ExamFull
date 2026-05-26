import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import img from "../../assets/image copy.png"
import img2 from "../../assets/Button (2).png"
import img3 from "../../assets/Button (7).png"
import { useTranslation } from "react-i18next";

export default function SectionA1() {
    const { t, i18n } = useTranslation();
      function TranslateClick(lang) {
        i18n.changeLanguage(lang);
      }
    return (
        <>
            <Box sx={{ display: "flex", marginTop: "35px", gap: "10px", flexDirection: { xs: "column", lg: "row" } }}>
                <Box sx={{ width: { xs: '100%', lg: "60%" }, height: "550px", backgroundColor: "#1A1A1A", borderRadius: "24px", display: "flex", flexDirection: "column", justifyContent: "center", padding: "20px" }}>
                    <Box sx={{ padding: { xs: "10px", lg: "20px" } }}>
                        <Typography sx={{ color: "#F9EFEC", fontSize: { xs: "28px", lg: "60px" }, fontWeight: "600" }}>
                            {t("E.elevatingTitle.part1")} <br /> {t("E.elevatingTitle.part2")}
                        </Typography>
                    </Box>
                </Box>
                <Box sx={{ width: { xs: "100%", lg: "38%" }, height: "550px", backgroundColor: "#1A1A1A", borderRadius: "24px", display: "flex", flexDirection: "column", padding: "20px" }}>
                    <Box sx={{ width: "100%", display: "flex", flexWrap: "wrap", gap: "10px" }}>
                        <Box sx={{ width: { xs: "48%", lg: "48%" }, height: "150px", display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column", gap: "3px", borderRadius: "24px", backgroundColor: "#1F1F1F" }}>
                            <Typography sx={{ color: "#B3B3B2", fontSize: "18px", fontWeight: "500" }}>{t("E.statsClients")}</Typography>
                            <Typography sx={{ color: "#DA9E8B", fontSize: "60px", fontWeight: "600" }}>200+</Typography>
                        </Box>
                        <Box sx={{ width: { xs: "48%", lg: "48%" }, height: "150px", display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column", gap: "3px", borderRadius: "24px", backgroundColor: "#1F1F1F" }}>
                            <Typography sx={{ color: "#B3B3B2", fontSize: "18px", fontWeight: "500" }}>{t("E.statsProjects")}</Typography>
                            <Typography sx={{ color: "#DA9E8B", fontSize: "60px", fontWeight: "600" }}>150+</Typography>
                        </Box>
                        <Box sx={{ width: { xs: "48%", lg: "48%" }, height: "150px", display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column", gap: "3px", borderRadius: "24px", backgroundColor: "#1F1F1F" }}>
                            <Typography sx={{ color: "#B3B3B2", fontSize: "18px", fontWeight: "500" }}>{t("E.statsExperience")}</Typography>
                            <Typography sx={{ color: "#DA9E8B", fontSize: "60px", fontWeight: "600" }}>5+</Typography>
                        </Box>
                        <Box sx={{ width: { xs: "48%", lg: "48%" }, height: "150px", display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column", gap: "3px", borderRadius: "24px", backgroundColor: "#1F1F1F" }}>
                            <Typography sx={{ color: "#B3B3B2", fontSize: "18px", fontWeight: "500" }}>{t("E.statsAwards")}</Typography>
                            <Typography sx={{ color: "#DA9E8B", fontSize: "60px", fontWeight: "600" }}>10+</Typography>
                        </Box>
                    </Box>
                    <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", marginTop: "40px", cursor: "pointer" }}>
                        <Box sx={{ display: "flex", gap: "5px", alignItems: "center" }}>
                            <Box><img src={img3} alt="" /></Box>
                            <Typography sx={{ color: "#B3B3B2", fontSize: "16px", fontWeight: "500" }}>{t("E.knowMore")}</Typography>
                        </Box>
                    </Box>
                </Box>
            </Box>
        </>
    )
}
