function breaktheText(){
    var h1 = document.querySelector("h1");
    var h1text = h1.textContent;
    var splitted = h1text.split("");
    var halfval=splitted.length/2;
    var clutter = "";
    splitted.forEach((e,idx) => {
      if(idx<halfval){
        clutter += `<span class="a">${e}</span>`;
      }else{
        clutter += `<span class="b">${e}</span>`;
      }
    });
    h1.innerHTML = clutter;

}
breaktheText();
gsap.from("h1 .a",{
    y:70,
    opacity:0,
    duration:0.8,
    delay:0.5,
    stagger:0.15,

})
gsap.from("h1 .b", {
  y: 70,
  opacity: 0,
  duration: 0.8,
  delay: 0.5,
  stagger: -0.15,

});