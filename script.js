const btnYes = () => {
    window.location.href = "good-girl.html";
}

const btnNo = () => {
    window.location.href = "bad-girl.html";
}

const btnTry = () => {
    window.location.href = "index.html";
}

const btnNext = () => {
    window.location.href = "love-you.html";
}

// Force landscape playback on portrait devices
function checkAndApplyLandscape(){
    if(window.innerHeight > window.innerWidth){
        document.body.classList.add('force-landscape');
    } else {
        document.body.classList.remove('force-landscape');
    }
}

window.addEventListener('resize', checkAndApplyLandscape, {passive:true});
window.addEventListener('orientationchange', checkAndApplyLandscape);
checkAndApplyLandscape();