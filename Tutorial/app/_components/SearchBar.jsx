"use client";
import { useState } from "react";

export default function SearchBar() {
    const [search, setSearch] = useState();
  return (
    <>
      <p>{search}</p>
      <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}/>
      {/* value={search}: search state display, search and value have the same value - and one source of truth, and display correct value */}
    </>
   
  );
}