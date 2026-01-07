var cursor = document.querySelector("#cursor");
var body = document.querySelector("body");
window.addEventListener("mousemove", (dets)=>{
        gsap.to(cursor,{
            x:dets.x,
            y:dets.y,
            duration:0.5,
            dealy:.2,
            ease:"power.out",
            opacity:1,
            skewX:5,
        })
})
body.addEventListener("mouseout",()=>{
    gsap.to(cursor,{
        opacity:0,
    })
})