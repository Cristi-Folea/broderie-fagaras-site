import Link from "next/link";

type ButtonLinkVar = {
  href: string;
  children: React.ReactNode;
};

function ButtonLink({ href, children }: ButtonLinkVar) {
  return (
    <Link
      href={href}
      className="rounded-full border px-3 py-2 text-sm md:text-xl font-medium"
    >
      {children}
    </Link>
  );
}

export default ButtonLink;
