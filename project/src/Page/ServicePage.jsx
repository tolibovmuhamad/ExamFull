import CrudSections from "../Components/Crudsection.jsx";
import Footer from "../Components/Footer.jsx";
import Header from "../Components/Header.jsx";
import Section5 from "../Components/Section5.jsx";
import Section6 from "../Components/Section6.jsx";
import SectionS1 from "../Components/Sevrvice/SectionS1.jsx";
import SectionS2 from "../Components/Sevrvice/SectionS2.jsx";

export default function ServicePage() {
  return (
    <>
      <Header/> 
      <SectionS1></SectionS1>
      <SectionS2></SectionS2>
      <CrudSections></CrudSections>
      <Section5></Section5>
      <Section6></Section6>
      <Footer></Footer>
    </>
  )
}
