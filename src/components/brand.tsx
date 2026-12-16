import Image from "next/image";
import Link from "next/link";
export function Logo({ size = 32 }: { size?: number }) {
  return (
    <Image
      src="/brand/logo.png"
      width={size}
      height={size}
      alt=""
      priority
      style={{ objectFit: "contain" }}
    />
  );
}
export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="DataBridge home">
      <Logo size={38} />
      <span>
        DataBridge<span className="brand-dot">.</span>
      </span>
    </Link>
  );
}
