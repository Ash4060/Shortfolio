gsap.registerPlugin(CustomEase);

const customEase = CustomEase.create("custom",".87,0,0.13,1");

const counter = document.getElementById("counter");



gsap.to(".hero",{
clipPath:"polygon(0% 45%, 25% 45%, 25% 55%, 0% 55%)",
duration:1.5,
ease:customEase,
delay:1
})

gsap.to(".hero",{
clipPath:"polygon(0% 45%, 100% 45%, 100% 55%, 0% 55%)",
duration:2,
ease:customEase,
delay:3,

onStart:()=>{
gsap.to(".progress-bar",{
width:"100vw",
duration:2,
ease:customEase
})

gsap.to(counter,{
textContent:100,
duration:2,
ease:customEase,
snap:{textContent:1}
})

}
})

gsap.to(".hero",{
clipPath:"polygon(0% 0%,100% 0%,100% 100%,0% 100%)",
duration:0.5,
ease:customEase,
delay:5,

onStart:()=>{
gsap.to(".video-container",{
scale:1,
rotation:0,
duration:1.25,
ease:customEase
})
}
})

gsap.to(".progress-bar",{
opacity:0,
delay:5,
duration:0.3
})

gsap.to(".logo",{
left:"0%",
transform:"translateX(0%)",
duration:1.25,
ease:customEase,

onStart:()=>{
gsap.to(".char.anim-out",{
y:"300%",
duration:1,
stagger:-0.075,
ease:customEase
})

gsap.to(".char.anim-in h1",{
x:"-1200%",
duration:1.25,
ease:customEase,
delay:0.25
})

}
})

gsap.to(".header span, .coordinates span",{
y:"0%",
duration:1,
stagger:0.125,
ease:"power3.out",
delay:5.75
})
