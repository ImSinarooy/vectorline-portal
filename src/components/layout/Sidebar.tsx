"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Headset, LogOut } from "lucide-react";
import { cn } from "@/lib/cn";
import { mainNavigation } from "@/lib/navigation";
import { currentUser } from "@/lib/mock/user";
import { useContactModal } from "@/components/layout/ContactModalProvider";

function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Sidebar() {
  const pathname = usePathname();
  const { open } = useContactModal();

  return (
    <aside className="fixed inset-y-0 left-0 z-30 flex w-sidebar flex-col bg-navy-900">
      <div className="px-5 pb-6 pt-6">
        <Link href="/" aria-label="Vectorline — Espace client">
          <Image
            src="/brand/logo-vectorline.png"
            alt="Vectorline — Bureau d'études mécanique & électrique"
            width={448}
            height={192}
            priority
            className="h-auto w-[216px]"
          />
        </Link>
      </div>

      <p className="px-6 pb-3 text-[11px] font-medium uppercase tracking-[0.16em] text-petrol-400/70">
        Espace client
      </p>

      <nav className="flex flex-col gap-1 px-4">
        {mainNavigation.map((item) => {
          const active = isActive(pathname, item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "group flex h-12 items-center gap-3 rounded-control px-3.5 text-[14px] transition-colors duration-150",
                active
                  ? "bg-navy-600 font-medium text-white"
                  : "text-[#9FB2B9] hover:bg-white/[0.04] hover:text-white",
              )}
            >
              <Icon
                className={cn(
                  "h-[18px] w-[18px] shrink-0",
                  active ? "text-white" : "text-[#7C939C]",
                )}
                strokeWidth={1.75}
              />
              <span className="flex-1 truncate">{item.label}</span>
              {item.badge ? (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-petrol-700 px-1.5 text-[11px] font-semibold text-white">
                  {item.badge}
                </span>
              ) : null}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto px-4 pb-5">
        <div className="rounded-card bg-[#0B2831] p-4">
          <div className="flex items-start gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/[0.06]">
              <Headset className="h-[18px] w-[18px] text-petrol-400" strokeWidth={1.75} />
            </span>
            <div>
              <p className="text-[13px] font-medium text-white">Une question ?</p>
              <p className="mt-0.5 text-[12px] leading-[1.45] text-[#8AA3AC]">
                Notre équipe est à votre disposition.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={open}
            className="mt-4 h-10 w-full rounded-control bg-petrol-700 text-[13px] font-medium text-white transition-colors hover:bg-petrol-600"
          >
            Nous contacter
          </button>
        </div>

        <Link
          href="/profil"
          className="mt-5 flex items-center gap-3 rounded-control px-2 py-2 transition-colors hover:bg-white/[0.04]"
        >
          <Image
            src="/brand/avatar-thomas.png"
            alt=""
            width={96}
            height={96}
            className="h-9 w-9 rounded-full object-cover"
          />
          <span className="flex-1">
            <span className="block text-[13px] font-medium text-white">
              {currentUser.firstName} {currentUser.lastName}
            </span>
            <span className="block text-[12px] text-[#8AA3AC]">Voir mon profil</span>
          </span>
          <ChevronRight className="h-4 w-4 text-[#6B858F]" strokeWidth={1.75} />
        </Link>

        <div className="mt-4 border-t border-white/[0.07] pt-4">
          <button
            type="button"
            className="flex h-10 w-full items-center gap-3 rounded-control px-2 text-[13px] text-[#9FB2B9] transition-colors hover:bg-white/[0.04] hover:text-white"
          >
            <LogOut className="h-[18px] w-[18px] text-[#7C939C]" strokeWidth={1.75} />
            Déconnexion
          </button>
        </div>
      </div>
    </aside>
  );
}
