import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import img from "../assets/Button (2).png";
import img2 from "../assets/image copy 2.png";
import img3 from "../assets/image copy 3.png"
import img4 from "../assets/image copy 4.png"
import Button from "@mui/material/Button";
import { useTranslation } from "react-i18next";

export default function Section4() {
    const { t, i18n } = useTranslation();
      function TranslateClick(lang) {
        i18n.changeLanguage(lang);
      }
    return (
        <>
            <Box sx={{ width: "100%", height: "156px", backgroundColor: "#1A1A1A", display: "flex", alignItems: "center", paddingLeft: "15px", borderRadius: "24px", marginTop: "20px" }}>
                <Typography sx={{ color: "#F9EFEC", fontSize: { xs: "20px", lg: "40px" }, fontWeight: "600" }}>
                    {t("E.worksTitle")}
                </Typography>
            </Box>
            <Box sx={{ width: "100%", height: "auto", border: "1px solid #1F1F1F", padding: "15px", marginTop: "20px", borderRadius: "24px" }}>
                <Box sx={{ width: "100%", height: "auto", display: "flex", justifyContent: "space-between", flexDirection: { xs: "column", lg: "row" }, gap: "20px" }}>
                    <Box sx={{ width: { xs: "100%", lg: "32%" }, height: "400px", padding: "20px", backgroundColor: "#1A1A1A", borderRadius: "24px" }}>
                        <Box sx={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <Box sx={{ display: "flex", alignItems: "center", gap: '10px' }}>
                                <Box><img src={img2} alt="" /></Box>
                                <Typography sx={{ color: "#F9EFEC", fontSize: { xs: "12px", lg: "18px" }, fontWeight: "600" }}>{t("E.work1Title")}</Typography>
                            </Box>
                            <Box sx={{ display: "flex", alignItems: "center", gap: '10px', cursor: "pointer" }}>
                                <Box><img src={img} alt="" /></Box>
                                <Typography sx={{ color: "#B3B3B2", fontSize: { xs: "20px", lg: "20px" }, fontWeight: "500" }}>{t("E.details")}</Typography>
                            </Box>
                        </Box>
                        <Box sx={{ marginTop: "20px", display: "flex", alignItems: "center", gap: "5px", padding: "5px", borderRadius: "10px", backgroundColor: "#1F1F1F" }}>
                            <span style={{ color: "#B3B3B2", fontSize: "18px" }}>{t("E.categoryLabel")}</span>
                            <Box sx={{ width: "4px", height: "4px", backgroundColor: "#CE7D63", borderRadius: "50%" }}></Box>
                            <span style={{ color: "#E6E6E6", fontSize: "18px" }}>{t("E.work1Category1")}</span>
                        </Box>
                        <Box sx={{ marginTop: "20px", display: "flex", alignItems: "center", gap: "5px", padding: "5px", borderRadius: "10px", backgroundColor: "#1F1F1F" }}>
                            <span style={{ color: "#B3B3B2", fontSize: "18px" }}>{t("E.categoryLabel")}</span>
                            <Box sx={{ width: "4px", height: "4px", backgroundColor: "#CE7D63", borderRadius: "50%" }}></Box>
                            <span style={{ color: "#E6E6E6", fontSize: "18px" }}>{t("E.work1Category2")}</span>
                        </Box>
                        <Typography sx={{ color: "#B3B3B2", fontSize: { xs: "12px", lg: "18px" }, fontWeight: "400", marginTop: "20px" }}>
                            {t("E.work1Desc")}
                        </Typography>
                    </Box>
                    <Box><img style={{ width: "95%", height: "390px", marginLeft: "15px", borderRadius: "24px", objectFit: "cover" }} src={img3} alt="" /></Box>
                    <Box sx={{ width: { xs: "100%", lg: "32%" }, height: "400px" }}>
                        <Box sx={{ width: "100%", height: "200px", backgroundColor: "#1A1A1A", borderRadius: "24px", padding: "20px" }}>
                            <Typography sx={{ color: "#FFFFFF", fontSize: "18px", fontWeight: "600" }}>{t("E.techUsed")}</Typography>
                            <Box sx={{ display: "flex", flexWrap: "wrap", marginTop: "20px", gap: "8px" }}>
                                <Box sx={{ padding: "10px", borderRadius: "24px", backgroundColor: "#1F1F1F", color: "#FFFFFF" }}>React Native</Box>
                                <Box sx={{ padding: "10px", borderRadius: "24px", backgroundColor: "#1F1F1F", color: "#FFFFFF" }}>Expo</Box>
                                <Box sx={{ padding: "10px", borderRadius: "24px", backgroundColor: "#1F1F1F", color: "#FFFFFF" }}>Redux</Box>
                                <Box sx={{ padding: "10px", borderRadius: "24px", backgroundColor: "#1F1F1F", color: "#FFFFFF" }}>Node.js</Box>
                            </Box>
                        </Box>
                        <Box sx={{ width: "100%", height: "90px", backgroundColor: "#1A1A1A", borderRadius: "24px", marginTop: "10px", padding: "20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                            <Typography sx={{ color: "#FFFFFF", fontSize: "12px", fontWeight: "600" }}>{t("E.techUsed")}</Typography>
                            <Box><img src={img4} alt="" /></Box>
                        </Box>
                        <Button sx={{ color: "#0F0F0F", backgroundColor: "#CE7D63", borderRadius: "24px", marginTop: "10px", width: "100%", height: "90px", fontWeight: "600" }}>
                            {t("E.bookCall")}
                        </Button>
                    </Box>
                </Box>
            </Box>
            <Box sx={{ width: "100%", height: "auto", border: "1px solid #1F1F1F", padding: "15px", marginTop: "20px", borderRadius: "24px" }}>
                <Box sx={{ width: "100%", height: "auto", display: "flex", justifyContent: "space-between", flexDirection: { xs: "column", lg: "row" }, gap: "20px" }}>
                    <Box sx={{ width: { xs: "100%", lg: "32%" }, height: "400px", padding: "20px", backgroundColor: "#1A1A1A", borderRadius: "24px" }}>
                        <Box sx={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <Box sx={{ display: "flex", alignItems: "center", gap: '10px' }}>
                                <Box><img src={img2} alt="" /></Box>
                                <Typography sx={{ color: "#F9EFEC", fontSize: { xs: "12px", lg: "18px" }, fontWeight: "600" }}>{t("E.work2Title")}</Typography>
                            </Box>
                            <Box sx={{ display: "flex", alignItems: "center", gap: '10px', cursor: "pointer" }}>
                                <Box><img src={img} alt="" /></Box>
                                <Typography sx={{ color: "#B3B3B2", fontSize: { xs: "20px", lg: "20px" }, fontWeight: "500" }}>{t("E.details")}</Typography>
                            </Box>
                        </Box>
                        <Box sx={{ marginTop: "20px", display: "flex", alignItems: "center", gap: "5px", padding: "5px", borderRadius: "10px", backgroundColor: "#1F1F1F" }}>
                            <span style={{ color: "#B3B3B2", fontSize: "18px" }}>{t("E.categoryLabel")}</span>
                            <Box sx={{ width: "4px", height: "4px", backgroundColor: "#CE7D63", borderRadius: "50%" }}></Box>
                            <span style={{ color: "#E6E6E6", fontSize: "18px" }}>{t("E.work2Category1")}</span>
                        </Box>
                        <Box sx={{ marginTop: "20px", display: "flex", alignItems: "center", gap: "5px", padding: "5px", borderRadius: "10px", backgroundColor: "#1F1F1F" }}>
                            <span style={{ color: "#B3B3B2", fontSize: "18px" }}>{t("E.categoryLabel")}</span>
                            <Box sx={{ width: "4px", height: "4px", backgroundColor: "#CE7D63", borderRadius: "50%" }}></Box>
                            <span style={{ color: "#E6E6E6", fontSize: "18px" }}>{t("E.work2Category2")}</span>
                        </Box>
                        <Typography sx={{ color: "#B3B3B2", fontSize: { xs: "12px", lg: "18px" }, fontWeight: "400", marginTop: "20px" }}>
                            {t("E.work2Desc")}
                        </Typography>
                    </Box>
                    <Box><img style={{ width: "95%", height: "390px", marginLeft: "15px", borderRadius: "24px", objectFit: "cover" }} src={img3} alt="" /></Box>
                    <Box sx={{ width: { xs: "100%", lg: "32%" }, height: "400px" }}>
                        <Box sx={{ width: "100%", height: "200px", backgroundColor: "#1A1A1A", borderRadius: "24px", padding: "20px" }}>
                            <Typography sx={{ color: "#FFFFFF", fontSize: "18px", fontWeight: "600" }}>{t("E.techUsed")}</Typography>
                            <Box sx={{ display: "flex", flexWrap: "wrap", marginTop: "20px", gap: "8px" }}>
                                <Box sx={{ padding: "10px", borderRadius: "24px", backgroundColor: "#1F1F1F", color: "#FFFFFF" }}>React.js</Box>
                                <Box sx={{ padding: "10px", borderRadius: "24px", backgroundColor: "#1F1F1F", color: "#FFFFFF" }}>Tailwind CSS</Box>
                                <Box sx={{ padding: "10px", borderRadius: "24px", backgroundColor: "#1F1F1F", color: "#FFFFFF" }}>GraphQL</Box>
                                <Box sx={{ padding: "10px", borderRadius: "24px", backgroundColor: "#1F1F1F", color: "#FFFFFF" }}>Next.js</Box>
                            </Box>
                        </Box>
                        <Box sx={{ width: "100%", height: "90px", backgroundColor: "#1A1A1A", borderRadius: "24px", marginTop: "10px", padding: "20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                            <Typography sx={{ color: "#FFFFFF", fontSize: "12px", fontWeight: "600" }}>{t("E.techUsed")}</Typography>
                            <Box><img src={img4} alt="" /></Box>
                        </Box>
                        <Button sx={{ color: "#0F0F0F", backgroundColor: "#CE7D63", borderRadius: "24px", marginTop: "10px", width: "100%", height: "90px", fontWeight: "600" }}>
                            {t("E.bookCall")}
                        </Button>
                    </Box>
                </Box>
            </Box>

        </>
    )
}
