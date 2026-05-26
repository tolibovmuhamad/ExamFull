import Box from '@mui/material/Box';
import img from "../../src/assets/Logo (1).svg"
import img2 from "../../src/assets/Button (3).png"
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Header() {
  const { t, i18n } = useTranslation();
  function TranslateClick(lang) {
    i18n.changeLanguage(lang);
  }
  return (
    <>
      <Box className='w-[100%] h-[100px] bg-[#1A1A1A] px-5' sx={{ borderRadius: "11px", marginTop: "15px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Box><img src={img} alt="" /></Box>
        <Box sx={{ display: 'flex', gap: "10px" }}>
          <Button onClick={() => TranslateClick('en')} sx={{ backgroundColor: "#0F0F0F", color: "#E7BEB1", paddingLeft: "15px", paddingRight: "15px", paddingTop: "15px", paddingBottom: "15px", borderRadius: "10px" }}>EN</Button>
          <Button onClick={() => TranslateClick('ru')} sx={{ backgroundColor: "#0F0F0F", color: "#E7BEB1", paddingLeft: "15px", paddingRight: "15px", paddingTop: "15px", paddingBottom: "15px", borderRadius: "10px" }}>RU</Button>
        </Box>
        <Box sx={{ gap: "10px", display: { xs: 'none', lg: 'flex' } }}>
          <Button component={Link} to="/" sx={{ backgroundColor: "#0F0F0F", color: "#E7BEB1", paddingLeft: "15px", paddingRight: "15px", paddingTop: "15px", paddingBottom: "15px", borderRadius: "10px" }}>{t("E.1")}</Button>
          <Button component={Link} to="/services" sx={{ backgroundColor: "#0F0F0F", color: "#81807E", paddingLeft: "15px", paddingRight: "15px", paddingTop: "15px", paddingBottom: "15px", borderRadius: "10px" }}>{t("E.services")}</Button>
          <Button component={Link} to="/projects" sx={{ backgroundColor: "#0F0F0F", color: "#81807E", paddingLeft: "15px", paddingRight: "15px", paddingTop: "15px", paddingBottom: "15px", borderRadius: "10px" }}>{t("E.projects")}</Button>
          <Button component={Link} to="/about" sx={{ backgroundColor: "#0F0F0F", color: "#81807E", paddingLeft: "15px", paddingRight: "15px", paddingTop: "15px", paddingBottom: "15px", borderRadius: "10px" }}>{t("E.about")}</Button>
          <Button component={Link} to="/career" sx={{ backgroundColor: "#0F0F0F", color: "#81807E", paddingLeft: "15px", paddingRight: "15px", paddingTop: "15px", paddingBottom: "15px", borderRadius: "10px" }}>{t("E.careers")}</Button>
          <Button component={Link} to="/blogs" sx={{ backgroundColor: "#0F0F0F", color: "#81807E", paddingLeft: "15px", paddingRight: "15px", paddingTop: "15px", paddingBottom: "15px", borderRadius: "10px" }}>{t("E.blogs")}</Button>
          <Button sx={{ backgroundColor: "#CE7D63", color: "#0F0F0F", paddingLeft: "15px", paddingRight: "15px", paddingTop: "15px", paddingBottom: "15px", borderRadius: "10px" }}>{t("E.contact")}</Button>
        </Box>
        <Box sx={{ display: { xs: 'block', lg: 'none' } }}>
          <img src={img2} alt="" />
        </Box>
      </Box>
    </>
  )
}
