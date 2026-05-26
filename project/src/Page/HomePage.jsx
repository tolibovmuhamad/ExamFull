import CrudSections from "../Components/Crudsection.jsx";
import Footer from "../Components/Footer";
import Header from "../Components/Header";
import Section1 from "../Components/Section1.jsx";
import Section2 from "../Components/Section2.jsx";
import Section3 from "../Components/Section3.jsx";
import Section4 from "../Components/Section4.jsx";
import Section5 from "../Components/Section5.jsx";
import Section6 from "../Components/Section6.jsx";

export default function HomePage() {
  return (
    <>
    <Header/>   
    <Section1></Section1>
    <Section2></Section2>
    <Section3></Section3>
    <Section4></Section4>
    <CrudSections></CrudSections>
    <Section5></Section5>
    <Section6></Section6>
    <Footer></Footer>
    </>
  )
}
