var timeout; // for making the skewing shape proper at the end

const scroll = new LocomotiveScroll({
  el: document.querySelector("#main"),
  smooth: true,
});

function firstPageAnim() {
  let tl = gsap.timeline();

  tl.from("#nav", {
    y: "-10",
    opacity: 0,
    duration: 1.5,
    ease: Expo.easeInOut,
  })
    .to(".boundingelem", {
      y: 0,
      duration: 2,
      delay: -1,
      ease: Expo.easeInOut,
      stagger: 0.2,
    })
    .from("#herofooter", {
      y: -10,
      opacity: 0,
      duration: 1.5,
      delay: -1,
      ease: Expo.easeInOut,
    });
}

//Cursor Skewing code
function mouseSkew() {
  var xscale = 1;
  var yscale = 1;

  var xprev = 0;
  var yprev = 0;

  window.addEventListener("mousemove", function (dets) {
    // every time mouse moves the clearTimeout function run so our minicircle scale is changing its size
    clearTimeout(timeout);
    // if our mouse stops then cleartimeout will not run so the our last

    let xdiff = dets.clientX - xprev; //Difference of mouse current position - mouse previous position
    let ydiff = dets.clientY - yprev;

    xscale = gsap.utils.clamp(0.8, 1.2, xdiff); // helps to get the range between 0.8 and 1.2
    yscale = gsap.utils.clamp(0.8, 1.2, ydiff);

    xprev = dets.clientX; // assign current mouse position to xprev
    yprev = dets.clientY;

    //sending the scales to circleMouseMove
    circleMouseMove(xscale, yscale);

    // SetTimeout for re-scaling mini-circle skweing after 100 miliseconds
    timeout = setTimeout(function () {
      document.querySelector("#minicircle").style.transform =
        `translate(${dets.clientX}px, ${dets.clientY}px) scale( 1, 1 )`;
    }, 100);
  });
}

// cursorMove
function circleMouseMove(xscale, yscale) {
  window.addEventListener("mousemove", function (dets) {
    document.querySelector("#minicircle").style.transform =
      `translate(${dets.clientX}px, ${dets.clientY}px) scale(${xscale},${yscale})`;
  });
}

mouseSkew();
circleMouseMove();
firstPageAnim();

document.querySelectorAll(".elem").forEach(function (elem) {
  var rotate = 0;
  var diffrot = 0;

  // mouse Leave
  elem.addEventListener("mouseleave", function (dets) {
    gsap.to(elem.querySelector("img"), {
      opacity: 0,
      ease: Power3,
      duration: 0.5,
    });
  });

  //Image mouse Move
  elem.addEventListener("mousemove", function (dets) {
    var diff = dets.clientY - elem.getBoundingClientRect().top;
    diffrot = dets.clientX - rotate;
    rotate = dets.clientX;
    gsap.to(elem.querySelector("img"), {
      opacity: 1,
      ease: Power3,
      top: diff,
      left: dets.clientX,
      rotate: gsap.utils.clamp(-20, 20, diffrot * 0.5),
    });
  });
});
