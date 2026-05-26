import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import img1 from "../assets/Button (5).png"
import img2 from "../assets/Button (6).png"
import Button from "@mui/material/Button";
import { useTranslation } from "react-i18next";

export default function Section6() {
    const { t, i18n } = useTranslation();
      function TranslateClick(lang) {
        i18n.changeLanguage(lang);
      }
    return (
        <>
            <Box sx={{ width: "100%", height: "156px", backgroundColor: "#1A1A1A", display: "flex", alignItems: "center", paddingLeft: "15px", borderRadius: "24px", marginTop: "20px" }}>
                <Typography sx={{ color: "#F9EFEC", fontSize: { xs: "20px", lg: "40px" }, fontWeight: "600" }}>
                    {t("E.faqTitle")}
                </Typography>
            </Box>

            <Box sx={{ width: "100%", height: "auto", marginTop: "20px", gap: "20px", display: "flex", justifyContent: "space-between", flexDirection: { xs: "column", lg: "row" } }}>
                <Box sx={{ width: { xs: "100%", lg: "55%" } }}>
                    <Box sx={{ width: "100%", height: "auto", backgroundColor: "#1A1A1A", borderRadius: "24px", padding: "40px" }}>
                        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                            <Typography sx={{ fontSize: { xs: "18px", lg: "24px" }, fontWeight: "500", color: "#F9EFEC" }}>
                                {t("E.faq1Question")}
                            </Typography>
                            <Box><img src={img1} alt="" /></Box>
                        </Box>
                        <Typography sx={{ fontSize: { xs: "14px", lg: "18px" }, fontWeight: "400", color: "#B3B3B2", marginTop: "20px" }}>
                            {t("E.faq1Answer")}
                        </Typography>
                    </Box>
                    <Box sx={{ width: "100%", height: "132px", backgroundColor: "#1A1A1A", borderRadius: "24px", padding: "40px", marginTop: "20px", display: "flex", alignItems: "center" }}>
                        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
                            <Typography sx={{ fontSize: { xs: "18px", lg: "24px" }, fontWeight: "500", color: "#F9EFEC" }}>
                                {t("E.faq2Question")}
                            </Typography>
                            <Box><img src={img2} alt="" /></Box>
                        </Box>
                    </Box>
                    <Box sx={{ width: "100%", height: "132px", backgroundColor: "#1A1A1A", borderRadius: "24px", padding: "40px", marginTop: "20px", display: "flex", alignItems: "center" }}>
                        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
                            <Typography sx={{ fontSize: { xs: "18px", lg: "24px" }, fontWeight: "500", color: "#F9EFEC" }}>
                                {t("E.faq3Question")}
                            </Typography>
                            <Box><img src={img2} alt="" /></Box>
                        </Box>
                    </Box>
                    <Box sx={{ width: "100%", height: "132px", backgroundColor: "#1A1A1A", borderRadius: "24px", padding: "40px", marginTop: "20px", display: "flex", alignItems: "center" }}>
                        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
                            <Typography sx={{ fontSize: { xs: "18px", lg: "24px" }, fontWeight: "500", color: "#F9EFEC" }}>
                                {t("E.faq4Question")}
                            </Typography>
                            <Box><img src={img2} alt="" /></Box>
                        </Box>
                    </Box>
                    <Box sx={{ width: "100%", height: "132px", backgroundColor: "#1A1A1A", borderRadius: "24px", padding: "40px", marginTop: "20px", display: "flex", alignItems: "center" }}>
                        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
                            <Typography sx={{ fontSize: { xs: "18px", lg: "24px" }, fontWeight: "500", color: "#F9EFEC" }}>
                                {t("E.faq5Question")}
                            </Typography>
                            <Box><img src={img2} alt="" /></Box>
                        </Box>
                    </Box>
                </Box>
                <Box sx={{ width: { xs: "100%", lg: "43%" }, height: "auto", backgroundColor: "#1A1A1A", borderRadius: "20px", padding: "45px" }}>
                    <Typography sx={{ fontSize: { xs: "18px", lg: "24px" }, fontWeight: "600", color: "#F9EFEC" }}>
                        {t("E.askQuestionTitle")}
                    </Typography>

                    <Typography sx={{ fontSize: { xs: "16px", lg: "20px" }, fontWeight: "500", color: "#F9EFEC", marginTop: "35px" }}>
                        {t("E.inputNameLabel")}
                    </Typography>
                    <input type="text" style={{ width: "100%", height: "75px", borderRadius: "5px", backgroundColor: "#0F0F0F", marginTop: "5px", border: "none", padding: "15px", color: "#FFFFFF", outline: "none" }} />

                    <Typography sx={{ fontSize: { xs: "16px", lg: "20px" }, fontWeight: "500", color: "#F9EFEC", marginTop: "35px" }}>
                        {t("E.inputEmailLabel")}
                    </Typography>
                    <input type="text" style={{ width: "100%", height: "75px", borderRadius: "5px", backgroundColor: "#0F0F0F", marginTop: "5px", border: "none", padding: "15px", color: "#FFFFFF", outline: "none" }} />

                    <Typography sx={{ fontSize: { xs: "16px", lg: "20px" }, fontWeight: "500", color: "#F9EFEC", marginTop: "35px" }}>
                        {t("E.inputQuestionLabel")}
                    </Typography>
                    <textarea style={{ width: "100%", height: "150px", borderRadius: "5px", backgroundColor: "#0F0F0F", marginTop: "5px", border: "none", padding: "15px", color: "#FFFFFF", outline: "none", fontFamily: "inherit", fontSize: "16px" }} />

                    <Button sx={{ marginTop: "25px", color: "#0F0F0F", width: "100%", height: "75px", borderRadius: "5px", backgroundColor: "#CE7D63", fontWeight: "600", fontSize: "18px" }}>
                        {t("E.sendButton")}
                    </Button>
                </Box>
            </Box>

        </>
    )
}
