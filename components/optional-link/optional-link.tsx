import Link from "next/link";

type OptionalLinkProps = {
  href?: string;
  passHref?: boolean;
  children: React.ReactNode;
  className?: string;
};

export function OptionalLink({ href, passHref, children, ...props }: OptionalLinkProps) {
  if (href) {
    return (
      <Link href={href} passHref={passHref} {...props}>
        {children}
      </Link>
    );
  }
  if (Object.keys(props).length > 0) {
    return <span {...props}>{children}</span>;
  }
  return <>{children}</>;
}
