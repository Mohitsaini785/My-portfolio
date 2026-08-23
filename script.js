var timeout;

const scroll = new LocomotiveScroll({
  el: document.querySelector("#main"),
  smooth: true,
  tablet: { smooth: false },
  smartphone: { smooth: false }
});

function firstPageAnim() {
  var tl = gsap.timeline();

  tl.from("#nav", {
    y: "-10",
    opacity: 0,
    duration: 1.5,
    ease: Expo.easeInOut,
  })
    .to(".boundingelem", {
      y: 0,
      ease: Expo.easeInOut,
      duration: 2,
      delay: -1,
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

// We consolidate our event listeners into ONE single mousemove listener for performance.
function initMouseFollower() {
  var xscale = 1;
  var yscale = 1;

  var xprev = 0;
  var yprev = 0;

  window.addEventListener("mousemove", function (dets) {
    clearTimeout(timeout);

    xscale = gsap.utils.clamp(0.8, 1.2, dets.clientX - xprev);
    yscale = gsap.utils.clamp(0.8, 1.2, dets.clientY - yprev);

    xprev = dets.clientX;
    yprev = dets.clientY;

    // Apply translation and scale to our custom cursor
    var minicircle = document.querySelector("#minicircle");
    if (minicircle) {
      minicircle.style.transform = `translate(${dets.clientX}px, ${dets.clientY}px) scale(${xscale}, ${yscale})`;
    }

    // Revert scale to 1 when mouse stops moving
    timeout = setTimeout(function () {
      if (minicircle) {
        minicircle.style.transform = `translate(${dets.clientX}px, ${dets.clientY}px) scale(1, 1)`;
      }
    }, 100);
  });
}

// Only enable custom cursor and image hover follower on desktop screens (width > 768px)
if (window.innerWidth > 768) {
  initMouseFollower();
  
  document.querySelectorAll(".elem").forEach(function (elem) {
    var rotate = 0;
    var diffrot = 0;

    elem.addEventListener("mouseleave", function (dets) {
      gsap.to(elem.querySelector("img"), {
        opacity: 0,
        ease: Power3,
        duration: 0.5,
      });
    });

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
}

firstPageAnim();

// Interactive Full-screen Menu Controller
const menuOpen = document.querySelector("#menu-open");
const menuClose = document.querySelector("#menu-close");

if (menuOpen && menuClose) {
  // GSAP Menu Timelines
  menuOpen.addEventListener("click", function() {
    // 1. Slide overlay down
    gsap.to("#menu-overlay", { 
      y: "0%", 
      duration: 0.8, 
      ease: "power4.inOut" 
    });
    
    // 2. Animate navigation links sliding up
    gsap.fromTo(".menu-link", 
      { y: "100%" }, 
      { 
        y: "0%", 
        duration: 0.8, 
        stagger: 0.1, 
        ease: "power3.out", 
        delay: 0.2 
      }
    );
    
    // 3. Fade in social links at the bottom
    gsap.fromTo("#menu-footer a", 
      { opacity: 0, y: 15 }, 
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.6, 
        stagger: 0.08, 
        ease: "power2.out", 
        delay: 0.5 
      }
    );
  });

  menuClose.addEventListener("click", function() {
    // Slide overlay back up
    gsap.to("#menu-overlay", { 
      y: "-100%", 
      duration: 0.8, 
      ease: "power4.inOut" 
    });
  });

  // Handle menu link clicks with Locomotive Scroll smooth scrolling
  document.querySelectorAll(".menu-link").forEach(link => {
    link.addEventListener("click", function(e) {
      e.preventDefault();
      const targetId = this.getAttribute("href");
      const targetElem = document.querySelector(targetId);
      
      // Slide overlay up and then scroll to the element
      gsap.to("#menu-overlay", { 
        y: "-100%", 
        duration: 0.8, 
        ease: "power4.inOut",
        onComplete: () => {
          if (targetElem && scroll) {
            scroll.scrollTo(targetElem);
          }
        }
      });
    });
  });
}