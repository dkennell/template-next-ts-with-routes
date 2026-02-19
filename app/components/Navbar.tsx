"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef, useState } from "react";

const items = [
	{
		label: "Home",
		path: "/"
	},
	{
		label: "About",
		path: "/about"
	},
	{
		label: "Portfolio",
		path: "/portfolio"
	},
	{
		label: "Contact",
		path: "/contact"
	}
]

export default function Navbar() {
  const [left, setLeft] = useState(0);
	const itemRefs = useRef<(HTMLElement | null)[]>([])
	const pathname=usePathname()
  const activeIndex =
  items.findIndex((i) =>
    i.path === "/" ? pathname === "/" : pathname.startsWith(i.path)
  ) ?? 0;

	useLayoutEffect(() => {
		const el = itemRefs.current[activeIndex]
		if (!el) return

		const underlineWidth = 120
		const margin = 32
		const basePosition = el.offsetLeft - margin
		const elementWidth = el.offsetWidth + (margin*2)
		const finalPosition = basePosition + (.5 * elementWidth) - (.5 * underlineWidth)

		setLeft(finalPosition)
	}, [activeIndex])

  return (
    <div className="flex items-center">
      <div className="h-fit relative">
        <div className="flex h-fit">
          {items.map((item, i) => (
            <Link
							href={item.path}
							ref={(el) => {
								itemRefs.current[i] = el
							}}
              className={`px-8 text-xl h-fit select-none hover:bg-gray-100 rounded cursor-pointer`}
              key={item.label}
            >
              {item.label}
            </Link>
          ))}
        </div>
        <span
					className="absolute -bottom-3 h-[2px] w-30 bg-black transition-transform"
					style={{
						transform: `translateX(${left}px)`
					}}
				/>
      </div>
    </div>
  );
}
