"use client";

import { type FormEvent, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { startNavigation } from "@/lib/navigation";

function SearchInput() {
  const router = useRouter();
  const pathname = usePathname();
  const [value, setValue] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const term = value.trim();
    if (term.length < 2) return;

    // Encode so terms with "/", "?", "#" or "%" reach the search page intact.
    const href = `/search/${encodeURIComponent(term)}`;
    // Searching the term already on screen doesn't change the route, so the
    // progress bar would have nothing to stop it.
    if (href !== pathname) startNavigation();
    router.push(href);
    setValue("");
  }

  return (
    <form onSubmit={onSubmit} role="search">
      <Input
        type="search"
        placeholder="Search .."
        aria-label="Search movies"
        autoComplete="off"
        minLength={2}
        maxLength={50}
        required
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />
    </form>
  );
}

export default SearchInput;
