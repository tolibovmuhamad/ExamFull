import CrudSections from "../Components/Crudsection.jsx";
import Footer from "../Components/Footer.jsx";
import Header from "../Components/Header.jsx";
import SectionPS1 from "../Components/Projectp/SectionP1.jsx";
import SectionPS2 from "../Components/Projectp/SectionP2.jsx";
import Section4 from "../Components/Section4.jsx";
import Section5 from "../Components/Section5.jsx";
import Section6 from "../Components/Section6.jsx";

export default function ProjectPage() {
  return (
    <>
    <Header></Header>
    <SectionPS1></SectionPS1>
    <SectionPS2></SectionPS2>
    <Section4></Section4>
    <CrudSections></CrudSections>
    <Section5></Section5>
    <Section6></Section6>
    <Footer></Footer>
    </>
  )
}
