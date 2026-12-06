"use client";

import { type FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";

function SearchInput() {
  const router = useRouter();
  const [value, setValue] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const term = value.trim();
    if (term.length < 2) return;

    // Encode so terms with "/", "?", "#" or "%" reach the search page intact.
    router.push(`/search/${encodeURIComponent(term)}`);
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
