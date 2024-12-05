import Link from "next/link";

const Header = () => {
    const navItems = [
        {
            display: "the camp",
            slug: "/",
        },

        {
            display: "the experience",
            slug: "/experience",
        },
        
        {
            display: "the blog",
            slug: "/blog",
        },
    ];

    return <header>
        <img src="/assets/logo.svg" alt="" />
        <ul>
            {navItems.map(item => <li>
                <Link href={item.slug}>{item.display}</Link>
            </li>)
            }
        </ul>
    </header>;
}

export default Header;
