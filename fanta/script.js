var tl = gsap.timeline({
    scrollTrigger: {
        trigger: ".two",
        start: "00% 95%",
        end: "70% 50%",
        scrub: true,
        // markers: true,
    }
})

tl.to("#heroimg", {
    top: "110%",
    left: "5%",
}, "fistanime")
tl.to("#slice", {
    top: "100%",
    left: "25%"
}, 'fistanime')
tl.to("#oranges", {
    top: "150%",
    left:"0%"
}, 'fistanime')
tl.to("#leaf", {
    rotate: "380deg",
    top: "110%",
    left:"80%"
}, 'fistanime')
tl.to("#leaf1", {
        rotate: "380deg",
    top: "150%",
    left:"35%"
}, 'fistanime')

var tl2 = gsap.timeline({
    scrollTrigger:{
        trigger:".three",
        start:"0% 100%",
        end:"50% 50%",
        scrub: true,
        // markers: true
    }
})

tl2.to("#heroimg",{
    width:"25%",
    height:"65%",
    top:"205%",
    left:"37.5%"
},'secondanime')

tl2.to("#slice",{
     top:"200%",
    left:"42.5%"
},'secondanime')

tl2.from('#bg-stbr',{
    // rotate:"360deg",
    left: "-100%",
    top:"110%",
},'secondanime')

tl2.from('#bg-grp',{
    // rotate:"360deg",
    left: "-500%",
    top:"110%",
},'secondanime')

tl2.from('#strb',{
    rotate:"360deg",
    left: "-500%",
    top:"110%",
},'secondanime')
tl2.from('#grap',{
    rotate:"360deg",
    left: "-500%",
    top:"110%",
},'secondanime')
