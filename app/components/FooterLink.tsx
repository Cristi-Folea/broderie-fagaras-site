import Link from "next/link";

type FooterLinkProps = {
  href: string;
  children: React.ReactNode;
};

export default function FooterLink({ href, children }: FooterLinkProps) {
  return (
    <li>
      <Link
        href={href}
        className="inline-block pb-2 text-base font-semibold transition duration-100  hover:scale-102 hover:text-black"
      >
        {children}
      </Link>
    </li>
  );
}
