gsap.registerPlugin(ScrollTrigger);
gsap.to("#page2 h1", {
  xPercent: -150,
  ease: "none",
  scrollTrigger: {
    trigger: "#page2",
    start: "top 0%",
    end: "top -100%",
    scrub: 0.5,
    pin: true,
    anticipatePin: 1,
  },
});
