import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import img from "../assets/Button (2).png";
import img2 from "../assets/image copy 2.png";
import { useTranslation } from "react-i18next";


export default function Section3() {
    const { t, i18n } = useTranslation();
      function TranslateClick(lang) {
        i18n.changeLanguage(lang);
      }
    return (
        <>
            <Box sx={{ width: "100%", height: "auto", border: "1px solid #1F1F1F", padding: "15px", marginTop: "20px", borderRadius: "24px" }}>
                <Box sx={{ width: "100%", height: "156px", backgroundColor: "#1A1A1A", display: "flex", alignItems: "center", paddingLeft: "15px", borderRadius: "24px" }}>
                    <Typography sx={{ color: "#F9EFEC", fontSize: { xs: "20px", lg: "40px" }, fontWeight: "600" }}>
                        {t("E.servicesTitle")}
                    </Typography>
                </Box>
                <Box sx={{ width: "100%", height: "auto", marginTop: "20px", display: "flex", flexDirection: { xs: "column", lg: "row" }, justifyContent: "space-between", gap: { xs: "20px" }, flexWrap: "wrap" }}>
                    <Box sx={{ width: { xs: "100%", lg: "48%" }, height: "350px", backgroundColor: "#1A1A1A", borderRadius: "24px", padding: "40px" }}>
                        <Box sx={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <Box sx={{ display: "flex", alignItems: "center", gap: '10px' }}>
                                <Box><img src={img2} alt="" /></Box>
                                <Typography sx={{ color: "#F9EFEC", fontSize: { xs: "20px", lg: "30px" }, fontWeight: "600" }}>{t("E.service1Title")}</Typography>
                            </Box>
                            <Box sx={{ display: "flex", alignItems: "center", gap: '10px', cursor: "pointer" }}>
                                <Box><img src={img} alt="" /></Box>
                                <Typography sx={{ color: "#B3B3B2", fontSize: { xs: "20px", lg: "20px" }, fontWeight: "500" }}>{t("E.bookCall")}</Typography>
                            </Box>
                        </Box>
                        <Box sx={{ marginTop: "20px" }}>
                            <Typography sx={{ color: "#B3B3B2", fontSize: { xs: "15px", lg: "18px" }, fontWeight: "400" }}>{t("E.service1Desc")}</Typography>
                        </Box>
                        <Box sx={{ marginTop: "20px", display: "flex", justifyContent: "end" }}>
                            <Typography sx={{ color: "#F9EFEC", fontSize: { xs: "15px", lg: "30px" }, fontWeight: "500" }}>{t("E.service1Price")}</Typography>
                        </Box>
                    </Box>
                    <Box sx={{ width: { xs: "100%", lg: "48%" }, height: "350px", backgroundColor: "#1A1A1A", borderRadius: "24px", padding: "40px" }}>
                        <Box sx={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <Box sx={{ display: "flex", alignItems: "center", gap: '10px' }}>
                                <Box><img src={img2} alt="" /></Box>
                                <Typography sx={{ color: "#F9EFEC", fontSize: { xs: "20px", lg: "30px" }, fontWeight: "600" }}>{t("E.service2Title")}</Typography>
                            </Box>
                            <Box sx={{ display: "flex", alignItems: "center", gap: '10px', cursor: "pointer" }}>
                                <Box><img src={img} alt="" /></Box>
                                <Typography sx={{ color: "#B3B3B2", fontSize: { xs: "20px", lg: "20px" }, fontWeight: "500" }}>{t("E.bookCall")}</Typography>
                            </Box>
                        </Box>
                        <Box sx={{ marginTop: "20px" }}>
                            <Typography sx={{ color: "#B3B3B2", fontSize: { xs: "15px", lg: "18px" }, fontWeight: "400" }}>{t("E.service2Desc")}</Typography>
                        </Box>
                        <Box sx={{ marginTop: "20px", display: "flex", justifyContent: "end" }}>
                            <Typography sx={{ color: "#F9EFEC", fontSize: { xs: "15px", lg: "30px" }, fontWeight: "500" }}>{t("E.service2Price")}</Typography>
                        </Box>
                    </Box>
                    <Box sx={{ width: { xs: "100%", lg: "48%" }, height: "350px", backgroundColor: "#1A1A1A", borderRadius: "24px", padding: "40px" }}>
                        <Box sx={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <Box sx={{ display: "flex", alignItems: "center", gap: '10px' }}>
                                <Box><img src={img2} alt="" /></Box>
                                <Typography sx={{ color: "#F9EFEC", fontSize: { xs: "20px", lg: "30px" }, fontWeight: "600" }}>{t("E.service3Title")}</Typography>
                            </Box>
                            <Box sx={{ display: "flex", alignItems: "center", gap: '10px', cursor: "pointer" }}>
                                <Box><img src={img} alt="" /></Box>
                                <Typography sx={{ color: "#B3B3B2", fontSize: { xs: "20px", lg: "20px" }, fontWeight: "500" }}>{t("E.bookCall")}</Typography>
                            </Box>
                        </Box>
                        <Box sx={{ marginTop: "20px" }}>
                            <Typography sx={{ color: "#B3B3B2", fontSize: { xs: "15px", lg: "18px" }, fontWeight: "400" }}>{t("E.service3Desc")}</Typography>
                        </Box>
                        <Box sx={{ marginTop: "20px", display: "flex", justifyContent: "end" }}>
                            <Typography sx={{ color: "#F9EFEC", fontSize: { xs: "15px", lg: "30px" }, fontWeight: "500" }}>{t("E.service3Price")}</Typography>
                        </Box>
                    </Box>
                    <Box sx={{ width: { xs: "100%", lg: "48%" }, height: "350px", backgroundColor: "#1A1A1A", borderRadius: "24px", padding: "40px" }}>
                        <Box sx={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <Box sx={{ display: "flex", alignItems: "center", gap: '10px' }}>
                                <Box><img src={img2} alt="" /></Box>
                                <Typography sx={{ color: "#F9EFEC", fontSize: { xs: "20px", lg: "30px" }, fontWeight: "600" }}>{t("E.service4Title")}</Typography>
                            </Box>
                            <Box sx={{ display: "flex", alignItems: "center", gap: '10px', cursor: "pointer" }}>
                                <Box><img src={img} alt="" /></Box>
                                <Typography sx={{ color: "#B3B3B2", fontSize: { xs: "20px", lg: "20px" }, fontWeight: "500" }}>{t("E.bookCall")}</Typography>
                            </Box>
                        </Box>
                        <Box sx={{ marginTop: "20px" }}>
                            <Typography sx={{ color: "#B3B3B2", fontSize: { xs: "15px", lg: "18px" }, fontWeight: "400" }}>{t("E.service4Desc")}</Typography>
                        </Box>
                        <Box sx={{ marginTop: "20px", display: "flex", justifyContent: "end" }}>
                            <Typography sx={{ color: "#F9EFEC", fontSize: { xs: "15px", lg: "30px" }, fontWeight: "500" }}>{t("E.service4Price")}</Typography>
                        </Box>
                    </Box>

                </Box>
            </Box>

        </>
    )
}
