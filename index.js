import{a as q,S as P,i as n}from"./assets/vendor-Cqii9jZm.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))i(t);new MutationObserver(t=>{for(const s of t)if(s.type==="childList")for(const l of s.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&i(l)}).observe(document,{childList:!0,subtree:!0});function a(t){const s={};return t.integrity&&(s.integrity=t.integrity),t.referrerPolicy&&(s.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?s.credentials="include":t.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(t){if(t.ep)return;t.ep=!0;const s=a(t);fetch(t.href,s)}})();const x="30604189-8e45b74ccc7e3af0dfc4ff4c6",B=(o,e)=>({key:x,q:o,image_type:"photo",orientation:"horizontal",safesearch:"true",page:e,per_page:15});async function f(o,e){return(await q.get("https://pixabay.com/api/",{params:B(o,e)})).data}const d=document.querySelector(".gallery"),p=document.querySelector(".loader"),g=document.querySelector(".loading-text"),y=document.querySelector(".load-more-button"),E=({webformatURL:o,largeImageURL:e,tags:a,likes:i,views:t,comments:s,downloads:l})=>`<li class="gallery-item">
    <a class="gallery-link" href="${e}">
    <img
    class="gallery-image"
    src="${o}"
    alt="${a.match(/([^,]+,){0,2}[^,]+/)[0]}"
    loading="lazy"
    />
    <ul class="info-list">
        <li class="info-item">
            <b class="info-label">Likes</b>
            <span class="info-value">${i}</span>
        </li>
        <li class="info-item">
            <b class="info-label">Views</b>
            <span class="info-value">${t}</span>
        </li>
        <li class="info-item">
            <b class="info-label">Comments</b>
            <span class="info-value">${s}</span>
        </li>
        <li class="info-item">
            <b class="info-label">Downloads</b>
            <span class="info-value">${l}</span>
        </li>
    </ul>
    </a>
    </li>`,M=new P(".gallery a",{captionsData:"alt",captionPosition:"bottom",captionDelay:250,className:"custom-lightbox"});function h(o){const e=o.map(a=>E(a)).join("");d.insertAdjacentHTML("beforeend",e),M.refresh()}function $(){d.innerHTML=""}function b(){p.classList.add("visible"),g.classList.add("visible")}function v(){p.classList.remove("visible"),g.classList.remove("visible")}function L(){y.classList.add("visible")}function w(){y.classList.remove("visible")}const c=document.querySelector(".form"),S=document.querySelector(".load-more-button");let r,u,m;const O=async o=>{if(o.preventDefault(),S.classList.contains("visible")&&w(),r=1,u=c.elements["search-text"].value.trim(),u==""){n.warning({position:"topRight",message:"Your search query is empty. Please try again!"}),c.reset();return}$(),b();try{const e=await f(u,r);if(e.totalHits===0){n.error({position:"topRight",message:"Sorry, there are no images matching your search query. Please try again!"});return}m=Math.ceil(e.totalHits/15),h(e.hits),r<m&&L()}catch(e){n.error({position:"topRight",message:e.message})}finally{v(),c.reset()}},R=async o=>{w(),b(),r+=1;try{const e=await f(u,r);h(e.hits),setTimeout(()=>{const a=document.querySelector(".gallery-item");if(a){const i=a.getBoundingClientRect();window.scrollBy({top:i.height*2,behavior:"smooth"})}},100),r===m?n.info({position:"topRight",message:"We're sorry, there are no more posts to load"}):L()}catch(e){n.error({position:"topRight",message:e.message})}finally{v()}};c.addEventListener("submit",O);S.addEventListener("click",R);
//# sourceMappingURL=index.js.map
