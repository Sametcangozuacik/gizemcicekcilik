"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

function AktifLink({ href, ...props }) {
  const aktif = usePathname() === href;
  return <Link href={href} aria-current={aktif ? "page" : undefined} {...props} />;
}

// usePathname, önceden bilinmeyen adreslerde (ör. 404) Suspense ister.
export default function NavLink(props) {
  return (
    <Suspense fallback={<Link {...props} />}>
      <AktifLink {...props} />
    </Suspense>
  );
}
