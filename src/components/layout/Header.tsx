"use client";

import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { mockUser } from "@/lib/mock-data";
import { UserIcon, LogOutIcon } from "lucide-react";

export default function Header() {
  const user = mockUser;
  const initials = user.display_name
    ? user.display_name
        .split(" ")
        .map((n) => n[0])
        .join("")
    : "U";

  return (
    <header className="sticky top-0 z-40 border-b bg-white/80 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          href="/dashboard"
          className="flex items-center gap-2 font-bold text-indigo-600 text-lg hover:text-indigo-700 transition-colors"
        >
          <span className="flex size-7 items-center justify-center rounded-lg bg-indigo-600 text-white text-sm font-bold">
            R
          </span>
          ロードマップ
        </Link>

        {/* Right: Avatar + DropdownMenu */}
        <DropdownMenu>
          <DropdownMenuTrigger className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm hover:bg-slate-100 transition-colors outline-none">
            <Avatar size="sm">
              {user.avatar_url ? (
                <AvatarImage src={user.avatar_url} alt={user.display_name ?? ""} />
              ) : null}
              <AvatarFallback>{initials}</AvatarFallback>
            </Avatar>
            <span className="hidden sm:block text-slate-700 font-medium">
              {user.display_name}
            </span>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" side="bottom" sideOffset={8}>
            <DropdownMenuItem>
              <UserIcon className="size-4" />
              プロフィール設定
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive">
              <LogOutIcon className="size-4" />
              ログアウト
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
