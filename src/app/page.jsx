import Degerlendirme from "@/components/Degerlendirme/Degerlendirme";
import Kategoriler from "@/components/Kategoriler/Kategoriler";
import CicekKartlari from "@/components/KategoriKartlari/CicekKartlari";
import MainSection from "@/components/MainSection/MainSection";
import SiparisHatti from "@/components/SiparisHatti/SiparisHatti";
import Vitrin from "@/components/Vitrin/Vitrin";

export default function AnaSayfa() {
  return (
    <>
      <MainSection />
      <CicekKartlari />
      <Vitrin />
      <SiparisHatti />
      <Kategoriler />
      <Degerlendirme />
    </>
  );
}
