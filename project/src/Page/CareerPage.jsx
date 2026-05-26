import Footer from "../Components/Footer.jsx";
import Header from "../Components/Header.jsx";
import SectionC1 from '../Components/Career/SectionC1.jsx'
import SectionC2 from '../Components/Career/SectionC2.jsx'
import Section5 from "../Components/Section5.jsx";
import Section6 from "../Components/Section6.jsx";
import CrudSections from "../Components/Crudsection.jsx";

export default function CareerPage() {
  return (
    <>
      <Header></Header>
      <SectionC1></SectionC1>
      <SectionC2></SectionC2>
      <CrudSections></CrudSections>
      <Section5></Section5>
      <Section6></Section6>
      <Footer></Footer>
    </>
  )
}
