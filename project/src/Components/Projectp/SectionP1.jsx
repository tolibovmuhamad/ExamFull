import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import img from "../../assets/Card (8).png"
import { useTranslation } from "react-i18next";



export default function SectionPS1() {
  const { t, i18n } = useTranslation();
    function TranslateClick(lang) {
      i18n.changeLanguage(lang);
    }
  return (
    <>
      <Box sx={{ display: "flex", marginTop: "35px", gap: "10px", backgroundColor: "#1A1A1A", borderRadius: "24px" }}>
        <Box sx={{ width: { xs: '100%', lg: "60%" }, height: "550px", backgroundColor: "#1A1A1A", borderRadius: "24px", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: "20px", gap: "20px" }}>
          <Box sx={{ padding: { xs: "10px", lg: "40px" } }}>
            <Typography sx={{ color: "#F9EFEC", fontSize: { xs: "28px", lg: "60px" }, fontWeight: "600" }}>
              {t("E.comprehensiveTitle.part1")} <br /> {t("E.comprehensiveTitle.part2")}
            </Typography>
            <Typography sx={{ color: "#676665", fontSize: "18px", fontWeight: "400", marginTop: "15px" }}>
              {t("E.comprehensiveDesc")}
            </Typography>
          </Box>
        </Box>
        <Box sx={{ width: "38%", height: "550px", backgroundColor: "#1A1A1A", borderRadius: "24px", display: { xs: "none", lg: "flex" }, flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
          <Box><img style={{ borderRadius: "24px", width: "100%" }} src={img} alt="" /></Box>
        </Box>
      </Box>
    </>
  )
}
