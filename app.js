// gsap.set(".heading2,.heading3,.heading4,.heading5", {
//     opacity: 0
// });

// gsap.set(".image2,.image3,.image4,.image5", {
//     x: "100vw",
//     scale: 1
// });




gsap.registerPlugin(ScrollTrigger);

const colors = [
    "#83ea2e",
    "#f92c2c",
    "#b77d07",
    "#3e33d1"
]
const tl = gsap.timeline({
    scrollTrigger: {
        trigger: ".section",
        start: "top top",
        end: "+=500%",
        scrub: 1,
        pin: true
    }
})
tl.to(".image1", {
    x: "-180vw",
    scale: 2.8
})
    .to(".heading1", {
        yPercent: -180,
    }, "<")

    .to(".section", {
        backgroundColor: colors[0],
        ease: "power2.out"
    }, "<")

for (let i = 2; i <= 5; i++) {
    tl.to(`.heading${i}`, {
        yPercent: -100,

    }, "<")
        .to(`.image${i}`, {
            x: "-50vw",
            xPercent: -50,
            scale: 1
        }, "<")

    if (i < 5) {
        tl.to(`.heading${i}`, {
            yPercent: -280,
        })
            .to(`.image${i}`, {
                x: "-150vw",
                xPercent: -50,
                scale: 2
            }, "<")

            .to(".section", {
                backgroundColor: colors[i - 1],
                ease: "power2.out"
            }, "<")
    }
}
































