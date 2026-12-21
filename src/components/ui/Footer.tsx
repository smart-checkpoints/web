import { LogoLockup } from "@/components/LogoMark";
import Container from "@/components/ui/Container";
import { footerColumns, site } from "@/lib/site";

const year = 2026;

type FooterProps = {
  /** Prefixed to the in-page anchors, which are the landing page's sections.
   *  Any other page passes "/" so they lead back there. */
  anchorBase?: string;
};

export default function Footer({ anchorBase = "" }: FooterProps) {
  return (
    <footer className="border-t border-border bg-surface">
      <Container className="py-20 lg:py-24">
        <div className="grid gap-14 lg:grid-cols-[1.2fr_2.8fr] lg:gap-20">
          <div>
            <LogoLockup className="h-10 w-auto" />
            <p className="mt-6 max-w-xs text-base text-text-dim">
              Average speed enforcement over a graph of camera checkpoints, with
              road distance resolved by pluggable drivers.
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {footerColumns.map((column) => (
              <div key={column.title}>
                <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-text">
                  {column.title}
                </h2>
                <ul className="mt-5 space-y-3.5">
                  {column.links.map((link) => (
                    <li key={`${column.title}-${link.label}`}>
                      <a
                        href={
                          link.href.startsWith("#")
                            ? `${anchorBase}${link.href}`
                            : link.href
                        }
                        className="text-sm text-text-dim transition-colors duration-200 hover:text-cyan-dark"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-xs text-text-dim">
            &#169; {year} {site.copyrightHolder} · Website by{" "}
            <a
              href="https://mohanadtarek.com"
              className="whitespace-nowrap underline underline-offset-4 transition-colors duration-200 hover:text-cyan-dark"
            >
              Mohanad Tarek
            </a>
          </p>
          <p className="font-mono text-xs text-text-dim">
            Released under the {site.license} License
          </p>
        </div>
      </Container>
    </footer>
  );
}
