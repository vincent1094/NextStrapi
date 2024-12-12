import Link from "next/link";

const HeroSection = ({ imgSrc, headLine, theme = "turquoise" }) => {
    return <section className="hero">
        <div className="hero-background">
            <img src={imgSrc || "/assets/hero-home.png"} alt="" />
        </div>
        <div className={`hero__headline hero__headline--${theme}`}>
            {headLine || <h1>No headline.</h1>}
        </div>
        <button className={`btn btn--medium btn--${theme}`}>
            <Link href="/events">BOOK NOW</Link>
        </button>
        <img className={`hero__logo hero__logo--${theme}`} src="/assets/logo.svg" />
    </section>
};

export default HeroSection;