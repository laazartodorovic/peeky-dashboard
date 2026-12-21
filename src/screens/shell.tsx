"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ComponentType, type ReactNode } from "react";
import { Check, ChevronRight, ChevronsUpDown, Menu, Plus, X } from "./filled-icons";
import type { ShellModel } from "@/models/overview";
import { PeekyWordmark } from "./logo";
import { Favicon, Popover, cx } from "./ui";
import { CrownIcon, GearIcon, GridIcon, MoonIcon, OverviewIcon, ScriptIcon } from "./icons";
import { useDark } from "@/components/use-theme";
import { useProfileName } from "@/components/use-profile-name";
import { writeTheme } from "@/lib/theme";

/*
  Shell: a 244px sidebar on #fafafa with a hairline on its right
  edge (the logo, the brand as a white "product" switcher, the four sections with thin outline
  icons, then the competitors under a plain grey group label, and whose workspace it is at the
  foot: their picture and name, over a menu with Settings and the dark theme), and on the right a
  white page under a 48px bar with the breadcrumb (on a phone).
  Under 1024px the sidebar becomes a drawer behind a menu button in that bar.
*/

type Icon = ComponentType<{ className?: string }>;

const SECTION_ICONS: Record<ShellModel["sections"][number]["id"], Icon> = {
  overview: OverviewIcon,
  brand: CrownIcon,
  formats: GridIcon,
  concepts: ScriptIcon,
};

function BrandMenu({ brand }: { brand: NonNullable<ShellModel["brand"]> }) {
  return (
    <Popover
      label="Brand"
      testId="brand-menu"
      align="stretch"
      triggerClass="el-switch"
      trigger={
        <>
          <Favicon icon={brand.icon} name={brand.label} size={16} />
          <span className="min-w-0 flex-1 truncate text-left">{brand.label}</span>
          <ChevronsUpDown aria-hidden="true" className="el-switch-chev" strokeWidth={1.75} />
        </>
      }
    >
      {(close) => (
        <>
          <div className="el-pop-brand">
            <Favicon icon={brand.icon} name={brand.label} size={18} />
            <span className="min-w-0 flex-1">
              <span className="el-pop-title">{brand.label}</span>
              <span className="el-pop-detail">{brand.detail}</span>
            </span>
            <Check aria-hidden="true" className="el-pop-check" strokeWidth={2} />
          </div>
          {brand.others.map((other) => (
            <button
              key={other.label}
              type="button"
              data-testid="switch-brand"
              className="el-pop-brand is-other"
              onClick={() => {
                close();
                other.open();
              }}
            >
              <Favicon icon={other.icon} name={other.label} size={18} />
              <span className="min-w-0 flex-1">
                <span className="el-pop-title">{other.label}</span>
                <span className="el-pop-detail">{other.detail}</span>
              </span>
            </button>
          ))}
          <div className="el-pop-sep" role="separator" />
          <AddBrand />
        </>
      )}
    </Popover>
  );
}

/** "Add brand", last in the brand menu. The demo's brands are fixed, so a click turns the row into the reason. */
function AddBrand() {
  const [told, setTold] = useState(false);
  return (
    <button
      type="button"
      data-testid="add-brand"
      className={cx("el-pop-item is-quiet", told && "is-told")}
      aria-live="polite"
      onClick={() => setTold(true)}
    >
      {told ? (
        <span className="el-pop-told">
          <span className="el-pop-title">This is a demo</span>
          <span className="el-pop-detail">New brands can’t be added.</span>
        </span>
      ) : (
        <>
          <Plus aria-hidden="true" className="el-pop-icon" strokeWidth={1.75} />
          Add brand
        </>
      )}
    </button>
  );
}

/** Whose workspace this is, at the foot of the sidebar: their picture and name, opening upward. */
function ProfileMenu({ profile, onNavigate }: { profile: ShellModel["profile"]; onNavigate?: () => void }) {
  const name = useProfileName(profile.name);
  const dark = useDark();
  return (
    <div className="el-side-foot">
      <Popover
        label={`${name}: settings and theme`}
        testId="profile-menu"
        align="stretch"
        side="up"
        triggerClass="el-account-row"
        trigger={
          <>
            <span className="el-avatar" aria-hidden="true">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={profile.avatarUrl} alt="" />
            </span>
            <span className="el-account-name">{name}</span>
            <ChevronsUpDown aria-hidden="true" className="el-switch-chev" strokeWidth={1.75} />
          </>
        }
      >
        {(close) => {
          const go = () => {
            close();
            onNavigate?.();
          };
          return (
            <>
              <Link href="/settings" onClick={go} className="el-pop-item">
                <GearIcon className="el-pop-icon" />
                Settings
              </Link>
              <button type="button" role="switch" aria-checked={dark} data-testid="dark-mode" className="el-pop-item" onClick={() => writeTheme(dark ? "light" : "dark")}>
                <MoonIcon className="el-pop-icon" />
                <span className="min-w-0 flex-1 truncate">Dark mode</span>
                <span className="el-toggle" aria-hidden="true" />
              </button>
            </>
          );
        }}
      </Popover>
    </div>
  );
}

function SideNav({ model, onNavigate }: { model: ShellModel; onNavigate?: () => void }) {
  const { sections, competitors } = model;
  return (
    <div className="el-side-scroll">
      <nav aria-label="Sections" className="el-nav">
        {sections.map((section) => {
          const Glyph = SECTION_ICONS[section.id];
          return (
            <Link
              key={section.id}
              href={section.href}
              data-testid={`nav-${section.id}`}
              aria-current={section.current ? "page" : undefined}
              onClick={onNavigate}
              className={cx("el-nav-item", section.current && "is-current")}
            >
              <Glyph className="el-nav-icon" />
              <span className="truncate">{section.label}</span>
            </Link>
          );
        })}
      </nav>

      {competitors.length ? (
        <nav aria-label="Competitors" className="el-nav">
          <p className="el-group">Competitors</p>
          {competitors.map((competitor) => (
            <Link
              key={competitor.href}
              href={competitor.href}
              data-testid="nav-competitor"
              aria-current={competitor.current ? "page" : undefined}
              onClick={onNavigate}
              className={cx("el-nav-item", competitor.current && "is-current")}
            >
              <Favicon icon={competitor.icon} name={competitor.name} size={16} />
              <span className="truncate">{competitor.name}</span>
            </Link>
          ))}
        </nav>
      ) : null}
    </div>
  );
}

export function PeekyShell({ model, children }: { model: ShellModel; children: ReactNode }) {
  const [drawer, setDrawer] = useState(false);
  const pathname = usePathname();
  const [seenPath, setSeenPath] = useState(pathname);
  if (seenPath !== pathname) {
    setSeenPath(pathname);
    setDrawer(false);
  }

  useEffect(() => {
    if (!drawer) return;
    const esc = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDrawer(false);
    };
    document.addEventListener("keydown", esc);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", esc);
      document.body.style.overflow = overflow;
    };
  }, [drawer]);

  // The breadcrumb: "<brand> › <section>", or "Competitors › <name>" on a rival's page.
  const section = model.sections.find((item) => item.current);
  const rival = model.competitors.find((item) => item.current);
  const brand = model.brand?.label;
  const crumbs = section ? [...(brand ? [brand] : []), section.label] : rival ? ["Competitors", rival.name] : pathname === "/settings" ? ["Settings"] : brand ? [brand] : [];

  return (
    <div className="el-app">
      <aside className="el-side" aria-label="Sidebar">
        <div className="el-side-top">
          <Link href={model.homeHref} aria-label="Peeky" className="el-logo">
            <PeekyWordmark />
          </Link>
        </div>
        <div className="el-side-switch">
          {model.brand ? <BrandMenu brand={model.brand} /> : null}
        </div>
        <SideNav model={model} />
        <ProfileMenu profile={model.profile} />
      </aside>

      <div className="el-col">
        <header className="el-top">
          <Link href={model.homeHref} aria-label="Peeky" className="el-logo el-top-logo">
            <PeekyWordmark />
          </Link>
          <nav aria-label="Breadcrumb" className="el-crumbs">
            <ol>
              {crumbs.map((crumb, index) => (
                <li key={`${crumb}-${index}`} aria-current={index === crumbs.length - 1 ? "page" : undefined}>
                  {index > 0 ? <ChevronRight aria-hidden="true" className="el-crumb-sep" strokeWidth={1.75} /> : null}
                  <span className="truncate">{crumb}</span>
                </li>
              ))}
            </ol>
          </nav>
          <button type="button" className="el-icon-btn el-menu-btn" aria-label="Open menu" aria-expanded={drawer} onClick={() => setDrawer(true)}>
            <Menu aria-hidden="true" className="size-[18px]" strokeWidth={1.75} />
          </button>
        </header>

        <main className="el-main">{children}</main>
      </div>

      {drawer ? (
        <div className="el-drawer" role="dialog" aria-modal="true" aria-label="Menu">
          <button type="button" className="el-drawer-scrim" aria-label="Close menu" onClick={() => setDrawer(false)} />
          <div className="el-drawer-sheet">
            <div className="el-side-top">
              <Link href={model.homeHref} aria-label="Peeky" className="el-logo" onClick={() => setDrawer(false)}>
                <PeekyWordmark />
              </Link>
              <button type="button" className="el-icon-btn ml-auto" aria-label="Close menu" onClick={() => setDrawer(false)}>
                <X aria-hidden="true" className="size-4" strokeWidth={1.75} />
              </button>
            </div>
            <div className="el-side-switch">
              {model.brand ? <BrandMenu brand={model.brand} /> : null}
            </div>
            <SideNav model={model} onNavigate={() => setDrawer(false)} />
            <ProfileMenu profile={model.profile} onNavigate={() => setDrawer(false)} />
          </div>
        </div>
      ) : null}
    </div>
  );
}
