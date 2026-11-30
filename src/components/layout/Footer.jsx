import { useEffect, useRef } from "react";
import DividerLine from "../ui/DividerLine";

const credit = "© 2026 LucasCorrea.dev — feito com muito café";
const socialLinks = [
  { label: "github", href: "https://github.com/lucascorr-eng" },
  { label: "linkedin", href: "https://www.linkedin.com/in/lucas-corr%C3%AAa-b09bbb34a/" },
  { label: "youtube", href: "https://www.youtube.com/@lcs-engsoft" },
];

function Footer() {
  const creditRef = useRef(null);
  const linksRef = useRef(null);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;

        if (target.dataset.reveal === "pending") {
          target.dataset.reveal = "visible";
        }
        observer.unobserve(target);
      }
    }, { threshold: 0.15 });

    for (const element of [creditRef.current, linksRef.current]) {
      element.dataset.reveal = "pending";
      observer.observe(element);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className="mt-10">
        <DividerLine />
      </div>
      <footer className=" w-full lg:grid-cols-2 lg:gap-x-8 lg:w-full lg:max-w-480 lg:mx-auto">
        <div className="grid justify-center gap-2 font-firaCode text-gray-500 text-xs p-6 lg:px-12 lg:flex lg:justify-between lg:text-base">
          <span ref={creditRef} className="footer-credit text-center">
            {credit}
          </span>
          <div
            ref={linksRef}
            className="footer-links-reveal flex justify-center gap-8.5"
            onFocus={(event) => { event.currentTarget.dataset.reveal = "shown"; }}
          >
            {socialLinks.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link-hover"
              >
                <span className="inline-block">{label}</span>
              </a>
            ))}
          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer;
