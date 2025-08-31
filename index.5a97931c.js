function r(r){return Number(r.replace(/[^\d.]/g,""))}window.addEventListener("DOMContentLoaded",function(){var t,e=document.querySelector("ul[data-list]");e&&((t=Array.from(e.children)).sort(function(t,e){var n=r(t.dataset.salary);return r(e.dataset.salary)-n}),t.forEach(function(r){return e.appendChild(r)}))});
//# sourceMappingURL=index.5a97931c.js.map
