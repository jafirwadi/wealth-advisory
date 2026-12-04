import { Link } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import { useState } from "react";

import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Logo } from "./Logo";
import { PRIMARY_NAV } from "./nav";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="no-print sticky top-0 z-40 border-b border-border bg-background/92 backdrop-blur-md">
      <div className="container-page flex h-[4.5rem] items-center justify-between gap-6">
        <Link to="/" aria-label="Meridian Wealth Partners — home" className="shrink-0 text-foreground">
          <Logo />
        </Link>

        <nav aria-label="Primary" className="hidden xl:block">
          <ul className="flex items-center gap-7">
            {PRIMARY_NAV.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="relative py-2 text-[0.84rem] text-foreground/75 transition-colors hover:text-foreground"
                  activeProps={{
                    className:
                      "!text-foreground after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-gold",
                    "aria-current": "page",
                  }}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className="link-underline hidden text-[0.84rem] font-medium text-foreground sm:inline-block"
            activeProps={{ "aria-current": "page" }}
          >
            Start a Conversation
          </Link>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              className="inline-flex size-11 items-center justify-center rounded-sm text-foreground hover:bg-stone xl:hidden"
              aria-label="Open menu"
            >
              <Menu className="size-5" aria-hidden="true" />
            </SheetTrigger>
            <SheetContent side="right" className="w-[min(22rem,88vw)] bg-background p-0">
              <div className="flex h-full flex-col overflow-y-auto px-7 pt-8 pb-10">
                <SheetTitle className="eyebrow">Menu</SheetTitle>
                <SheetDescription className="sr-only">Site navigation</SheetDescription>
                <nav aria-label="Mobile" className="mt-6">
                  <ul className="divide-y divide-border border-y border-border">
                    {PRIMARY_NAV.map((item) => (
                      <li key={item.to}>
                        <Link
                          to={item.to}
                          onClick={() => setOpen(false)}
                          className="block py-4 font-serif text-2xl text-foreground"
                          activeProps={{ className: "!text-gold-deep", "aria-current": "page" }}
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
                <Link
                  to="/contact"
                  onClick={() => setOpen(false)}
                  className="link-underline mt-8 self-start text-sm font-medium"
                >
                  Start a Conversation
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
