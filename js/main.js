// 서버·DB 없이 브라우저에서만 동작하는 UI 스크립트입니다.
(() => {
  const root = document.documentElement;
  root.classList.add("js"); // JS가 동작할 때만 등장 애니메이션 적용

  // 다크 모드: 저장된 값 → OS 설정 순으로 적용
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark" || (!savedTheme && matchMedia("(prefers-color-scheme: dark)").matches)) {
    root.dataset.theme = "dark";
  }
  document.getElementById("themeToggle").addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    localStorage.setItem("theme", next);
  });

  // 모바일 메뉴
  const menu = document.getElementById("navMenu");
  document.getElementById("navBurger").addEventListener("click", () => menu.classList.toggle("is-open"));
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => menu.classList.remove("is-open")));

  // 스크롤 시 내비 테두리 · 맨 위로 버튼
  const nav = document.getElementById("nav");
  const toTop = document.getElementById("toTop");
  const onScroll = () => {
    nav.classList.toggle("is-scrolled", scrollY > 10);
    toTop.classList.toggle("is-visible", scrollY > 600);
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  toTop.addEventListener("click", () => scrollTo({ top: 0 }));

  // 등장 애니메이션
  const revealObserver = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("is-visible");
        revealObserver.unobserve(e.target);
      }
    }),
    { threshold: 0.15 }
  );
  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  // 현재 보고 있는 섹션을 메뉴에 표시
  const links = [...menu.querySelectorAll("a")];
  const sectionObserver = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) {
        links.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === `#${e.target.id}`));
      }
    }),
    { rootMargin: "-45% 0px -50% 0px" }
  );
  document.querySelectorAll("main section[id]").forEach((s) => sectionObserver.observe(s));

  document.getElementById("year").textContent = new Date().getFullYear();
})();
