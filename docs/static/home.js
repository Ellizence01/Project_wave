'use strict';
document.querySelectorAll('.avatar img').forEach(img=>{const show=()=>{img.hidden=false;img.previousElementSibling.hidden=true;};img.addEventListener('load',show);if(img.complete&&img.naturalWidth)show();});
