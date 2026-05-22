import Hero from '@/components/sections/Hero';
import PourquoiAACC from '@/components/sections/PourquoiAACC';
import CommentCaMarche from '@/components/sections/CommentCaMarche';
import Demarches from '@/components/sections/Demarches';
import Comparatif from '@/components/sections/Comparatif';
import Temoignages from '@/components/sections/Temoignages';
import FAQHome from '@/components/sections/FAQHome';
import FinalCTA from '@/components/sections/FinalCTA';

export default function HomePage() {
  return (
    <>
      <Hero />
      <PourquoiAACC />
      <Demarches />
      <CommentCaMarche />
      <Comparatif />
      <Temoignages />
      <FAQHome />
      <FinalCTA />
    </>
  );
}
