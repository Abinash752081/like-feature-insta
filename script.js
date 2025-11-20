var img = document.querySelector("img");
var love = document.querySelector("#love");


var likeIcon      = document.querySelector("#like-icon");
var likeCountEl   = document.querySelector("#like-count");

var cmtIcon       = document.querySelector("#cmt-icon");
var cmtCountEl    = document.querySelector("#cmt-count");

var repostIcon    = document.querySelector("#repost-icon");
var repostCountEl = document.querySelector("#repost-count");

var shareIcon     = document.querySelector("#share-icon");
var shareCountEl  = document.querySelector("#share-count");

var liked       = false;
var likeCount   = 0;
var cmtCount    = 0;
var repostCount = 0;
var shareCount  = 0;

img.addEventListener('dblclick',()=>{
    love.style.opacity = 1
    love.style.transform = 'translate(-50%,-50%) scale(1) rotate(0deg)'

    setTimeout(()=>{
        love.style.transform = 'translate(-50%,-350%) scale(1) rotate(60deg)'
    },800);

    setTimeout(()=>{
        love.style.opacity = 0;
    },1000);

    setTimeout(()=> {
        love.style.transform = 'translate(-50%,-50%) scale(0) rotate(-60deg)'
    },1200);



     if (!liked){
        liked = true;
        likeCount++;
        likeCountEl.textContent = likeCount;

        
        likeIcon.classList.remove("ri-heart-3-line");
        likeIcon.classList.add("ri-heart-3-fill");
     }

});



likeIcon.addEventListener('click', () => {
    liked = !liked;   // state flip

    if (liked) {
        likeCount++;
        likeIcon.classList.remove("ri-heart-3-line");
        likeIcon.classList.add("ri-heart-3-fill");
    } else {
        likeCount = Math.max(0, likeCount - 1); // negative nahi hone dena
        likeIcon.classList.remove("ri-heart-3-fill");
        likeIcon.classList.add("ri-heart-3-line");
    }

    likeCountEl.textContent = likeCount;
});


cmtIcon.addEventListener('click', () => {
    cmtCount++;
    cmtCountEl.textContent = cmtCount;
});


repostIcon.addEventListener('click', () => {
    repostCount++;
    repostCountEl.textContent = repostCount;
});


shareIcon.addEventListener('click', () => {
    shareCount++;
    shareCountEl.textContent = shareCount;
});