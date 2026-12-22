"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ChevronDown,
  Menu,
  MessageCircle,
  Phone,
} from "lucide-react";
import { BrandLogo } from "@/components/brand/logo";
import { ServiceIcon } from "@/components/brand/service-icon";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  SERVICE_GROUP_ORDER,
  SERVICE_GROUPS,
  type ServiceGroup,
  type ServiceItem,
} from "@/data/services";
import {
  DEFAULT_CONTACT_SETTINGS,
  getTelUrl,
  getWhatsAppUrl,
  type ContactSettings,
} from "@/data/site";
import { cn } from "@/lib/utils";

const LEFT_LINKS = [{ label: "Home", href: "/" }];

const RIGHT_LINKS = [
  { label: "About", href: "/about" },
  { label: "Our Works", href: "/work" },
  { label: "Blog", href: "/blog" },
  { label: "Contact Us", href: "/contact" },
];

export function SiteHeader({
  services,
  contact = DEFAULT_CONTACT_SETTINGS,
}: {
  services: ServiceItem[];
  contact?: ContactSettings;
}) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<ServiceGroup | null>("marketing");
  const headerRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!megaOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMegaOpen(false);
    };
    const onClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, [megaOpen]);

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const scheduleClose = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setMegaOpen(false), 140);
  };

  const cancelClose = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
  };

  const byGroup = (group: ServiceGroup) =>
    services.filter((s) => s.group === group);

  const primaryGroups: ServiceGroup[] = ["marketing", "development", "design"];
  const crmItems = byGroup("crm");
  const marketplaceItems = byGroup("marketplace");

  return (
    <header
      ref={headerRef}
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-all duration-300",
        scrolled || megaOpen
          ? "border-b border-white/10 bg-[#070F24]/92 backdrop-blur-xl shadow-[0_12px_40px_-24px_rgba(0,0,0,0.6)]"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#FF6B2C] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#070F24]"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-3 px-5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex shrink-0 items-center rounded-lg py-1"
          aria-label={`${contact.name} Home`}
          onClick={() => setMegaOpen(false)}
        >
          <BrandLogo variant="dark" priority />
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-0.5 lg:flex xl:gap-1"
        >
          {LEFT_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="whitespace-nowrap rounded-full px-3 py-2 text-[13.5px] font-medium text-[#D4DBF0] transition-colors hover:bg-white/[0.08] hover:text-white xl:px-3.5 xl:text-[14px]"
            >
              {link.label}
            </Link>
          ))}

          <div
            className="relative"
            onMouseEnter={() => {
              cancelClose();
              setMegaOpen(true);
            }}
            onMouseLeave={scheduleClose}
          >
            <button
              type="button"
              aria-expanded={megaOpen}
              aria-haspopup="true"
              onClick={() => setMegaOpen((prev) => !prev)}
              className={cn(
                "inline-flex whitespace-nowrap items-center gap-1 rounded-full px-3 py-2 text-[13.5px] font-medium transition-colors cursor-pointer xl:px-3.5 xl:text-[14px]",
                megaOpen
                  ? "bg-white/12 text-white"
                  : "text-[#D4DBF0] hover:bg-white/[0.08] hover:text-white"
              )}
            >
              Services
              <ChevronDown
                className={cn(
                  "h-3.5 w-3.5 transition-transform duration-200",
                  megaOpen && "rotate-180"
                )}
                aria-hidden="true"
              />
            </button>
          </div>

          {RIGHT_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="whitespace-nowrap rounded-full px-3 py-2 text-[13.5px] font-medium text-[#D4DBF0] transition-colors hover:bg-white/[0.08] hover:text-white xl:px-3.5 xl:text-[14px]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <a
            href={getTelUrl(contact)}
            className="hidden whitespace-nowrap items-center gap-1.5 rounded-full px-2.5 py-2 text-[13px] font-medium text-[#D4DBF0] transition-colors hover:text-white xl:inline-flex"
          >
            <Phone className="h-3.5 w-3.5 text-[#FF8A56]" aria-hidden="true" />
            <span>{contact.phoneDisplay}</span>
          </a>
          <Button asChild size="sm" variant="cta" className="whitespace-nowrap">
            <Link href="/contact">
              Free Consultation
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </Button>
        </div>

        {/* Mobile Drawer Trigger */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={getTelUrl(contact)}
            aria-label={`Call ${contact.phoneDisplay}`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white transition hover:bg-white/15"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
          </a>
          <Sheet>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Open navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white transition hover:bg-white/15 cursor-pointer"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </SheetTrigger>
            <SheetContent>
              <div className="flex h-full flex-col overflow-y-auto px-6 pb-8 pt-6">
                <BrandLogo variant="dark" className="h-8" />
                <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                <SheetDescription className="sr-only">
                  Browse services, portfolio, and contact {contact.name}.
                </SheetDescription>

                <div className="mt-8 space-y-1 border-b border-white/10 pb-6">
                  {[...LEFT_LINKS, { label: "All Services", href: "/services" }, ...RIGHT_LINKS].map(
                    (link) => (
                      <SheetClose asChild key={link.href}>
                        <Link
                          href={link.href}
                          className="block rounded-xl px-3 py-2.5 text-base font-medium text-[#D4DBF0] hover:bg-white/8 hover:text-white"
                        >
                          {link.label}
                        </Link>
                      </SheetClose>
                    )
                  )}
                </div>

                <div className="mt-5 flex-1">
                  <p className="px-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#9A8FFF]">
                    All {services.length} Services
                  </p>
                  <div className="mt-3 space-y-2">
                    {SERVICE_GROUP_ORDER.map((groupId) => {
                      const group = SERVICE_GROUPS[groupId];
                      const items = byGroup(groupId);
                      if (items.length === 0) return null;
                      const isOpen = mobileGroup === groupId;
                      return (
                        <div
                          key={groupId}
                          className="rounded-2xl border border-white/10 bg-white/[0.03]"
                        >
                          <button
                            type="button"
                            aria-expanded={isOpen}
                            onClick={() => setMobileGroup(isOpen ? null : groupId)}
                            className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-semibold text-white cursor-pointer"
                          >
                            <span>
                              {group.label}{" "}
                              <span className="ml-1 text-xs font-normal text-[#8E99B3]">
                                ({items.length})
                              </span>
                            </span>
                            <ChevronDown
                              className={cn(
                                "h-4 w-4 text-[#8E99B3] transition-transform",
                                isOpen && "rotate-180"
                              )}
                              aria-hidden="true"
                            />
                          </button>
                          {isOpen && (
                            <div className="grid gap-1 px-2 pb-3">
                              {items.map((service) => (
                                <SheetClose asChild key={service.slug}>
                                  <Link
                                    href={`/services/${service.slug}`}
                                    className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] text-[#C8D0E4] hover:bg-white/8 hover:text-white"
                                  >
                                    <ServiceIcon
                                      name={service.icon}
                                      className="h-3.5 w-3.5 shrink-0 text-[#9A8FFF]"
                                    />
                                    <span>{service.name}</span>
                                  </Link>
                                </SheetClose>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-6 grid gap-2.5 border-t border-white/10 pt-5">
                  <Button asChild variant="cta" size="lg" className="w-full">
                    <SheetClose asChild>
                      <Link href="/contact">
                        Free Consultation
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </SheetClose>
                  </Button>
                  <Button asChild variant="outlineDark" size="lg" className="w-full">
                    <a
                      href={getWhatsAppUrl(undefined, contact)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="h-4 w-4 text-[#4ADE80]" aria-hidden="true" />
                      WhatsApp {contact.phoneDisplay}
                    </a>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* Desktop Mega Menu — All 5 Service Groups */}
      <AnimatePresence>
        {megaOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={cancelClose}
            onMouseLeave={scheduleClose}
            className="hidden max-h-[82vh] overflow-y-auto border-t border-white/10 bg-[#070F24]/98 backdrop-blur-2xl lg:block"
          >
            <div className="mx-auto max-w-7xl px-8 py-6">
              <div className="grid grid-cols-3 gap-7">
                {primaryGroups.map((groupId) => {
                  const group = SERVICE_GROUPS[groupId];
                  const items = byGroup(groupId);
                  return (
                    <div key={groupId}>
                      <div className="mb-2.5 flex items-center justify-between border-b border-white/10 pb-2">
                        <span className="font-heading text-sm font-semibold text-white">
                          {group.label}
                        </span>
                        <span className="rounded-full bg-white/[0.06] px-2 py-0.5 text-[11px] font-medium text-[#9A8FFF]">
                          {items.length}
                        </span>
                      </div>
                      <ul className="grid gap-0.5">
                        {items.map((service) => (
                          <li key={service.slug}>
                            <Link
                              href={`/services/${service.slug}`}
                              onClick={() => setMegaOpen(false)}
                              className="group flex items-center gap-2 rounded-lg px-2 py-1.5 text-[12.5px] text-[#C8D0E4] transition-colors hover:bg-white/[0.07] hover:text-white"
                            >
                              <ServiceIcon
                                name={service.icon}
                                className="h-3.5 w-3.5 shrink-0 text-[#9A8FFF] transition-colors group-hover:text-[#FF8A56]"
                              />
                              <span className="truncate">{service.name}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>

              {(crmItems.length > 0 || marketplaceItems.length > 0) && (
                <div className="mt-5 grid grid-cols-12 gap-7 border-t border-white/10 pt-5">
                  {crmItems.length > 0 && (
                    <div className="col-span-3">
                      <div className="mb-2.5 flex items-center justify-between border-b border-white/10 pb-2">
                        <span className="font-heading text-sm font-semibold text-white">
                          {SERVICE_GROUPS.crm.label}
                        </span>
                        <span className="rounded-full bg-white/[0.06] px-2 py-0.5 text-[11px] font-medium text-[#9A8FFF]">
                          {crmItems.length}
                        </span>
                      </div>
                      <ul className="grid gap-0.5">
                        {crmItems.map((service) => (
                          <li key={service.slug}>
                            <Link
                              href={`/services/${service.slug}`}
                              onClick={() => setMegaOpen(false)}
                              className="group flex items-center gap-2 rounded-lg px-2 py-1.5 text-[12.5px] text-[#C8D0E4] transition-colors hover:bg-white/[0.07] hover:text-white"
                            >
                              <ServiceIcon
                                name={service.icon}
                                className="h-3.5 w-3.5 shrink-0 text-[#9A8FFF] transition-colors group-hover:text-[#FF8A56]"
                              />
                              <span className="truncate">{service.name}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {marketplaceItems.length > 0 && (
                    <div className={crmItems.length > 0 ? "col-span-9" : "col-span-12"}>
                      <div className="mb-2.5 flex items-center justify-between border-b border-white/10 pb-2">
                        <span className="font-heading text-sm font-semibold text-white">
                          {SERVICE_GROUPS.marketplace.label}
                        </span>
                        <span className="rounded-full bg-white/[0.06] px-2 py-0.5 text-[11px] font-medium text-[#FFB08C]">
                          {marketplaceItems.length}
                        </span>
                      </div>
                      <ul className="grid grid-cols-3 gap-x-4 gap-y-0.5">
                        {marketplaceItems.map((service) => (
                          <li key={service.slug}>
                            <Link
                              href={`/services/${service.slug}`}
                              onClick={() => setMegaOpen(false)}
                              className="group flex items-center gap-2 rounded-lg px-2 py-1.5 text-[12.5px] text-[#C8D0E4] transition-colors hover:bg-white/[0.07] hover:text-white"
                            >
                              <ServiceIcon
                                name={service.icon}
                                className="h-3.5 w-3.5 shrink-0 text-[#FF8A56] transition-colors group-hover:text-white"
                              />
                              <span className="truncate">{service.shortName}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              <div className="mt-5 flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-3">
                <p className="text-[13px] text-[#B4BCD0]">
                  Every service has its own dedicated SEO-friendly page with deliverables, workflow &amp; FAQs.
                </p>
                <div className="flex items-center gap-4">
                  <Link
                    href="/services"
                    onClick={() => setMegaOpen(false)}
                    className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#9A8FFF] transition hover:text-white"
                  >
                    Explore all {services.length} services
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <Button asChild size="sm" variant="cta">
                    <Link href="/contact" onClick={() => setMegaOpen(false)}>
                      Free Consultation
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
