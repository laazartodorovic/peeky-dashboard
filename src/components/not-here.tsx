import Link from "next/link";

/** For an address the demo has nothing at: another brand's rival, or a format or concept that is not on its list. */
export function NotHere({ what, back }: { what: string; back: { href: string; label: string } }) {
  return (
    <div className="el-page">
      <p className="el-note">{what}</p>
      <Link href={back.href} className="el-btn el-btn-sm self-start">
        {back.label}
      </Link>
    </div>
  );
}
