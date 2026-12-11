import { Copyright } from "./Copyright/index.js";
import { FooterContent } from "./FooterContent/index.js";
import { FooterLogoGame } from "./FooterLogoGame/index.js";
import { FooterSeparator } from "./FooterSeparator/index.js";

export function Footer() {
  return (
    <footer className="site-footer surface surface-paper">
      <FooterLogoGame />
      <FooterSeparator />
      <FooterContent />
      <Copyright />
    </footer>
  );
}
