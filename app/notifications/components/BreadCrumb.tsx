import type { BreadcrumbItem } from "@/app/notifications/types/breadcrumb";
import Link from "next/link";

interface BreadcrumbProps {
    items: BreadcrumbItem[];
}

export default function Breadcrumb({items}: BreadcrumbProps) {
    return (
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm">
            {items.map((item, index) => {
                const isLast = index === items.length - 1;
                return (
                    <span key={index} className="flex items-center gap-2">
            {item.href ? (
                <Link href={item.href} className="text-zinc-400 hover:text-blue-600">
                    {item.label}
                </Link>
            ) : (
                <span className="font-medium text-zinc-900 ">{item.label}</span>
            )}

                        {!isLast && <span className="text-zinc-300">/</span>}
          </span>
                );
            })}
        </nav>
    );
}