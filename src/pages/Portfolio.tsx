import './Portfolio.css'
import Hero from "@/components/hero/Hero";
import About from "@/components/about/About";
import TechStack from '@/components/tech-stack/TechStack';
import Projects from '@/components/projects/Projects';
import Interests from '@/components/interests/Interests';
import Footer from '@/components/footer/Footer';
import { usePageTitle } from '@/hooks/usePageTitle';

function Portfolio() {
  usePageTitle('Portfolio')

  return (
    <>
      <Hero></Hero>
      <About></About>
      <TechStack></TechStack>
      <Projects></Projects>
      <Interests></Interests>
      <Footer></Footer>
    </>
  )
}

export default Portfolio
