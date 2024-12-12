import HeroSection from "./_components/HeroSection";

export default function Home() {
  const headLine = (
    <>
      <h1>barrel.</h1>
      <h1>your.</h1>
      <h1>hapiness.</h1>
    </>
  );
  return (
    <main>
      <HeroSection headLine={headLine}></HeroSection>
    </main>
  );
}
