import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import img from "../../assets/image copy 6.png"
import img1 from "../../assets/image copy 7.png"
import img2 from "../../assets/image copy 8.png"
import { useTranslation } from "react-i18next";

export default function SectionB1() {
    const { t, i18n } = useTranslation();
      function TranslateClick(lang) {
        i18n.changeLanguage(lang);
      }
    return (
        <>
            <Box sx={{ width: "100%", height: "auto", border: "1px solid #1F1F1F", padding: "20px", borderRadius: "24px", marginTop: "60px", gap: "15px" }}>
                <Box sx={{ width: "100%", height: "150px", borderRadius: "24px", backgroundColor: "#1A1A1A", padding: "30px" }}>
                    <Typography sx={{ color: "#F9EFEC", fontSize: "48px" }}>
                        {t("E.blogsTitle")}
                    </Typography>
                </Box>

                <Box sx={{ display: "flex", flexWrap: "wrap", width: "100%", marginTop: "20px", justifyContent: "space-between", gap: "20px" }}>
                    <Box sx={{ width: "32%", display: { xs: "none", lg: "block" } }}><img src={img} alt="" /></Box>
                    <Box sx={{ width: "64%", display: { xs: "none", lg: "block" }, height: "355px", backgroundColor: "#1A1A1A", borderRadius: "24px", padding: "30px" }}>
                        <Typography sx={{ color: "#F9EFEC", fontSize: "30px" }}>{t("E.blogMainTitle")}</Typography>
                        <Box sx={{ display: "flex", gap: "10px", marginTop: '20px' }}>
                            <Box sx={{ display: "flex", alignItems: "center", gap: "4px", backgroundColor: "#262626", borderRadius: "15px", padding: "5px" }}>
                                <span style={{ fontSize: "16px", color: "#B3B3B2" }}>{t("E.blogMetaDate")}</span>
                                <Box sx={{ width: "4px", height: "4px", backgroundColor: "#CE7D63", borderRadius: "50%" }}></Box>
                                <span style={{ fontSize: "16px", color: "#E6E6E6" }}>2026</span>
                            </Box>
                            <Box sx={{ display: "flex", alignItems: "center", gap: "4px", backgroundColor: "#262626", borderRadius: "15px", padding: "5px" }}>
                                <span style={{ fontSize: "16px", color: "#B3B3B2" }}>{t("E.blogMetaCategory")}</span>
                                <Box sx={{ width: "4px", height: "4px", backgroundColor: "#CE7D63", borderRadius: "50%" }}></Box>
                                <span style={{ fontSize: "16px", color: "#E6E6E6" }}>{t("E.blogMainCat")}</span>
                            </Box>
                            <Box sx={{ display: "flex", alignItems: "center", gap: "4px", backgroundColor: "#262626", borderRadius: "15px", padding: "5px" }}>
                                <span style={{ fontSize: "16px", color: "#B3B3B2" }}>{t("E.blogMetaRead")}</span>
                                <Box sx={{ width: "4px", height: "4px", backgroundColor: "#CE7D63", borderRadius: "50%" }}></Box>
                                <span style={{ fontSize: "16px", color: "#E6E6E6" }}>5 min</span>
                            </Box>
                        </Box>
                        <Typography sx={{ color: "#B3B3B2", fontSize: "18px", marginTop: "20px" }}>
                            {t("E.blogMainDesc")}
                        </Typography>
                        <Box sx={{ display: "flex", gap: "10px", marginTop: "20px", alignItems: "center", cursor: "pointer" }}>
                            <Box><img src={img1} alt="" /></Box>
                            <Typography sx={{ color: "#B3B3B2", fontSize: "18px" }}>{t("E.readFullBlog")}</Typography>
                        </Box>
                    </Box>
                    <Box sx={{ width: { xs: "100%", lg: "32%" }, height: "auto", backgroundColor: "#1A1A1A", borderRadius: "24px", padding: "20px" }}>
                        <Box><img src={img2} alt="" /></Box>
                        <Typography sx={{ color: "#F9EFEC", fontSize: "24px", marginTop: "15px" }}>{t("E.blog2Title")}</Typography>
                        <Typography sx={{ color: "#B3B3B2", fontSize: "18px", marginTop: "15px" }}>{t("E.blog2Desc")}</Typography>
                        <Box sx={{ display: "flex", gap: "10px", marginTop: "20px", alignItems: "center", cursor: "pointer" }}>
                            <Box><img src={img1} alt="" /></Box>
                            <Typography sx={{ color: "#B3B3B2", fontSize: "18px" }}>{t("E.readFullBlog")}</Typography>
                        </Box>
                    </Box>
                    <Box sx={{ width: { xs: "100%", lg: "32%" }, height: "auto", backgroundColor: "#1A1A1A", borderRadius: "24px", padding: "20px" }}>
                        <Box><img src={img2} alt="" /></Box>
                        <Typography sx={{ color: "#F9EFEC", fontSize: "24px", marginTop: "15px" }}>{t("E.blog3Title")}</Typography>
                        <Typography sx={{ color: "#B3B3B2", fontSize: "18px", marginTop: "15px" }}>{t("E.blog3Desc")}</Typography>
                        <Box sx={{ display: "flex", gap: "10px", marginTop: "20px", alignItems: "center", cursor: "pointer" }}>
                            <Box><img src={img1} alt="" /></Box>
                            <Typography sx={{ color: "#B3B3B2", fontSize: "18px" }}>{t("E.readFullBlog")}</Typography>
                        </Box>
                    </Box>
                    <Box sx={{ width: "32%", display: { xs: "none", lg: "block" }, height: "auto", backgroundColor: "#1A1A1A", borderRadius: "24px", padding: "20px" }}>
                        <Box><img src={img2} alt="" /></Box>
                        <Typography sx={{ color: "#F9EFEC", fontSize: "24px", marginTop: "15px" }}>{t("E.blog4Title")}</Typography>
                        <Typography sx={{ color: "#B3B3B2", fontSize: "18px", marginTop: "15px" }}>{t("E.blog4Desc")}</Typography>
                        <Box sx={{ display: "flex", gap: "10px", marginTop: "20px", alignItems: "center", cursor: "pointer" }}>
                            <Box><img src={img1} alt="" /></Box>
                            <Typography sx={{ color: "#B3B3B2", fontSize: "18px" }}>{t("E.readFullBlog")}</Typography>
                        </Box>
                    </Box>
                </Box>
            </Box>
        </>
    )
}
