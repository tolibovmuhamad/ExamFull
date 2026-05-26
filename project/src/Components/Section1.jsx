import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import img from "../assets/image copy.png"
import img2 from "../assets/Button (2).png"
import { useTranslation } from "react-i18next";

export default function Section1() {
  const { t, i18n } = useTranslation();
    function TranslateClick(lang) {
      i18n.changeLanguage(lang);
    }
  return (
    <>
      <Box sx={{ display: "flex", marginTop: "35px", gap: "10px" }}>
        <Box sx={{ width: { xs: '100%', lg: "60%" }, height: "550px", backgroundColor: "#1A1A1A", borderRadius: "24px", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: "20px" }}>
          <Box sx={{ padding: { xs: "10px", lg: "40px" } }}>
            <Typography sx={{ color: "#F9EFEC", fontSize: { xs: "28px", lg: "60px" }, fontWeight: "600" }}>
              {t("E.heroTitle.part1")} <br /> {t("E.heroTitle.part2")}
            </Typography>
            <Typography sx={{ color: "#676665", fontSize: "18px", fontWeight: "400" }}>
              {t("E.heroDesc")}
            </Typography>
          </Box>
          <Box sx={{ width: "100%", height: "70px", backgroundColor: "#0F0F0F", borderRadius: "9px", display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "60px", paddingLeft: "5px", paddingRight: "5px" }}>
            <Typography sx={{ fontWeight: "400", fontSize: { xs: "10px", lg: "18px" }, color: "#676665" }}>{t("E.followUs")}</Typography>
            <Box sx={{ width: "7px", height: "7px", backgroundColor: "#CE7D63", borderRadius: "50%" }}></Box>
            <Typography sx={{ fontWeight: "400", fontSize: { xs: "10px", lg: "18px" }, color: "#676665" }}>{t("E.followUs")}</Typography>
            <Box sx={{ width: "7px", height: "7px", backgroundColor: "#CE7D63", borderRadius: "50%" }}></Box>
            <Typography sx={{ fontWeight: "400", fontSize: { xs: "10px", lg: "18px" }, color: "#676665" }}>{t("E.followUs")}</Typography>
            <Box sx={{ width: "7px", height: "7px", backgroundColor: "#CE7D63", borderRadius: "50%" }}></Box>
          </Box>
        </Box>

        <Box sx={{ width: "38%", height: "550px", backgroundColor: "#1A1A1A", borderRadius: "24px", display: { xs: "none", lg: "flex" }, flexDirection: "column" }}>
          <Box><img style={{ borderRadius: "24px" }} src={img} alt="" /></Box>
          <Box sx={{ padding: "10px" }}>
            <Typography sx={{ color: "#F9EFEC", fontSize: "24px", fontWeight: "500" }}>{t("E.estateinTitle")}</Typography>
            <Typography sx={{ color: "#B3B3B2", fontSize: "18px", fontWeight: "400", marginTop: "5px" }}>{t("E.estateinDesc")}</Typography>
          </Box>
        </Box>
      </Box>

      <Box sx={{ width: "100%", height: { xs: "auto", lg: "190px" }, borderRadius: "24px", display: "flex", justifyContent: "space-between", padding: "10px", border: "1px solid #1F1F1F", marginTop: "20px", flexWrap: { xs: "wrap", lg: "nowrap" }, gap: { xs: "10px", lg: "0px" } }}>
        <Box sx={{ width: { xs: "48%", lg: "16%" }, height: "150px", display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column", gap: "3px", borderRadius: "24px", backgroundColor: "#1F1F1F" }}>
          <Typography sx={{ color: "#B3B3B2", fontSize: "18px", fontWeight: "500" }}>{t("E.statsClients")}</Typography>
          <Typography sx={{ color: "#DA9E8B", fontSize: "60px", fontWeight: "600" }}>200+</Typography>
        </Box>
        <Box sx={{ width: { xs: "48%", lg: "16%" }, height: "150px", display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column", gap: "3px", borderRadius: "24px", backgroundColor: "#1F1F1F" }}>
          <Typography sx={{ color: "#B3B3B2", fontSize: "18px", fontWeight: "500" }}>{t("E.statsProjects")}</Typography>
          <Typography sx={{ color: "#DA9E8B", fontSize: "60px", fontWeight: "600" }}>150+</Typography>
        </Box>
        <Box sx={{ width: { xs: "48%", lg: "16%" }, height: "150px", display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column", gap: "3px", borderRadius: "24px", backgroundColor: "#1F1F1F" }}>
          <Typography sx={{ color: "#B3B3B2", fontSize: "18px", fontWeight: "500" }}>{t("E.statsExperience")}</Typography>
          <Typography sx={{ color: "#DA9E8B", fontSize: "60px", fontWeight: "600" }}>5+</Typography>
        </Box>
        <Box sx={{ width: { xs: "48%", lg: "16%" }, height: "150px", display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column", gap: "3px", borderRadius: "24px", backgroundColor: "#1F1F1F" }}>
          <Typography sx={{ color: "#B3B3B2", fontSize: "18px", fontWeight: "500" }}>{t("E.statsAwards")}</Typography>
          <Typography sx={{ color: "#DA9E8B", fontSize: "60px", fontWeight: "600" }}>10+</Typography>
        </Box>
        <Box sx={{ width: { xs: "100%", lg: "16%" }, height: "150px", display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column", gap: "3px", borderRadius: "24px", backgroundColor: "#1F1F1F" }}>
          <Typography sx={{ color: "#B3B3B2", fontSize: "18px", fontWeight: "500" }}>{t("E.statsCountries")}</Typography>
          <Typography sx={{ color: "#DA9E8B", fontSize: "60px", fontWeight: "600" }}>15+</Typography>
        </Box>
        <Box sx={{ width: { xs: "100%", lg: "16%" }, height: "150px", display: "flex", justifyContent: "center", alignItems: "center", gap: "5px", borderRadius: "24px", backgroundColor: "#1F1F1F", cursor: "pointer" }}>
          <Box><img src={img2} alt="" /></Box>
          <Typography sx={{ color: "#B3B3B2", fontSize: "20px", fontWeight: "500" }}>{t("E.knowMore")}</Typography>
        </Box>
      </Box>

    </>
  )
}
