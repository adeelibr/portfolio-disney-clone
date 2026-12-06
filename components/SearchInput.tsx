"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { Form, FormControl, FormField, FormItem } from "@/components/ui/form";
import { Input } from "@/components/ui/input";

type SearchValues = { input: string };

function SearchInput() {
  const router = useRouter();

  const form = useForm<SearchValues>({ defaultValues: { input: "" } });

  function onSubmit({ input }: SearchValues) {
    // Encode so terms with "/", "?", "#" or "%" reach the search page intact.
    router.push(`/search/${encodeURIComponent(input.trim())}`);
    form.reset();
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} role="search">
        <FormField
          control={form.control}
          name="input"
          rules={{
            validate: (value) => {
              const length = value.trim().length;
              return length >= 2 && length <= 50;
            },
          }}
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Input
                  placeholder="Search .."
                  aria-label="Search movies"
                  autoComplete="off"
                  maxLength={50}
                  {...field}
                />
              </FormControl>
            </FormItem>
          )}
        />
      </form>
    </Form>
  );
}

export default SearchInput;
