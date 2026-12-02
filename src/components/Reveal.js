import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Laat elementen met .reveal rustig in beeld schuiven zodra ze zichtbaar worden.
function Reveal() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    const scan = () =>
      document.querySelectorAll(".reveal:not(.is-seen)").forEach((el) => {
        el.classList.add("is-seen");
        const sibs = [...el.parentElement.children].filter((c) => c.classList.contains("reveal"));
        el.style.setProperty("--i", Math.min(sibs.indexOf(el), 6));
        io.observe(el);
      });
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);

  return null;
}

export default Reveal;
