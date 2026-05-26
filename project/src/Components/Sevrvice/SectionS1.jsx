import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import img from "../../assets/image copy 5.png"
import { useTranslation } from "react-i18next";



export default function SectionS1() {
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
              {t("E.comprehensiveTitle.part1")} <br /> {t("E.comprehensiveTitle.part2")}
            </Typography>
            <Typography sx={{ color: "#676665", fontSize: "18px", fontWeight: "400", marginTop: "15px" }}>
              {t("E.comprehensiveDesc")}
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
          <Box><img style={{ borderRadius: "24px", width: "100%", height: "100%", objectFit: "cover" }} src={img} alt="" /></Box>
        </Box>
      </Box>
    </>
  )
}
