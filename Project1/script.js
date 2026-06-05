var main=document.querySelector("#main");
var cursor = document.querySelector("#cursor");
var text = document.querySelector("#cursor p");
var imagediv=document.querySelector("#image");
main.addEventListener("mousemove",(dets)=>{
    gsap.to(cursor, {
      x: dets.x,
      y: dets.y,
      duration: 2.5,
      ease:"elastic(1,0.3)",
    });
})
imagediv.addEventListener("mouseenter",()=>{
    gsap.to(cursor, {
      scale: 4,
      backgroundColor: "#ffffff8a",
    });
    gsap.to(text, {
      opacity: 1,
    });
})
imagediv.addEventListener("mouseleave", () => {
  gsap.to(cursor, {
    scale: 1,
    backgroundColor: "white",
  });
  gsap.to(text,{
    opacity:0,
  } )
});