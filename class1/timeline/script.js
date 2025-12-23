// gsap.to(".box1",{
//     x: 1000,
//     duration: 1.5,
//     backgroundColor: "red",
//     delay: 1,
//     rotate: 360
// })
// gsap.to(".box2",{
//     x: 1000,
//     duration: 1,
//     backgroundColor: "lightgreen",
//     delay: 2.5,
// })
// gsap.to(".box3",{
//     x: 1000,
//     duration: 1,
//     backgroundColor: "white",
//     delay: 3.5,
//     rotate: 360,
//     borderRadius: "50%"
// })


var tl = gsap.timeline()
tl.to(".box1", {
     x: 1000,
    duration: 1.5,
    backgroundColor: "red",
    delay: 1,
    rotate: 360
})
tl.to(".box2", {
     x: 1000,
    duration: 1.5,
    backgroundColor: "lightgreen"
})
tl.to(".box3", {
     x: 1000,
    duration: 1.5,
    backgroundColor: "white",
    borderRadius: "50%"
})