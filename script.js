/* ============================
   LOADER
============================ */

window.addEventListener("load", () => {

    const loader =
        document.getElementById("loader");

    setTimeout(() => {

        loader.style.opacity = "0";

        setTimeout(() => {

            loader.style.display = "none";

        }, 900);

    }, 1200);

});



/* ============================
   PASSWORD
============================ */

const unlockBtn =
    document.getElementById("unlockBtn");

const password =
    document.getElementById("password");

const wrong =
    document.getElementById("wrong");

const lockScreen =
    document.getElementById("lockScreen");

const mainSite =
    document.getElementById("mainSite");


unlockBtn.addEventListener("click", unlock);


function unlock() {

    let value =
        password.value.trim();


    if (value === "13/08") {

        wrong.classList.remove("show");

        unlockBtn.innerHTML =
            "Welcome Deeksha ❤️";


        createConfetti();


        setTimeout(() => {

            lockScreen.style.transition =
                "1s ease";

            lockScreen.style.opacity =
                "0";

            lockScreen.style.transform =
                "scale(1.05)";


            setTimeout(() => {

                lockScreen.style.display =
                    "none";

                mainSite.classList.remove(
                    "hidden"
                );

                // Start the YouTube birthday song after the unlock click.
                setTimeout(playBirthdaySong, 300);

                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });

            }, 1000);

        }, 700);


    } else {

        wrong.classList.add("show");

        unlockBtn.innerHTML =
            "Try Again ♡";


        password.animate(
            [
                {
                    transform:
                        "translateX(-10px)"
                },

                {
                    transform:
                        "translateX(10px)"
                },

                {
                    transform:
                        "translateX(-7px)"
                },

                {
                    transform:
                        "translateX(0)"
                }
            ],
            {
                duration: 400
            }
        );

    }

}



/* ============================
   PASSWORD FORMAT
============================ */

password.addEventListener(
    "input",
    () => {

        let value =
            password.value
                .replace(/\D/g, "");


        if (value.length >= 2) {

            value =
                value.slice(0, 2)
                + "/"
                + value.slice(2, 4);

        }


        password.value =
            value;

    }
);


password.addEventListener(
    "keydown",
    event => {

        if (event.key === "Enter") {

            unlock();

        }

    }
);



/* ============================
   MUSIC
============================ */

const musicBtn =
    document.getElementById(
        "musicBtn"
    );

const song =
    document.getElementById(
        "birthdaySong"
    );


let playing = false;

song.addEventListener("load", () => {
    if (playing && song.contentWindow) {
        youtubeCommand("playVideo");
    }
});

function youtubeCommand(func){
    if (!song || !song.contentWindow) return;

    song.contentWindow.postMessage(
        JSON.stringify({
            event: "command",
            func: func,
            args: []
        }),
        "*"
    );
}

function playBirthdaySong(){
    const iframeUrl = "https://www.youtube.com/embed/3CkPtuxb6FA?autoplay=1&mute=0&enablejsapi=1&playsinline=1&rel=0";

    playing = true;
    musicBtn.innerHTML = "🔊";

    if (song.src !== iframeUrl) {
        song.src = iframeUrl;
        return;
    }

    youtubeCommand("playVideo");
}

musicBtn.addEventListener(
    "click",
    () => {
        if (!playing) {
            playBirthdaySong();
        } else {
            youtubeCommand("pauseVideo");
            musicBtn.innerHTML = "🎵";
            playing = false;
        }
    }
);



/* ============================
   SURPRISE GIFT
============================ */

const gift =
    document.getElementById("gift");

const surpriseBtn =
    document.getElementById(
        "surpriseBtn"
    );

const hiddenSurprise =
    document.getElementById(
        "hiddenSurprise"
    );


surpriseBtn.addEventListener(
    "click",
    () => {

        gift.classList.add("open");

        createConfetti();

        setTimeout(() => {

            hiddenSurprise.classList.add(
                "show"
            );

            surpriseBtn.innerHTML =
                "Surprise Unlocked 💗";

        }, 700);

    }
);



/* ============================
   CAKE CUTTING
============================ */

const cutCake =
    document.getElementById(
        "cutCake"
    );

const cakeMessage =
    document.getElementById(
        "cakeMessage"
    );

const flame =
    document.getElementById(
        "flame"
    );


cutCake.addEventListener(
    "click",
    () => {

        flame.style.opacity = "0";

        flame.style.transform =
            "scale(0)";


        cutCake.innerHTML =
            "🎂 Cake Cut Successfully!";


        cakeMessage.classList.add(
            "show"
        );


        createConfetti();

        createBigHearts();

    }
);



/* ============================
   CONFETTI
============================ */

function createConfetti() {

    const colors = [

        "#ef7ca8",
        "#cda6dd",
        "#ffd166",
        "#ffb6c9",
        "#a99ae8",
        "#ffffff"

    ];


    for (
        let i = 0;
        i < 120;
        i++
    ) {

        const piece =
            document.createElement(
                "div"
            );


        piece.className =
            "confetti";


        piece.style.left =
            Math.random() * 100 +
            "vw";


        piece.style.background =
            colors[
                Math.floor(
                    Math.random() *
                    colors.length
                )
            ];


        piece.style.animationDelay =
            Math.random() * 1.5 +
            "s";


        piece.style.transform =
            `rotate(${Math.random()*360}deg)`;


        document.body.appendChild(
            piece
        );


        setTimeout(() => {

            piece.remove();

        }, 5000);

    }

}



/* ============================
   HEARTS
============================ */

function createBigHearts() {

    for (
        let i = 0;
        i < 35;
        i++
    ) {

        const heart =
            document.createElement(
                "div"
            );


        heart.innerHTML =
            ["💗","💖","💕","🌸","✨"]
            [
                Math.floor(
                    Math.random() * 5
                )
            ];


        heart.style.position =
            "fixed";

        heart.style.left =
            Math.random() * 100 +
            "vw";

        heart.style.bottom =
            "-40px";

        heart.style.fontSize =
            Math.random() * 25 + 15 +
            "px";

        heart.style.zIndex =
            "9999";

        heart.style.pointerEvents =
            "none";


        document.body.appendChild(
            heart
        );


        const animation =
            heart.animate(
                [
                    {
                        transform:
                            "translateY(0) scale(.7)",
                        opacity: 0
                    },

                    {
                        opacity: 1
                    },

                    {
                        transform:
                            `translateY(-110vh) translateX(${Math.random()*150-75}px) scale(1.2)`,
                        opacity: 0
                    }
                ],
                {
                    duration:
                        4000 +
                        Math.random() * 2500,

                    easing:
                        "ease-out"
                }
            );


        animation.onfinish =
            () => heart.remove();

    }

}



/* ============================
   SCROLL REVEAL
============================ */

const observer =
    new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (
                    entry.isIntersecting
                ) {

                    entry.target.style.opacity =
                        "1";

                    entry.target.style.transform =
                        "translateY(0)";

                }

            });

        },
        {
            threshold: .12
        }
    );


document
    .querySelectorAll(
        ".quality, .wish-card, .photo, .letter-paper"
    )
    .forEach(element => {

        element.style.opacity = "0";

        element.style.transform =
            "translateY(30px)";

        element.style.transition =
            "1s ease";

        observer.observe(element);

    });



/* ============================
   AUTO HEARTS
============================ */

function floatingHeart() {

    const heart =
        document.createElement(
            "div"
        );


    heart.innerHTML =
        Math.random() > .5
            ? "♡"
            : "🌸";


    heart.style.position =
        "fixed";

    heart.style.bottom =
        "-30px";

    heart.style.left =
        Math.random() * 100 +
        "vw";

    heart.style.color =
        "#ef7ca8";

    heart.style.opacity =
        ".25";

    heart.style.fontSize =
        Math.random() * 15 +
        10 +
        "px";

    heart.style.pointerEvents =
        "none";

    heart.style.zIndex =
        "-1";


    document.body.appendChild(
        heart
    );


    const animation =
        heart.animate(
            [
                {
                    transform:
                        "translateY(0)"
                },

                {
                    transform:
                        `translateY(-110vh) translateX(${Math.random()*100-50}px) rotate(360deg)`
                }
            ],
            {
                duration:
                    7000 +
                    Math.random() * 4000,

                easing:
                    "linear"
            }
        );


    animation.onfinish =
        () => heart.remove();

}


setInterval(
    floatingHeart,
    900
);