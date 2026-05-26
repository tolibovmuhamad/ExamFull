import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import img from "../assets/Button (2).png";
import { useTranslation } from "react-i18next";


export default function Section2() {
    const { t, i18n } = useTranslation();
      function TranslateClick(lang) {
        i18n.changeLanguage(lang);
      }
    return (
        <>
            <Box sx={{ width: "100%", height: "auto", border: "1px solid #1F1F1F", padding: "15px", marginTop: "20px", borderRadius: "24px" }}>
                <Box sx={{ width: "100%", height: "156px", backgroundColor: "#1A1A1A", display: "flex", alignItems: "center", paddingLeft: "15px", borderRadius: "24px" }}>
                    <Typography sx={{ color: "#F9EFEC", fontSize: { xs: "20px", lg: "40px" }, fontWeight: "600" }}>
                        {t("E.reasonsTitle")}
                    </Typography>
                </Box>
                <Box sx={{ width: "100%", height: "auto", marginTop: "20px", display: "flex", flexDirection: { xs: "column", lg: "row" }, justifyContent: "space-between", gap: { xs: "20px" } }}>
                    <Box sx={{ width: { xs: "100%", lg: "24%" }, height: "368px", backgroundColor: "#1A1A1A", borderRadius: "24px", padding: "20px" }}>
                        <Typography sx={{ color: "#F9EFEC", fontSize: "30px", fontWeight: "500" }}>{t("E.reason1Title")}</Typography>
                        <Typography sx={{ color: "#B3B3B2", fontSize: "16px", fontWeight: "400", marginTop: '20px' }}>{t("E.reason1Desc")}</Typography>
                        <Box sx={{ display: "flex", alignItems: "center", marginTop: '20px', gap: "5px", cursor: "pointer" }}>
                            <Box><img src={img} alt="" /></Box>
                            <Typography sx={{ color: "#B3B3B2", fontSize: "18px", fontWeight: "400" }}>{t("E.learnMore")}</Typography>
                        </Box>
                    </Box>
                    <Box sx={{ width: { xs: "100%", lg: "24%" }, height: "368px", backgroundColor: "#1A1A1A", borderRadius: "24px", padding: "20px" }}>
                        <Typography sx={{ color: "#F9EFEC", fontSize: "30px", fontWeight: "500" }}>{t("E.reason2Title")}</Typography>
                        <Typography sx={{ color: "#B3B3B2", fontSize: "16px", fontWeight: "400", marginTop: '20px' }}>{t("E.reason2Desc")}</Typography>
                        <Box sx={{ display: "flex", alignItems: "center", marginTop: '20px', gap: "5px", cursor: "pointer" }}>
                            <Box><img src={img} alt="" /></Box>
                            <Typography sx={{ color: "#B3B3B2", fontSize: "18px", fontWeight: "400" }}>{t("E.learnMore")}</Typography>
                        </Box>
                    </Box>
                    <Box sx={{ width: { xs: "100%", lg: "24%" }, height: "368px", backgroundColor: "#1A1A1A", borderRadius: "24px", padding: "20px" }}>
                        <Typography sx={{ color: "#F9EFEC", fontSize: "30px", fontWeight: "500" }}>{t("E.reason3Title")}</Typography>
                        <Typography sx={{ color: "#B3B3B2", fontSize: "16px", fontWeight: "400", marginTop: '20px' }}>{t("E.reason3Desc")}</Typography>
                        <Box sx={{ display: "flex", alignItems: "center", marginTop: '20px', gap: "5px", cursor: "pointer" }}>
                            <Box><img src={img} alt="" /></Box>
                            <Typography sx={{ color: "#B3B3B2", fontSize: "18px", fontWeight: "400" }}>{t("E.learnMore")}</Typography>
                        </Box>
                    </Box>
                    <Box sx={{ width: { xs: "100%", lg: "24%" }, height: "368px", backgroundColor: "#1A1A1A", borderRadius: "24px", padding: "20px" }}>
                        <Typography sx={{ color: "#F9EFEC", fontSize: "30px", fontWeight: "500" }}>{t("E.reason4Title")}</Typography>
                        <Typography sx={{ color: "#B3B3B2", fontSize: "16px", fontWeight: "400", marginTop: '20px' }}>{t("E.reason4Desc")}</Typography>
                        <Box sx={{ display: "flex", alignItems: "center", marginTop: '20px', gap: "5px", cursor: "pointer" }}>
                            <Box><img src={img} alt="" /></Box>
                            <Typography sx={{ color: "#B3B3B2", fontSize: "18px", fontWeight: "400" }}>{t("E.learnMore")}</Typography>
                        </Box>
                    </Box>
                </Box>
            </Box>

        </>
    )
}
