import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import img from "../assets/Icon Container.png"
import img1 from "../assets/Button (2).png"
import { useTranslation } from "react-i18next";


export default function Footer() {
    const { t, i18n } = useTranslation();
    function TranslateClick(lang) {
        i18n.changeLanguage(lang);
    }
    return (
        <>
            <Box sx={{ backgroundColor: "#CE7D63", width: "100%", height: { xs: "auto", lg: "305px" }, borderRadius: "9px", display: { xs: "block", lg: "flex" }, padding: "20px", marginTop: "35px" }}>
                <Box sx={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
                    <Typography sx={{ fontWeight: "500", fontSize: { xs: "22px", lg: "58px" }, color: "#0F0F0F" }}>
                        {t("E.transformTitle")}
                    </Typography>
                    <Typography sx={{ fontWeight: "400", fontSize: "18px", color: "#262626", marginTop: { xs: "15px", lg: "0px" } }}>
                        {t("E.transformDesc")}
                    </Typography>
                </Box>
                <Box sx={{ width: { xs: "100%", lg: "80%" }, display: "flex", justifyContent: "center", alignItems: "end", marginBottom: { xs: "0px", lg: "80px" }, marginTop: "15px" }}>
                    <Box>
                        <Button sx={{ backgroundColor: "#0F0F0F", color: "#F3DFD8", paddingLeft: "15px", paddingRight: "15px", paddingTop: "15px", paddingBottom: "15px", borderRadius: "8px" }}>
                            {t("E.getInTouch")}
                        </Button>
                    </Box>
                </Box>
            </Box>
            <Box sx={{ width: "100%", height: "70px", backgroundColor: "#1A1A1A", borderRadius: "9px", marginTop: "20px", display: { xs: "none", lg: "flex" }, alignItems: "center", gap: "25px", paddingLeft: "5px", paddingRight: "5px" }}>
                <Typography sx={{ fontWeight: "400", fontSize: "20px", color: "#676665" }}>{t("E.followUs")}</Typography>
                <Box sx={{ width: "7px", height: "7px", backgroundColor: "#CE7D63", borderRadius: "50%" }}></Box>
                <Typography sx={{ fontWeight: "400", fontSize: "20px", color: "#676665" }}>{t("E.followUs")}</Typography>
                <Box sx={{ width: "7px", height: "7px", backgroundColor: "#CE7D63", borderRadius: "50%" }}></Box>
                <Typography sx={{ fontWeight: "400", fontSize: "20px", color: "#676665" }}>{t("E.followUs")}</Typography>
                <Box sx={{ width: "7px", height: "7px", backgroundColor: "#CE7D63", borderRadius: "50%" }}></Box>
                <Typography sx={{ fontWeight: "400", fontSize: "20px", color: "#676665" }}>{t("E.followUs")}</Typography>
                <Box sx={{ width: "7px", height: "7px", backgroundColor: "#CE7D63", borderRadius: "50%" }}></Box>
                <Typography sx={{ fontWeight: "400", fontSize: "20px", color: "#676665" }}>{t("E.followUs")}</Typography>
            </Box>
            <Box sx={{ width: "100%", display: "flex", flexDirection: { xs: "column", lg: "row" }, marginTop: "25px", gap: "20px" }}>
                <Box sx={{ width: "22%", height: "260px", backgroundColor: "#1A1A1A", borderRadius: "9px", padding: "20px", display: { xs: "none", lg: "block" } }}>
                    <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                        <Box><img src={img} alt="" /></Box>
                        <Box><img src={img1} alt="" /></Box>
                    </Box>
                    <Typography sx={{ fontWeight: "500", fontSize: "30px", color: "#F9EFEC", marginTop: "50px" }}>{t("E.instagram")}</Typography>
                    <Typography sx={{ fontWeight: "400", fontSize: "18px", color: "#B3B3B2" }}>{t("E.instagramDesc")}</Typography>
                </Box>
                <Box sx={{ width: "22%", height: "260px", backgroundColor: "#1A1A1A", borderRadius: "9px", padding: "20px", display: { xs: "none", lg: "block" } }}>
                    <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                        <Box><img src={img} alt="" /></Box>
                        <Box><img src={img1} alt="" /></Box>
                    </Box>
                    <Typography sx={{ fontWeight: "500", fontSize: "30px", color: "#F9EFEC", marginTop: "50px" }}>{t("E.instagram")}</Typography>
                    <Typography sx={{ fontWeight: "400", fontSize: "18px", color: "#B3B3B2" }}>{t("E.instagramDesc")}</Typography>
                </Box>
                <Box sx={{ display: { xs: "flex", lg: "none" }, justifyContent: "space-between", padding: "10px" }}>
                    <Box><Box><img src={img} alt="" /></Box></Box>
                    <Box><Box><img src={img} alt="" /></Box></Box>
                    <Box><Box><img src={img} alt="" /></Box></Box>
                    <Box><Box><img src={img} alt="" /></Box></Box>
                </Box>
                <Box sx={{ width: { xs: "100%", lg: "54%" }, height: { xs: "400px", lg: "260px" }, backgroundColor: "#1A1A1A", borderRadius: "9px", display: "flex", flexWrap: { xs: "wrap", lg: "nowrap" }, justifyContent: "space-between", padding: "20px" }}>
                    <Box sx={{ width: { xs: "50%", lg: "25%" } }}>
                        <Typography sx={{ fontWeight: "700", fontSize: "22px", color: "#F3DFD8" }}>{t("E.1")}</Typography>
                        <Typography sx={{ fontWeight: "400", fontSize: "18px", color: "#81807E", marginTop: "10px" }}>{t("E.whyUs")}</Typography>
                        <Typography sx={{ fontWeight: "400", fontSize: "18px", color: "#81807E", marginTop: "5px" }}>{t("E.about")}</Typography>
                        <Typography sx={{ fontWeight: "400", fontSize: "18px", color: "#81807E", marginTop: "5px" }}>{t("E.testimonials")}</Typography>
                        <Typography sx={{ fontWeight: "400", fontSize: "18px", color: "#81807E", marginTop: "5px" }}>{t("E.faqs")}</Typography>
                    </Box>
                    <Box sx={{ width: { xs: "50%", lg: "25%" } }}>
                        <Typography sx={{ fontWeight: "700", fontSize: "22px", color: "#F3DFD8" }}>{t("E.services")}</Typography>
                        <Typography sx={{ fontWeight: "400", fontSize: "18px", color: "#81807E", marginTop: "10px" }}>{t("E.whyUs")}</Typography>
                        <Typography sx={{ fontWeight: "400", fontSize: "18px", color: "#81807E", marginTop: "5px" }}>{t("E.about")}</Typography>
                        <Typography sx={{ fontWeight: "400", fontSize: "18px", color: "#81807E", marginTop: "5px" }}>{t("E.testimonials")}</Typography>
                        <Typography sx={{ fontWeight: "400", fontSize: "18px", color: "#81807E", marginTop: "5px" }}>{t("E.faqs")}</Typography>
                    </Box>
                    <Box sx={{ width: { xs: "50%", lg: "25%" } }}>
                        <Typography sx={{ fontWeight: "700", fontSize: "22px", color: "#F3DFD8" }}>{t("E.projects")}</Typography>
                        <Typography sx={{ fontWeight: "400", fontSize: "18px", color: "#81807E", marginTop: "10px" }}>{t("E.whyUs")}</Typography>
                        <Typography sx={{ fontWeight: "400", fontSize: "18px", color: "#81807E", marginTop: "5px" }}>{t("E.about")}</Typography>
                        <Typography sx={{ fontWeight: "400", fontSize: "18px", color: "#81807E", marginTop: "5px" }}>{t("E.testimonials")}</Typography>
                        <Typography sx={{ fontWeight: "400", fontSize: "18px", color: "#81807E", marginTop: "5px" }}>{t("E.faqs")}</Typography>
                    </Box>
                    <Box sx={{ width: { xs: "50%", lg: "25%" } }}>
                        <Typography sx={{ fontWeight: "700", fontSize: "22px", color: "#F3DFD8" }}>{t("E.blogs")}</Typography>
                        <Typography sx={{ fontWeight: "400", fontSize: "18px", color: "#81807E", marginTop: "10px" }}>{t("E.whyUs")}</Typography>
                        <Typography sx={{ fontWeight: "400", fontSize: "18px", color: "#81807E", marginTop: "5px" }}>{t("E.about")}</Typography>
                        <Typography sx={{ fontWeight: "400", fontSize: "18px", color: "#81807E", marginTop: "5px" }}>{t("E.testimonials")}</Typography>
                        <Typography sx={{ fontWeight: "400", fontSize: "18px", color: "#81807E", marginTop: "5px" }}>{t("E.faqs")}</Typography>
                    </Box>
                </Box>
            </Box>



            <Box sx={{ width: "100%", display: "flex", marginTop: "25px", gap: "20px" }}>
                <Box sx={{ display: { xs: "none", lg: "block" }, width: "22%", height: "260px", backgroundColor: "#1A1A1A", borderRadius: "9px", padding: "20px" }}>
                    <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                        <Box><img src={img} alt="" /></Box>
                        <Box><img src={img1} alt="" /></Box>
                    </Box>
                    <Typography sx={{ fontWeight: "500", fontSize: "30px", color: "#F9EFEC", marginTop: "50px" }}>{t("E.instagram")}</Typography>
                    <Typography sx={{ fontWeight: "400", fontSize: "18px", color: "#B3B3B2" }}>{t("E.instagramDesc")}</Typography>
                </Box>
                <Box sx={{ display: { xs: "none", lg: "block" }, width: "22%", height: "260px", backgroundColor: "#1A1A1A", borderRadius: "9px", padding: "20px" }}>
                    <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                        <Box><img src={img} alt="" /></Box>
                        <Box><img src={img1} alt="" /></Box>
                    </Box>
                    <Typography sx={{ fontWeight: "500", fontSize: "30px", color: "#F9EFEC", marginTop: "50px" }}>{t("E.instagram")}</Typography>
                    <Typography sx={{ fontWeight: "400", fontSize: "18px", color: "#B3B3B2" }}>{t("E.instagramDesc")}</Typography>
                </Box>
                <Box sx={{ width: { xs: "100%", lg: "54%" }, height: "260px" }}>
                    <Box sx={{ width: "100%", height: "140px", backgroundColor: "#1A1A1A", borderRadius: "9px", display: "flex", justifyContent: "center", gap: "20px", alignItems: "center" }}>
                        <Typography sx={{ fontWeight: "500", fontSize: { xs: "18px", lg: "30px" }, color: "#F9EFEC" }}>
                            {t("E.subscribeTitle")}
                        </Typography>
                        <input
                            type="text"
                            placeholder={t("E.emailPlaceholder")}
                            style={{ color: "#676665", width: "20%", borderBottom: "1px solid #676665", background: "none", outline: "none", borderTop: "none", borderLeft: "none", borderRight: "none" }}
                        />
                    </Box>
                    <Box sx={{ width: "100%", height: "100px", backgroundColor: "#1A1A1A", borderRadius: "9px", display: "flex", marginTop: "20px", alignItems: "center", justifyContent: "space-between", padding: "20px" }}>
                        <Typography sx={{ fontWeight: "400", fontSize: { xs: "10px", lg: "18px" }, color: "#B3B3B2" }}>
                            © 2026 NextGen. {t("E.allRightsReserved")}
                        </Typography>
                        <Typography sx={{ fontWeight: "400", fontSize: { xs: "10px", lg: "18px" }, color: "#B3B3B2" }}>
                            {t("E.termsAndPrivacy")}
                        </Typography>
                    </Box>
                </Box>
            </Box>

        </>
    )
}
