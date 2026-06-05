// gsap.from("h1",{
//     opacity:0,
//     duration:1,
//     delay:1,
//     y:20,
//     stagger:0.3,
//     repeat:-1,
//     yoyo:true
// })
// gsap.to(".box1", {
//   x: 1200,
//   duration: 1.5,
//   delay: 1,
//   rotation: 360,
//   repeat: -1,
//   yoyo: true,
// });
// gsap.to(".box2", {
//   x: 1200,
//   duration: 1.5,
//   delay: 2.5,
//   rotation: 360,
//   repeat: -1,
//   yoyo: true,
// });
// gsap.to(".box3", {
//   x: 1200,
//   duration: 1.5,
//   delay: 4,
//   rotation: 360,
//   repeat: -1,
//   yoyo:true
// });
var tl=gsap.timeline();
tl.to(".box1", {
  x: 1200,
  duration: 1.5,
  delay: 1,
  rotation: 360,
  repeat: -1,
  yoyo: true,
});
tl.to(".box2", {
  x: 1200,
  duration: 1.5,
  rotation: 360,
  repeat: -1,
  yoyo: true,
});
tl.to(".box3", {
  x: 1200,
  duration: 1.5,
  rotation: 360,
  repeat: -1,
  yoyo:true
});