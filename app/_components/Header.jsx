import Link from "next/link";
import SearchBar from "./SearchBar";

export default function Header() {
  return (
    <header>
      <h3>Header</h3>
      {/* <a href="/blog">Blog</a> Page Reload*/}
      <Link href="/">Home Page</Link>
      <br></br>
      <Link href="/blog">Blog</Link>
      <br />
      <SearchBar />
    </header>
  );
}