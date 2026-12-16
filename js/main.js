/* v19: the "liquid glass" refraction (an SVG filter inside backdrop-filter) renders only in Chromium browsers;
   elsewhere the same surfaces keep a plain frosted blur. */
(function () {
    try {
        const ua = navigator.userAgentData;
        const chromium = ua ? ua.brands.some(b => /Chromium/.test(b.brand)) : (/Chrome\//.test(navigator.userAgent) && !/Edg\/|OPR\//.test(navigator.userAgent) && !!window.chrome);
        if (chromium && window.matchMedia('(min-width: 768px)').matches) document.documentElement.classList.add('lg-ok');
    } catch (e) {}
})();
gsap.registerPlugin(ScrollTrigger);

/* ======== PRELOADER ======== */
let pct = 0;
const pInt = setInterval(() => {
    pct = Math.min(pct + Math.random() * 6 + 2, 100);
    document.getElementById('preN').innerHTML = Math.floor(pct) + '<em>%</em>';
    document.getElementById('preBar').style.width = pct + '%';
    if (pct >= 100) {
        clearInterval(pInt);
        setTimeout(() => {
            gsap.to('#pre', {
                yPercent: -102,
                duration: 1.1,
                ease: 'power4.inOut',
                onComplete: () => {
                    document.getElementById('pre').remove();
                    launchHero();
                }
            });
        }, 280);
    }
}, 34);

/* ======== COVER (v26) ======== */
// The opening page plays first: the title rises line by line, then the corner labels and the scroll cue fade in.
function launchCover() {
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
    tl.fromTo('#cover .cvw', { yPercent: 110 }, { yPercent: 0, duration: 1.05, stagger: .12 })
      .fromTo('#cover .cvcorner, #cover .cvscroll', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .8, stagger: .1 }, '-=.55');
    return tl;
}

/* ======== HERO LAUNCH ======== */
function launchHero() {
    launchCover();
    const el = document.getElementById('hName');
    const txt = el.textContent.trim();
    // v27: letters are grouped per word (.hw, no wrapping inside) so a narrow screen can only break the name
    // between "Luise" and "Nguyen", never in the middle of a word
    el.innerHTML = txt.split(/\s+/).map(w => '<span class="hw">' + w.split('').map(c =>
        `<span class="ch" style="opacity:0;transform:translateY(110%) rotate(5deg);display:inline-block">${c}</span>`
    ).join('') + '</span>').join(' ');

    // v26: the hero is now the second screen, so its entrance waits until it scrolls into view
    const tl = gsap.timeline({
        defaults: {
            ease: 'power4.out'
        },
        scrollTrigger: { trigger: '#hero', start: 'top 70%', once: true }
    });
    tl
        .to('#hName .ch', {
            opacity: 1,
            y: 0,
            rotate: 0,
            duration: .82,
            stagger: .045
        })
        .from('#hRole', {
            y: 28,
            opacity: 0,
            duration: .75
        }, '-=.5')
        .from('#hDesc', {
            y: 22,
            opacity: 0,
            duration: .75
        }, '-=.58')
        .from('#hBtns', {
            y: 20,
            opacity: 0,
            duration: .7
        }, '-=.55')
        .fromTo('#hBlob', {
            clipPath: 'inset(0 100% 0 0)'
        }, {
            clipPath: 'inset(0 0% 0 0)',
            duration: 1.3,
            ease: 'power4.inOut'
        }, '-=.95')
        .from(['#hC1', '#hC2'], {
            opacity: 0,
            y: 18,
            duration: .6,
            stagger: .14
        }, '-=.38')
        .add(runFloatCounters, 1.1);
}

// v21: hero stat cards count up (30+, 3)
function runFloatCounters() {
    document.querySelectorAll('.hcv[data-count]').forEach(el => {
        const to = +el.dataset.count, suf = el.dataset.suffix || '';
        gsap.fromTo({ v: 0 }, { v: 0 }, {
            v: to, duration: 2.2, ease: 'power2.out',
            onUpdate: function () { el.textContent = Math.floor(this.targets()[0].v) + suf; },
            onComplete: function () { el.textContent = to + suf; }
        });
    });
}


/* ======== CURSOR ========
   v50: a holographic arrow (inline SVG in #cI, tip at the pointer) with a soft glow (#cO) that trails a little behind.
   Only on a real mouse; the system cursor is hidden once the mouse moves (html.cc), text fields keep the text cursor. */
const cO = document.getElementById('cO'),
    cI = document.getElementById('cI');
const curMQ = matchMedia('(hover:hover) and (pointer:fine) and (min-width:769px)');
const CUR_HOV = 'a,button,[role="button"],label,select,summary,.pfi,.pfcard,[data-lb],[data-fb],.lpstage,.shpcar,.fbgrid img,.ttph';
const CUR_TXT = 'input:not([type=submit]):not([type=button]):not([type=checkbox]):not([type=radio]),textarea,[contenteditable="true"]';
let mX = -100,
    mY = -100,
    oX = -100,
    oY = -100;
document.addEventListener('mousemove', e => {
    mX = e.clientX;
    mY = e.clientY;
    cI.style.transform = `translate3d(${mX}px,${mY}px,0)`;
    if (curMQ.matches) document.documentElement.classList.add('cc');
    document.documentElement.classList.remove('cur-off');
}, { passive: true });
(function animCur() {
    oX += (mX - oX) * .18;
    oY += (mY - oY) * .18;
    cO.style.transform = `translate3d(${oX}px,${oY}px,0)`;
    requestAnimationFrame(animCur);
})();
document.addEventListener('mouseover', e => {
    const t = e.target instanceof Element ? e.target : null;
    const txt = !!(t && t.closest(CUR_TXT)), hov = !txt && !!(t && t.closest(CUR_HOV));
    [cO, cI].forEach(c => { c.classList.toggle('hov', hov); c.classList.toggle('txt', txt); });
});
document.addEventListener('mouseout', e => { if (!e.relatedTarget) document.documentElement.classList.add('cur-off'); });
document.addEventListener('mousedown', () => { cO.classList.add('clk'); cI.classList.add('clk'); });
document.addEventListener('mouseup', () => { cO.classList.remove('clk'); cI.classList.remove('clk'); });

/* ======== MOUSE PARALLAX (HERO) ======== */
document.addEventListener('mousemove', e => {
    const xr = (e.clientX / window.innerWidth - .5) * 46;
    const yr = (e.clientY / window.innerHeight - .5) * 46;
    gsap.to('#o1', {
        x: xr * .52,
        y: yr * .52,
        duration: 1.8,
        ease: 'power2.out'
    });
    gsap.to('#o2', {
        x: -xr * .33,
        y: -yr * .33,
        duration: 2.2,
        ease: 'power2.out'
    });
    gsap.to('#o3', {
        x: xr * .88,
        y: yr * .88,
        duration: 1.4,
        ease: 'power2.out'
    });
    gsap.to('#hwm', {
        x: xr * .11,
        y: yr * .11,
        duration: 2.5,
        ease: 'power2.out'
    });
});

/* ======== NAVBAR ======== */
$(window).on('scroll', function() {
    const st = $(this).scrollTop();
    st > 60 ? $('#nav').addClass('stuck') : $('#nav').removeClass('stuck');
    st > 300 ? $('#btt').addClass('on') : $('#btt').removeClass('on');
    $('section[id]').each(function() {
        if (st >= $(this).offset().top - 140) {
            $('.nlinks a').removeClass('act');
            $(`.nlinks a[href="#${$(this).attr('id')}"]:not([data-pf-go])`).addClass('act');
        }
    });
});
$('#btt').on('click', () => $('html,body').animate({
    scrollTop: 0
}, 600));

/* ======== SMOOTH SCROLL ======== */
$('a[href^="#"]').not('[data-bs-toggle]').on('click', function(e) {
    const t = $(this.getAttribute('href'));
    if (t.length) {
        e.preventDefault();
        $('html,body').stop().animate({
            scrollTop: t.offset().top - 76
        }, 680);
        $('#mob').removeClass('on');
    }
});

/* ======== MOBILE NAV ======== */
$('#hamBtn').on('click', () => $('#mob').addClass('on'));
$('#mobX, #mob a').on('click', () => $('#mob').removeClass('on'));

/* ======== THEME ======== */
let theme = 'light';
try { theme = localStorage.getItem('arTh') || 'light'; } catch (e) {}
setTheme(theme);

function setTheme(t) {
    $('html').attr('data-theme', t);
    theme = t;
    try { localStorage.setItem('arTh', t); } catch (e) {}
    t === 'dark' ? $('#thIco').removeClass('fa-sun').addClass('fa-moon') :
        $('#thIco').removeClass('fa-moon').addClass('fa-sun');
}
$('#thBtn').on('click', () => setTheme(theme === 'light' ? 'dark' : 'light'));

/* ======== GSAP SCROLL ANIMATIONS ======== */

// (v32: the About section is merged into the intro at the top; its scroll animations are gone)

// Toolkit tiles (v12)
gsap.utils.toArray('.tkgroup').forEach(g => {
    gsap.from(g.querySelectorAll('.tki'), {
        y: 24, opacity: 0, duration: .6, ease: 'power3.out', stagger: .05,
        scrollTrigger: { trigger: g, start: 'top 85%', once: true }
    });
});
// Contents rows (v21)
gsap.from('.toclist li', {
    y: 18, opacity: 0, duration: .55, ease: 'power3.out', stagger: .06,
    scrollTrigger: { trigger: '.toclist', start: 'top 85%', once: true }
});
// Contact cards (v12)
gsap.from('.ctcard', {
    y: 24, opacity: 0, duration: .6, ease: 'power3.out', stagger: .07,
    scrollTrigger: { trigger: '.ctgrid', start: 'top 88%', once: true }
});

// Portfolio cards — v7: animate in batches as they scroll into view
// (v6 gave card N a delay of N×0.08s, so lower cards stayed blank for up to 2.5s)
gsap.set('.pfcard', { y: 40, opacity: 0 });
ScrollTrigger.batch('.pfcard', {
    start: 'top 92%',
    once: true,
    onEnter: batch => gsap.to(batch, { y: 0, opacity: 1, duration: .8, ease: 'power3.out', stagger: .08, overwrite: true })
});


// Generic section titles & badges
gsap.utils.toArray('.stitle').forEach(el => {
    gsap.from(el, {
        y: 48,
        opacity: 0,
        duration: 1,
        ease: 'power4.out',
        scrollTrigger: {
            trigger: el,
            start: 'top 82%',
            once: true
        }
    });
});
gsap.utils.toArray('.stag').forEach(el => {
    gsap.from(el, {
        y: 18,
        opacity: 0,
        duration: .6,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true
        }
    });
});

// Background big numbers floating parallax
gsap.utils.toArray('.bgn').forEach(el => {
    gsap.fromTo(el, {
        y: 50
    }, {
        y: -50,
        ease: 'none',
        scrollTrigger: {
            trigger: el.closest('section'),
            start: 'top bottom',
            end: 'bottom top',
            scrub: 2
        }
    });
});

/* ======== PORTFOLIO FILTER ========
   v7: filtering + "show all" now live in js/projects.js (window.pfApply). */


/* ======== MODAL: fix cursor ======== */
document.querySelectorAll('.modal').forEach(m => {
    m.addEventListener('show.bs.modal', () => document.body.style.cursor = 'auto');
    m.addEventListener('hidden.bs.modal', () => document.body.style.cursor = '');   // back to the CSS default
});

/* ======== MISC ======== */
const yrEl = document.getElementById('yr');
if (yrEl) yrEl.textContent = new Date().getFullYear();

/* ======== NAV SHORTCUT: links with data-pf-go open Work filtered to that category ======== */
document.querySelectorAll('[data-pf-go]').forEach(a => {
    a.addEventListener('click', () => {
        const b = document.querySelector(`.pfbtn[data-pf="${a.dataset.pfGo}"]`);
        if (b) b.click();
    });
});
