import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { useTranslation } from "react-i18next";


export default function SectionA3() {
    const { t, i18n } = useTranslation();
      function TranslateClick(lang) {
        i18n.changeLanguage(lang);
      }
    return (
        <>
            <Box sx={{ width: "100%", height: "auto", border: "1px solid #1F1F1F", padding: "15px", marginTop: "20px", borderRadius: "24px" }}>
                <Box sx={{ width: "100%", height: "156px", backgroundColor: "#1A1A1A", display: "flex", alignItems: "center", paddingLeft: "15px", borderRadius: "24px" }}>
                    <Typography sx={{ color: "#F9EFEC", fontSize: { xs: "20px", lg: "40px" }, fontWeight: "600" }}>
                        {t("E.achievementsTitle")}
                    </Typography>
                </Box>
                <Box sx={{ width: "100%", height: "auto", marginTop: "20px", display: "flex", flexDirection: { xs: "column", lg: "row" }, justifyContent: "space-between", gap: { xs: "20px" } }}>
                    <Box sx={{ width: { xs: "100%", lg: "24%" }, height: "368px", backgroundColor: "#1A1A1A", borderRadius: "24px", overflow: "hidden" }}>
                        <Box sx={{ padding: "25px" }}>
                            <Typography sx={{ color: "#81807E", fontSize: { xs: "20px", lg: "16px" }, fontWeight: "400" }}>{t("E.achieve1Date")}</Typography>
                        </Box>
                        <Box sx={{ padding: "25px", width: "100%", height: "100px", backgroundColor: "#262626", display: "flex", alignItems: "center" }}>
                            <Typography sx={{ color: "#F9EFEC", fontSize: { xs: "20px", lg: "20px" }, fontWeight: "500" }}>{t("E.achieve1Title")}</Typography>
                        </Box>
                        <Box sx={{ padding: "25px" }}>
                            <Typography sx={{ color: "#B3B3B2", fontSize: { xs: "20px", lg: "14px" }, fontWeight: "600" }}>{t("E.achieve1Desc")}</Typography>
                        </Box>
                    </Box>
                    <Box sx={{ width: { xs: "100%", lg: "24%" }, height: "368px", backgroundColor: "#1A1A1A", borderRadius: "24px", overflow: "hidden" }}>
                        <Box sx={{ padding: "25px" }}>
                            <Typography sx={{ color: "#81807E", fontSize: { xs: "20px", lg: "16px" }, fontWeight: "400" }}>{t("E.achieve2Date")}</Typography>
                        </Box>
                        <Box sx={{ padding: "25px", width: "100%", height: "100px", backgroundColor: "#262626", display: "flex", alignItems: "center" }}>
                            <Typography sx={{ color: "#F9EFEC", fontSize: { xs: "20px", lg: "20px" }, fontWeight: "500" }}>{t("E.achieve2Title")}</Typography>
                        </Box>
                        <Box sx={{ padding: "25px" }}>
                            <Typography sx={{ color: "#B3B3B2", fontSize: { xs: "20px", lg: "14px" }, fontWeight: "600" }}>{t("E.achieve2Desc")}</Typography>
                        </Box>
                    </Box>
                    <Box sx={{ width: { xs: "100%", lg: "24%" }, height: "368px", backgroundColor: "#1A1A1A", borderRadius: "24px", overflow: "hidden" }}>
                        <Box sx={{ padding: "25px" }}>
                            <Typography sx={{ color: "#81807E", fontSize: { xs: "20px", lg: "16px" }, fontWeight: "400" }}>{t("E.achieve3Date")}</Typography>
                        </Box>
                        <Box sx={{ padding: "25px", width: "100%", height: "100px", backgroundColor: "#262626", display: "flex", alignItems: "center" }}>
                            <Typography sx={{ color: "#F9EFEC", fontSize: { xs: "20px", lg: "20px" }, fontWeight: "500" }}>{t("E.achieve3Title")}</Typography>
                        </Box>
                        <Box sx={{ padding: "25px" }}>
                            <Typography sx={{ color: "#B3B3B2", fontSize: { xs: "20px", lg: "14px" }, fontWeight: "600" }}>{t("E.achieve3Desc")}</Typography>
                        </Box>
                    </Box>
                    <Box sx={{ width: { xs: "100%", lg: "24%" }, height: "368px", backgroundColor: "#1A1A1A", borderRadius: "24px", overflow: "hidden" }}>
                        <Box sx={{ padding: "25px" }}>
                            <Typography sx={{ color: "#81807E", fontSize: { xs: "20px", lg: "16px" }, fontWeight: "400" }}>{t("E.achieve4Date")}</Typography>
                        </Box>
                        <Box sx={{ padding: "25px", width: "100%", height: "100px", backgroundColor: "#262626", display: "flex", alignItems: "center" }}>
                            <Typography sx={{ color: "#F9EFEC", fontSize: { xs: "20px", lg: "20px" }, fontWeight: "500" }}>{t("E.achieve4Title")}</Typography>
                        </Box>
                        <Box sx={{ padding: "25px" }}>
                            <Typography sx={{ color: "#B3B3B2", fontSize: { xs: "20px", lg: "14px" }, fontWeight: "600" }}>{t("E.achieve4Desc")}</Typography>
                        </Box>
                    </Box>

                </Box>
            </Box>
        </>
    )
}
