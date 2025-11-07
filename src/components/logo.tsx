import darkLogo from "@/assets/logos/dark.svg";
import logo from "@/assets/logos/logo.png";
import Image from "next/image";

export function Logo() {
  return (
    <div className="flex items-center gap-2">
      <div className="relative h-8 w-8">
        <Image
          src={logo}
          fill
          className="dark:hidden object-contain"
          alt="NextAdmin logo"
          role="presentation"
          quality={100}
        />
        <Image
          src={darkLogo}
          fill
          className="hidden dark:block object-contain"
          alt="NextAdmin logo"
          role="presentation"
          quality={100}
        />
      </div>
      <span className="text-lg font-semibold">Admin</span>
    </div>

  );
}
