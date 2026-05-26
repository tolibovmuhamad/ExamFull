import SectionA2 from "../Components/About/SectionA2.jsx";
import SectionA3 from "../Components/About/SectionA3.jsx";
import SectionA4 from "../Components/About/SectionA4.jsx";
import SectionA1 from "../Components/About/SectonA1.jsx";
import CrudSections from "../Components/Crudsection.jsx";
import Footer from "../Components/Footer.jsx";
import Header from "../Components/Header.jsx";
import Section5 from "../Components/Section5.jsx";
import Section6 from "../Components/Section6.jsx";

export default function AboutPage() {
  return (
    <>
    <Header></Header>
    <SectionA1></SectionA1>
    <SectionA2></SectionA2>
    <SectionA3></SectionA3>
    <SectionA4></SectionA4>
    <CrudSections></CrudSections>
    <Section5></Section5>
    <Section6></Section6>
    <Footer></Footer>
    </>
  )
}
