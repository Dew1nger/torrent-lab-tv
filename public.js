/* Torrent Lab TV 3.2.0-rc.9 (public). Built with node build9.cjs from src/. */
(function(root){
  'use strict';
  var buildKind="public";
  var screenCSS=".torrent-lab-tv-full{ --night:#091717;--tile:#152727;--ice:#70f5c2;--dim:#b3cbc7;--gold:#ffce91; position:relative;isolation:isolate;color:#f5fcfb;background:var(--night); box-sizing:border-box;width:100%;padding:0 3.3vw; font-size:1.43vw;font-family:inherit;font-variant-numeric:tabular-nums; } .torrent-lab-tv-full *{box-sizing:border-box} .torrent-lab-tv-full [hidden]{display:none!important} .torrent-lab-tv-full .lab-shell{display:flex;align-items:center;gap:1.6em;padding:.95em 0 .85em;min-height:4.7em} .torrent-lab-tv-full .lab-head{min-width:0;font-size:2.22em;font-weight:700;letter-spacing:-.03em;line-height:1.15;white-space:nowrap;overflow:hidden;text-overflow:ellipsis} .torrent-lab-tv-full .lab-empty{display:block;padding:2em 0 1.25em} .torrent-lab-tv-full .lab-empty .lab-head{font-size:1.73em;white-space:normal;overflow-wrap:anywhere} .torrent-lab-tv-full .lab-reason{font-size:1.11em;color:var(--dim);line-height:1.38;max-width:70%;margin-top:.55em} .torrent-lab-tv-full .lab-reason:empty,.torrent-lab-tv-full .lab-facts:empty{display:none} .torrent-lab-tv-full .lab-icon{display:inline-block;width:1.12em;height:1.12em;flex:none;vertical-align:middle} .torrent-lab-tv-full .lab-tools,.torrent-lab-tv-full .lab-foot,.torrent-lab-tv-full .lab-actions{display:flex;align-items:center;gap:.56em} .torrent-lab-tv-full .lab-tools{margin-left:auto;flex:none;max-width:79%} .torrent-lab-tv-full .lab-tool span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap} .torrent-lab-tv-full .lab-button{display:flex;position:relative;align-items:center;white-space:nowrap;cursor:pointer;line-height:1.2;background:var(--tile);color:#f6faf9;border:2px solid transparent;border-radius:.64em;overflow:hidden;outline:0;box-shadow:none;padding:0;transform:none!important;transition:none!important} .torrent-lab-tv-full .lab-button.lab-tool{border-radius:1.55em;background:#142b2b;border:1px solid #42605d;padding:.58em .76em;font-size:.95em;font-weight:500;gap:.43em} .torrent-lab-tv-full .lab-tool.lab-selected{color:var(--ice);border-color:#6ab39b} .torrent-lab-tv-full .lab-tool .lab-icon:last-child{width:.9em} .torrent-lab-tv-full .lab-tools:empty{display:none} .torrent-lab-tv-full .lab-tools .lab-current{color:#092522!important;background:var(--ice)!important;border-color:white!important} .torrent-lab-tv-full .lab-panes{position:relative} .torrent-lab-tv-full .lab-results{width:59%} .torrent-lab-tv-full.lab-single .lab-results{width:100%} .torrent-lab-tv-full .lab-viewport{width:100%;min-height:0;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;overflow-anchor:none;touch-action:pan-y;scrollbar-width:none;scroll-behavior:auto} .torrent-lab-tv-full .lab-viewport::-webkit-scrollbar{display:none} .torrent-lab-tv-full .lab-items{position:relative} .torrent-lab-tv-full .lab-row,.torrent-lab-tv-full .lab-caption{display:grid;align-items:center;grid-template-columns:5.4em minmax(0,1fr) 5.25em 4.1em;column-gap:.64em;padding:0 1.2em 0 1em} .torrent-lab-tv-full .lab-caption{height:1.82em;padding-bottom:.36em;border:2px solid transparent;color:var(--dim);white-space:nowrap} .torrent-lab-tv-full .lab-caption>span{font-size:.92em;font-weight:520;text-align:right} .torrent-lab-tv-full .lab-caption>span:first-child{grid-column:span 2;text-align:left} .torrent-lab-tv-full .lab-no-releases>span:not(:first-child){display:none} .torrent-lab-tv-full .lab-items .lab-button{position:absolute;contain:layout paint;left:0;right:0;height:3.96em;width:100%;margin:0;text-align:left} .torrent-lab-tv-full .lab-items .lab-current{background:#193e35!important;border-color:var(--ice)!important;box-shadow:inset .26em 0 var(--ice)!important;color:white!important} .torrent-lab-tv-full .lab-left{min-width:0} .torrent-lab-tv-full .lab-title,.torrent-lab-tv-full .lab-meta,.torrent-lab-tv-full .lab-stat,.torrent-lab-tv-full .lab-status,.torrent-lab-tv-full .lab-tag,.torrent-lab-tv-full .lab-preview-source,.torrent-lab-tv-full .lab-preview-name,.torrent-lab-tv-full .lab-data strong{overflow:hidden;text-overflow:ellipsis;white-space:nowrap} .torrent-lab-tv-full .lab-title{color:#f8fffe;font-size:1.12em;font-weight:600;line-height:1.25} .torrent-lab-tv-full .lab-meta{color:var(--dim);font-size:.94em;line-height:1.24;margin-top:.14em} .torrent-lab-tv-full .lab-current .lab-meta{color:#d2ede5} .torrent-lab-tv-full .lab-meta:empty{display:none} .torrent-lab-tv-full .lab-tag{font-size:1.34em;font-weight:650;line-height:1.2;letter-spacing:-.01em} .torrent-lab-tv-full .lab-tag.is-uhd{color:var(--gold)} .torrent-lab-tv-full .lab-tag.is-unknown{color:var(--dim)} .torrent-lab-tv-full .lab-current .lab-tag{color:var(--ice)} .torrent-lab-tv-full .lab-stat{font-weight:550;text-align:right} .torrent-lab-tv-full .lab-seeds{color:#a1e5c8} .torrent-lab-tv-full .lab-seeds.is-empty{color:var(--dim)} .torrent-lab-tv-full .lab-seeds:not(.is-empty)::before{content:\"↑\";margin-right:.16em} .torrent-lab-tv-full .lab-selected-mark{color:var(--gold)} .torrent-lab-tv-full .lab-items .lab-bottom{padding:0 1.14em;gap:.86em;font-weight:600;white-space:normal} .torrent-lab-tv-full .lab-items .lab-continue{color:#ffdcbb;background:#2c2922} .torrent-lab-tv-full .lab-continue .lab-play{background:var(--gold);color:#251925;display:grid;place-items:center;flex:none;width:2.28em;height:2.28em;border-radius:50%} .torrent-lab-tv-full .lab-continue .lab-tag{margin-left:auto;font-size:1.08em} .torrent-lab-tv-full .lab-continue .lab-line{position:absolute;bottom:0;left:.42em;height:.18em;background:var(--gold);max-width:99%} .torrent-lab-tv-full .lab-foot{justify-content:space-between;height:3.32em;line-height:1.3;color:#d4e5e3} .torrent-lab-tv-full .lab-actions{font-size:.96em;gap:1.3em;white-space:nowrap} .torrent-lab-tv-full .lab-actions b,.torrent-lab-tv-full .lab-hint b{color:#f1fffc;font-size:.94em;border:1px solid #65817c;border-radius:.33em;padding:.11em .42em;margin-right:.42em} .torrent-lab-tv-full .lab-status{color:var(--dim);font-size:.93em} .torrent-lab-tv-full .lab-position{font-size:1.04em;color:var(--ice);font-weight:600;white-space:nowrap} .torrent-lab-tv-full .lab-preview{contain:layout paint;position:absolute;inset:1.82em 0 .4em auto;width:38.7%;overflow:hidden;border-radius:.92em;background:var(--tile);display:flex;flex-direction:column} .torrent-lab-tv-full.lab-single .lab-preview,.torrent-lab-tv-full.lab-light .lab-cover{display:none} .torrent-lab-tv-full .lab-cover{flex:0 0 43%;background:var(--tile) center/cover no-repeat;min-height:0;overflow:hidden} .torrent-lab-tv-full .lab-cover img{width:100%;height:100%;display:block;object-fit:cover;object-position:center 43%} .torrent-lab-tv-full .lab-summary{padding:1em 1.3em;flex:1;display:flex;justify-content:center;flex-direction:column} .torrent-lab-tv-full .lab-preview-source{color:var(--ice);font-size:1.02em;line-height:1.32} .torrent-lab-tv-full .lab-preview-name{display:block;font-size:1.85em;letter-spacing:-.02em;line-height:1.2;margin:.12em 0 .44em} .torrent-lab-tv-full .lab-data{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:.76em .78em;border-top:1px solid #43605c;padding-top:.82em;line-height:1.25} .torrent-lab-tv-full .lab-data span{display:block;font-size:.93em;color:var(--dim);margin-bottom:.17em} .torrent-lab-tv-full .lab-data strong{display:block;font-size:1.07em;font-weight:620} .torrent-lab-tv-full.lab-light .lab-data{row-gap:1.5em} .torrent-lab-tv-full.lab-light .lab-data strong{white-space:normal;overflow-wrap:anywhere;max-height:2.5em} .torrent-lab-tv-full.lab-expanded .lab-results{width:44%} .torrent-lab-tv-full.lab-expanded .lab-preview{width:53.7%;background:#14342e;border:2px solid var(--ice)} .torrent-lab-tv-full.lab-expanded .lab-summary{display:none} .torrent-lab-tv-full.lab-expanded .lab-cover{flex-basis:30%} .torrent-lab-tv-full.lab-expanded .lab-cover img{object-position:center 29%} .torrent-lab-tv-full.lab-expanded .lab-row,.torrent-lab-tv-full.lab-expanded .lab-caption{grid-template-columns:5em minmax(0,1fr) 5.3em;padding-right:.8em} .torrent-lab-tv-full.lab-expanded .lab-seeds,.torrent-lab-tv-full.lab-expanded .lab-caption>span:last-child{display:none} .torrent-lab-tv-full.lab-expanded .lab-items .lab-current{border-color:transparent!important;background:#23413b!important} .torrent-lab-tv-full .lab-detail{min-height:0;flex:1;display:flex} .torrent-lab-tv-full .lab-sheet{display:flex;flex-direction:column;padding:1em 1.35em 1.15em;width:100%;min-height:0} .torrent-lab-tv-full .lab-sheet strong{color:var(--ice);font-size:1.24em} .torrent-lab-tv-full .lab-description{margin:.65em 0 auto;font-size:1.07em;line-height:1.38;white-space:pre-wrap;overflow-wrap:anywhere;overflow-y:auto;overscroll-behavior:contain} .torrent-lab-tv-full .lab-hint{font-size:.92em;color:var(--dim);padding-top:1em} .torrent-lab-tv-full .lab-foot .lab-hint{padding:0} .torrent-lab-tv-full:not(.lab-expanded) .lab-foot .lab-hint,.torrent-lab-tv-full.lab-expanded .lab-actions,.torrent-lab-tv-full.lab-expanded .lab-status{display:none} .torrent-lab-tv-full .lab-facts{display:flex;gap:.47em;margin-top:.8em;font-size:.94em;flex-wrap:wrap} .torrent-lab-tv-full .lab-facts span{background:#244b42;padding:.2em .51em;color:#e4fffa;border-radius:.32em;max-width:100%;overflow-wrap:anywhere} .torrent-lab-tv-full .lab-busy{position:absolute;inset:0;z-index:6;display:grid;place-items:center;background:rgba(5,15,16,.82)} .torrent-lab-tv-full .lab-loading{background:#152c29;border:1px solid #536e68;max-width:90%;width:30em;padding:1.7em 2em;border-radius:1em;text-align:center} .torrent-lab-tv-full .lab-loading-source{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:1em;color:var(--ice);margin-bottom:.55em} .torrent-lab-tv-full .lab-loading strong{font-size:1.42em;line-height:1.32} .torrent-lab-tv-full .lab-track{height:.26em;margin:1.4em auto .6em;background:#344d47;overflow:hidden;border-radius:.5em} .torrent-lab-tv-full .lab-track::before{content:\"\";display:block;width:34%;height:100%;border-radius:inherit;background:var(--ice);animation:lab-tv-wait 1.35s ease-in-out infinite alternate} @keyframes lab-tv-wait{from{transform:translateX(0)}to{transform:translateX(194%)}} @media(prefers-reduced-motion:reduce){.torrent-lab-tv-full .lab-track::before{animation:none;width:100%}} @media(max-aspect-ratio:4/3){ .torrent-lab-tv-full{font-size:2.15vw} .torrent-lab-tv-full .lab-shell{display:block} .torrent-lab-tv-full .lab-tools{flex-wrap:wrap;margin-top:.7em} .torrent-lab-tv-full .lab-status,.torrent-lab-tv-full:not(.lab-expanded) .lab-preview{display:none} .torrent-lab-tv-full .lab-results,.torrent-lab-tv-full.lab-expanded .lab-results{width:100%} .torrent-lab-tv-full.lab-expanded .lab-preview{width:100%;z-index:4} } @media(min-aspect-ratio:2/1){.torrent-lab-tv-full .lab-cover{flex-basis:26%}}";
  var episodeCSS=".selectbox-item.lab-episode-row,.selectbox-item.lab-option{ background:#172032;color:#f8faff;border:2px solid transparent;box-sizing:border-box; border-radius:.64em;padding:.52em 1.08em;min-height:4.15em;margin:.28em 1.65vw; display:flex;align-items:center;line-height:1.28 } .selectbox-item.lab-episode-row{min-height:4.76em} .selectbox-item.lab-option{display:block;padding:1.14em 1.25em} .selectbox-item.lab-episode-row.focus,.selectbox-item.lab-option.focus{ border-color:#a7e6f4!important;outline:none!important;box-shadow:inset .26em 0 #a7e6f4!important; background:#203b50!important;color:white!important } .selectbox-item.lab-episode-row.selectbox-item--icon>div:last-child{ flex:1;min-width:0;display:flex;align-items:center } .selectbox-item.lab-episode-row .selectbox-item__title{ flex:1;min-width:0;font-size:1.24em;line-height:1.26;max-height:2.52em;overflow:hidden; display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:anywhere } .selectbox-item.lab-episode-row .selectbox-item__subtitle{ font-size:1.07em;font-weight:550;color:#ffcf99;line-height:1.35;opacity:1; margin:0 0 0 1.5em;white-space:nowrap;flex-shrink:0 } .selectbox-item.lab-episode-row.lab-seen .selectbox-item__subtitle{color:#abe4cd} .selectbox-item.lab-episode-row.lab-server .selectbox-item__subtitle{color:#afdff8} .selectbox-item.lab-episode-row .selectbox-item__subtitle:empty{display:none} .selectbox-item.lab-option .selectbox-item__title{font-size:1.21em;line-height:1.32} .selectbox-item.lab-option .selectbox-item__subtitle{color:#becde5;font-size:1.05em;opacity:1} .selectbox-item.lab-option.selected:not(.nomark){padding-right:4em} .selectbox-item.lab-recovery .selectbox-item__title{font-weight:600} .selectbox__content:has(.lab-episode-row),.selectbox__content:has(.lab-option){background:#0b101d} .selectbox__content:has(.lab-episode-row) .selectbox__title,.selectbox__content:has(.lab-option) .selectbox__title{font-size:1.8em;font-weight:600;color:#f7f9ff} .selectbox__content:has(.lab-recovery) .selectbox__title{color:#ffcf99} @media(max-aspect-ratio:4/3){ .selectbox-item.lab-episode-row.selectbox-item--icon>div:last-child{display:block} .selectbox-item.lab-episode-row .selectbox-item__subtitle{margin:0;white-space:normal} .selectbox-item.lab-episode-row:not(.selectbox-item--icon){display:block} } /* Keep the focused item on screen even during a held D-pad press. */ .selectbox .scroll__body:has(> .lab-episode-row), .selectbox .scroll__body:has(> .lab-option){transition:none!important} /* The Select window is shared. Only the live, keyboard-enabled episode picker owns this skin. */ .selectbox .selectbox__content.lab-episode-grid{ --apricot:#ffad70; width:100vw;height:100vh!important;background:#1a1716;color:#fff8ee; display:flex;flex-direction:column;box-sizing:border-box;font:1.55vw/1.26 'Segoe UI',sans-serif; font-variant-numeric:tabular-nums } .lab-episode-grid *{box-sizing:border-box} .lab-episode-grid .selectbox__head{display:none} .lab-episode-grid .selectbox__body{ display:block;flex:none;height:35.85vw!important;min-height:0;max-height:none!important; overflow:visible;margin:0 4.85vw } .lab-episode-grid .scroll{ overflow:hidden;margin:-.67vw;padding:0; width:calc(100% + 1.34vw)!important;height:calc(100% + 1.34vw)!important; mask-image:none!important;-webkit-mask-image:none!important } .lab-episode-grid .scroll .scroll__content{padding:.67vw;height:100%;width:100%} .lab-episode-grid .scroll .scroll__body{ display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1.45vw; transition:none!important;align-content:start;padding-bottom:.16vw } .lab-ep-head,.lab-ep-foot{flex:none;margin:0 4.85vw} .lab-ep-head{height:13.3vw} .lab-ep-brand,.lab-ep-info,.lab-ep-foot{display:flex;align-items:center} .lab-ep-brand{height:6.25vw;font-size:1.56vw;font-weight:650;letter-spacing:-.03em} .lab-ep-brand .lab-icon{color:var(--apricot);width:2.35vw;height:2.35vw;margin-right:.65vw;border-left:.16vw solid currentColor} .lab-ep-brand b{margin-left:.22em;color:var(--apricot)} .lab-ep-brand span{color:#d6cec7;margin-left:1.6vw;border-left:.1vw solid #5a5048;padding-left:1.6vw;font-weight:400;letter-spacing:0} .lab-ep-brand time,.lab-ep-foot strong{margin-left:auto;font-size:1.72vw;letter-spacing:.02em;font-weight:550} .lab-ep-info{align-items:baseline;gap:2vw;justify-content:space-between} .lab-ep-info strong,.lab-ep-info span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis} .lab-ep-info strong{font:normal 3.84vw/1.14 Georgia,serif;letter-spacing:-.035em;color:#fff7ec} .lab-ep-info span{flex:none;max-width:45%;font-size:1.62vw;color:#d4c9bd;font-weight:550} .lab-ep-foot{flex:1;gap:.72vw;font-size:1.42vw;font-weight:500;color:#d4c9bd} .lab-ep-foot b{border:.11vw solid #655649;border-radius:.39vw;color:white;padding:.1vw .48vw;font-size:1.14vw} .lab-ep-foot span{margin-right:2vw} .lab-ep-foot strong{color:#fff8ee;white-space:pre} .lab-episode-grid .selectbox-item.lab-episode-row,.lab-episode-grid .selectbox-item.lab-page{ margin:0;padding:0;min-height:0;min-width:0;position:relative;display:block; border:.1vw solid #ffffff0f;border-radius:1.46vw;background:#37322f; color:#fff9f0;box-shadow:none;will-change:auto;overflow:hidden } .lab-episode-grid .selectbox-item.lab-episode-row{ height:17.2vw;display:flex;align-items:flex-end;padding:0 1.15vw } .lab-episode-grid .selectbox-item.lab-episode-row.focus,.lab-episode-grid .selectbox-item.lab-page.focus{ border-color:#191614!important;box-shadow:0 0 0 .15vw #191614,0 0 0 .48vw var(--apricot)!important; outline:none!important;background:var(--apricot)!important;color:#291707!important } .lab-episode-grid .lab-episode-row:before{ content:attr(data-lab-number);position:absolute;top:.86vw;left:.88vw;z-index:2; padding:.2vw .72vw;border-radius:.63vw;color:white;background:#191612e6;max-width:25vw; font-size:1.48vw;line-height:1.3;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis } .lab-episode-grid .lab-episode-row:after{ content:\"\";position:absolute;inset:0 0 4.55vw;z-index:0; background: linear-gradient(155deg,transparent 71%,#302825 71%), linear-gradient(26deg,#42362d 45%,transparent 45%), radial-gradient(circle at 68% 32%,#c09066 0 8%,transparent 8.5%), linear-gradient(160deg,#685149,#37302e); border-bottom:1px solid #ffffff14 } .lab-episode-grid .lab-episode-row:nth-child(even):after{transform:scaleX(-1)} .lab-episode-grid .lab-episode-row .selectbox-item__icon{ display:block;position:absolute;inset:0 0 4.55vw;z-index:1;margin:0;padding:0 } .lab-episode-grid .lab-episode-row .selectbox-item__icon img{ display:block;width:100%!important;height:100%!important;border-radius:0!important; object-fit:cover;object-position:center } .lab-episode-grid .lab-episode-row.selectbox-item--icon>div:last-child{width:100%;min-width:0} .lab-episode-grid .lab-episode-row .selectbox-item__title, .lab-episode-grid .lab-episode-row .selectbox-item__subtitle{ display:flex;align-items:center;height:4.55vw;max-height:none; margin:0;white-space:nowrap;color:inherit } .lab-episode-grid .lab-episode-row .selectbox-item__title{ display:block;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis; font-size:1.6vw;font-weight:620;line-height:4.55vw } .lab-episode-grid .lab-episode-row .selectbox-item__subtitle{ margin-left:.5vw;color:#dbd1c6;font-size:1.25vw;font-weight:550;gap:.3em;flex:none } .lab-episode-grid .lab-episode-row.lab-seen .selectbox-item__subtitle{color:#8cdcc6} .lab-episode-grid .lab-episode-row.lab-server .selectbox-item__subtitle{color:#b6dcf6} .lab-episode-grid .lab-episode-row.focus .selectbox-item__subtitle{color:#291706} .lab-episode-grid .lab-seen .selectbox-item__subtitle:before{content:'✓'} .lab-episode-grid .lab-resume .selectbox-item__subtitle:before{content:'▶';font-size:.86em} .lab-episode-grid .lab-server .selectbox-item__subtitle:before{content:'◷'} .lab-episode-grid .selectbox-item.lab-page{grid-column:1/-1;background:#39322d;padding:.92vw;text-align:center} .lab-episode-grid .lab-page .selectbox-item__title{font-size:1.55vw}";
  var landscape="<svg xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 960 210\" preserveAspectRatio=\"xMaxYMid slice\"><defs><linearGradient id=\"tl7sky\" x2=\"0.08\" y2=\"1\"><stop stop-color=\"#1a254d\"/><stop offset=\".27\" stop-color=\"#424478\"/><stop offset=\".55\" stop-color=\"#c4788e\"/><stop offset=\".76\" stop-color=\"#ffad75\"/><stop offset=\"1\" stop-color=\"#b86987\"/></linearGradient><radialGradient id=\"tl7haze\"><stop stop-color=\"#ffb571\" stop-opacity=\".85\"/><stop offset=\"1\" stop-color=\"#ff7655\" stop-opacity=\"0\"/></radialGradient><linearGradient id=\"tl7lake\" x2=\"0\" y2=\"1\"><stop stop-color=\"#ad7087\"/><stop offset=\"1\" stop-color=\"#20284c\"/></linearGradient><linearGradient id=\"tl7fade\"><stop stop-color=\"#101829\"/><stop offset=\".17\" stop-color=\"#101829\" stop-opacity=\".96\"/><stop offset=\".48\" stop-color=\"#101829\" stop-opacity=\".36\"/><stop offset=\".73\" stop-color=\"#101829\" stop-opacity=\"0\"/></linearGradient><path id=\"tl7fir\" d=\"M0 0l-3 15 2-1-5 12 3-2-5 11 4-2-7 11 8-2-1 6h7l-1-6 10 2-8-12 5 3-6-12 4 2-6-12 3 2Z\"/><g id=\"tl7pines\"><use href=\"#tl7fir\" transform=\"translate(5 12) scale(.5)\"/><use href=\"#tl7fir\" transform=\"translate(13 7) scale(.66)\"/><use href=\"#tl7fir\" transform=\"translate(24 9) scale(.6)\"/><use href=\"#tl7fir\" transform=\"translate(33 17) scale(.4)\"/><use href=\"#tl7fir\" transform=\"translate(42 -2) scale(.86)\"/><use href=\"#tl7fir\" transform=\"translate(56 4) scale(.7)\"/></g></defs><path fill=\"url(#tl7sky)\" d=\"M0 0h960v210H0z\"/><ellipse cx=\"693\" cy=\"111\" rx=\"228\" ry=\"134\" fill=\"url(#tl7haze)\"/><path stroke=\"#ffe0bd\" stroke-width=\"2.1\" stroke-linecap=\"round\" opacity=\".8\" d=\"M433 29h.1m59 41h.1m84-51h.1m77 17h.1m116-22h.1m71 26h.1m49-29h.1M606 54h.1M524 37h.1\"/><circle cx=\"693\" cy=\"110\" r=\"44\" fill=\"#ffe2aa\"/><path fill=\"#ffc48e\" opacity=\".62\" d=\"M499 90l67-2 68 2-84 2zM710 97l60-2 60 2-98 2zM534 111l61-3 81 3-127 1zM736 70l92-4 36 4z\"/><path fill=\"#a66486\" d=\"M337 149l112-54 57 23 48-15 33 11 26-4 46 21 24-9 12 5 72-33 10 4 59-30 124 44v56H337z\"/><path fill=\"#764f7a\" d=\"M315 136l104-39 17 2 38-20 36 23 10-1 43 23 27-9 31 12 26 3 46 19 43-25 34-8 71-32 119 35v46H315z\"/><path fill=\"#4a406c\" d=\"M282 116l108-52 57 29 22-4 63 39 36-4 39 15 48 10 23 9h-396zM676 158l58-19 31-20 13-1 57-43 29 13 48-27 48 16v81z\"/><path fill=\"#be7891\" d=\"M835 75l-11 20-9-1-29 20 24-22zM474 79l-6 12 19 3 16 4z\"/><path fill=\"url(#tl7lake)\" d=\"M350 155h610v55H350z\"/><path stroke=\"#faae87\" stroke-width=\"2\" opacity=\".78\" d=\"M634 156h96m-66 4h53m-65 4h72m-57 5h37m-12 4h22m-80 3h54m-13 6h29m-65 9h39m22-27h64m-81 17h42m-43 16h18\"/><path stroke=\"#d68993\" opacity=\".8\" d=\"M522 166h124m-103 10h54m117 2h89m-93 9h47m-147 5h51m-81 7h115m11 5h76\"/><path fill=\"#2c3058\" d=\"M301 94l84 11 84 22 17-3 55 17 43 11 49 9-27 3-305 1zM960 60l-49 14-50 37-54 7-35 22-56 17 44 2 91-6 109 1z\"/><path fill=\"#191f3f\" d=\"M960 88l-70 22-44 24-35 12-24 14-49 7 31 4 191-5zM236 112l218 9 44 13 31 21 90 14-104 9-279-1z\"/><g fill=\"#131b36\"><use href=\"#tl7pines\" transform=\"translate(793 126) scale(.86)\"/><use href=\"#tl7pines\" transform=\"translate(834 95) scale(1.35)\"/><use href=\"#tl7pines\" transform=\"translate(927 61) scale(1.6)\"/><use href=\"#tl7pines\" transform=\"translate(471 110) scale(1.28)\"/><use href=\"#tl7pines\" transform=\"translate(532 131) scale(.85)\"/></g><path fill=\"#101829\" d=\"M0 101l338 11 94 30 39 17 46 6 55 20 57 10 29 15H0zM960 104l-71 32-48 24-61 24-55 13-19 13h254z\"/><g fill=\"#101829\"><use href=\"#tl7pines\" transform=\"translate(820 124) scale(1.45)\"/><use href=\"#tl7pines\" transform=\"translate(896 66) scale(2.4)\"/><use href=\"#tl7fir\" transform=\"translate(878 57) scale(2.5)\"/><use href=\"#tl7fir\" transform=\"translate(948 15) scale(3.35)\"/><use href=\"#tl7pines\" transform=\"translate(350 73) scale(2.55)\"/><use href=\"#tl7pines\" transform=\"translate(450 111) scale(1.68)\"/></g><path stroke=\"#282544\" fill=\"none\" stroke-width=\"2.4\" stroke-linecap=\"round\" d=\"M598 66q8 0 12 5 3-7 11-9m-45 19q5 0 8 3 2-4 7-6m38-28q4 0 6 3 2-4 7-5\"/><path fill=\"url(#tl7fade)\" d=\"M0 0h960v210H0z\"/></svg>";
  // config
  var portable=buildKind==='public';
  var local = 'http://127.0.0.1:8090';
  var cap = 4 * 1024 * 1024;
  var observing = false, launching = false, serialLaunching = false;
  var observationTTL = 2*60000;
  var pageSize = 16;
  function finite(n) { n=Number(n); return isFinite(n) && n > 0 ? n : 0; }
  function infoHash(magnet) {
    if (!/^magnet:\?/i.test(magnet || '')) return '';
    try {
      var values = new URLSearchParams(magnet.slice(magnet.indexOf('?') + 1)).getAll('xt');
      for (var index=0; index<values.length; index++) {
        var v = values[index].replace(/^urn:btih:/i, '');
        if (/^[0-9a-f]{40}$/i.test(v)) return v.toLowerCase();
        if (/^[a-z2-7]{32}$/i.test(v)) {
          var bits=0, b=0, out='', alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
          for (var i=0;i<v.length;i++) {
            b=(b<<5)|alphabet.indexOf(v[i].toUpperCase());bits+=5;
            if (bits>=8) {bits-=8; out+=('0'+((b>>bits)&255).toString(16)).slice(-2);}
          }
          return out;
        }
      }
    } catch (_) {}
    return '';
  }
  function cleanMagnet(x,h) {
    if (!x || infoHash(x) !== h) return 'magnet:?xt=urn:btih:'+h;
    var params = new URLSearchParams(x.slice(x.indexOf('?')+1));
    var tr=params.getAll('tr').filter(function (v) {
      // Preserve tracker hints, not webseeds/exact-source directives.
      return /^(https?|udp):\/\//i.test(v) && v.length <= 512;
    }).slice(0,20);
    return 'magnet:?xt=urn:btih:'+h+tr.map(function(v){return '&tr='+encodeURIComponent(v);}).join('');
  }
  // releases
  var sourceState=Object.create(null);
  var samplePattern=/(?:^|[\s._-])(?:sample|trailer|teaser|extras?|тизер|трейлер|сэмпл|бонус)(?=$|[\s._-])/i;

  function valueOf(item, names) {
    for(var i=0;i<names.length;i++){var value=item[names[i]];if(value!==null&&value!==undefined&&value!=='')return value;}
    return '';
  }
  var dictionary={
    ru:'ru', rus:'ru', russian:'ru', рус:'ru', русский:'ru', русская:'ru', русском:'ru', русское:'ru',
    en:'en', eng:'en', english:'en', английский:'en', английская:'en',
    ja:'ja', jpn:'ja', jap:'ja', japanese:'ja', японский:'ja', zh:'zh', zho:'zh', chi:'zh', chn:'zh', chinese:'zh', китайский:'zh',
    fr:'fr', fre:'fr', fra:'fr', french:'fr', французский:'fr', de:'de', ger:'de', deu:'de', german:'de', немецкий:'de',
    es:'es', spa:'es', spanish:'es', испанский:'es', it:'it', ita:'it', italian:'it', итальянский:'it',
    uk:'uk', ukr:'uk', ukrainian:'uk', украинский:'uk', ko:'ko', kor:'ko', korean:'ko', корейский:'ko',
    tr:'tr', tur:'tr', turkish:'tr', pl:'pl', pol:'pl', polish:'pl', pt:'pt', por:'pt', portuguese:'pt',
    hi:'hi', hin:'hi', hindi:'hi', ar:'ar', ara:'ar', arabic:'ar', sv:'sv', swe:'sv', swedish:'sv',
    cs:'cs', cze:'cs', ces:'cs', čeština:'cs', nl:'nl', dut:'nl', nld:'nl', dutch:'nl'
  };
  function languageCodes(value, shortCodes) {
    var found=new Set();
    function add(v,depth){
      if(v==null||depth>3)return;
      if(Array.isArray(v)){v.slice(0,30).forEach(function(it){add(it,depth+1);});return;}
      if(typeof v==='object'){add(valueOf(v,['language','Language','languageCode','lang','code','iso_639_1','iso_639_2','name','Name']),depth+1);return;}
      var label=String(v).slice(0,500).toLowerCase();
      var tokens=label.match(/[a-zа-яё]+/gi)||[];
      tokens.forEach(function(x){
        if(!Object.prototype.hasOwnProperty.call(dictionary,x))return;
        if(!shortCodes&&x.length===2&&x!=='ru')return;
        found.add(dictionary[x]);
      });
    }
    add(value,0);
    return Array.from(found);
  }
  var audioPatterns=(function(){
    var studio=/(?:lost[ ._-]*film|hd[ ._-]*rezka|new[ ._-]*studio|кубик[ ._-]+в[ ._-]+кубе|амедиатека|кравец|гоблин|твшоу|tvshows|red[ ._-]*head[ ._-]*sound|studio[ ._-]*band|ani[ ._-]*libria)/iu;
    var left='(^|[^\\p{L}\\p{N}])', right='(?=$|[^\\p{L}\\p{N}])';
    var sub='(?:subs?|subbed|subrip|softsubs?|hardsubs?|subtitles?|субтитр(?:ы|ами|ов|ах)?|суб|саб(?:ы|ами|ов)?|полухардсаб|хардсаб|srt|ass|ssa)';
    var ext='(?:ext(?:ernal)?|внешн(?:ий|яя|ее|ие|юю|его|ей)|отдельн(?:ый|ая|ое|ые|ую|ой))';
    var group='(?:RUS(?:SIAN)?|RU|ENG(?:LISH)?|JPN|JAP|FRA|GER|DEU|ITA|SPA|UKR|KOR|CHN|ZHO|рус(?:ские|ский|ская|ское|ском)?|ДБ|ПМ|'+studio.source+')';
    var name=group+'(?:\\s*\\('+studio.source+'\\))?';
    var plain=name+right+'(?!\\s*\\(\\s*(?:int|internal|embedded|'+ext+')\\s*\\))';
    var subList=plain+'(?:[\\s,/+&.]+'+plain+')*';
    var beforeSub=name+'(?:\\s*[+/&]\\s*'+name+')*';
    var markerGap='[\\s.+_–•|-]*(?:[)\\]}]\\s*)?[(\\[{]?\\s*(?:(?:только|only)\\s+)?';
    return [
      new RegExp(left+'(?:ДБ|ПМ|'+studio.source+')'+right,'iu'),
      new RegExp(left+beforeSub+markerGap+sub+right+'(?:'+markerGap+'[:=]?\\s*[(\\[{]?\\s*'+subList+')?','giu'),
      new RegExp(left+sub+right+markerGap+'[:=]?\\s*[(\\[{]?\\s*'+subList,'giu'),
      new RegExp(left+'('+name+')\\s*[-+ ]?\\s*[([]?\\s*'+ext+right+'\\s*[)\\]]?(?:\\s*\\('+studio.source+'\\))?','giu'),
      new RegExp(left+ext+right+'\\s*(?:(?:audio|аудио|озвучка|дорожк\\p{L}*)\\s*)?[:=–-]?\\s*(?:audio|аудио|дорожк\\p{L}*)?\\s*[:=–-]?\\s*([^,;|/\\]\\}]+)','giu')
    ];
  })();
  function splitAudioLabel(value){
    var label=String(value||'').slice(0,500).replace(/(субтитры|сабы|subtitles?|subs?)\s+(?:на|от|by|in)\s+/giu,'$1: '), external=new Set();
    label=label.replace(/(субтитры|сабы|subtitles?|subs?):\s*([^|;\])]+)\s+(?:от|by)\s+/giu,'$1: $2, ');
    function languages(text){
      var known=languageCodes(text,true);
      if(known.indexOf('ru')<0&&audioPatterns[0].test(text))known.push('ru');
      return known;
    }
    function externalLabel(_, edge, track){languages(track).forEach(function(code){external.add(code);});return edge+' ';}
    label=label.replace(audioPatterns[2],'$1 ')
      .replace(audioPatterns[1],'$1 ')
      .replace(audioPatterns[3],externalLabel)
      .replace(audioPatterns[4],externalLabel);
    return {text:label,external:Array.from(external),languages:languages};
  }
  function structuredAudio(value){
    var embedded=new Set(), external=new Set(), internal=new Set(), studios=new Set(), hasTracks=false;
    function add(track,depth){
      if(track==null||depth>3)return;
      if(Array.isArray(track)){track.slice(0,30).forEach(function(v){add(v,depth+1);});return;}
      if(track==="")return;
      hasTracks=true;
      var outside=false, inside=false, text=track, fallback='';
      if(typeof track==='object'){
        var type=String(valueOf(track,['type','Type','codec_type','kind','streamType'])).toLowerCase();
        if(/subtit|^subs?$|^video$|субтитр|^text$|^captions?$|^srt$|^ass$|^ssa$/.test(type))return;
        var location=String(valueOf(track,['source','Source','location','Location','storage','Storage'])).toLowerCase();
        outside=/^(?:true|1|yes)$/i.test(String(valueOf(track,['external','External','isExternal','IsExternal'])))||/^(?:ext|external|sidecar)$/.test(location)||/^(?:ext|external|sidecar)$/.test(type);
        inside=/^(?:false|0|no)$/i.test(String(valueOf(track,['external','External','isExternal','IsExternal'])))||/^(?:int|internal|embedded|inband)$/.test(location);
        fallback=valueOf(track,['name','Name','title','Title']);
        text=valueOf(track,['language','Language','languageCode','lang','code','iso_639_1','iso_639_2']);
      }
      var parts=splitAudioLabel(text), found=parts.languages(parts.text);
      if(fallback){
        var title=splitAudioLabel(fallback);
        outside=outside||title.external.length>0;
        if(!found.length&&!parts.external.length){parts=title;found=parts.languages(parts.text);}
      }
      var markedInside=inside||/\b(?:int|internal|embedded)\b/i.test(parts.text);
      if(!outside&&!parts.external.length&&(found.indexOf('ru')>=0||!found.length)){
        voiceStudios(fallback||parts.text).forEach(function(v){studios.add(v);});
      }
      parts.external.forEach(function(code){external.add(code);});
      found.forEach(function(code){
        if(outside||parts.external.indexOf(code)>=0&&!markedInside)external.add(code);
        else{embedded.add(code);if(markedInside)internal.add(code);}
      });
    }
    add(value,0);
    return {hasTracks:hasTracks,studios:Array.from(studios),embedded:Array.from(embedded),external:Array.from(external),internal:Array.from(internal)};
  }
  function audioMetadata(title, metadata){
    var item=metadata||{};
    var structured=valueOf(item,['AudioTracks','audioTracks','audio_tracks','Audio','audio','AudioLanguages','audioLanguages','AudioLanguage','audioLanguage','audio_languages']);
    var explicit=structuredAudio(structured), parts=splitAudioLabel(title), label=parts.text;
    var trackLabel=/(?:^|[\s|;([\]])(?:audio|озвучка|аудио|язык(?: озвучки)?)\s*[:=]\s*([^|;\]]+)/iu.exec(label);
    var labeled=trackLabel?parts.languages(trackLabel[1]):[];
    var implicit=label.replace(/(?:^|[^\p{L}\p{N}])RU[-_]RU(?=$|[^\p{L}\p{N}])/giu,' ').replace(/_/g,' ').match(/\b(?:RUS|RU|ENG|JPN|FRA|GER|DEU|ITA|SPA|UKR|KOR|CHN|ZHO|JAP)\b/g)||[];
    var russianMarker=/(?:^|[^\p{L}\p{N}])(?:(?:RUS(?:SIAN)?|RU|рус(?:ский|ская|ское)?)\s*\(\s*(?:int|internal|embedded)\s*\)|ДБ|ПМ|русск(?:ий|ая|ое)[ ._-]+(?:звук|озвучка|дубляж)|(?:дубляж|озвучка)[ ._:=/-]+(?:русск\p{L}*|RUS|RU))(?=$|[^\p{L}\p{N}])/iu.test(label);
    var contextual=languageCodes(implicit,true);
    if(/(?:^|[^\p{L}\p{N}])Rus\s*[+/&]\s*(?:Jap|Jpn|Eng)(?![\p{L}\p{N}])/u.test(label)&&contextual.indexOf('ru')<0)contextual.push('ru');
    if((audioPatterns[0].test(label)||russianMarker)&&contextual.indexOf('ru')<0)contextual.push('ru');
    var named=trackLabel?labeled:contextual;
    var external=Array.from(new Set(explicit.external.concat(parts.external)));
    var studios=explicit.studios.length?explicit.studios:voiceStudios(title);
    // A credit may identify Russian dubbing when the title has no language code.
    // Never override structured tracks, an explicit foreign language or a sidecar.
    if(!explicit.hasTracks&&!named.length&&!external.length&&studios.length&&!/внешн|external|sidecar/iu.test(label)&&
       /(?:^|[^\p{L}\p{N}])(?:RHS|red[ ._-]*head[ ._-]*sound|hd[ ._-]*rezka|дубляж|озвучка|MVO|DUB)(?![\p{L}\p{N}])/iu.test(label))
      named=['ru'];
    var languages=explicit.hasTracks?explicit.embedded:named;
    languages=languages.filter(function(code){
      if(explicit.internal.indexOf(code)>=0)return true;
      if(explicit.external.indexOf(code)>=0&&explicit.embedded.indexOf(code)<0)return false;
      return parts.external.indexOf(code)<0||named.indexOf(code)>=0;
    });
    var marker=/(?:^|[\s|;([\]])(?:sub(?:s|titles?)?|субтитры|суб)(?:\s*[:=]\s*|\s+(?:на\s+)?(?=(?:RU|RUS|ENG|UKR|EN|JAP|JPN|русские|английские)(?![\p{L}\p{N}])))([^|;\])]+)/iu.exec(String(title||'').slice(0,500));
    var subtitles=languageCodes(valueOf(item,['SubtitleLanguages','subtitleLanguages','SubtitleLanguage','subtitleLanguage','subtitle_languages','SubtitleTracks','subtitleTracks','subtitle_tracks','Subtitles','subtitles','Subs']),true);
    if(!subtitles.length&&marker)subtitles=languageCodes(marker[1],true);
    var confidence=explicit.hasTracks?3:labeled.length?2:languages.length||external.length?1:0;
    return {studios:studios,audioLanguages:languages,externalAudioLanguages:external,subtitleLanguages:subtitles,
      audioState:languages.indexOf('ru')>=0?'ru':languages.length?'other':'unknown',
      audioConfidence:confidence,audio:languages.indexOf('ru')>=0?(/HDrezka/i.test(label)?'HDrezka':/lost[ ._-]*film/i.test(label)?'LostFilm':'RU'):''};
  }
  function russianAudio(title, metadata){return audioMetadata(title,metadata).audioState==='ru';}
  // Canonical credits for the picker. Structured languages take precedence.
  var studioNames=[
    ['RHS (Red Head Sound)',/r[._-]?h[._-]?s|red[ ._-]*head[ ._-]*sound/i],
    ['HDRezka',/hd[ ._-]*rezka|хд[ ._-]*резка/i],
    ['LostFilm',/lost[ ._-]*film|лост[ ._-]*фильм?/i],
    ['NewStudio',/new[ ._-]*studio/i],
    ['NewComers',/new[ ._-]*comers/i],
    ['Кубик в Кубе',/кубик[ ._-]*в[ ._-]*кубе|kubik[ ._-]*v[ ._-]*kube/i],
    ['TVShows',/tv[ ._-]*shows|тв[ ._-]*шоу/i],
    ['Jaskier',/jaskier/i],
    ['ViruseProject',/viruse[ ._-]*project/i],
    ['NovaFilm',/nova[ ._-]*film/i],
    ['ColdFilm',/cold[ ._-]*film/i],
    ['LE-Production',/le[ ._-]*production/i],
    ['Ultradox',/ultradox/i],
    ['AlexFilm',/alex[ ._-]*film/i],
    ['BaibaKo',/baibako|байбако/i],
    ['Кураж-Бамбей',/кураж[ ._-]*бамбей|kuraj[ ._-]*bambey/i],
    ['StudioBand',/studio[ ._-]*band|студийная[ ._-]+банда/i],
    ['AniLibria',/ani[ ._-]*libria/i],
    ['AniDub',/ani[ ._-]*dub/i],
    ['RuDub',/ru[ ._-]*dub/i],
    ['Dream Cast',/dream[ ._-]*cast/i],
    ['AniBaza',/anibaza/i],
    ['AniStar',/anistar/i],
    ['FortunaTV',/fortuna[ ._-]*tv/i],
    ['JAM',/jam/i],
    ['IdeaFilm',/idea[ ._-]*film/i]
  ];
  var studioPattern=new RegExp('(^|[^\\p{L}\\p{N}])('+studioNames.map(function(x){return x[1].source;}).join('|')+')(?=$|[^\\p{L}\\p{N}])','giu');
  function voiceStudios(title){
    var found=new Set();
    var text=String(title||'').slice(0,500)
      .replace(/(^|[\s|,;([+])hdrezka\.tv(?=$|[\s|,;)\]+])/gi,'$1HDRezka')
      .replace(/(?:https?:\/\/|www\.)[^\s|;\]]+|[\p{L}\d._-]+\.(?:com|org|net|ru|ag|su|me|to|cc|xyz|io|info|site|pro|club|online|tv)(?![\p{L}\d])[^\s|;\]]*/giu,' ');
    var excluded=/(?:^|[^\p{L}\p{N}])(?:subs?|subtitles?|softsubs?|hardsubs?|субтитр\p{L}*|сабы?|суб|оригинал\p{L}*|orig(?:inal)?|релиз(?:ер)?|релиз-группа|release(?: group)?|rg|рип|ripped|rip by|сайт)(?![\p{L}\p{N}])/iu;
    var match;
    while((match=studioPattern.exec(text))){
      var before=text.slice(0,match.index+match[1].length).split(/[|;\]\)}]|\+\s*(?=(?:дб|пм|дубляж|озвучка|audio|rus|d|p|mvo)(?![\p{L}\p{N}]))/iu).pop();
      var after=text.slice(studioPattern.lastIndex);
      if(/(?:^|[\s|;])(?:ext(?:ernal)?|sidecar|внешн\p{L}*)\s*[:=‐-]?\s*[(\[]?$/iu.test(before)||/^\s*[(\[]?\s*(?:ext(?:ernal)?|sidecar|внешн\p{L}*)(?![\p{L}\d])/iu.test(after))continue;
      if(excluded.test(before)||/(?:\d{3,4}p|web-dl|webrip|bdrip|x26[45]|hevc)-$/i.test(before))continue;
      if(/^\s*[(\[]?\s*(?:(?:только|only)\s+)?(?:subs?|subtitles?|softsubs?|hardsubs?|субтитр\p{L}*|сабы?|оригинал\p{L}*|orig(?:inal)?)(?![\p{L}\p{N}])/iu.test(after))continue;
      if(/^\s*[(\[]\s*(?:19|20)\d{2}[\])]/.test(after))continue;
      var entry=studioNames.find(function(x){return x[1].test(match[2]);});
      if(entry)found.add(entry[0]);
    }
    return Array.from(found);
  }
  function releaseType(item,seasons) {
    var raw=String(valueOf(item,['MediaType','mediaType','media_type','Type','type','CategoryName','categoryName','Category','category'])||'').toLowerCase();
    if(/^(?:movie|movies|film|films|фильм|фильмы)(?:$|[\s/])/i.test(raw))return 'movie';
    if(/^(?:tv|television|tvshow|show|series|serial|anime|сериал|сериалы|аниме)(?:$|[\s/])/i.test(raw))return 'tv';
    var cats=valueOf(item,['Categories','categories','Category','category']);
    var kinds=new Set();
    (Array.isArray(cats)?cats:[cats]).forEach(function(v){
      if(v&&typeof v==='object')v=valueOf(v,['id','ID','categoryId','Id','type']);
      var n=Number(v);
      if(n>=2000&&n<3000)kinds.add('movie');
      if(n>=5000&&n<6000)kinds.add('tv');
    });
    if(kinds.size===1)return Array.from(kinds)[0];
    return seasons.length?'tv':'';
  }
  function yearFrom(value) {
    var m=String(value||'').match(/(?:^|\D)((?:18|19|20)\d{2})(?=$|\D)/);
    return m?Number(m[1]):0;
  }
  function releaseIdentity(item,title){
    var knownYear=yearFrom(valueOf(item,['Year','year','ReleaseYear','releaseYear','release_year','release_date','ReleaseDate','first_air_date']));
    var hinted=String(title||'').match(/[\[(]\s*((?:18|19|20)\d{2})\s*[\])]/);
    var seasons=releaseSeasons(title);
    return {seasons:seasons,mediaType:releaseType(item,seasons),releaseYear:knownYear||(hinted?Number(hinted[1]):0),yearSource:knownYear?'metadata':hinted?'title':''};
  }
  function filmKey(s){
    return s.normalize('NFKC').toLowerCase().replace(/ё/g,'е').replace(/['’ʼ]/g,'')
      .replace(/(?:минус|minus|[-−])[\s._-]*(?:н[оу]ль|zero|0(?:[.,]0)?)(?![\p{L}\d])/gu,' minus 0 ')
      .replace(/[^\p{L}\p{N}]+/gu,' ').trim();
  }
  function filmNames(movie,names){
    var alt=movie.alternative_titles&&movie.alternative_titles.titles;
    var list=names.concat(Array.isArray(movie.names)?movie.names:[]);
    if(Array.isArray(alt))alt.forEach(function(a){if(a&&/^(ru|us|gb|)$/i.test(a.iso_3166_1||''))list.push(a.title);});
    return list.filter(function(n){return typeof n==='string'&&n.length<=500;}).slice(0,32);
  }
  function matchesFilm(title,keys,year){
    // Compare title starts, including translated names. A slash can also be part of the name (V/H/S).
    var raw=title.replace(/^\s*(?:\[[^\]]+\]\s*)+/,'');
    var parts=raw.split(/\s+\/|\/\s+|\||[([](?!\s*(?:\d|часть|глава|part|chapter))/i);
    if(raw.includes('/'))parts=parts.concat(raw.split('/'));
    return parts.some(function(part){
      var text=filmKey(part);
      return keys.some(function(name){
        if(text===name)return true;
        if(!text.startsWith(name+' ')){
          // Some sources flatten the translated and original titles into one field.
          return !!year&&name.includes(' ')&&(' '+text+' ').includes(' '+name+' '+year+' ');
        }
        var tail=text.slice(name.length+1);
        if(/^(?:(?:complete )?collection|сборник|коллекция|антология|дилогия|трилогия|(?:19|20)\d{2} (?:19|20)\d{2})(?: |$)/.test(tail))return false;
        var first=/^(?:(?:part|часть) )?(?:1|i|one|первая) ((?:19|20)\d{2})(?: |$)/.exec(tail);
        if(first)return Number(first[1])===year;
        if(/^(?:[0-9]{1,3}|ii|iii|iv|v|vi|vii|viii|ix|x|часть|глава|part|chapter)(?: |$)/.test(tail))return false;
        return name.includes(' ')||/^(?:\d|web|bd|blu|uhd|dvd|rip|remux|repack|hd|cam|ts |rus|eng|dub|mvo|dts|hevc|avc|av1|x26|h26|mkv|mp4|imax|extended|remaster|unrated|director|рус|дубл|лиценз|расшир|режисс)/.test(tail);
      });
    });
  }
  function cardIdentity(movie){
    var names=russianFirst(movie?[movie.title||movie.name,movie.original_title||movie.original_name]:[]);
    var serial=isSeriesCard(movie), titles=!serial&&movie?filmNames(movie,names):[];
    var alternate=titles.map(function(t){return cleanTitle(t).replace(/\s*[-−]\s*0[.,]0$/,' Minus Zero');}).find(function(t){
      return /^[a-z0-9 .:!?'&(),-]+$/i.test(t)&&/[a-z]{2}/i.test(t)&&
        !names.some(function(n){return n.toLowerCase()===t.toLowerCase();});
    });
    return {mediaType:serial?'tv':'movie',
      releaseYear:yearFrom(movie&&(movie.first_air_date||movie.release_date||movie.year||movie.Year)),
      names:names,alternate:alternate,filmKeys:Array.from(new Set(titles.map(filmKey).filter(Boolean)))};
  }
  function compatibleRelease(row,card) {
    if(!card)return true;
    if(card.mediaType&&row.mediaType&&row.mediaType!==card.mediaType)return false;
    if(card.releaseYear&&row.releaseYear&&row.releaseYear!==card.releaseYear){
      // A TV season may be released years after the first-air date of the series.
      if(card.mediaType==='tv'&&row.releaseYear>card.releaseYear&&row.seasons.some(function(n){return n>1;}))return true;
      return false;
    }
    return true;
  }
  function tags(title, hint) {
    var item=hint&&typeof hint==='object'?hint:{VideoQuality:hint};
    var q=finite(valueOf(item,['VideoQuality','videoQuality','video_quality']));
    var resolutionMeta=valueOf(item,['Resolution','resolution','VideoResolution','videoResolution','video_resolution','VideoHeight','videoHeight','height','Height']);
    var titleText=String(title||'').slice(0,500).replace(/_/g,' ');
    function size(v){v=String(v||'');
      return /(?:^|x|\s)2160(?:p|i)?(?:$|\b)|\b(?:4k|UHD)\b/i.test(v)?'4K':
      /(?:^|x|\s)1080(?:p|i)?(?:$|\b)|\bFHD\b|Full[ ._-]*HD/i.test(v)?'1080p':
      /(?:^|x|\s)720(?:p|i)?(?:$|\b)/i.test(v)?'720p':'';
    }
    var metaSize=size(typeof resolutionMeta==='object'?valueOf(resolutionMeta,['height','Height','name','Name']):resolutionMeta)||
      size(valueOf(item,['VideoQuality','videoQuality','video_quality']))||
      (q>=300&&q<=308?'4K':q>=200&&q<=203?'1080p':q>=100&&q<=102?'720p':'');
    var namedSize=/(?:^|\D)2160[pi]|\b4k\b/i.test(titleText)?'4K':
      /(?:^|\D)1080[pi]/i.test(titleText)?'1080p':/(?:^|\D)720[pi]/i.test(titleText)?'720p':size(titleText);
    var resolution=metaSize||namedSize;
    var qualityText=String(valueOf(item,['Quality','quality','SourceQuality','sourceQuality','releaseQuality','source'])||'');
    var codecText=String(valueOf(item,['VideoCodec','videoCodec','video_codec','Codec','codec'])||'');
    var rangeText=String(valueOf(item,['DynamicRange','dynamicRange','HDR','hdr'])||'');
    function codecOf(v){return /\bAV1\b/i.test(v)?'AV1':/\b(?:x[ ._-]*265|h[ ._-]*265|HEVC)\b/i.test(v)?'HEVC':
      /\b(?:x[ ._-]*264|h[ ._-]*264|AVC)\b/i.test(v)?'AVC':/\bVP[ ._-]*9\b/i.test(v)?'VP9':'';}
    function rangeOf(v){return /dolby[ ._-]*vision|\bdo?vi\b|\bDV\b/i.test(v)?'Dolby Vision':
      /HDR10\+|HDR10PLUS/i.test(v)?'HDR10+':/\bHDR10\b/i.test(v)?'HDR10':/\bHDR\b/i.test(v)?'HDR':/\bSDR\b/i.test(v)?'SDR':'';}
    function qualityOf(v){return /\bREMUX\b/i.test(v)?'REMUX':/WEB[ ._-]*DL/i.test(v)?'WEB-DL':
      /WEB[ ._-]*RIP/i.test(v)?'WEBRip':/BD[ ._-]*RIP/i.test(v)?'BDRip':/BLU[ ._-]*RAY/i.test(v)?'Blu-ray':/HDTV/i.test(v)?'HDTV':'';}
    var upscale=valueOf(item,['Upscaled','upscaled','IsUpscale','isUpscale'])===true||/\bupscal(?:e|ed|ing)\b|\bAI[ ._-]*UHD\b|апскейл/iu.test(titleText);
    return Object.assign({ultra:resolution==='4K',resolution:resolution,resolutionSource:metaSize?'metadata':namedSize?'title':'',
      resolutionLabel:resolution==='4K'?'2160p':resolution,upscale:upscale,
      codec:codecOf(codecText)||codecOf(titleText),
      range:rangeOf(rangeText)||rangeOf(titleText)||([302,305,308].indexOf(q)>=0?'Dolby Vision':[301,304,307].indexOf(q)>=0?'HDR':[300,303,306].indexOf(q)>=0?'SDR':''),
      quality:qualityOf(qualityText)||qualityOf(titleText),
      low:/\b(?:HDCAM|CAMRIP|CAM|HDTS|TELESYNC|TELECINE|TC)\b/i.test(qualityText+' '+titleText)},audioMetadata(title,item),releaseIdentity(item,titleText));
  }
  function resolutionNote(o){
    return [o.resolutionSource==='title'?'разрешение из названия':'',o.upscale?'апскейл':''].filter(Boolean).join(' · ');
  }
  function bytesForSort(value) {
    var m=String(value||'').trim().match(/^(\d+(?:[.,]\d+)?)\s*([KMGTКМГТ])([iи]?)[bб]$/i);
    if(!m)return finite(value);
    var power=1+Math.floor('KКMМGГTТ'.indexOf(m[2].toUpperCase())/2);
    return finite(m[1].replace(',','.'))*Math.pow(m[3]?1024:1000,power);
  }
  function sizeText(n) {
    if(typeof n==='string'&&/^\d+$/.test(n))n=finite(n);
    if(typeof n==='number' && n>10000) return (n/1073741824).toFixed(1)+' ГиБ';
    return String(n||'').slice(0,30);
  }
  function isFresh(item,now) {
    var m=item.measured;
    return !!(m&&m.at&&Number.isFinite(m.mbps)&&now>=m.at&&now-m.at<observationTTL);
  }

  function audioTier(o){return o.audioState==='ru'?(o.audioConfidence===3?-1:2):o.audioState==='other'?0:1;}
  function qualityMatch(o,key){
    if(!key||key==='all')return true;
    if(key==='high')return o.ultra||o.resolution==='1080p';
    return key==='4k'?o.ultra:o.resolution===key+'p';
  }
  function voiceMatch(o,studio){
    if(studio==='any')return true;
    if(o.audioState!=='ru')return false;
    if(!studio||studio==='all')return true;
    var studios=o.studios||[];
    return studio==='unknown'?!studios.length:studios.indexOf(studio)>=0;
  }
  function rank(items, filters, now) {
    return items.filter(function(o){return seasonMatch(o,filters.season)&&voiceMatch(o,filters.studio)&&
      qualityMatch(o,filters.resolution)&&
      (!filters.hideCam||!o.low)&&(!filters.onlySeeded||o.seeds>0)&&
      (!filters.format||filters.format==='all'||(filters.format==='hdr'?!!o.range&&o.range!=='SDR':o.range==='SDR'));}).sort(function(a,b){
        var aa=isFresh(a,now), bb=isFresh(b,now);
        var m=(bb?b.measured.mbps:0)-(aa?a.measured.mbps:0);
        var tie=b.seeds-a.seeds||Number(b.ultra)-Number(a.ultra)||a.title.localeCompare(b.title);
        if(filters.sort==='size')return (a.sizeBytes||Infinity)-(b.sizeBytes||Infinity)||tie;
        return filters.sort==='seeds'?b.seeds-a.seeds||m||tie:Number(bb)-Number(aa)||m||tie;
      });
  }
  function mergeRelease(m,n){
    ['range','quality','codec','mediaType','releaseYear','yearSource'].forEach(function(k){if(!m[k])m[k]=n[k];});
    if(!m.resolution||(n.resolutionSource==='metadata'&&m.resolutionSource!=='metadata')){
      ['resolution','resolutionSource','resolutionLabel','ultra'].forEach(function(k){m[k]=n[k];});
    }
    if(!m.seasons.length&&n.seasons.length){m.seasons=n.seasons;m.title=n.title;}
    if(n.audioConfidence>m.audioConfidence||n.audioConfidence===m.audioConfidence&&audioTier(n)>audioTier(m)){
      ['audioLanguages','audioState','audio','audioConfidence','russian'].forEach(function(k){m[k]=n[k];});
    }
    m.studios=Array.from(new Set(m.studios.concat(n.studios)));
    m.subtitleLanguages=Array.from(new Set(m.subtitleLanguages.concat(n.subtitleLanguages)));
    m.externalAudioLanguages=Array.from(new Set(m.externalAudioLanguages.concat(n.externalAudioLanguages)));
    m.low=m.low||n.low;m.upscale=m.upscale||n.upscale;
    if(!m.size||(!m.sizeBytes&&n.sizeBytes)){m.size=n.size;m.sizeBytes=n.sizeBytes;}
    if(n.magnet.length>m.magnet.length)m.magnet=n.magnet;
    m.seedKnown=m.seedKnown||n.seedKnown;
    m.seeds=Math.max(m.seeds,n.seeds);
    n.sources.forEach(function(x){if(m.sources.indexOf(x)<0)m.sources.push(x);});
    return m;
  }
  function normalize(sets, card, unsorted) {
    var map = Object.create(null);
    var keys=card&&card.mediaType==='movie'&&(card.filmKeys||filmNames({},card.names||[]).map(filmKey).filter(Boolean));
    sets.forEach(function (set) {
      (Array.isArray(set.rows)?set.rows:[]).forEach(function (item) {
        if (!item || typeof item !== 'object') return;
        var raw=String(item.Magnet || item.MagnetUri || (String(item.Link || '').indexOf('magnet:')===0 ? item.Link : '') || '');
        var hint=String(item.Hash || item.InfoHash || '').toLowerCase();
        var id=infoHash(raw) || (/^[0-9a-f]{40}$/.test(hint) ? hint : '');
        if (!id) return;
        var title=String(item.Title || item.Name || 'Без названия').slice(0,500);
        if(keys&&keys.length&&!matchesFilm(title,keys,card.releaseYear))return;
        var labels=tags(title,item);
        if(!labels.releaseYear&&card&&Array.isArray(card.names)){
          var clean=function(t){return String(t).toLowerCase().replace(/[._-]+/g,' ').replace(/\s+/g,' ').trim();};
          var named=clean(title);
          for(var n=0;n<card.names.length;n++){
            var base=clean(card.names[n]), tail=named.slice(base.length);
            if(base&&named.indexOf(base)===0&&/^\s/.test(tail)){
              var bare=/^\s+((?:19|20)\d{2})(?=$|[\s\[])/.exec(tail);
              if(bare){labels.releaseYear=Number(bare[1]);labels.yearSource='title';break;}
            }
          }
        }
        labels.russian=labels.audioState==='ru';
        if(!labels.releaseYear&&card&&card.mediaType==='movie'&&card.releaseYear){
          // Ignore years in the work's own title, remaster notes and ambiguous release names.
          var tokens=title.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim().split(/\s+/);
          var namedYears=(card.names||[]).join(' ').match(/(?:19|20)\d{2}/g)||[];
          var candidates=tokens.filter(function(token,i){
            if(!i||!/^(?:19|20)\d{2}$/.test(token)||namedYears.indexOf(token)>=0)return false;
            if(/^(?:remaster(?:ed)?|реставрация|реставрации|edition)$/.test(tokens[i-1]))return false;
            if(Number(tokens[i+1])===(Number(token)+1)%100&&/^round/.test(tokens[i+2]))return true;
            return /^(?:uhd|blu|bluray|bdrip|web|webdl|webrip|remux|2160p|1080p|720p|ita|eng|rus|fra|ger|jpn|esp|spa|dub|multi|r\d{2}|round\d{1,2})$/.test(tokens[i+1]||'');
          });
          if(candidates.length===1&&tokens.indexOf(String(card.releaseYear))<0){
            labels.releaseYear=Number(candidates[0]);labels.yearSource='title';
          }
        }
        if(!compatibleRelease(labels,card))return;
        var source=String(item.Tracker || item.TrackerId || set.source || '').slice(0,55);
        var n={hash:id,magnet:cleanMagnet(raw,id),title:title,size:sizeText(item.Size),sizeBytes:bytesForSort(item.Size),
          seeds:finite(item.Seed==null?item.Seeders:item.Seed),seedKnown:item.Seed!=null||item.Seeders!=null,sources:source?[source]:[],
          ultra:labels.ultra,
          resolution:labels.resolution,
          resolutionSource:labels.resolutionSource,
          resolutionLabel:labels.resolutionLabel,
          upscale:labels.upscale,
          codec:labels.codec,
          range:labels.range,
          quality:labels.quality,
          low:labels.low,
          studios:labels.studios,
          audioLanguages:labels.audioLanguages,
          externalAudioLanguages:labels.externalAudioLanguages,
          subtitleLanguages:labels.subtitleLanguages,
          audioState:labels.audioState,
          audioConfidence:labels.audioConfidence,
          audio:labels.audio,
          mediaType:labels.mediaType,
          releaseYear:labels.releaseYear,
          yearSource:labels.yearSource,
          seasons:labels.seasons,
          russian:labels.russian};
        if(!map[id])map[id]=n;else mergeRelease(map[id],n);
      });
    });
    // Rank before capping rendered rows; the input's order is not a quality signal.
    var values=Object.keys(map).map(function(k){return map[k];});
    return unsorted?values:values.sort(function(a,b){
      return Number(b.ultra)-Number(a.ultra)||b.seeds-a.seeds||a.title.localeCompare(b.title);
    });
  }
  // network
  async function json(path, data, ms, signal) {
    var ctl=new AbortController(), timer=setTimeout(function(){ctl.abort();},ms||6000);
    var kill=function(){ctl.abort();}; if(signal){if(signal.aborted)kill();else signal.addEventListener('abort',kill,{once:true});}
    try {
      var opt={signal:ctl.signal,mode:'cors',credentials:'omit',cache:'no-store',redirect:'error'};
      if (data) {opt.method='POST';opt.headers={'Content-Type':'application/json'};opt.body=JSON.stringify(data);}
      var r=await fetch(local+path,opt);
      if (!r.ok) throw new Error('HTTP '+r.status);

      if(path==='/viewed'&&data&&data.action==='set')return true;
      return await r.json();
    } finally {clearTimeout(timer);if(signal)signal.removeEventListener('abort',kill);}
  }

  function existingParser(q, L, signal) {
    return new Promise(function (resolve,reject) {
      var t, settled=false;
      function settle(value,error){
        if(settled)return;
        settled=true;clearTimeout(t);
        if(signal)signal.removeEventListener('abort',cancel);
        if(error)reject(error);else resolve(value);
      }
      function cancel(){settle(null,new Error('Поиск отменён'));}
      if(signal&&signal.aborted){cancel();return;}
      if(signal)signal.addEventListener('abort',cancel,{once:true});
      t=setTimeout(function(){settle(null,new Error('тайм-аут'));},9000);
      var ok=function(d){settle(d&&Array.isArray(d.Results)?d.Results:[]);};
      var fail=function(){settle(null,new Error('парсер не ответил'));};
      try{L.Parser.get({search:q,other:true,from_search:true},ok,fail);}
      catch(_){fail();}
    });
  }
  async function sourceQuery(src, q, run, opts) {
    var signal=opts&&opts.signal, force=!!(opts&&opts.force);
    var key=src+'\n'+q.toLowerCase(), now=Date.now();
    function result(rows,error){return {source:src,rows:rows,error:error||'',elapsedMs:Math.max(0,Date.now()-now)};}
    if(signal&&signal.aborted)return result([],'Поиск отменён');
    Object.keys(sourceState).forEach(function(k){if(sourceState[k]<=now)delete sourceState[k];});
    if(!force&&sourceState[key]>now)return result([],'пауза после ошибки');
    try{
      var rows=await run();
      if(signal&&signal.aborted)return result([],'Поиск отменён');
      if(!Array.isArray(rows))throw new Error('некорректный ответ');
      delete sourceState[key];
      return result(rows);
    }catch(e){
      if(signal&&signal.aborted)return result([],'Поиск отменён');
      var keys=Object.keys(sourceState);if(keys.length>=64)delete sourceState[keys[0]];
      var message=e&&e.message||'источник не ответил';
      sourceState[key]=Date.now()+(/HTTP 400/.test(message)?120000:60000);
      return result([],message);
    }
  }
  function searchJobs(q, opts){
    opts=opts||{};
    var types=[['/search/','RuTor'],['/torznab/search/','Torznab']];
    var jobs=types.filter(function(t){return !opts.disabled||!opts.disabled[t[1]];}).map(function(t) {
      return sourceQuery(t[1],q,function(){return json(t[0]+'?query='+encodeURIComponent(q),null,11000,opts.signal);},opts);
    });
    if(opts.L&&opts.L.Parser&&typeof opts.L.Parser.get==='function'){
      jobs.push(sourceQuery('Парсер Lampa',q,function(){return existingParser(q,opts.L,opts.signal);},opts));
    }
    return jobs;
  }
  function searchSnapshot(entries,sources,pending,includeAllAudio){
    var report=Object.keys(sources).map(function(n){var s=sources[n];return Object.assign({},s,{error:s.success?'':s.error});});
    var hashes=Object.keys(entries),visible=[];
    hashes.forEach(function(h){if(includeAllAudio||entries[h].audioState==='ru')visible.push(entries[h]);});
    return {entries:visible,excludedAudio:hashes.length-visible.length,sources:report,
      failures:report.filter(function(s){return !!s.error;}).map(function(s){return s.name;}),pending:pending};
  }
  async function search(title, opts) {
    var q=String(title||'').trim().slice(0,150);
    return q?searchReleases([q],opts):{entries:[],failures:[],sources:[],pending:0};
  }
  function cleanTitle(value) {
    return String(value || '').trim().replace(/\s+/g, ' ');
  }

  // Only label seasons when the release title explicitly says so.
  function releaseSeasons(title){
    var s=String(title||'').slice(0,240), ids=new Set(), ranges=[];
    function add(a,b){
      a=Number(a);b=b===undefined?a:Number(b);
      if(!Number.isInteger(a)||!Number.isInteger(b)||a<0||b<a||b>199||b-a>49)return;
      for(var n=a;n<=b;n++)ids.add(n);
    }
    function collect(re,read){
      var m;while((m=re.exec(s)))read(m);
    }
    function numeric(spec){
      var tokens=spec.match(/\d{1,3}(?:\s*[-–—]\s*\d{1,3})?/g)||[];
      tokens.forEach(function(token){var values=token.split(/\s*[-–—]\s*/);add(values[0],values[1]);});
    }
    collect(/(?:^|[^\p{L}\p{N}])s(\d{1,3})\s*[-–—]\s*s?(\d{1,3})(?![a-z0-9])/giu,function(m){
      // Spaced "S2 - 12" follows the episode syntax used by readEpisodeMarkers.
      if(/\s[-–—]\s\d/.test(m[0]))add(m[1]);
      else add(m[1],m[2]);
      ranges.push([m.index,m.index+m[0].length]);});
    collect(/(?:^|[^\p{L}\p{N}])s(\d{1,3})(?=e\d|[^a-z0-9]|$)/giu,function(m){
      if(!ranges.some(function(r){return m.index>=r[0]&&m.index<r[1];}))add(m[1]);
    });
    collect(/(?:^|[^\p{L}\p{N}])(?:seasons?|сезон(?:ы|ов|а)?)[ ._:]*(\d{1,3}(?:\s*[-–—,+&]\s*\d{1,3}|\s+(?:and|и)\s+\d{1,3})*)(?![\p{L}\p{N}])/giu,function(m){
      var tail=s.slice(m.index+m[0].length);
      // "2 сезон: 1–9 серии" is season 2, not seasons 1 through 9.
      // Keep genuine "Season 2 Episodes 1–9", where there is no postfix-season cue.
      var before=s.slice(0,m.index+1);
      var postfix=/(?:^|[^\p{L}\p{N}])\d{1,3}(?:[- ]?(?:й|ые))?[ ._]*$/iu.test(before);
      var episodeUnit=/^\s*(?:сер(?:ия|ии|ию|ий|ие|иям)|эпизод(?:ы|ов|а)?|episodes?|eps?\.?)(?![\p{L}\p{N}])/iu.test(tail);
      if(postfix&&(episodeUnit||m[0].includes(':')||/^\s+(?:из|of)\s+\d/iu.test(tail)))return;
      if(m[0].indexOf(':')>=0&&episodeUnit)return;
      if(episodeUnit&&m[1].includes(',')){numeric(m[1].slice(0,m[1].lastIndexOf(',')));return;}
      numeric(m[1]);
    });
    collect(/(?:^|[^\p{L}\p{N}])(\d{1,3}(?:\s*[-–—,+&]\s*\d{1,3}|\s+(?:and|и)\s+\d{1,3})*)[ ._]*(?:-?(?:й|ые)[ ._]*)?(?:seasons?|сезон(?:ы|ов|а)?)(?![\p{L}\p{N}])/giu,function(m){numeric(m[1]);});
    collect(/(?:^|[^\p{L}\p{N}])(\d{1,2})x(\d{2,3})(?![a-z0-9])/giu,function(m){if(Number(m[2])>0&&Number(m[2])<200)add(m[1]);});
    collect(/(?:^|[^\p{L}\p{N}])(?:тв|tv)[ ._-]*(\d{1,2})(?=$|[^\p{L}\p{N}])/giu,function(m){add(m[1]);});
    collect(/(?:^|[^\p{L}\p{N}])(\d{1,2})(?:st|nd|rd|th)\s+season\b/giu,function(m){add(m[1]);});
    return Array.from(ids).sort(function(a,b){return a-b;});
  }
  function russianFirst(names){
    var seen=new Set(), ru=[], rest=[];
    names.forEach(function(n){
      n=cleanTitle(n);
      var key=n.toLowerCase();
      if(!n||seen.has(key))return;
      seen.add(key);
      (/[а-яё]/i.test(n)?ru:rest).push(n);
    });
    return ru.concat(rest);
  }
  function seasonMatch(o,choice){
    var known=o.seasons||[];
    return choice===undefined||choice==='all'||(choice==='unknown'?!known.length:known.indexOf(choice)>=0);
  }
  function seasonName(value){return value==='all'?'Все сезоны':value==='unknown'?'Сезон не указан':value===0?'Спецвыпуски':value+' сезон';}
  function episodeQueries(title, season, episode, episodeTitle) {
    title = cleanTitle(title);
    season = Number(season);
    episode = Number(episode);
    if (!title || !Number.isInteger(season) || season < 0 || !Number.isInteger(episode) || episode < 1) return [];
    var pad = function (n) { return String(n).padStart(2, '0'); };
    var out = [title + ' S' + pad(season) + 'E' + pad(episode), title + ' сезон ' + season, title];
    var name = cleanTitle(episodeTitle);
    if (name && name !== title) out.splice(2, 0, title + ' ' + name);
    return out;
  }
  // episodes
  function readEpisodeMarkers(filename) {
    var name = String(filename || '').split(/[\\/]/).pop() || '';
    var markers = [];
    var pattern = /(?:^|[^a-z0-9])s(\d{1,3})[ ._-]*e(\d{1,4})(?!\d)((?:[ ._-]*e\d{1,4}(?!\d))*)(?:[ ._]*-[ ._]*e?(\d{1,4})(?!\d))?/gi;
    var m;
    while ((m = pattern.exec(name))) {
      var from = Number(m[2]), to = Number(m[4] || from);
      var list = [from];
      (m[3].match(/e\d{1,4}/gi) || []).forEach(function (token) {list.push(Number(token.slice(1)));});
      if (to > from && to - from <= 100) for(var i=from+1;i<=to;i++) list.push(i);
      markers.push({season:Number(m[1]),episodes:list});
    }
    var extra = /(?:^|[^a-z0-9])(\d{1,3})x(\d{1,4})(?!\d)/gi;
    while ((m=extra.exec(name))) markers.push({season:Number(m[1]),episodes:[Number(m[2])]});
    var russian = /(?:сезон[ ._-]*(\d{1,3})|(?:^|\D)(\d{1,3})[ ._-]*сезон)[ ._-]*(?:серия[ ._-]*(\d{1,4})|(\d{1,4})[ ._-]*серия)/gi;
    while ((m=russian.exec(name))) markers.push({season:Number(m[1]||m[2]),episodes:[Number(m[3]||m[4])]});
    if(!markers.length){
      var anime=/(?:^|[^a-z0-9])(?:s|season[ ._]*|сезон[ ._]*|тв[ ._-]*)(\d{1,2})\s*[-–—]\s*(?:ep(?:isode)?[ ._-]*)?(\d{1,3})(?:v\d)?(?=$|[ ._(\[])/i.exec(name);
      if(anime&&Number(anime[2])>0)markers.push({season:Number(anime[1]),episodes:[Number(anime[2])]});
    }
    return markers;
  }

  function pickEpisodeFile(files, season, episode) {
    season = Number(season);
    episode = Number(episode);
    if (!Number.isInteger(season)||season<0||!Number.isInteger(episode)||episode<1)return null;
    var hits=(files||[]).filter(function(f) {
      var markers=readEpisodeMarkers(f.path||f.name);
      return markers.some(function(m){return m.season===season&&m.episodes.indexOf(episode)!==-1;});
    });
    return hits.length===1 ? hits[0] : null;
  }
  function nativeEpisodeMap(L,files,movie,season,releaseSeason){
    var map=Object.create(null), tor=L.Torserver||L.TorrServer;
    if(!tor||typeof tor.parse!=='function'||!Number.isInteger(season))return map;
    var all=files.slice(0,200).map(function(f){return {id:Number(f.id),path:String(f.path||f.name||'').replace(/\\/g,'/')};});
    if(typeof tor.clearFileName==='function'){try{tor.clearFileName(all);}catch(_){}}
    var fallback=[];
    all.forEach(function(f){
      if(readEpisodeMarkers(f.path).length)return;
      var name=f.path.split('/').pop();
      var explicit=/\b(?:episode|ep|e)[ ._-]*\d{1,4}\b|серия[ ._-]*\d{1,4}|\d{1,4}[ ._-]*серия/i.test(name);
      var anime=/(?:\s-\s|^0)\d{1,3}(?=\s|\[|\.|$)/.test(name);
      var folder=/(?:^|\/)(?:season|сезон|s)[ _.-]*0*(\d{1,3})(?:\/|$)/i.exec(f.path);
      var single=(season===1&&Number(movie.number_of_seasons)===1)||season===releaseSeason;
      if(!(folder?Number(folder[1])===season:single)||(!explicit&&!anime))return;
      try{
        var parsed=tor.parse({movie:movie,files:all,filename:f.path_human||name,path:f.path});
        var n=Number(parsed.episode);
        if(Number(parsed.season)===season&&Number.isInteger(n)&&n>0){
          if(explicit)map[f.id]=n;
          else fallback.push({id:f.id,number:n});
        }
      }catch(_){}
    });
    if(fallback.length>=2&&new Set(fallback.map(function(x){return x.number;})).size===fallback.length){
      fallback.forEach(function(x){map[x.id]=x.number;});
    }
    return map;
  }
  function selectSeriesFile(files,season,episode,nativeMap){
    var hits=files.filter(function(f){
      var markers=readEpisodeMarkers(f.path||f.name);
      if(markers.length)return markers.some(function(m){return m.season===season&&m.episodes.indexOf(episode)!==-1;});
      return nativeMap&&nativeMap[f.id]===episode;
    });
    return hits.length===1 ? hits[0] : null;
  }
  function releaseEpisodeRows(L,files,movie,releaseTitle,limitSeason){
    var labeled=releaseSeasons(releaseTitle);
    var seasons=new Set(labeled), oneSeason=labeled.length===1?labeled[0]:null;
    if(Number(movie.number_of_seasons)===1)seasons.add(1);
    files.forEach(function(f){
      readEpisodeMarkers(f.path||f.name).forEach(function(m){seasons.add(m.season);});
      var n=String(f.path||f.name||'').replace(/\\/g,'/').match(/(?:^|\/)(?:season|сезон|s)[ _.-]*0*(\d{1,3})(?:\/|$)/i);
      if(n)seasons.add(Number(n[1]));
    });
    var maps=Object.create(null), flat=Object.create(null);
    Array.from(seasons).slice(0,20).forEach(function(n){maps[n]=nativeEpisodeMap(L,files,movie,n,seasons.size===1?oneSeason:null);});
    // A season folder or a single-season release can disambiguate bare episode names.
    files.forEach(function(file){
      var path=String(file.path||file.name||'').replace(/\\/g,'/'),name=path.split('/').pop();
      if(readEpisodeMarkers(path).length||/(?:^|[ ._-])(?:ova|op|ed|ncop|nced|bonus|trailer|specials?)(?:[ ._\d-]|$)/i.test(name))return;
      var folder=/(?:^|\/)(?:season|сезон|s)[ _.-]*0*(\d{1,2})\//i.exec(path);
      var season=folder?Number(folder[1]):seasons.size===1?oneSeason:null;
      if(season==null||!maps[season])return;
      var match=/(?:^|\s[-–—]\s|(?:^|[ ._\-])(?:ep(?:isode)?|серия)[ ._-]*)(\d{1,3})(?:v\d)?(?=$|[ ._(\[])/i.exec(name);
      if(match&&Number(match[1])>0&&Number(match[1])<200)maps[season][file.id]=Number(match[1]);
    });
    var rows=files.map(function(file){
      var marks=readEpisodeMarkers(file.path||file.name), season=null, numbers=[];
      if(marks.length&&marks.every(function(m){return m.season===marks[0].season;})){
        season=marks[0].season;
        numbers=Array.from(new Set([].concat.apply([],marks.map(function(m){return m.episodes;})))).filter(function(n){return n>0;}).sort(function(a,b){return a-b;});
      }else if(!marks.length){
        var guessed=Object.keys(maps).filter(function(n){return maps[n][file.id];});
        if(guessed.length===1){season=Number(guessed[0]);numbers=[maps[season][file.id]];}
      }
      var episode=numbers.length?numbers[0]:null;
      var name=String(file.path||file.name||'').split(/[\\/]/).pop();
      var key=episode===null?'':season+':'+episode;
      if(key)flat[key]=(flat[key]||0)+1;
      return {file:file,season:episode===null?null:season,episode:episode,numbers:numbers,name:name,key:key};
    });
    rows.forEach(function(row){row.ambiguous=row.numbers.length>1||!!row.key&&flat[row.key]>1;});
    rows.sort(function(a,b){
      return (a.season===null?Infinity:a.season)-(b.season===null?Infinity:b.season)||
        (a.episode||0)-(b.episode||0)||a.name.localeCompare(b.name,undefined,{numeric:true});
    });
    var available=Array.from(new Set(rows.map(function(row){return row.season;}).filter(function(n){return n!==null;}))).sort(function(a,b){return a-b;});
    if(typeof limitSeason==='number')rows=rows.filter(function(row){return row.season===limitSeason;});
    return {rows:rows,maps:maps,availableSeasons:available};
  }

  async function searchReleases(names,opts){
    opts=opts||{};
    var by=Object.create(null), sources=Object.create(null), jobs=[], signal=opts.signal;
    if(signal&&signal.aborted)return searchSnapshot(by,sources,0,opts.includeAllAudio);
    russianFirst(names).slice(0,2).forEach(function(q){jobs=jobs.concat(searchJobs(q.slice(0,150),opts));});
    Object.keys(opts.disabled||{}).forEach(function(name){
      if(opts.disabled[name])sources[name]={name:name,count:0,disabled:true,error:'',elapsedMs:0};
    });
    var pending=jobs.length;
    await Promise.all(jobs.map(function(job){return job.then(async function(result){
      if(signal&&signal.aborted)return;
      var source=sources[result.source]||(sources[result.source]={name:result.source,count:0,success:false,error:'',elapsedMs:0});
      source.count+=result.rows.length;
      source.success=source.success||!result.error;
      if(result.error)source.error=result.error;
      source.elapsedMs=Math.max(source.elapsedMs,result.elapsedMs);
      // Normalize each response once. Keep a distinct aggregate for this request only.
      var raw=result.rows;
      result.rows=[];
      for(var offset=0;offset<raw.length;){
        if(signal&&signal.aborted)return;
        var start=Date.now();
        do{
          var part=raw.slice(offset,offset+24);
          offset+=part.length;
          normalize([{source:result.source,rows:part}],opts.card,true).forEach(function(item){
            // Keep earlier snapshots intact when a second source describes this hash.
            if(by[item.hash]){
              var old=Object.assign({},by[item.hash],{sources:by[item.hash].sources.slice()});
              by[item.hash]=mergeRelease(old,item);
            }else by[item.hash]=item;
          });
        }while(offset<raw.length&&Date.now()-start<6);
        if(offset<raw.length)await new Promise(function(resume){setTimeout(resume,0);});
      }
      raw=null;
      pending--;
      if(typeof opts.onPartial==='function')opts.onPartial(searchSnapshot(by,sources,pending,opts.includeAllAudio));
    });}));
    return searchSnapshot(by,sources,0,opts.includeAllAudio);
  }
  function episodeLabel(season,episode){
    return seasonName(season)+' · '+episode+' серия';
  }
  function continueLabel(last){
    var parts=[last&&last.watched?'Просмотрено':'Продолжить'];
    function n2(n){return n<10?'0'+n:String(n);}
    if(last&&Number.isInteger(last.season)&&last.season>=0&&Number.isInteger(last.episode)&&last.episode>0){
      parts.push(episodeLabel(last.season,last.episode));
    }
    var s=Math.round(Number(last&&last.seconds)||0);
    if(isFinite(s)&&s>0&&!last.watched){
      var m=Math.floor(s/60), h=Math.floor(m/60);
      parts.push((h?h+':':'')+n2(h?m%60:m)+':'+n2(s%60));
    }
    return parts.join(' · ');
  }
  function artworkURL(path,size){
    var value=String(path||'').trim();
    if(/^\/[a-z0-9_-]+\.(?:jpe?g|png|webp)$/i.test(value))return 'https://image.tmdb.org/t/p/'+size+value;
    var direct=officialPoster(value);
    return direct?direct.replace(/\/t\/p\/[^/]+\//,'/t/p/'+size+'/'):'';
  }
  function releaseArt(movie){
    return {backdrop:artworkURL(movie.backdrop_path,'w780'),
      poster:artworkURL(movie.poster_path,'w342')||artworkURL(movie.img,'w342')};
  }
  function episodeArt(ep,movie){
    var poster=artworkURL(movie.poster_path,'w185')||artworkURL(movie.img,'w185');
    var still=artworkURL(ep.still_path,'w300')||artworkURL(ep.img,'w300');
    return {url:still||poster,fallback:poster};
  }
  function episodeQueue(files, selected, season, episode, episodeNumbers,nativeMap) {
    var items=[{file:selected,episode:episode}];
    var used=Object.create(null);
    used[selected.id]=true;
    var known=Array.isArray(episodeNumbers)&&episodeNumbers.length ? episodeNumbers : null;
    for(var n=episode+1;n<=episode+30;n++){
      if(known&&known.indexOf(n)===-1)break;
      var next=selectSeriesFile(files,season,n,nativeMap);
      if(!next||readEpisodeMarkers(next.path||next.name).some(function(m){return m.episodes.length>1;}))break;
      if(!used[next.id]){used[next.id]=true;items.push({file:next,episode:n});}
    }
    return items;
  }
  // library
  function labState(storage) {
    var key='labtv_local_state_v5', previousKey='labtv_local_state_v4', oldKey='labtv_local_state_v3', data={quality:'',titles:{},hints:{},legacyRevision:''};
    function hash(h){return typeof h==='string'&&/^[a-f0-9]{40}$/.test(h);}
    function title(v){return typeof v==='string'?v.slice(0,200):'';}
    function id(v){return /^[0-9a-z_-]{1,60}$/i.test(String(v||''))?String(v):'';}
    function cardKey(card){
      card=card||{};
      var identifier=id(card.id), name=title(card.original_name||card.original_title||card.name||card.title).trim().toLowerCase();
      var year=String(card.first_air_date||card.release_date||card.year||'').slice(0,4);
      var source=id(card.source)||'tmdb';
      if(source.toLowerCase()==='cub'&&/^[1-9][0-9]*$/.test(identifier))source='tmdb';
      else if(source.toLowerCase()==='tmdb'&&/^[1-9][0-9]*$/.test(identifier))source='tmdb';
      return name||identifier ? JSON.stringify([isSeriesCard(card)?'tv':'movie',source,
        identifier?'id:'+identifier:'name:'+name+':'+year]) : '';
    }
    function quality(v){return ['high','4k','1080','720','all'].indexOf(v)>=0?v:'';}
    function age(x){return Number(x&&x.at)||0;}
    function trim(obj,n){Object.keys(obj).sort(function(a,b){return age(obj[b])-age(obj[a]);}).slice(n).forEach(function(k){delete obj[k];});}
    function integer(v,min){return v!=null&&v!==''&&Number.isSafeInteger(Number(v))&&Number(v)>=min?Number(v):null;}
    function safeMagnet(value,h){var s=typeof value==='string'?value:'';return s.length<=2048&&infoHash(s)===h?s:'';}
    function loadRaw(k,max){
      try{var raw=storage&&storage.getItem(k);return typeof raw==='string'&&raw.length<=max?raw:'';}catch(_){return '';}
    }
    function decode(raw){try{return raw?JSON.parse(raw):null;}catch(_){return null;}}
    function parse(k,max){return decode(loadRaw(k,max));}
    function revision(raw){
      var value=2166136261;
      for(var i=0;i<raw.length;i++)value=Math.imul(value^raw.charCodeAt(i),16777619);
      return raw.length+':'+(value>>>0).toString(16);
    }
    function write(){
      try{
        if(!storage)return;
        var raw=JSON.stringify(data);
        if(raw.length>900000){trim(data.titles,Math.floor(Object.keys(data.titles).length*.9));raw=JSON.stringify(data);}
        if(raw.length<=900000)storage.setItem(key,raw);
      }catch(_){}
    }
    function recordObject(value){return !!value&&typeof value==='object'&&!Array.isArray(value);}
    function canonicalStoredKey(k){
      try{
        var bits=JSON.parse(k);
        if(Array.isArray(bits)&&bits.length===3&&/^(?:tv|movie)$/.test(bits[0])&&
          /^(?:cub|tmdb)$/i.test(bits[1])&&/^id:[1-9][0-9]*$/.test(bits[2])){
          bits[1]='tmdb';return JSON.stringify(bits);
        }
      }catch(_){}
      return k;
    }
    function migrateTitles(titles,other){
      var merged=Object.create(null);
      // Process canonical/older keys first on a timestamp tie; no cross-catalog merging by name.
      var entries=Object.entries(titles).concat(other?Object.entries(other):[]);
      entries.sort(function(a,b){
        return Number(a[0]!==canonicalStoredKey(a[0]))-Number(b[0]!==canonicalStoredKey(b[0]));
      }).forEach(function(pair){
        var sk=canonicalStoredKey(pair[0]), incoming=pair[1];
        if(!recordObject(incoming)||!recordObject(incoming.releases))return;
        var target=merged[sk];
        if(!target){merged[sk]=incoming;return;}
        var old=target.releases;
        Object.keys(incoming.releases).forEach(function(h){
          var a=old[h],b=incoming.releases[h];
          if(!hash(h)||!recordObject(b)||b.hash!==h||!recordObject(b.episodes))return;
          if(!recordObject(a)||!recordObject(a.episodes)){old[h]=b;return;}
          var winner=age(b)>age(a)?b:a, loser=winner===a?b:a;
          var episodes=Object.assign(Object.create(null),loser.episodes,winner.episodes);
          Object.keys(winner.episodes).forEach(function(ep){
            var x=winner.episodes[ep],y=loser.episodes[ep];
            if(!recordObject(x)||!recordObject(y))return;
            var last=age(y)>age(x)?y:x;
            episodes[ep]=Object.assign({},last,{watched:!!(x.watched||y.watched)});
          });
          old[h]=Object.assign({},winner,{episodes:episodes,
            title: winner.title||loser.title, magnet: safeMagnet(winner.magnet,h)||safeMagnet(loser.magnet,h)});
        });
        if(hash(incoming.last)&&old[incoming.last]&&(!old[target.last]||age(incoming)>age(target))){
          target.last=incoming.last;target.at=age(incoming);
        }
      });
      return merged;
    }
    function titleState(card,create){
      var k=cardKey(card);
      if(!k)return null;
      if(create&&!data.titles[k])data.titles[k]={last:'',at:0,releases:{}};
      var t=data.titles[k];
      return t&&typeof t==='object'&&t.releases&&typeof t.releases==='object'?t:null;
    }
    function episodeKey(row){
      if(!row)return '';
      var s=integer(row.season,0),e=integer(row.episode,1),f=integer(row.file&&row.file.id,0);
      if(s!==null&&e!==null)return s+':'+e+(row.ambiguous&&f!==null?':'+f:'');
      return f===null?'':'file:'+f;
    }
    function record(card,item,row,position){
      if(!item||!hash(item.hash))return;
      var t=titleState(card,true);
      if(!t)return;
      var r=t.releases[item.hash];
      if(!r||!r.episodes)r=t.releases[item.hash]={hash:item.hash,title:'',magnet:'',episodes:{},at:0,episodeKey:''};
      var ek=episodeKey(row);
      var at=Date.now();
      r.title=title(item.title)||r.title;r.magnet=portable?'':safeMagnet(item.magnet,item.hash)||r.magnet;
      if(ek){
        var prior=r.episodes[ek]||{};
        var seconds=Number(position&&position.seconds), percent=Number(position&&position.percent);
        r.episodes[ek]={file:integer(row.file&&row.file.id,0),season:integer(row.season,0),episode:integer(row.episode,1),
          at:at,seconds:seconds>0&&isFinite(seconds)?seconds:prior.seconds||0,
          duration:Number(position&&position.duration)||prior.duration||0,
          watched:Number.isFinite(percent)?percent>=90&&percent<=100:!!prior.watched};
        r.episodeKey=ek;
        trim(r.episodes,200);
      }
      r.at=at;t.last=item.hash;t.at=at;
      trim(t.releases,16);trim(data.titles,200);write();
    }
    try{
      var current=parse(key,900000), rawPrevious=loadRaw(previousKey,900000);
      if(!current||!recordObject(current.titles))current=null;
      var priorRevision=revision(rawPrevious);
      var previous=current&&current.legacyRevision===priorRevision?null:decode(rawPrevious);
      if(!previous||!recordObject(previous.titles))previous=null;
      if(current||previous){
        var loaded=current||previous;
        data.titles=current&&previous?migrateTitles(current.titles,previous.titles):
          current?current.titles:migrateTitles(previous.titles);
        data.quality=quality(loaded.quality);
        if(recordObject(loaded.hints))data.hints=loaded.hints;
        data.legacyRevision=priorRevision;
        if(previous)write();
      }else{
        var old=parse(oldKey,18000);
        if(old&&typeof old==='object'){
          data.quality=quality(old.quality);
          Object.keys(old.shows||{}).slice(0,20).forEach(function(k){
            var v=old.shows[k];
            if(k.length<=270&&v&&hash(v.hash))Object.defineProperty(data.hints,k,{value:v.hash,configurable:true,enumerable:true});
          });
          var legacy=old.resume;
          if(legacy&&legacy.card&&hash(legacy.hash)&&integer(legacy.file,0)!==null&&Number.isFinite(legacy.at)){
            var k=(id(legacy.card.source)||'tmdb')+':'+(id(legacy.card.id)||title(legacy.card.original_name||legacy.card.name).toLowerCase());
            if(!Object.prototype.hasOwnProperty.call(data.hints,k))Object.defineProperty(data.hints,k,{value:legacy.hash,configurable:true,enumerable:true});
          }
          // v3 wrote resume before buffering; it is not evidence that video played.
          write();
        }
      }
    }catch(_){}
    function releaseFor(card,h){
      var t=titleState(card,false),r=t&&t.releases[h||t.last];
      return r&&hash(r.hash)&&r.episodes?r:null;
    }
    return {
      key:cardKey,
      getQuality:function(){return data.quality;},
      setQuality:function(v){data.quality=quality(v);write();},
      release:function(card,h){return releaseFor(card,h);},
      openedBefore:function(card){
        if(!isSeriesCard(card))return '';
        var k=(id(card.source)||'tmdb')+':'+(id(card.id)||title(card.original_name||card.name).toLowerCase());
        return Object.prototype.hasOwnProperty.call(data.hints,k)?data.hints[k]:'';
      },
      watched:function(card,row){
        var t=titleState(card,false), k=episodeKey(row);
        if(!t||!k||row.ambiguous||row.season==null||row.episode==null)return false;
        return Object.keys(t.releases).some(function(h){
          var ep=t.releases[h]&&t.releases[h].episodes;
          return !!(ep&&ep[k]&&ep[k].watched);
        });
      },
      lastEpisode:function(card,h){var r=releaseFor(card,h);return r&&r.episodes[r.episodeKey]||null;},
      episode:function(card,h,row){var r=releaseFor(card,h);return r&&r.episodes[episodeKey(row)]||null;},
      remember:record
    };
  }
  function isSeriesCard(movie){
    if(!movie)return false;
    var type=String(movie.media_type||movie.type||'').toLowerCase();
    if(/^(?:movie|film)$/.test(type))return false;
    return /^(?:tv|series|serial)$/.test(type)||movie.number_of_seasons>0||
      Array.isArray(movie.seasons)&&movie.seasons.length>0||!!(movie.first_air_date&&!movie.release_date);
  }
  function savedEpisodeIndex(rows,entry){
    if(!entry)return -1;
    return rows.findIndex(function(row){
      if(entry.season!==null&&entry.episode!==null)
        return row.season===entry.season&&row.episode===entry.episode&&(!row.ambiguous||Number(row.file.id)===entry.file);
      return entry.file!==null&&Number(row.file.id)===entry.file;
    });
  }
  function playbackProgress(L,item,file,card,season,episode,ambiguous){
    if(!L.Timeline||typeof L.Timeline.view!=='function')return null;
    // Keep the existing file key. Native Lampa can additionally bind it to a show/season/episode.
    try{
      var nativeCard=isSeriesCard(card)&&!card.original_name?
        Object.assign({},card,{original_name:card.name||card.original_title||card.title||'series'}):card;
      var meta=!ambiguous&&typeof L.Timeline.link==='function'&&season!==null&&episode!==null?L.Timeline.link(nativeCard,season,episode):null;
      var exact=L.Timeline.view(item.hash+':'+file.id,meta);
      // The standard episode card and this file can have different hashes.
      // Compare only linked episodes. Preserve this file's handler and identity.
      if(exact&&meta&&typeof L.Timeline.watchedEpisode==='function'&&
         Number.isInteger(season)&&Number.isInteger(episode)&&episode>0){
        try{
          var linked=L.Timeline.watchedEpisode(nativeCard,season,episode,true);
          if(linked&&linked.hash!==exact.hash&&linked.updated>Number(exact.updated||0)&&
             (linked.profile==null||exact.profile==null||Number(linked.profile)===Number(exact.profile))&&
             Number.isFinite(linked.time)&&linked.time>=0&&Number.isFinite(linked.percent)&&linked.percent>=0&&linked.percent<=100)
            return Object.assign({},exact,{updated:linked.updated,time:linked.time,duration:linked.duration,percent:linked.percent});
        }catch(_){}
      }
      return exact;
    }catch(_){return null;}
  }

  // Local confirmed sessions, separate from Timeline and from server-backed CUB history.
  // journal
  function historyProfile(L){
    try{
      var permit=L.Account&&L.Account.Permit;
      if(!permit||!permit.access)return 'guest';
      var user=permit.user&&permit.user.id, profile=permit.profile&&permit.profile.id;
      var uid=user==null?'':String(user), pid=profile==null?'':String(profile);
      return /^[1-9][0-9]{0,19}$/.test(uid)&&/^(?:0|[1-9][0-9]{0,19})$/.test(pid)?uid+':'+pid:'';
    }catch(_){return '';}
  }
  function historyCard(card){
    var id=String(card&&card.id||''), source=String(card&&card.source||'tmdb').toLowerCase();
    return /^(?:tmdb|cub)$/.test(source)&&/^[1-9][0-9]{0,19}$/.test(id)?(isSeriesCard(card)?'tv_':'movie_')+id:'';
  }
  function localWatchJournal(storage,clock){
    var key='labtv_watch_journal_v1', maxAge=180*86400000, limit=240;
    var entries=[], now=clock||function(){return Date.now();};
    function positive(v){return Number.isFinite(v)&&v>0;}
    function validCard(v){return typeof v==='string'&&/^(?:tv|movie)_[1-9][0-9]{0,19}$/.test(v);}
    function validScope(v){return v==='guest'||typeof v==='string'&&/^[1-9][0-9]{0,19}:(?:0|[1-9][0-9]{0,19})$/.test(v);}
    function validMarker(v){return typeof v==='string'&&/^[0-9a-z_:-]{1,128}$/i.test(v)&&v!=='0';}
    function season(v){return v!=null&&v!==''&&Number.isInteger(Number(v))&&Number(v)>=0&&Number(v)<=1000?Number(v):null;}
    function episode(v){var n=season(v);return n===0?null:n;}
    function valid(e,t){
      return e&&validScope(e.scope)&&validCard(e.card)&&validMarker(e.marker)&&
        positive(e.at)&&positive(e.started)&&e.started<=e.at&&e.at<=t&&e.at>=t-maxAge&&
        positive(e.seconds)&&e.seconds<=864000;
    }
    function cleanup(t){entries=entries.filter(function(e){return valid(e,t);}).sort(function(a,b){return b.at-a.at;}).slice(0,limit);}
    try{
      var raw=storage&&storage.getItem(key), loaded=raw&&raw.length<=85000&&JSON.parse(raw);
      if(Array.isArray(loaded)){entries=loaded;cleanup(now());}
    }catch(_){}
    function write(){
      try{if(storage)storage.setItem(key,JSON.stringify(entries));}catch(_){}
    }
    function remember(scope,card,row,progress,session){
      if(!session||session.scope!==scope||!validScope(scope)||!session.launched)return false;
      var cid=historyCard(card), t=now(), seconds=Number(progress&&progress.time), duration=Number(progress&&progress.duration);
      // An unplayed/cancelled launch or 100/0/0 from Android auto-completion never creates a row.
      if(!validCard(cid)||!positive(seconds)||!positive(duration)||seconds>duration+.5||seconds>864000||
        !positive(session.started)||session.started>t||t-session.started>6*60*60*1000||!validMarker(session.marker))return false;
      var r=entries.find(function(e){return e.scope===scope&&e.card===cid&&e.started===session.started&&e.marker===session.marker;});
      var isTv=cid.indexOf('tv_')===0;
      var sn=isTv&&row&&!row.ambiguous?season(row.season):null, ep=sn!==null?episode(row.episode):null;
      if(r){r.at=t;r.seconds=seconds;if(ep!==null){r.season=sn;r.episode=ep;}}
      else entries.push({scope:scope,card:cid,started:session.started,marker:session.marker,at:t,
        season:ep!==null?sn:null,episode:ep,seconds:seconds});
      cleanup(t);write();return true;
    }
    function rows(scope,card,serverRows){
      if(!validScope(scope)||!validCard(card))return [];
      var matching=entries.filter(function(e){return e.scope===scope&&e.card===card&&valid(e,now());});
      // CUB has no shared session ID. Only pair one matching server row to one
      // local session when the episode identity and the actual time window agree.
      var seen=new Set(), available=Array.isArray(serverRows)?serverRows.slice(0,1000):[];
      available.forEach(function(s){
        if(!s)return;
        var stamp=Number(s.watched_at);
        if(!positive(stamp))return;
        var sn=season(s.season), ep=episode(s.episode), best=-1, gap=Infinity;
        matching.forEach(function(e,i){
          if(seen.has(i)||stamp<e.started-15000||stamp>e.at+60000)return;
          if(card.indexOf('tv_')===0&&(e.season===null||e.episode===null||e.season!==sn||e.episode!==ep))return;
          var distance=Math.abs(stamp-e.at);
          if(distance<gap){gap=distance;best=i;}
        });
        if(best>=0)seen.add(best);
      });
      return matching.filter(function(e,i){return !seen.has(i);}).slice(0,30).map(function(e){
        return {at:e.at,season:e.season,episode:e.episode,seconds:e.seconds};
      });
    }
    return {remember:remember,rows:rows};
  }
  function installLocalWatchPanel(L,journal,clock){
    var api=L.Account&&L.Account.Api, Select=L.Select, event=Select&&Select.listener;
    if(!api||typeof api.watchHistoryCard!=='function'||!event||typeof event.follow!=='function'||
      !L.Activity||typeof L.Activity.active!=='function'||!L.Lang||typeof L.Lang.translate!=='function')return false;
    if(api.watchHistoryCard.labtvLocalPanel)return true;
    var previous=api.watchHistoryCard, requests=[], now=clock||function(){return Date.now();}, ttl=20000, blocked=new WeakSet();
    function expire(t){
      requests=requests.filter(function(q){
        if(q.until>t)return true;
        if(q.activity)blocked.add(q.activity);
        return false;
      });
    }
    function forHistoryPanel(activity){return !!activity&&activity.component==='watch_history';}
    function selectionClass(item,cls){
      var html=item&&item.html;
      return !!(html&&(typeof html.hasClass==='function'?html.hasClass(cls):html.classList&&html.classList.contains(cls)));
    }
    function panelAnchor(object){
      if(!object||object.title!==L.Lang.translate('watch_history_by_days')||object.nomark!==true||
        !Array.isArray(object.items)||!selectionClass(object.items[0],'watch-history-days__head'))return -1;
      return object.items.findIndex(function(item){return item&&item.open===true&&selectionClass(item,'watch-history-days__continue');});
    }
    function snapshot(rows){
      return Array.isArray(rows)?rows.slice(0,1000).map(function(r){
        return r?{watched_at:r.watched_at,season:r.season,episode:r.episode}:null;
      }):[];
    }
    function clockLabel(at){
      var d=new Date(at), pad=function(n){return String(n).padStart(2,'0');};
      return pad(d.getDate())+'.'+pad(d.getMonth()+1)+'.'+d.getFullYear()+' · '+pad(d.getHours())+':'+pad(d.getMinutes());
    }
    function playbackLabel(e,tv){
      var sec=Math.floor(e.seconds), min=Math.floor(sec/60)%60, hour=Math.floor(sec/3600);
      var pad=function(n){return String(n).padStart(2,'0');};
      var position=(hour?pad(hour)+':':'')+pad(min)+':'+pad(sec%60);
      var content=tv?(e.season!==null&&e.episode!==null?episodeLabel(e.season,e.episode):'Серия не определена'):'Фильм';
      return content+' · Позиция '+position+' · Локальная запись';
    }
    function request(id,success,error){
      var args=Array.prototype.slice.call(arguments), activity, scope, t=now(), matches=false;
      try{
        activity=L.Activity.active();scope=historyProfile(L);
        matches=/^(?:tv|movie)_[1-9][0-9]{0,19}$/.test(String(id))&&forHistoryPanel(activity)&&scope&&
          L.Account.Permit.sync&&typeof success==='function';
      }catch(_){}
      if(!matches)return previous.apply(this,args);
      expire(t);
      if(requests.length>=8||requests.some(function(q){return q.activity===activity;}))blocked.add(activity);
      if(blocked.has(activity))return previous.apply(this,args);
      var q={id:String(id),activity:activity,scope:scope,until:t+ttl,ready:false,rows:null};
      requests.push(q);
      args[1]=function(rows){
        if(q.until>now()){
          try{q.rows=snapshot(rows);q.ready=true;}catch(_){}
        }
        return success.apply(this,arguments);
      };
      args[2]=function(){
        requests=requests.filter(function(x){return x!==q;});
        if(typeof error==='function')return error.apply(this,arguments);
      };
      return previous.apply(this,args);
    }
    request.labtvLocalPanel=true;
    try{api.watchHistoryCard=request;}catch(_){return false;}
    if(api.watchHistoryCard!==request)return false;
    event.follow('preshow',function(e){
      // Only the official opt-in Select lifecycle; never look at or watch the global DOM.
      try{
        var object=e&&e.active, activity=L.Activity.active();
        if(!forHistoryPanel(activity))return;
        var anchor=panelAnchor(object);
        if(anchor<1)return;
        var t=now(), scope=historyProfile(L);
        expire(t);
        var candidates=requests.filter(function(q){return q.activity===activity;});
        // Two overlapping requests cannot be tied to a specific panel by the stock API.
        // Do not guess or display another title's history if the match is ambiguous.
        if(blocked.has(activity)||candidates.length!==1||!scope||!L.Account.Permit.sync)return;
        var q=candidates[0];
        if(!q.ready||q.scope!==scope)return;
        requests=requests.filter(function(x){return x!==q;});
        if(object.items.some(function(i){return i.labtvLocalSection===true;}))return;
        var rows=journal.rows(scope,q.id,q.rows), tv=q.id.indexOf('tv_')===0;
        if(!rows.length)return;
        var extra=rows.map(function(r){
          return {title:clockLabel(r.at),subtitle:playbackLabel(r,tv),noenter:true,labtvLocalSection:true};
        });
        object.items=object.items.slice(0,anchor+1).concat(
          [{title:'На этом ТВ · Торрент Lab TV',separator:true,labtvLocalSection:true}],extra,object.items.slice(anchor+1));
      }catch(_){}
    });
    return true;
  }
  // playback
  // ViMu shows the Android media title. Leave paths, progress keys and card data untouched.
  function playerTitle(L,title,studio){
    if(!studio||!L.Platform||typeof L.Platform.is!=='function'||!L.Platform.is('android')||
        !studioNames.some(function(entry){return entry[0]===studio;}))return title;
    return String(title||'').replace(/ \[TL·[^\]]{1,40}\]$/,'')+' [TL·'+studio.split(' (')[0]+']';
  }
  function markMovie(L,data,studio){
    var title=playerTitle(L,data.title,studio);
    if(title===data.title)return;
    data.title=title;
    if(Array.isArray(data.playlist))data.playlist=data.playlist.map(function(entry){
      return entry&&entry.torrent_hash===data.torrent_hash?
        Object.assign({},entry,{title:playerTitle(L,entry.title,studio)}):entry;
    });
  }
  function installPlaybackHistory(L,onProgress,storage){
    var active=null, moviePending=null, handlerDepth=0, originalUpdate=L.Timeline&&L.Timeline.update;
    var resumeMarkers=new WeakMap();
    var stateKey='labtv_pending_playback_v1', maxAge=6*60*60*1000;
    function now(){return Date.now();}
    function clean(s,n){return typeof s==='string'?s.slice(0,n):'';}
    function validHash(s){return typeof s==='string'&&/^[a-f0-9]{40}$/.test(s);}
    function timelineKey(s){return typeof s==='string'&&/^[a-z0-9_:-]{1,128}$/i.test(s)&&s!=='0';}
    function integer(n,lo){
      return n!=null&&n!==''&&Number.isSafeInteger(Number(n))&&Number(n)>=lo?Number(n):null;
    }
    function cardData(card){
      var copy={};card=card||{};
      ['id','source','media_type','name','original_name','title','original_title','poster_path','backdrop_path',
        'release_date','first_air_date','img','year','number_of_seasons'].forEach(function(k){
        if(k==='img'){
          var artwork=episodeArt({},card).url;
          if(artwork)copy.img=artwork;
        }else if(typeof card[k]==='string')copy[k]=clean(card[k],200);
        else if(typeof card[k]==='number'&&Number.isFinite(card[k]))copy[k]=card[k];
      });
      if(isSeriesCard(card)){
        copy.media_type='tv';
        if(!copy.original_name)copy.original_name=copy.name||copy.original_title||copy.title||'series';
      }
      return copy;
    }
    function identity(card){
      var source=String(card&&card.source||'tmdb').toLowerCase();
      return (source==='cub'?'tmdb':source)+':'+(isSeriesCard(card)?'tv':'movie')+':'+
        String(card&&(card.id||(card.original_name||card.original_title||card.name||card.title||'')+':'+
          (card.first_air_date||card.release_date||card.year||''))||'').trim().toLowerCase();
    }
    function itemData(item){
      if(!item||!validHash(item.hash))return null;
      return {hash:item.hash,title:clean(item.title,200)};
    }
    function markerRow(file,season,episode,ambiguous){
      var id=integer(file,0);
      return id===null?null:{file:{id:id},season:integer(season,0),episode:integer(episode,1),ambiguous:ambiguous===true};
    }
    function makeMarker(entry,asRow){
      var t=entry&&entry.timeline;
      if(!t||!timelineKey(t.hash))return null;
      var duration=Number(t.duration)||0,time=Number(t.time)||0,percent=Number(t.percent)||0;
      return {hash:t.hash,row:asRow,time:time,duration:duration,percent:percent,
        profile:integer(t.profile,0),seen:false,lastSavedTime:time};
    }
    function storePending(s){
      try{
        if(!storage)return;
        if(!s||!s.launched){if(typeof storage.removeItem==='function')storage.removeItem(stateKey);return;}
        var data=JSON.stringify(s);
        if(data.length<=24000)storage.setItem(stateKey,data);
      }catch(_){}
    }
    function revive(){
      try{
        var raw=storage&&storage.getItem(stateKey),s=raw&&raw.length<=24000&&JSON.parse(raw);
        if(!s||!s.launched||!(s.until>now()&&s.until<=now()+maxAge)||!Array.isArray(s.entries)||
          s.entries.length<1||s.entries.length>31||!timelineKey(s.current)||!s.card||
          !(s.started<=now()&&s.started>=s.until-maxAge))return;
        var item=itemData(s.item);
        if(!item)return;
        var entries=s.entries.map(function(x){
          if(!x||!timelineKey(x.hash))return null;
          var row=x.row&&x.row.file?markerRow(x.row.file.id,x.row.season,x.row.episode,x.row.ambiguous):null;
          var marker=makeMarker({timeline:x},row);
          if(marker){marker.seen=x.seen===true;marker.returned=x.returned===true;}
          return marker;
        }).filter(Boolean);
        if(s.scope!==historyProfile(L)){storePending(null);return;}
        if(entries.some(function(x){return x.hash===s.current;}))active={restored:true,
          item:item,card:cardData(s.card),entries:entries,current:s.current,
          nativeFilm:s.nativeFilm===true,bookmarked:s.bookmarked===true,
          started:s.started,until:s.until,launched:true,scope:typeof s.scope==='string'?s.scope:''
        };
      }catch(_){}
    }
    function stop(s){
      if(active===s){active=null;storePending(null);}
    }
    function linked(s,marker){
      if(!L.Timeline||typeof L.Timeline.link!=='function')return null;
      var r=marker.row;
      if(isSeriesCard(s.card)&&(!r||r.ambiguous||r.season===null||r.episode===null))return null;
      try{return L.Timeline.link(s.card,r&&r.season,r&&r.episode);}catch(_){return null;}
    }
    function validUpdate(s,m,p){
      if(!p||p.received||p.time==null||p.time===''||p.time<0||
        p.updated!=null&&Number(p.updated)<s.started)return null;
      var time=Number(p.time),duration=Number(p.duration),percent=p.percent!=null&&p.percent!==''?Number(p.percent):NaN;
      if(!Number.isFinite(time)||!Number.isFinite(duration)||duration<0||time>duration+.5)return null;
      if(p.profile!=null&&m.profile!==null&&Number(p.profile)!==m.profile)return null;
      if(!s.scope)return null;
      if(!Number.isFinite(percent))percent=duration>0?100*time/duration:0;
      if(percent<0||percent>100)return null;
      // Android may mark previous playlist entries at 100/0/0 before the returned item.
      // Only accept that event for the currently identified item, not an unopened sibling.
      var ended=time===0&&duration===0&&percent===100&&s.current===m.hash;
      if(time===0&&(!ended||!m.seen))return null;
      // Opening/closing a resumed player without playback often repeats the cached position.
      if(ended&&m.percent>=100||!ended&&Math.abs(time-m.time)<0.51&&(!m.seen||percent===m.percent))return null;
      return {time:time,duration:duration,percent:percent,ended:ended};
    }
    function confirm(s,m,progress,direct){
      if(active!==s||s.scope!==historyProfile(L))return;
      s.launched=true;
      var changedItem=s.current!==m.hash;
      s.current=m.hash;
      var previousPercent=m.percent;
      var first=!m.seen;
      if(progress.ended&&m.time>0&&m.duration>0){
        progress=Object.assign({},progress,{time:m.time,duration:m.duration});
      }
      m.seen=true;m.time=progress.time;m.duration=progress.duration;m.percent=progress.percent;
      if(!s.bookmarked&&!s.nativeFilm&&s.card.id&&L.Favorite&&typeof L.Favorite.add==='function'){
        try{L.Favorite.add('history',s.card,100);s.bookmarked=true;}catch(_){}
      }
      if(first||changedItem||direct||Math.abs(progress.time-m.lastSavedTime)>=5||progress.percent>=90&&previousPercent<90||progress.ended){
        m.lastSavedTime=progress.time;
        if(typeof onProgress==='function')try{onProgress(s.card,s.item,m.row,progress,direct===true,
          {scope:s.scope,started:s.started,marker:m.hash,launched:s.launched===true});}catch(_){}
        storePending(s);
      }
    }
    function bindHandler(entry,s,marker){
      var t=entry&&entry.timeline;
      if(!t||typeof t.handler!=='function'||!marker)return;
      var handler=t.handler;
      if(!s.nativeFilm&&(t.updated||t.time>0||t.percent>0))resumeMarkers.set(t,{session:s,marker:marker,updated:t.updated||0});
      t.handler=function(p,time,duration){
        var progress=active===s&&s.scope===historyProfile(L)&&s.until>now()?validUpdate(s,marker,{percent:p,time:time,duration:duration}):null;
        if(s.scope!==historyProfile(L))return;
        if(!s.scope)return handler.apply(this,arguments);
        if(active!==s)return;
        if(!progress&&s.until>now())return;
        var result;
        handlerDepth++;
        try{result=progress&&progress.ended?handler.call(this,100,marker.time,marker.duration):handler.apply(this,arguments);}finally{handlerDepth--;}
        if(progress)confirm(s,marker,progress,false);
        return result;
      };
    }
    function begin(item,card,files,asMovie,ambiguous){
      var digest=itemData(item),markers=[],seen=new Set();
      if(!digest)return function(){};
      // Keep trackers only in memory. A restored session uses the hash.
      if(item.magnet&&infoHash(item.magnet)===digest.hash)
        Object.defineProperty(digest,'magnet',{value:item.magnet,enumerable:false});
      var bound=[];
      (files||[]).slice(0,31).forEach(function(entry){
        var mark=makeMarker(entry,ambiguous&&asMovie?null:markerRow(entry.id,entry.season,entry.episode,ambiguous&&!asMovie));
        if(!mark||seen.has(mark.hash))return;
        seen.add(mark.hash);markers.push(mark);bound.push([entry,mark]);
      });
      if(!markers.length)return function(){};
      if(active)stop(active);
      var started=now();
      var s=active={item:digest,card:cardData(card),entries:markers,current:markers[0].hash,
        nativeFilm:asMovie===true,bookmarked:false,started:started,until:started+maxAge,launched:false,scope:historyProfile(L)};
      bound.forEach(function(a){bindHandler(a[0],s,a[1]);});
      return function(){stop(s);};
    }
    function doesMatch(s,data){
      return !!(data&&data.torrent_hash&&s.item.hash===String(data.torrent_hash).toLowerCase()&&
        data.card&&identity(data.card)===identity(s.card)&&data.timeline&&s.entries.some(function(m){return m.hash===data.timeline.hash;}));
    }
    // Augment ONLY a confirmed, scoped playback event before the upstream update so
    // native storage, premium timeline sync and the non-premium 90% gate still own the write.
    if(typeof originalUpdate==='function')try{
      L.Timeline.update=function(p){
        var s=active, m=s&&s.launched&&s.scope===historyProfile(L)&&s.until>now()&&p&&s.entries.find(function(x){return x.hash===p.hash;});
        var progress=m&&validUpdate(s,m,p), change=p;
        if(m&&!progress&&!p.received&&Number(p.percent)===100&&Number(p.time)===0&&Number(p.duration)===0)return;
        if(progress){
          var meta=linked(s,m);
          if(meta&&p.card&&p.card!==meta.card)progress=null;
          else{
            if(meta)change=Object.assign({},p,meta);
            if(progress.ended)change=Object.assign({},change,{time:m.time,duration:m.duration});
          }
        }
        var result=originalUpdate.apply(this,[change].concat(Array.prototype.slice.call(arguments,1)));
        if(progress)confirm(s,m,progress,handlerDepth===0);
        return result;
      };
    }catch(_){}
    revive();
    // Android reads the same timeline object again immediately before opening
    // ViMu. Only supply a fallback for that exact object, never for a raw hash.
    var originalView=L.Timeline&&L.Timeline.view;
    if(typeof originalView==='function')try{
      L.Timeline.view=function(hash,meta){
        var t=originalView.apply(this,arguments), x=meta&&resumeMarkers.get(meta);
        if(!x||!t||x.session!==active||active.scope!==historyProfile(L)||active.until<=now()||
           x.marker.hash!==hash||active.launched||(x.updated?x.updated<=Number(t.updated||0):t.updated||t.time||t.percent))return t;
        return Object.assign({},t,{time:x.marker.time,duration:x.marker.duration,percent:x.marker.percent});
      };
    }catch(_){}
    // Reload destroys Android's in-memory timeCallback map. Recover only an
    // exact, once-only callback for a persisted, still-live Lab session.
    var android=L.Android, originalCall=android&&android.timeCall;
    if(typeof originalCall==='function'&&typeof originalUpdate==='function')try{
      android.timeCall=function(p){
        var s=active, m=s&&s.launched&&s.until>now()&&p&&
          s.entries.find(function(x){return x.hash===p.hash&&!x.returned;});
        if(m){
          m.returned=true;
          storePending(s);
        }
        var result=originalCall.apply(this,arguments);
        if(m&&s.restored&&active===s&&s.scope===historyProfile(L)&&validUpdate(s,m,p)){
          // A newer manual reset or synced position wins over a delayed callback.
          var row=m.row;
          var current=row&&m.hash===s.item.hash+':'+row.file.id?
            playbackProgress(L,s.item,row.file,s.card,row.season,row.episode,row.ambiguous):
            originalView&&originalView.call(L.Timeline,m.hash);
          if(!current||!(current.updated>s.started))
            L.Timeline.update({hash:m.hash,percent:p.percent,time:p.time,duration:p.duration,profile:m.profile});
        }
        return result;
      };
    }catch(_){}
    if(L.Listener&&typeof L.Listener.follow==='function')L.Listener.follow('torrent_file',function(e){
      if(!e||!moviePending)return;
      if(e.type==='list_close'){moviePending=null;return;}
      // Lampa imports server times while constructing the native movie list.
      // Keep local progress (including a dated reset) for this Lab request.
      if(e.type==='list_open'&&moviePending.until>now()&&e.params&&Array.isArray(e.params.viewed)&&
         Array.isArray(e.items)&&identity(e.params.movie)===identity(moviePending.card)&&
         L.Torserver&&typeof L.Torserver.parse==='function'&&L.Timeline&&L.Timeline.view){
        var byId=new Map();
        e.items.forEach(function(f){if(f)byId.set(Number(f.id),f);});
        e.params.viewed=e.params.viewed.map(function(v){
          if(!v||v.hash!==moviePending.item.hash||!(v.timecode>0))return v;
          var f=byId.get(Number(v.file_index));
          if(!f)return v;
          try{
            var info=L.Torserver.parse({movie:e.params.movie,files:e.items,filename:f.path_human,path:f.path,
              is_file:/[.](vob|m2ts)$/i.test(f.path)});
            var meta=info.by_title&&!info.serial&&L.Timeline.link?L.Timeline.link(e.params.movie):null;
            var t=L.Timeline.view(info.hash,meta);
            if(t&&(t.updated>0||t.time>0||t.percent>0))return Object.assign({},v,{timecode:0});
          }catch(_){}
          return v;
        });
      }
      if(e.type!=='render'||now()>moviePending.until)return;
      var entry=e.element,card=e.params&&e.params.movie;
      var m=makeMarker(entry,null);
      if(!m||!card||identity(card)!==identity(moviePending.card)||
        String(entry.torrent_hash||'').toLowerCase()!==moviePending.item.hash)return;
      var id=integer(entry.id,0);
      if(id===null)return;
      var bucket=moviePending.hashes[m.hash]||(moviePending.hashes[m.hash]=new Set());
      bucket.add(id);
    });
    if(L.Player&&L.Player.listener&&typeof L.Player.listener.follow==='function'){
      L.Player.listener.follow('create',function(e){
        var data=e&&e.data;
        if(moviePending&&moviePending.until>now()&&data&&data.card&&
          identity(data.card)===identity(moviePending.card)&&
          String(data.torrent_hash||'').toLowerCase()===moviePending.item.hash&&
          data.timeline&&moviePending.hashes[data.timeline.hash]){
          markMovie(L,data,moviePending.studio);
          var bucket=moviePending.hashes[data.timeline.hash];
          // Stock may use one Timeline hash for multiple files. Exact id is safe
          // only when the chosen file is unambiguous in its own rendered list.
          begin(moviePending.item,moviePending.card,[data],true,bucket.size!==1);
        }else if(active&&!doesMatch(active,data))stop(active);
        moviePending=null;
      });
      function launched(event){
        var data=event&&event.data||event;
        if(active&&active.scope===historyProfile(L)&&doesMatch(active,data)){
          active.launched=true;active.current=data.timeline.hash;storePending(active);
        }
      }
      L.Player.listener.follow('external',launched);
      L.Player.listener.follow('start',launched);
    }
    return {
      startSeries:function(queue,item,card,ambiguous){
        moviePending=null;
        return begin(item,card,queue,false,ambiguous===true);
      },
      expectMovie:function(item,card,studio){
        if(active)stop(active);
        var digest=itemData(item);
        if(!digest||!card)return function(){};
        var expected=moviePending={item:digest,card:card,studio:studio,until:now()+10*60000,hashes:Object.create(null)};
        return function(){if(moviePending===expected)moviePending=null;};
      }
    };
  }
  function watchedFromTimeline(value){
    var pct=Number(value&&value.percent);
    return Number.isFinite(pct)&&pct>=90&&pct<=100;
  }
  // torrserver
  async function serverReady(signal){
    try{return Array.isArray(await json('/torrents',{action:'list'},1900,signal));}
    catch(_){return false;}
  }

  function failedBuffer(code, state){
    var error=new Error(code==='server'?'Локальный TorrServer недоступен':
      code==='peers'?'Буфер остановился: от пиров не поступают нужные данные':
      code==='limit'?'Буфер ещё растёт, но закончилось время ожидания':
      code==='limit-idle'?'Время ожидания закончилось, свежего прироста пока нет':
      'TorrServer отвечает, но не вернул свежую статистику буфера');
    error.code=code;error.buffer=state||null;
    return error;
  }
  function restorePlaybackFocus(L,screen,closedPlayer) {
    var ctl=L.Controller;
    if(!ctl||typeof ctl.toggle!=='function'||typeof ctl.enabled!=='function')return false;
    if(screen&&(screen.dead||typeof screen.isActive!=='function'||!screen.isActive()))return false;
    if(L.Select&&typeof L.Select.opened==='function'&&L.Select.opened())return false;
    var name=(ctl.enabled()||{}).name;
    if(['content','select','loading','player'].indexOf(name)===-1)return false;
    if(name==='player'&&!closedPlayer)return false;
    ctl.toggle('content');
    return true;
  }
  function watchPlaybackReturn(L,screen,reopen) {
    var d=root.document, hidden=false, listener=L.Player&&L.Player.listener;
    var timeout=null, closed=false, pending=null;
    function clear(){
      if(timeout!==null)clearTimeout(timeout);
      if(pending!==null)clearTimeout(pending);
      if(d&&d.removeEventListener)d.removeEventListener('visibilitychange',onVisibility);
      if(listener&&listener.remove)listener.remove('close',after);
    }
    function after(){
      if(closed)return;
      closed=true;clear();
      pending=setTimeout(function(){if(restorePlaybackFocus(L,screen,true)&&reopen)reopen();},180);
    }
    function onVisibility(){
      if(d.hidden)hidden=true;
      else if(hidden)after();
    }
    if(d&&d.addEventListener)d.addEventListener('visibilitychange',onVisibility);
    // Destroy also fires when the player advances the playlist; close is a real Back.
    if(listener&&listener.follow)listener.follow('close',after);
    if(L.Player&&typeof L.Player.callback==='function')L.Player.callback(after);
    if((d&&d.addEventListener)||(listener&&listener.follow)){
      timeout=setTimeout(clear,6*60*60*1000);
      if(timeout&&typeof timeout.unref==='function')timeout.unref();
    }
    return function(){closed=true;clear();};
  }
  function focusNewCard(L,body,area,button) {
    var ctl=L.Controller, node=body&&body[0];
    if(!node||!node.isConnected||!ctl||typeof ctl.enabled!=='function')return false;
    var mode=ctl.enabled().name;
    if(mode!=='content'&&mode!=='full_start')return false;
    var active=L.Activity&&typeof L.Activity.active==='function'?L.Activity.active():null;
    var render=active&&active.activity&&active.activity.render&&active.activity.render();
    var top=render&&(render[0]||render);
    if(top&&top!==node&&(!top.contains||!top.contains(node))&&(!node.contains||!node.contains(top)))return false;
    var current=body.find('.selector.focus').filter(function(){return this.offsetParent!==null;});
    if(current.length||typeof ctl.collectionFocus!=='function')return false;
    var visible=function(){return this.offsetParent!==null;};
    var target=area.find('.button--play.selector').filter(visible).first();
    if(!target.length)target=area.find('.selector').filter(visible).first();
    if(!target.length)return false;
    if(mode==='full_start'&&typeof ctl.toggle==='function')ctl.toggle('full_start');
    current=body.find('.selector.focus').filter(visible);
    if(current.length)return true;
    ctl.collectionFocus(target[0],node,true);
    return true;
  }
  function videoFiles(details) {
    return (details&&Array.isArray(details.file_stats)?details.file_stats:[]).filter(function(f) {
      if(!f||typeof f!=='object'||!Number.isSafeInteger(Number(f.id)))return false;
      var p=String(f.path || f.name || '').replace(/\\/g,'/');
      return Number(f.id)>0 && !samplePattern.test(p.split('/').pop()) && finite(f.length)>=cap &&
        /\.(mkv|mp4|m4v|webm|mov|avi|ts|m2ts|mpg|mpeg)$/i.test(p);
    }).sort(function(a,b){return Number(b.length)-Number(a.length);});
  }
  async function findVideos(item, signal, extended) {
    var details;
    try {details=await json('/torrents',{action:'get',hash:item.hash},2800,signal);} catch (_) {}
    if (!details || !videoFiles(details).length) {
      if(signal&&signal.aborted)throw new Error('Запуск отменён');
      // Keep metadata discovery alive on Retry instead of re-adding the same active torrent.
      if(!details||Number(details.stat)!==1||String(details.hash||'').toLowerCase()!==item.hash)
        await json('/torrents',{action:'add',link:item.magnet,save_to_db:false},5000,signal);
      var deadline=Date.now()+(extended?45000:20000);
      do {
        try {
          details=await json('/torrents',{action:'get',hash:item.hash},2500,signal);
          if(details&&Array.isArray(details.file_stats)&&details.file_stats.length)break;
        } catch (_) {}
        await wait(700,signal);
      } while(Date.now()<deadline && !(signal && signal.aborted));
    }
    if(signal&&signal.aborted)throw new Error('Запуск отменён');
    var files=videoFiles(details||{});
    if(!files.length){
      var empty=!!(details&&Array.isArray(details.file_stats)&&details.file_stats.length);
      var problem=new Error(empty?'В списке нет поддерживаемых видеофайлов':'Истекло время ожидания списка файлов от пиров');
      problem.metadata=!empty;problem.noVideo=empty;throw problem;
    }
    return files;
  }
  function configuredTorrServer(S){
    if(!S||typeof S.get!=='function')return {raw:'',key:'torrserver_url'};
    var one=S.get('torrserver_url'), two=S.get('torrserver_url_two');
    var prefer=typeof S.field==='function'?S.field('torrserver_use_link'):S.get('torrserver_use_link');
    return {raw:String((prefer==='two'?two||one:one||two)||'').trim(),key:prefer==='two'?'torrserver_url_two':'torrserver_url'};
  }
  function playbackBase(requireConfigured) {
    var L=root.Lampa, raw=configuredTorrServer(L&&L.Storage).raw;
    if(!/^(?:https?:\/\/)?(?:127\.0\.0\.1|localhost|\[::1\]):8090\/?$/i.test(raw))return requireConfigured?'':local;
    return (/^https?:\/\//i.test(raw)?raw:'http://'+raw).replace(/\/$/,'');
  }
  function parserConfigured(L){
    var S=L&&L.Storage;
    if(!L||!L.Parser||typeof L.Parser.get!=='function'||!S||typeof S.get!=='function')return false;
    function field(k){return typeof S.field==='function'?S.field(k):S.get(k);}
    function valid(k){
      var v=String(field(k)||'').trim();
      return /^(?:https?:\/\/)?(?:[a-z0-9][a-z0-9.-]*|\[[0-9a-f:]+\])(?::\d{1,5})?(?:\/[^\s]*)?$/i.test(v);
    }
    var type=field('parser_torrent_type')||'jackett', which=field('parser_use_link')||'one';
    if(type!=='jackett'&&type!=='prowlarr')return false;
    if(which==='two')return valid(type+'_url_two');
    if(which==='one')return valid(type+'_url');
    return valid(type+'_url')||valid(type+'_url_two');
  }
  async function preparePortable(L,health){
    var S=L&&L.Storage, selected=configuredTorrServer(S);
    if(playbackBase(true))return 'ready';
    // Older builds without a writable Storage are handled by their existing settings UI.
    if(!S||typeof S.set!=='function')return 'ready';
    if(selected.raw)return 'custom';
    if(!await (health||serverReady)())return 'missing';
    // Never overwrite a value that was entered while the health check was in flight.
    var current=configuredTorrServer(S);
    if(current.raw)return playbackBase(true)?'ready':'custom';
    try{S.set(current.key,local);}
    catch(_){return 'manual';}
    return playbackBase(true)?'ready':'manual';
  }
  function stream(item,f) {
    var filename=String(f.path||f.name||'video.mkv').split(/[\\/]/).pop()||'video.mkv';
    // Match Lampa's own media URL, preserving the filename extension for ViMu.
    // The full magnet makes TorrServer recover the torrent if ads outlast the session.
    return playbackBase()+'/stream/'+encodeURIComponent(filename)+'?link='+
      encodeURIComponent(encodeURIComponent(item.magnet))+'&index='+Number(f.id)+'&play';
  }

  async function preloadEpisode(item,file,L,signal,options) {
    options=options||{};
    var route=stream(item,file).split(playbackBase())[1].replace(/&play$/,'');
    var started=Date.now(), lastValid=started, lastProgress=started, stats=null, samples=[];
    var first=!options.continueExisting, errors=0, limit=options.limit||120000;
    while(Date.now()-started<limit&&Date.now()-lastProgress<30000){
      var fresh=null;
      try{
        fresh=await json(route+(first?'&preload':'')+'&stat',null,2600,signal);
        first=false;errors=0;
      }catch(e){
        if(signal.aborted)throw e;
        if(++errors>=3&&!await serverReady(signal))throw failedBuffer('server');
      }
      if(signal.aborted)throw new Error('Предзагрузка отменена');
      var time=Date.now(), target=Number(fresh&&fresh.preload_size);
      var bytes=Number(fresh&&fresh.preloaded_bytes==null?0:fresh&&fresh.preloaded_bytes);
      if(fresh&&Number.isFinite(target)&&target>0&&Number.isFinite(bytes)&&bytes>=0){
        lastValid=time;
        if(!stats||stats.target!==target||bytes<stats.bytes){lastProgress=time;samples=[];}
        else if(bytes>stats.bytes)lastProgress=time;
        if(!samples.length||time>samples[samples.length-1].time)samples.push({time:time,bytes:bytes});
        if(samples.length>5)samples.shift();
        var pct=Math.min(100,100*bytes/target), eta=0, bps=0;
        if(samples.length>=3){
          var a=samples[0], b=samples[samples.length-1], seconds=(b.time-a.time)/1000;
          if(seconds>=1&&b.bytes>a.bytes){
            bps=(b.bytes-a.bytes)/seconds;
            eta=Math.ceil(Math.max(0,target*.95-bytes)/bps);
          }
        }
        stats={bytes:bytes,target:target,pct:pct,eta:eta,measured:samples.length};
        var msg=bps?(bps*8/1e6).toFixed(1)+' Мбит/с':'Ждём данные от пиров';
        if(eta>0&&eta<=900)msg+=' · ≈ '+(eta<60?eta+' с':Math.ceil(eta/60)+' мин');
        L.Loading.setProgress(pct,msg);
        if(pct>=95)return;
      }else if(!stats&&fresh){
        L.Loading.setProgress(0,'Ждём статистику TorrServer');
      }
      await wait(850,signal);
    }
    if(signal.aborted)throw new Error('Предзагрузка отменена');
    if(!await serverReady(signal))throw failedBuffer('server');
    if(signal.aborted)throw new Error('Предзагрузка отменена');
    var end=Date.now();
    if(!stats||end-lastValid>6000)throw failedBuffer('stats',stats);
    if(end-lastProgress>=30000)throw failedBuffer('peers',stats);
    if(stats.eta>0&&end-lastProgress<=6000)throw failedBuffer('limit',stats);
    throw failedBuffer('limit-idle',stats);
  }
  function wait(ms,signal) {
    return new Promise(function(resolve,reject){
      function finish(f){clearTimeout(timer);if(signal)signal.removeEventListener('abort',cancel);f();}
      function cancel(){finish(function(){reject(new Error('Наблюдение отменено'));});}
      var timer=setTimeout(function(){finish(resolve);},ms);
      if(signal){if(signal.aborted)cancel();else signal.addEventListener('abort',cancel,{once:true});}
    });
  }
  function snapshot(rows, targets) {
    if(!Array.isArray(rows))throw new Error('TorrServer не вернул статистику');
    var map=Object.create(null), duplicate=Object.create(null);
    rows.forEach(function(r){
      if(!r||typeof r.hash!=='string')return;
      var h=r.hash.toLowerCase();
      if(!targets[h])return;
      if(map[h]||duplicate[h]){delete map[h];duplicate[h]=true;return;}
      var state=Number(r.stat), bytes=r.bytes_read_useful_data, stamps=r.timestamp;
      // MatriX.150 omits counters equal to 0; absent useful bytes are never
      // substituted with total bytes or cache size. A later positive count is
      // required to establish a result.
      if(bytes===undefined)bytes=0;
      if([2,3].indexOf(state)<0||!Number.isSafeInteger(bytes)||bytes<0||
        !Number.isSafeInteger(stamps)||stamps<=0)return;
      map[h]={bytes:bytes,stamp:stamps,peers:finite(r.active_peers)};
    });
    return map;
  }
  function summarize(samples,hash,at) {
    var totals=[], peers=0, stalled=0, bytes=0, elapsed=0, prev=null, stamp=null;
    for(var i=0;i<samples.length;i++){
      var row=samples[i].rows[hash];
      if(!row||stamp!==null&&row.stamp!==stamp)return null;
      stamp=row.stamp;peers=Math.max(peers,row.peers);
      if(prev){
        var dt=(samples[i].ms-prev.ms)/1000, delta=row.bytes-prev.bytes;
        if(!Number.isFinite(dt)||dt<0.7||dt>3.5||delta<0||delta>2147483648*dt)return null;
        totals.push(delta*8/dt/1000000);elapsed+=dt;bytes+=delta;
        if(delta===0)stalled++;
      }
      prev={ms:samples[i].ms,bytes:row.bytes};
    }
    if(totals.length<3||elapsed<3||!bytes)return null;
    return {at:at,mbps:bytes*8/elapsed/1000000,seconds:elapsed,bytes:bytes,
      lowMbps:Math.min.apply(null,totals),stalled:stalled,intervals:totals.length,peers:peers};
  }
  async function observe(items, signal, testClock) {
    if(observing)throw new Error('Уже читаю статистику');
    if(signal&&signal.aborted)throw new Error('Наблюдение отменено');
    var targets=Object.create(null), ids=[];
    items.slice(0,300).forEach(function(item){
      var h=String(item&&item.hash||'').toLowerCase();
      if(/^[a-f0-9]{40}$/.test(h)&&!targets[h]){targets[h]=true;ids.push(h);}
    });
    var out=Object.create(null);
    if(!ids.length)return out;
    observing=true;
    try {
      var clock=testClock||{
        now:function(){return typeof performance!=='undefined'&&performance.now?performance.now():Date.now();},
        wait:wait
      };
      var samples=[];
      for(var i=0;i<5;i++){
        if(i)await clock.wait(1000,signal);
        if(signal&&signal.aborted)throw new Error('Наблюдение отменено');
        // On this path the only request is the read-only list API.
        var raw=await json('/torrents',{action:'list'},1900,signal);
        if(signal&&signal.aborted)throw new Error('Наблюдение отменено');
        var rows=snapshot(raw,targets);
        samples.push({ms:clock.now(),rows:rows});
        if(i===0&&!Object.keys(rows).length)return out;
      }
      ids.forEach(function(h){var m=summarize(samples,h,Date.now());if(m)out[h]=m;});
      return out;
    } catch(e) {
      if(signal&&signal.aborted)throw new Error('Наблюдение отменено');
      throw e;
    } finally {observing=false;}
  }
  function nativeTorrent(L,item,movie,releaseLock) {
    if(!L.Torrent||typeof L.Torrent.start!=='function')throw new Error('В этой версии Lampa нет штатного торрент-окна');
    if(!playbackBase(true))throw new Error('В Lampa должен быть выбран TorrServer на этом телевизоре');
    if(infoHash(item.magnet)!==item.hash)throw new Error('Некорректная magnet-ссылка');
    var card=Object.assign({},movie||{}), listener=L.Listener, selected=null, timer=null, stopped=false, opened=false;
    function cleanup(){
      stopped=true;clearTimeout(timer);if(releaseLock)releaseLock();
      if(listener&&listener.remove)listener.remove('torrent_file',nativeFile);
    }
    function nativeFile(e){
      if(stopped||!e)return;
      if(e.type==='list_close'&&opened){cleanup();return;}
      if(!e.params||e.params.movie!==card)return;
      if(e.type==='list_open'){
        opened=true;
        var files=videoFiles({file_stats:e.items});
        if(files.length===1)selected=files[0].id;
        else cleanup(); // An ambiguous film remains in the stock file chooser.
      }
      if(e.type==='render'&&selected!==null&&e.element&&e.element.id===selected&&e.item&&typeof e.item.trigger==='function'){
        var row=e.item;
        setTimeout(function(){
          if(stopped)return;
          if(row[0]&&row[0].isConnected===false){cleanup();return;}
          cleanup();row.trigger('hover:enter');
        },0);
      }
    }
    if(listener&&typeof listener.follow==='function'&&typeof listener.remove==='function'){
      listener.follow('torrent_file',nativeFile);timer=setTimeout(cleanup,18000);
      if(timer&&typeof timer.unref==='function')timer.unref();
    }
    try{
      L.Torrent.start({title:item.title,Title:item.title,MagnetUri:item.magnet,Link:item.magnet,
        InfoHash:item.hash,Seeders:item.seeds,poster:card.img||''},card);
    }catch(e){cleanup();throw e;}
  }
  // presentation
  // Display only fields that are present. Full tracker names stay available on Right.
  function shownStudios(o,selected){
    if(o.audioState==='other'||o.audioState==='unknown')return [o.audioLanguages&&o.audioLanguages.length?o.audioLanguages.join(' + ').toUpperCase():'Язык не указан'];
    var names=o.studios||voiceStudios(o.title);
    return names.indexOf(selected)<0?names:[selected];
  }
  function releaseSummary(o,selected) {
    var text=String(o.title||''), seasons=o.seasons||[], parts=[], meta=[];
    var episode=text.match(/(?:^|\W)S\d{1,3}[ ._-]*E(\d{1,4})(?!\d)/i);
    var pack=text.match(/(?:^|[\s\[(,])(\d{1,3}(?:[-–]\d{1,3})?)\s*(?:серии|серий|эпизодов)?\s*из\s*(\d{1,3})(?:\D|$)/i);
    var studios=shownStudios(o,selected).map(function(v){return v.split(' (')[0];});
    if(!studios.length)studios=text.match(/Дубляж|Дублированный|Многоголос(?:ый|ая)|Двухголос(?:ый|ая)/gi)||[];
    if(seasons.length===1)parts.push(seasonName(seasons[0]));
    else if(seasons.length>1)parts.push('Сезоны '+(seasons.length>3&&seasons[seasons.length-1]-seasons[0]+1===seasons.length?
      seasons[0]+'–'+seasons[seasons.length-1]:seasons.join(', ')));
    if(pack)parts.push(pack[1]+' из '+pack[2]);
    else if(episode){
      var end=text.slice(episode.index+episode[0].length).match(/^\s*[-–]\s*(?:S\d{1,3})?E?(\d{1,4})(?!\d|p|i)/i);
      parts.push(end&&Number(end[1])>Number(episode[1])?'Серии '+Number(episode[1])+'–'+Number(end[1]):Number(episode[1])+' серия');
    }
    if(!parts.length){
      var name=text.split(/\s+\/\s+|\s*\[|\s+\((?:19|20)\d{2}\)|\s+(?:2160p?|1080p?|720p?|WEB[- .]?DL|BDRip|Blu-ray|HDR|HEVC|4K|RUS)\b/i)[0].trim();
      if(name)parts.push(name.slice(0,66));
      if(o.releaseYear&&name.indexOf(String(o.releaseYear))<0)parts.push(o.releaseYear);
    }
    if(o.quality&&!parts.length)parts.push(o.quality);
    else if(o.quality)meta.push(o.quality);
    if(o.range)meta.push(o.range);
    if(o.codec)meta.push(o.codec);
    if(o.upscale)meta.push('Апскейл');
    if(o.low)meta.push('Экранная копия');
    var marks=Array.from(new Set(studios.map(function(a){return /дубл/i.test(a)?'Дубляж':a;}))).slice(0,3);
    var coverage=seasons.length||pack||episode?parts.join(' · '):'';
    if(marks.length)parts.push(marks.join(' / '));
    if(/полухардсаб|хардсаб|\bhardsubs?\b/i.test(text))meta.push('Вшитые субтитры');
    if(!parts.length)parts.push(text.slice(0,90)||'Без названия');
    if(o.audioState==='ru')meta.push('RU');
    return {voice:marks.join(' / '),coverage:coverage,heading:parts.join('  ·  '),info:meta.join('  ·  '),source:(o.sources||[]).join(', ')};
  }
  function seedText(n){
    if(n===0)return '0';
    if(n==null||!Number.isFinite(n))return '—';
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
  }
  function rowDetails(r) {
    var o=r.release||r.resumeRelease;
    if(!o)return '';
    var reasons=[(o.sources||[]).join(', '),o.audioState==='ru'?(o.audioConfidence>=3?'Русский звук по данным дорожек':'Русский звук по описанию'):'',
      resolutionNote(o),o.fileProblem?'При последней попытке не получен список файлов':'',
      o.seedKnown===false?'Источник не указал сиды':o.seeds===0?'По данным источника нет сидов':'',r.measurement?'Последний замер '+r.measurement.mbps.toFixed(1)+' Мбит/с':''];
    if(o.audioState!=='ru')reasons.unshift('Звук · '+shownStudios(o)[0]);
    else if(o.studios&&o.studios.length)reasons.unshift('Озвучка · '+o.studios.join(' / '));
    return String(o.title||'').replace(/\bS(\d{1,3})[ ._-]*E(\d{1,4})(?!\d)(?:[-–]E?(\d{1,4})(?!\d|p|i))?/gi,function(_,s,e,end){
      return end?seasonName(Number(s))+' · Серии '+Number(e)+'–'+Number(end):episodeLabel(Number(s),Number(e));
    })+'\n\n'+reasons.filter(Boolean).join('   ·   ');
  }
  function labIcon(name){
    var paths={
      retry:'M3 4v6h6M3 10a9 9 0 1 1 1 7',
      play:'M8 5L19 12 8 19Z',
      back:'M19 12H5M12 5l-7 7 7 7',
      info:'M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18M12 11v5m0-9v.5',
      more:'M3 7h6m4 0h8M3 17h10m4 0h4M9 4v6m8 4v6',
      arrow:'M9 6l6 6-6 6',down:'M6 9l6 6 6-6',
      season:'M3 8h18v13H3zM6 4h12',
      quality:'M3 4h18v14H3zM9 21h6',
      sound:'M3 10v4m4-8v12m5-15v18m5-14v10m4-7v4'
    };
    return '<svg class="lab-icon" viewBox="0 0 24 24" fill="'+(name==='play'?'currentColor':'none')+'" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(paths[name]||paths.info)+'"/></svg>';
  }
  // screen
  function registerScreen(L) {
    if(!L.Component||!L.Component.add||!L.Activity||!L.Activity.push)return false;
    L.Component.add('torrent_lab_tv_list',function(params){
      var ctl=L.Controller, $=root.$, Screen=params.labScreen;
      if(!Screen){
        // Core can restore the activity label after Android killed its JS process.
        // Old release lists are never restored from storage or played automatically.
        Screen={title:'Поиск закрыт',rows:[{key:'to-home',t:'В каталог',f:function(){
          if(typeof L.Activity.replace==='function')L.Activity.replace({component:'main',title:'Главная',page:1,url:''},true);
          else L.Activity.backward();
        }}],meta:{rule:'Открой карточку, чтобы заново найти раздачи.'}};
      }
      var frame=$('<div class="torrent-lab-tv-full"></div>');
      var stride=4.30, viewWidth=0, viewHeight=0, returnIndex=0, currentMeta={}, releaseCount=0, extraRows=0;
      var shell=$('<div class="lab-shell"></div>'),header=$('<div class="lab-head" role="heading" aria-level="1"></div>');
      var reason=$('<div class="lab-reason" role="status"></div>');
      var tools=$('<div class="lab-tools" role="toolbar" aria-label="Фильтры"></div>');
      var caption=$('<div class="lab-caption"><span></span><span>Размер</span><span>Сиды</span></div>');
      var viewport=$('<div class="lab-viewport"></div>'), content=$('<div class="lab-items" role="group" aria-label="Результаты"></div>');
      var foot=$('<div class="lab-foot"></div>'),position=$('<span class="lab-position"></span>');
      var action=$('<span><b>OK</b><span></span></span>'),actionText=action.children().last()[0],info=$('<span><b>→</b>Подробнее</span>');
      var status=$('<span class="lab-status" role="status"></span>');
      var detail=$('<div class="lab-detail" role="dialog" aria-modal="true" aria-label="Сведения о раздаче" hidden></div>');
      var description=$('<div class="lab-description" tabindex="-1"></div>');
      var facts=$('<div class="lab-facts"></div>');
      var sheet=$('<div class="lab-sheet"></div>').append('<strong>О раздаче</strong>',facts,description);
      var detailKeys=$('<div class="lab-hint"><span>↑ ↓ &nbsp; Прокрутка &nbsp; · &nbsp; </span><b>OK</b> или <b>Назад</b> Закрыть</div>');
      detail.append(sheet).on('click',function(){displayDetails(null);});
      foot.append($('<div class="lab-actions"></div>').append(action,info,'<span><b>Назад</b>К карточке</span>'),detailKeys,status,position);
      var economy=false;
      try{economy=L.Storage&&/^(true|1)$/.test(String(L.Storage.get('labtv_light',false)));}catch(_){}
      var preview=$('<div class="lab-preview" role="region" aria-label="Выбранная раздача"></div>');
      var cover=$('<div class="lab-cover" aria-hidden="true"></div>');
      var previewSource=$('<div class="lab-preview-source"></div>'), previewName=$('<strong class="lab-preview-name"></strong>');
      var dataGrid=$('<div class="lab-data"></div>'), previewFields=[];
      ['Видео','Серии','Звук','Субтитры'].forEach(function(key){
        var field=$('<div><span></span><strong></strong></div>');
        field.children().first().text(key);previewFields.push(field[0]);dataGrid.append(field);
      });
      var summaryPanel=$('<div class="lab-summary"></div>').append(previewSource,previewName,dataGrid);
      preview.append(cover,summaryPanel,detail);
      var results=$('<div class="lab-results"></div>').append(caption,viewport.append(content));
      var panes=$('<div class="lab-panes"></div>').append(results,preview);
      shell.append(header,reason,tools);
      frame.append($('<style></style>').text(screenCSS),shell,panes,foot);
      frame.toggleClass('lab-light',!!economy);
      var artwork=Screen.artwork||{}, image=null;
      function loadArtwork(){
        if(economy||image||!releaseCount)return;
        cover[0].style.backgroundImage='url("data:image/svg+xml;charset=utf-8,'+encodeURIComponent(landscape)+'")';
        var src=artwork.backdrop||artwork.poster;
        if(!src)return;
        image=new root.Image();
        image.alt='';image.decoding='async';image.referrerPolicy='no-referrer';
        image.onload=function(){if(!disposed)cover.append(image);};
        image.onerror=function(){
          if(disposed)return;
          if(src!==artwork.poster&&artwork.poster){
            src=artwork.poster;image.src=src;
          }else image.onload=image.onerror=null;
        };
        image.src=src;
      }
      function setPreview(row,element){
        if(!releaseCount)return;
        var o=row&&(row.release||row.resumeRelease);
        if(!o)return;
        var summary=element&&element.summary||releaseSummary(o,row.studio);
        function languages(list){return (list||[]).join(' + ').toUpperCase()||'Не указаны';}
        function field(index,label,value){
          var node=previewFields[index], text=value||'Не указано';
          if(node.firstChild.textContent!==label)node.firstChild.textContent=label;
          if(node.lastChild.textContent!==text)node.lastChild.textContent=text;
        }
        var source=summary.source||'Источник неизвестен';
        var title=[o.resolutionLabel||o.resolution,o.range].filter(Boolean).join(' · ')||'Качество не указано';
        if(previewSource[0].textContent!==source)previewSource[0].textContent=source;
        if(previewName[0].textContent!==title)previewName[0].textContent=title;
        field(0,'Видео',[o.quality,o.codec].filter(Boolean).join(' · '));
        if(currentMeta.serial)field(1,'Серии',summary.coverage||'Нет данных');
        else field(1,'Озвучка',summary.voice||o.audio||'Нет данных');
        field(2,o.audioConfidence===3?'Звук по дорожкам':'Звук по описанию',languages(o.audioLanguages));
        field(3,'Субтитры',languages(o.subtitleLanguages));
      }
      var scrollFrame=null, collectionDirty=true, moved=false, painted=null, focusing=false, last=-1, lastTool=0, items=[], toolCount=0, disposed=false, started=false, lastTitle='', layoutTimer, pending=[], makeWindow=null, scrollListener, total=0;
      function keepVisible(row){
        if(!row||!row[0]||!viewport[0])return;
        var vp=viewport[0], a=vp.getBoundingClientRect(), b=row[0].getBoundingClientRect();
        if(!a.height)return;
        var pad=5;
        if(b.bottom>a.bottom-pad)vp.scrollTop+=b.bottom-a.bottom+pad;
        else if(b.top<a.top+pad)vp.scrollTop-=a.top+pad-b.top;
      }
      function layout(){
        if(disposed||!viewport[0]||!viewport[0].isConnected)return;
        viewWidth=root.innerWidth;viewHeight=root.innerHeight;
        if(scrollFrame!==null){root.cancelAnimationFrame(scrollFrame);scrollFrame=null;}
        var vp=viewport[0], top=vp.getBoundingClientRect().top;
        var height=Math.max(80,Math.floor(root.innerHeight-top-foot[0].getBoundingClientRect().height-4));
        viewport.css('height',height+'px');
        // Fit six complete positions even when Lampa reserves a different header height.
        var wide=viewWidth*3>viewHeight*4;
        var step=wide?Math.min(viewWidth*.016,Math.max(viewWidth*.012,height/(6*stride))):0;
        content[0].style.fontSize=step?step+'px':'';
        if(last>=toolCount&&makeWindow){
          makeWindow(last-toolCount);
          if(painted!==items[last])repaint(last);
          keepVisible(items[last]);
        }
      }
      function planLayout(){
        clearTimeout(layoutTimer);layoutTimer=setTimeout(layout,0);
      }
      root.addEventListener('resize',layout);
      function repaint(i) {
        if(!total){position.text('');action.hide();info.hide();return;}
        last=Math.max(0,Math.min(i,total-1));
        if(last<toolCount)lastTool=last;
        else returnIndex=last-toolCount;
        var active=items[last];
        if(painted!==active){
          if(painted)painted.removeClass('lab-current');
          painted=active;
          if(active)active.addClass('lab-current');
          var row=pending[last-toolCount], ready=row&&(row.release||row.resumeRelease);
          // Filters retain the last release in the side pane, also across new search results.
          setPreview(row||pending[returnIndex],row?active:items[toolCount+returnIndex]);
          var act=ready?(currentMeta.serial?'Серии':'Открыть'):'Выбрать';
          if(actionText.textContent!==act)actionText.textContent=act;
          action[0].style.display='';
          info[0].hidden=!ready;
          var number=last-toolCount+1-extraRows;
          position[0].textContent=row&&row.release?number+' / '+releaseCount:'';
          if(detailRow&&detailRow!==active)displayDetails(null);
        }
      }
      function focus(i) {
        if(!total||disposed)return;
        i=Math.max(0,Math.min(i,total-1));
        if(i>=toolCount&&makeWindow)makeWindow(i-toolCount);
        repaint(i);
        if(!items[last])return;
        // Lampa Navigator only accepts elements from its current collection.
        if(collectionDirty){ctl.collectionSet(frame);collectionDirty=false;}
        focusing=true;try{ctl.collectionFocus(items[last][0],frame);}finally{focusing=false;}
        if(last>=toolCount)keepVisible(items[last]);
      }
      var cancelBusy=null;
      Screen.showBusy=function(o,cancel){
        var layer=null, timer=setTimeout(function(){
          if(disposed||cancelBusy!==abort)return;
          layer=$('<div class="lab-busy" role="status" aria-live="polite"></div>');
          var card=$('<div class="lab-loading"></div>');
          var meta=[(o.sources||[]).join(', '),o.resolutionLabel,o.size].filter(Boolean).join('   ·   ');
          card.append($('<div class="lab-loading-source"></div>').text(meta),
            '<strong>Получаю список серий…</strong><div class="lab-track"></div>',
            '<div class="lab-hint"><b>Назад</b> Отменить</div>');
          layer.append(card).on('click',abort);frame.append(layer);
        },180);
        function finish(){
          if(cancelBusy!==abort)return;
          clearTimeout(timer);if(layer)layer.remove();
          cancelBusy=null;viewport.removeAttr('aria-busy');
        }
        function abort(){
          finish();cancel();
          if(!disposed&&started&&Screen.isActive()&&queuedDraw)displayDetails(null);
        }
        cancelBusy=abort;viewport.attr('aria-busy','true');
        return finish;
      };
      function setup(){
        ctl.add('content',{
          toggle:function(){if(disposed)return;if(queuedDraw&&!detailRow&&!cancelBusy){var next=queuedDraw;queuedDraw=null;draw.apply(null,next);}collectionDirty=true;focus(last);},
          up:function(){if(cancelBusy)return;if(detailRow){description[0].scrollTop-=90;return;}moved=true;if(last===toolCount&&toolCount)focus(lastTool);else if(last>toolCount||!toolCount)focus(last-1);},
          down:function(){if(cancelBusy)return;if(detailRow){description[0].scrollTop+=90;return;}moved=true;
            if(last<toolCount){if(total>toolCount)focus(toolCount+returnIndex);}
            else focus(last+1);
          },
          left:function(){if(cancelBusy)return;moved=true;if(detailRow)displayDetails(null);else if(last<toolCount)focus(Math.max(0,last-1));else if(toolCount)focus(lastTool);},
          right:function(){if(cancelBusy)return;
            moved=true;
            if(last<toolCount)focus(Math.min(toolCount-1,last+1));
            else if(items[last])displayDetails(detailRow?null:items[last],rowDetails(pending[last-toolCount]));
          },
          back:function(){
            if(cancelBusy){cancelBusy();return;}
            if(detailRow){displayDetails(null);return;}
            if(Screen.onLeave)Screen.onLeave();
            L.Activity.backward();
            if(Screen.returnFocus)Screen.returnFocus();
          }
        });
        ctl.toggle('content');
      }
      var detailRow=null;
      function displayDetails(row,fullTitle){
        if(row&&!fullTitle)return;
        detailRow=row;
        detail.prop('hidden',!row);
        frame.toggleClass('lab-expanded',!!row);
        if(row){
          var entry=pending[last-toolCount],o=entry&&(entry.release||entry.resumeRelease);
          facts.empty();
          if(o)[o.resolutionLabel,o.quality,o.codec,o.range,o.size,o.seedKnown!==false?'Сиды '+seedText(o.seeds):''].filter(Boolean).forEach(function(value){
            facts.append($('<span></span>').text(value));
          });
          description.text(fullTitle);description[0].scrollTop=0;
          detailKeys.children('span').toggle(description[0].scrollHeight>description[0].clientHeight+1);
        }
        else if(queuedDraw&&started&&Screen.isActive()){
          var next=queuedDraw;queuedDraw=null;draw.apply(null,next);focus(last);
        }
      }
      function draw(title,rows,meta) {
        if(disposed)return;
        meta=meta||{};
        if(meta.reset)moved=false;
        var reset=!!meta.reset||lastTitle!==title||(!moved&&meta.progressive);
        var oldScroll=viewport[0].scrollTop, oldHeight=content[0].offsetHeight;
        var oldStride=pending.length?oldHeight/(pending.length+.5/stride):0;
        var oldIndex=last>=toolCount?last-toolCount:returnIndex;
        var oldAnchor=Math.max(0,Math.floor(oldScroll/(oldStride||1)));
        function rowKey(r){return r&&(r.key||r.release&&r.release.hash);}
        var oldAnchorKey=rowKey(pending[oldAnchor]), oldRowKey=rowKey(pending[oldIndex]);
        var oldKey=items[last]&&items[last].attr('data-lab-key')||rowKey(pending[oldIndex]);
        lastTitle=title;
        Screen.rows=rows;Screen.meta=meta;Screen.title=title;
        header.text(meta.title||title.replace(/^Торрент Lab TV:\s*/,''));
        reason.text(meta.reason||'');
        currentMeta=meta;
        releaseCount=rows.filter(function(r){return r.release;}).length;
        frame.toggleClass('lab-single',!releaseCount);
        loadArtwork();
        extraRows=rows.some(function(r){return r.resumeRelease;})?1:0;
        var count=typeof meta.count==='number'?meta.count:releaseCount;
        caption.children().first().text(count?'Раздачи  ·  '+count:meta.reason?'Что можно сделать':'Действия');
        caption.toggleClass('lab-no-releases',!releaseCount);
        shell.toggleClass('lab-empty',!releaseCount&&!rows.some(function(r){return r.tool;}));
        status.text([meta.page,meta.filterText,count?(meta.audioText||'Русская озвучка'):meta.rule||''].filter(Boolean).join('   ·   '));
        displayDetails(null);
        content.empty();tools.empty();
        var top=rows.filter(function(r){return r.tool;});
        pending=rows.filter(function(r){return !r.tool;});
        toolCount=top.length;lastTool=Math.min(lastTool,Math.max(0,toolCount-1));
        items=[];
        total=toolCount+pending.length;
        function add(r,i){
          var label=$('<div class="selector lab-button" role="button"></div>');
          if(r.key||r.release)label.attr('data-lab-key',r.key||r.release.hash);
          if(r.tool){
            label.addClass('lab-tool').append(labIcon(r.key==='season'?'season':r.key==='quality'?'quality':r.key==='voice'?'sound':'more'),$('<span></span>').text(r.tool));
            if(!r.more)label.append(labIcon('down'));
            if(typeof r.selected==='boolean')label.toggleClass('lab-selected',r.selected).attr('aria-pressed',String(r.selected));
            tools.append(label);
          }else if(r.release){
            var o=r.release, m=r.measurement, summary=releaseSummary(o,r.studio);
            label.summary=summary;
            var left=$('<div class="lab-left"></div>');
            var desc=$('<div class="lab-meta"></div>');
            var tag=$('<div class="lab-tag"></div>').text(o.resolutionLabel||o.resolution||'—');
            if(o.ultra)tag.addClass('is-uhd');
            if(!o.resolution)tag.addClass('is-unknown').attr('aria-label','Разрешение не указано');
            var note=o.fileProblem?'Нет списка файлов':r.remembered?'Вы смотрели':r.opened?'Ранее открывали':'';
            if(note)desc.append($('<span class="lab-selected-mark"></span>').text(note+'   ·   '));
            var line=[m?m.mbps.toFixed(1)+' Мбит/с':'',summary.source,o.quality,o.range,o.upscale?'Апскейл':'',o.low?'Экранная копия':''];
            desc.append(document.createTextNode(line.filter(Boolean).join('  ·  ')));
            var name=summary.voice||summary.heading;
            if(summary.voice&&summary.coverage)name+='  ·  '+summary.coverage;
            left.append($('<div class="lab-title"></div>').attr('title',o.title).text(name),desc);
            var size=$('<div class="lab-stat lab-size"></div>').text(o.size||'—');
            var amount=seedText(o.seedKnown===false?null:o.seeds);
            var seeds=$('<div class="lab-stat lab-seeds"></div>').toggleClass('is-empty',!o.seeds).text(amount);
            label.addClass('lab-row').attr('aria-label',[o.title,summary.source,o.size,'Сиды '+amount].join(', ')).append(tag,left,size,seeds);
          }else{
            label.addClass('lab-bottom');
            if(r.key==='lab-continue'){
              label.addClass('lab-continue').append($('<span class="lab-play"></span>').append(labIcon('play')),$('<span></span>').text(r.t));
              if(r.resumeRelease)label.append($('<span class="lab-tag"></span>').text(r.resumeRelease.resolutionLabel||'—'),labIcon('arrow'));
              if(r.progress>0&&r.progress<90)label.append($('<span class="lab-line"></span>').css('width',r.progress+'%'));
            }else label.append(labIcon(r.key==='retry'?'retry':r.key==='state'?'info':'arrow'),$('<span></span>').text(r.t));
          }
          if(r.release||r.resumeRelease)label.on('hover:long',function(){if(cancelBusy)return;moved=true;repaint(i);displayDetails(detailRow?null:label,rowDetails(r));});
          if(!r.tool){
            var next=i+1;
            while(next<Math.min(total,i+pageSize+1)&&!items[next])next++;
            if(items[next])label.insertBefore(items[next]);else content.append(label);
          }
          if(!r.tool)label.css('top',((i-toolCount)*stride)+'em');
          label.on('hover:focus',function(){if(cancelBusy)return;if(!focusing)moved=true;if(detailRow&&detailRow!==label)displayDetails(null);if(focusing)return;repaint(i);if(i>=toolCount)keepVisible(label);});
          label.on('hover:enter',function(){if(cancelBusy)return;if(detailRow){displayDetails(null);return;}moved=true;repaint(i);if(r.f)r.f();});
          items[i]=label;
        }
        top.forEach(add);
        var from=-1, to=-1;
        content.css('height',(pending.length*stride+.5)+'em');
        makeWindow=function(index){
          // Four-row batches leave at least seven rows below a focused result on TV.
          var begin=Math.max(0,Math.min(Math.floor((index-5)/4)*4,pending.length-pageSize));
          var end=Math.min(begin+pageSize,pending.length);
          if(from===begin&&to===end)return;
          for(var j=from;j>=0&&j<to;j++){
            if(j<begin||j>=end){var k=j+toolCount;if(items[k]){items[k].remove();delete items[k];}}
          }
          for(var k=begin;k<end;k++)if(!items[k+toolCount])add(pending[k],k+toolCount);
          from=begin;to=end;collectionDirty=true;
        };
        if(scrollFrame!==null){root.cancelAnimationFrame(scrollFrame);scrollFrame=null;}
        if(scrollListener)viewport[0].removeEventListener('scroll',scrollListener);
        scrollListener=function(){
          if(scrollFrame!==null||disposed)return;
          scrollFrame=root.requestAnimationFrame(function(){
            scrollFrame=null;
            if(disposed||!pending.length||!makeWindow||!viewport[0].isConnected)return;
            if(viewWidth!==root.innerWidth||viewHeight!==root.innerHeight){layout();return;}
            var v=viewport[0], rowHeight=content[0].offsetHeight/(pending.length+.5/stride);
            if(!rowHeight)return;
            if(detailRow||cancelBusy||!started||!Screen.isActive()||ctl.enabled&&(ctl.enabled()||{}).name!=='content')return;
            var index=Math.floor(v.scrollTop/rowHeight);
            var selected=last-toolCount, top=selected*rowHeight-v.scrollTop;
            if(selected>=0&&(top < -1||top+rowHeight*4/stride>v.clientHeight+1)){
              // A wheel or drag may move the selected row out of view, even inside one window.
              focus(toolCount+Math.min(pending.length-1,Math.max(0,index+1)));
            }else if(index>=from+8||index<from){
              makeWindow(index+5);
              if(collectionDirty)focus(last);
            }
          });
        };
        viewport[0].addEventListener('scroll',scrollListener,{passive:true});
        var oldTool=!reset&&oldKey?top.findIndex(function(r){return r.key===oldKey;}):-1;
        var prev=reset||!oldRowKey?-1:pending.findIndex(function(r){return rowKey(r)===oldRowKey;});
        var preferred=!meta.reset&&meta.preferred?pending.findIndex(function(r){return rowKey(r)===meta.preferred;}):-1;
        var chosen=prev>=0?prev:!reset&&oldRowKey?Math.max(0,Math.min(oldIndex,pending.length-1)):preferred>=0?preferred:0;
        returnIndex=chosen;
        makeWindow(chosen);
        last=oldTool>=0?oldTool:pending.length?toolCount+chosen:0;
        if(reset)viewport[0].scrollTop=0;
        else if(meta.progressive){
          var anchor=pending.findIndex(function(r){return oldAnchorKey&&rowKey(r)===oldAnchorKey;});
          var height=pending.length?content[0].offsetHeight/(pending.length+.5/stride):0;
          var resolvedIndex=oldIndex>=0&&prev>=0?prev:anchor;
          var priorIndex=oldIndex>=0&&prev>=0?oldIndex:oldAnchor;
          if(resolvedIndex>=0&&height&&oldStride)viewport[0].scrollTop=Math.max(0,oldScroll+(resolvedIndex-priorIndex)*height);
          else viewport[0].scrollTop=oldScroll;
        }
        repaint(last);
        planLayout();
      }
      var queuedDraw=null;
      Screen.update=function(title,rows,meta){
        if(disposed)return;
        var current=ctl.enabled&&ctl.enabled();
        if(meta&&meta.progressive&&(cancelBusy||detailRow||!started||!Screen.isActive()||current&&current.name!=='content'||
            L.Select&&typeof L.Select.opened==='function'&&L.Select.opened())){
          queuedDraw=[title,rows,meta];return;
        }
        queuedDraw=null;draw(title,rows,meta);
        if(started)setup();
      };
      Screen.isActive=function(){
        var current=L.Activity&&typeof L.Activity.active==='function'?L.Activity.active():null;
        return !disposed&&(current?current.labScreen===Screen:started);
      };
      this.create=function(){draw(Screen.title,Screen.rows,Screen.meta);return frame;};
      this.render=function(){return frame;};
      this.start=function(){started=true;layout();setup();planLayout();};
      this.pause=function(){started=false;};
      this.stop=function(){started=false;};
      this.destroy=function(){disposed=true;if(image)image.onload=image.onerror=null;started=false;if(cancelBusy)cancelBusy();Screen.showBusy=null;if(scrollFrame!==null){root.cancelAnimationFrame(scrollFrame);scrollFrame=null;}Screen.dead=true;queuedDraw=null;Screen.rows=[];Screen.update=null;pending=[];items=[];painted=null;makeWindow=null;if(scrollListener)viewport[0].removeEventListener("scroll",scrollListener);if(Screen.onDestroy)Screen.onDestroy();clearTimeout(layoutTimer);root.removeEventListener('resize',layout);frame.remove();};
    });
    return true;
  }
  // posters
  function officialPoster(value) {
    var m=String(value||'').trim().match(/^https?:\/\/image\.tmdb\.org\/t\/p\/(w\d{2,4}|original)\/([a-z0-9_-]+\.(?:jpe?g|png|webp))(?:[?#].*)?$/i);
    if(!m)return '';
    return 'https://image.tmdb.org/t/p/'+m[1]+'/'+m[2];
  }
  function installPosterRecovery() {
    var store=root.Lampa&&root.Lampa.Storage;
    try{if(store&&/^(true|1)$/.test(String(store.get('labtv_light',false))))return;}catch(_){}
    var T=root.Lampa&&root.Lampa.TMDB, d=root.document;
    if(T&&typeof T.image==='function'&&!T.image.labHttps){
      var old=T.image;
      var wrap=function(){
        var url=old.apply(this,arguments);
        return officialPoster(url)||url;
      };
      wrap.labHttps=true;
      T.image=wrap;
    }
    if(!d||!d.body||!root.MutationObserver||!root.Image||root.torrentLabPosters)return;
    var state=root.torrentLabPosters={seen:0,recovered:0,failed:0};
    var marked=new WeakMap(), queue=[], active=0, cap=3;
    function done(){active--;pump();}
    function pump(){
      while(active<cap&&queue.length){
        var job=queue.shift();
        if(!job.marker.isConnected||job.img!==job.marker.previousElementSibling)continue;
        active++;
        request(job,0);
      }
    }
    function request(job,attempt){
      var img=job.img, mark=job.marker, src=job.url;
      if(!mark.isConnected||mark.previousElementSibling!==img){done();return;}
      if(attempt){
        src=src.replace(/\/t\/p\/(w\d{2,4}|original)\//,function(_,s){return '/t/p/'+(s==='w342'?'w300':'w342')+'/';});
      }
      var x=new root.Image(), settled=false;
      var timer=setTimeout(function(){finish(false);},3800);
      function finish(ok){
        if(settled)return;
        settled=true;clearTimeout(timer);x.onload=null;x.onerror=null;
        if(!mark.isConnected||mark.previousElementSibling!==img){done();return;}
        if(!ok){
          if(!attempt){setTimeout(function(){request(job,1);},550);return;}
          state.failed++;done();return;
        }
        // Restore only the placeholder attached to this exact card.
        if(!/\/img_broken\.svg(?:[?#]|$)/i.test(img.getAttribute('src')||'')){done();return;}
        var swapTimer=setTimeout(cleanup,3500);
        function cleanup(){clearTimeout(swapTimer);img.removeEventListener('load',loaded);img.removeEventListener('error',cleanup);}
        function loaded(){
          if(img.naturalWidth&&img.getAttribute('src')===src&&mark.isConnected){mark.remove();state.recovered++;}
          cleanup();
        }
        img.addEventListener('load',loaded);
        img.addEventListener('error',cleanup);
        img.src=src;
        done();
      }
      x.referrerPolicy='no-referrer';
      x.onload=function(){finish(true);};
      x.onerror=function(){finish(false);};
      x.src=src;
    }
    function add(mark){
      if(marked.has(mark)||queue.length>=40)return;
      var img=mark.previousElementSibling;
      if(!img||img.tagName!=='IMG'||!img.classList.contains('card__img'))return;
      var match=(mark.textContent||'').match(/https?:\/\/image\.tmdb\.org\/t\/p\/[a-z0-9]+\/[a-z0-9_-]+\.(?:jpe?g|png|webp)/i);
      var src=match&&officialPoster(match[0]);
      if(!src)return;
      marked.set(mark,true);state.seen++;queue.push({marker:mark,img:img,url:src});
    }
    function scan(n){
      if(n.nodeType!==1||n.closest('.torrent-lab-tv-full'))return;
      if(n.matches('.card__img-broken'))add(n);
      var list=n.querySelectorAll('.card__img-broken');
      for(var i=0;i<list.length&&i<40;i++)add(list[i]);
    }
    var mo=new root.MutationObserver(function(records){
      records.forEach(function(r){Array.prototype.forEach.call(r.addedNodes,scan);});
      pump();
    });
    mo.observe(d.body,{childList:true,subtree:true});
    scan(d.body);pump();
  }
  // sync
function serverHistory(L) {
  var pending=new Map(), saving=false, persisted=new Map(), savingDb=new Set();
  function enabled(name){
    try{
      var store=L.Storage, value=store.get(name);
      if(value==null&&store.field)value=store.field(name);
      return /^(true|1)$/.test(String(value))&&!!playbackBase(true);
    }catch(_){return false;}
  }
  function valid(h){return typeof h==='string'&&/^[a-f0-9]{40}$/.test(h);}
  async function load(hash,signal){
    var map=Object.create(null);
    if(!valid(hash)||!enabled('torrserver_tracktimecode'))return map;
    try{
      var rows=await json('/viewed',{action:'list',hash:hash},1800,signal);
      if(Array.isArray(rows))rows.forEach(function(r){
        if(r&&r.hash===hash&&Number.isSafeInteger(r.file_index)&&r.file_index>0&&
          Number.isFinite(r.timecode)&&r.timecode>0&&r.timecode<=864000)
          map[r.file_index]=Math.round(r.timecode);
      });
    }catch(_){}
    return map;
  }
  // Serialize writes. MatriX.150 replaces a map for the entire torrent on every set.
  async function flush(){
    if(saving)return;
    saving=true;
    try{
      while(pending.size){
        var key=pending.keys().next().value, job=pending.get(key);
        pending.delete(key);
        if(job.scope!==historyProfile(L)||!enabled('torrserver_tracktimecode'))continue;
        try{await json('/viewed',job.data,2300);}
        catch(_){
          if(!job.retry&&!pending.has(key)){
            job.retry=true;pending.set(key,job);
            await new Promise(function(done){setTimeout(done,350);});
          }
        }
      }
    }finally{saving=false;}
  }
  async function saveRelease(card,item,session){
    if(!enabled('torrserver_savedb')||persisted.get(item.hash)===session.started&&persisted.has(item.hash)||savingDb.has(item.hash))return;
    savingDb.add(item.hash);
    try{
      // Re-add an already loaded torrent only after actual progress. Never use
      // "set": it overwrites existing custom titles, artwork and categories.
      var movie={};
      ['id','source','media_type','name','original_name','poster_path','first_air_date','number_of_seasons'].forEach(function(k){
        if(typeof card[k]==='string'||typeof card[k]==='number')movie[k]=card[k];
      });
      var payload={action:'add',link:item.magnet&&infoHash(item.magnet)===item.hash?item.magnet:'magnet:?xt=urn:btih:'+item.hash,
        save_to_db:true,category:'tv',title:'[LAMPA] '+String(item.title||card.name||'').slice(0,200),
        poster:card.img||'',data:JSON.stringify({lampa:true,movie:movie})};
      for(var attempt=0;attempt<2;attempt++){
        if(attempt)await new Promise(function(done){setTimeout(done,750);});
        if(session.scope!==historyProfile(L)||!enabled('torrserver_savedb'))break;
        try{
          var result=await json('/torrents',payload,6500);
          if(result&&result.hash===item.hash){
            persisted.set(item.hash,session.started);
            if(persisted.size>100)persisted.delete(persisted.keys().next().value);
            break;
          }
        }catch(_){}
      }
    }catch(_){}finally{savingDb.delete(item.hash);}
  }
  function record(card,item,row,progress,session){
    if(!session||!session.launched||!session.scope||session.scope!==historyProfile(L)||!item||!valid(item.hash))return;
    var file=Number(row&&row.file&&row.file.id), sec=Math.round(progress.time);
    if(!Number.isSafeInteger(file)||file<1||!Number.isSafeInteger(sec)||sec<=0||sec>864000||
      !(progress.duration>0&&progress.time<=progress.duration+.5))return;
    if(isSeriesCard(card))saveRelease(card,item,session);
    if(!enabled('torrserver_tracktimecode'))return;
    pending.set(item.hash+':'+file,{scope:session.scope,data:{action:'set',hash:item.hash,file_index:file,timecode:sec}});
    flush();
  }
  return {load:load,record:record};
}
function scopedLabState(L,storage){
  var active,scope,ownerKey='labtv_v5_owner';
  function current(){
    var next=historyProfile(L);
    if(active&&scope===next)return active;
    scope=next;
    var legacy=false;
    try{
      if(scope&&storage){
        var owner=storage.getItem(ownerKey);
        if(!owner&&scope!=='guest'){
          storage.setItem(ownerKey,scope);owner=scope;
        }
        legacy=owner===scope;
      }
    }catch(_){}
    // Existing v5 belongs to the first signed-in profile. Guests never see it.
    var suffix=legacy?'':':'+scope;
    active=labState(scope&&storage?{
      getItem:function(k){return storage.getItem(k+suffix);},
      setItem:function(k,v){storage.setItem(k+suffix,v);}
    }:null);
    return active;
  }
  var api={};
  ['key','getQuality','setQuality','release','openedBefore','watched','lastEpisode','episode','remember'].forEach(function(k){
    api[k]=function(){var state=current();return state[k].apply(state,arguments);};
  });
  return api;
}
function resumePoint(timeline,entry,server){
  if(!timeline)return null;
  // A dated zero is an explicit reset. A linked native Timeline outranks the
  // local fallback, and the shared server has no timestamps for comparisons.
  if(timeline.updated>0||timeline.time>0||timeline.percent>0)return timeline;
  var t=Number(entry&&entry.seconds), duration=Number(entry&&entry.duration);
  if(entry&&entry.watched)return Object.assign({},timeline,{percent:100});
  if(!(t>0&&t<=864000)){t=Number(server);duration=0;}
  if(!(t>0&&t<=864000))return timeline;
  var known=duration>=t&&duration<=864000;
  return Object.assign({},timeline,{time:t,duration:known?duration:0,percent:known?Math.min(100,t*100/duration):0});
}
  function playbackServices(L){
    if(root.torrentLabBridgeServices)return root.torrentLabBridgeServices;
    var storage;
    try{storage=root.localStorage;}catch(_){}
    var services={state:scopedLabState(L,storage),server:serverHistory(L),history:null,onDirectProgress:null,watchJournal:localWatchJournal(storage)};
    services.history=installPlaybackHistory(L,function(card,item,row,progress,direct,session){
      services.state.remember(card,item,row,{seconds:progress.time,duration:progress.duration,percent:progress.percent});
      services.server.record(card,item,row,progress,session);
      services.watchJournal.remember(historyProfile(L),card,row,progress,session);
      if(direct&&services.onDirectProgress)services.onDirectProgress(card,item);
    },storage);
    root.torrentLabBridgeServices=services;
    return services;
  }
  // app
  function boot() {
    var L=root.Lampa;
    if(!L || !root.$ || root.torrentLabTVLoaded) return;
    root.torrentLabTVLoaded=true;root.torrentLabBuild='3.2.0-rc.9 public';
    installPosterRecovery();
    var hasScreen=registerScreen(L), services=playbackServices(L);
    var saved=services.state, playbackHistory=services.history;
    installLocalWatchPanel(L,services.watchJournal);
    services.onDirectProgress=function(card,item){
      var active=currentActivity(), screen=active&&active.labScreen;
      if(!screen||screen.dead||typeof screen.onDirectProgress!=='function')return;
      // The Android bridge may only deliver Timeline.update, with no visibility or close event.
      setTimeout(function(){
        if(currentActivity()===active&&!screen.dead)screen.onDirectProgress(card,item);
      },0);
    };
    var toast=function(s){if(L.Noty && L.Noty.show)L.Noty.show(escape(s));};
    function escape(s) {var d=document.createElement('span');d.textContent=String(s);return d.innerHTML;}
    var closeArtView=null;
    function installEpisodeSkin(){
      var d=root.document;
      if(!d||!d.head||d.getElementById('lab-tv-episode-ui'))return;
      var style=d.createElement('style');style.id='lab-tv-episode-ui';
      style.textContent=episodeCSS;
      d.head.appendChild(style);
    }
    var episodePlaceholder='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 160 90%22%3E%3Crect width=%22160%22 height=%2290%22 fill=%22%23323842%22/%3E%3Cpath d=%22M73 33l20 12-20 12z%22 fill=%22%23969fab%22/%3E%3C/svg%3E';
    function stopImages(){if(closeArtView){closeArtView();closeArtView=null;}}
    var selectRevision=0;
    // Keep Select's own window, focus collection, OK, Back and Scroll. Only
    // replace directional moves for this instance, never the global key handler.
    function episodeGrid(rows,info,scroll){
      var ctrl=L.Controller, mode=ctrl&&ctrl.enabled&&ctrl.enabled();
      var keys=mode&&mode.name==='select'&&mode.controller;
      if(!keys||!ctrl.collectionFocus||!scroll||!scroll.body||!scroll.immediate||
         !root.CSS||!root.CSS.supports||!root.CSS.supports('display','grid')||
         root.innerWidth<900||root.innerWidth/root.innerHeight<1.5||root.innerWidth/root.innerHeight>1.8)return;
      var body=scroll.body(true);
      if(body&&body.jquery)body=body[0];
      var panel=body&&body.closest&&body.closest('.selectbox__content');
      if(!panel||!body.classList.contains('scroll__body')||body.children.length!==rows.length)return;
      var nodes=Array.from(body.children), first=rows.findIndex(function(x){return x.episode;});
      var end=first+rows.filter(function(x){return x.episode;}).length;
      if(first<0||!nodes.every(function(node,i){
        return node.classList.contains('selector')&&(!rows[i].episode||node.querySelector('.selectbox-item__title'));
      }))return;
      var head=root.$('<div class="lab-ep-head"><div class="lab-ep-brand">'+labIcon('play')+
        'Torrent Lab <b>TV</b><span>Серии</span><time></time></div><div class="lab-ep-info"><strong></strong><span></span></div></div>');
      var foot=root.$('<div class="lab-ep-foot"><b>OK</b><span></span><b>↩</b>К раздачам<strong></strong></div>');
      var now=new Date();
      function digits(n){return n<10?'0'+n:String(n);}
      head.find('time').text(digits(now.getHours())+':'+digits(now.getMinutes()));
      head.find('strong').text(info.name);
      var meta=head.find('.lab-ep-info span'), action=foot.find('span'), count=foot.find('strong');
      var original={}, handlers={}, index=Math.max(0,rows.findIndex(function(x){return x.selected;}));
      var column=0, top=0, live=true;
      function status(current){
        if(!live||current&&current!==rows[index])return;
        var a=rows[index];
        meta.text([a.season!=null?seasonName(a.season):'',info.format].filter(Boolean).join('  ·  '));
        action.text(!a.episode?'Перейти':a.server?'Выбор позиции':a.resume?'Продолжить':'Смотреть');
        count.text(a.episode?digits(a.position)+'  /  '+digits(info.total):'');
      }
      function focus(target){
        if(!live||!body.isConnected)return;
        var next=nodes.indexOf(target);
        if(next<0)return;
        index=next;
        if(rows[index].episode)column=(index-first)%3;
        // Keep two whole rows visible. Native centring would show two half rows instead.
        var line=index<first?0:index>=end?Math.ceil((end-first)/3)+first:first+Math.floor((index-first)/3);
        top=Math.max(line-1,Math.min(top,line));
        scroll.immediate(nodes[top<first?0:Math.min(end,first+3*(top-first))],false);
        status();
      }
      function move(dx,dy){
        var target=index;
        if(!rows[index].episode){
          if(index<first&&dy>0)target=Math.min(end-1,first+column);
          if(index===end&&dy<0)target=Math.min(end-1,first+3*Math.floor((end-first-1)/3)+column);
        }else if(dx){
          if(column+dx>=0&&column+dx<3&&index+dx<end)target=index+dx;
        }else if(dy<0){
          target=index-first<3?first-1:index-3;
        }else{
          target=index-column+3>=end?end:Math.min(index+3,end-1);
        }
        if(target!==index&&nodes[target]&&body.isConnected)ctrl.collectionFocus(nodes[target],root.$(panel));
      }
      function restore(){
        if(!live)return;
        live=false;
        Object.keys(handlers).forEach(function(k){
          if(keys[k]!==handlers[k])return;
          if(original[k])keys[k]=original[k];else delete keys[k];
        });
        if(events&&events.remove)events.remove('hide,preshow',restore);
        panel.classList.remove('lab-episode-grid');
        head.remove();foot.remove();
      }
      var events=L.Select.listener;
      try{
        panel.classList.add('lab-episode-grid');
        root.$(panel).prepend(head).append(foot);
        var gap=nodes[first+1];
        if(!nodes[first].offsetWidth||nodes[first].offsetWidth>root.innerWidth*.4||
           gap&&rows[first+1].episode&&gap.offsetTop!==nodes[first].offsetTop){
          restore();return;
        }
        ['left','right','up','down'].forEach(function(k){
          original[k]=keys[k];
          handlers[k]=function(){move(k==='left'?-1:k==='right'?1:0,k==='up'?-1:k==='down'?1:0);};
          keys[k]=handlers[k];
        });
        if(events&&events.follow&&events.remove)events.follow('hide,preshow',restore);
        focus(nodes[index]);
        return {focus:focus,status:status,close:restore};
      }catch(_){restore();}
    }
    function show(title, rows, back, fullsize, failure, gallery) {
      var revision=++selectRevision, owner=currentActivity();
      stopImages();
      var active=true, images=null, hasArt=rows.some(function(r){return !!r.art;});
      var artJobs=hasArt?new WeakMap():null;
      installEpisodeSkin();
      if(hasArt&&typeof root.IntersectionObserver==='function'){
        images=new root.IntersectionObserver(function(entries,obs){
          entries.forEach(function(e){
            if(!active||!e.isIntersecting||!e.target.isConnected)return;
            obs.unobserve(e.target);
            var job=artJobs.get(e.target);
            if(job)job();
          });
        },{rootMargin:'90px'});
      }
      var grid=null, scroller=null;
      closeArtView=function(){active=false;if(images)images.disconnect();if(grid)grid.close();};
      function finishMenu(run){
        if(!active)return;
        stopImages();
        if(!run){L.Controller.toggle('content');return;}
        // Select closes asynchronously. Discard actions from a menu the user already left.
        setTimeout(function(){
          if(revision!==selectRevision||!sameActivity(owner,currentActivity()))return;
          if(owner&&owner.labScreen&&owner.labScreen.dead)return;
          run();
        },80);
      }
      L.Select.show({title:escape(title),nomark:rows.some(function(r){return r.episode;}),fullsize:!!fullsize,items:rows.map(function(a){
        var it={title:escape(a.t),run:a.f,selected:a.selected===true};
        if(!a.episode){
          if(a.status)it.subtitle=escape(a.status);
          it.onDraw=function(row){
            if(row&&row.addClass)row.addClass(gallery?'lab-option lab-page':failure?'lab-option lab-recovery':'lab-option');
          };
        }else{
          // Reserve the thumbnail slot even while episode metadata is still loading.
          if(a.art)it.thumbnail=episodePlaceholder;
          it.subtitle=escape(a.status||' ');
          it.onDraw=function(row){
            if(typeof row.addClass==='function')row.addClass('lab-episode-row');
            if(gallery&&row.attr)row.attr('data-lab-number',a.badge);
            function signalStatus(){
              if(typeof row.toggleClass==='function')row.toggleClass('lab-seen',a.seen).toggleClass('lab-server',a.server)
                .toggleClass('lab-resume',!!a.resume);
            }
            signalStatus();
            var label=row.find('.selectbox-item__title')[0];
            var state=row.find('.selectbox-item__subtitle')[0];
            if(state&&!a.status)state.textContent='';
            var img=row.find('.selectbox-item__icon img')[0];
            var content='', fallback='', visible=!images;
            if(img){
              img.alt='';img.decoding='async';img.referrerPolicy='no-referrer';
              img.loading=images?'eager':'lazy';
              img.style.width='6em';img.style.height='3.375em';img.style.objectFit='cover';
              img.style.backgroundColor='#323436';img.style.borderRadius='.48em';
            }
            function refresh(){
              if(!a.art||!img||!visible||(content===a.art.url&&fallback===a.art.fallback))return;
              content=a.art.url;fallback=a.art.fallback;
              img.onerror=null;
              if(!content){img.style.visibility='hidden';img.src=episodePlaceholder;return;}
              img.style.visibility='visible';
              img.onerror=function(){
                this.onerror=null;
                if(fallback&&fallback!==content){
                  this.onerror=function(){this.onerror=null;this.style.visibility='hidden';this.src=episodePlaceholder;};
                  this.src=fallback;
                }else{this.style.visibility='hidden';this.src=episodePlaceholder;}
              };
              img.src=content;
            }
            if(img&&images){
              artJobs.set(img,function(){visible=true;refresh();});
              images.observe(img);
            }else refresh();
            // Update only this live row, not the Select screen: focus and scroll stay intact.
            a.refresh=function(){
              if(!active)return;
              var text=grid?a.caption:a.t, note=grid&&a.resume?a.resume:a.status;
              if(label&&label.isConnected&&label.textContent!==text)label.textContent=text;
              if(grid&&row.attr)row.attr('aria-label',a.t+(a.status?' · '+a.status:''));
              if(state&&state.isConnected)state.textContent=note||'';
              signalStatus();
              if(grid)grid.status(a);
              if(img&&img.isConnected)refresh();
            };
          };
        }
        return it;
      }),
        onFullDraw:function(scroll){scroller=scroll;},
        onFocus:function(item,target){if(grid)grid.focus(target);},
        onSelect:function(x){finishMenu(x.run);},
        onBack:function(){finishMenu(back);}});
      if(gallery){
        grid=episodeGrid(rows,gallery,scroller);
        if(grid)rows.forEach(function(a){if(a.refresh)a.refresh();});
      }
    }
    var batch=null, memo=Object.create(null);
    function setting(key, d) {
      if(!L.Storage || typeof L.Storage.get!=='function')return d;
      var x=L.Storage.get(key,d);
      return x===null||typeof x==='undefined'?d:x;
    }
    function on(value) {return value===true||value===1||value==='true'||value==='1';}
    function setupHelp(state,retry){
      var title=state==='missing'?'TorrServer на этом ТВ не отвечает':
        state==='custom'?'В Lampa выбран другой TorrServer':'Укажи адрес TorrServer в Lampa';
      var detail=state==='missing'?'Установи и запусти TorrServer на этом Android TV, затем повтори проверку.':
        'Для этого мода укажи в Настройки → TorrServer адрес http://127.0.0.1:8090. Другой адрес мод сам не меняет.';
      function help(){show(title,[{t:detail,f:help},{t:'Проверить снова',f:retry}],null,true);}
      help();
    }
    function register() {
      if(!L.SettingsApi||!L.SettingsApi.addComponent||!L.SettingsApi.addParam)return;
      try {
        L.SettingsApi.addComponent({component:'torrent_lab_tv',icon:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M5 4h2v16H5zm5 0v16l12-8z"/></svg>',name:'Торрент Lab TV · 3.2.0-rc.9 public'});
        [
          ['labtv_light',false,'Экономный режим','Без пейзажа, миниатюр серий и повторной загрузки постеров. Перезапустите Lampa.'],
          ['labtv_hd_default',true,'Начинать с 2160p и 1080p','Если таких раздач нет, показываются все разрешения'],
          ['labtv_parser',portable&&parserConfigured(L),'Использовать настроенный парсер Lampa',portable?'Используется парсер из настроек Lampa, если он уже настроен.':'Дополнительно искать в выбранном парсере Lampa. По умолчанию выключено.']
        ].forEach(function(a){L.SettingsApi.addParam({component:'torrent_lab_tv',
          param:{name:a[0],type:'trigger',default:a[1]},field:{name:a[2],description:a[3]}});});
      }catch(_){}
    }
    register();
    function listing(res,q,movie,serial,retry,request,returnFocus) {
      var screen=null, ownObservation=null, ownerRevision=0, fallbackClosed=false;
      var busyOpening=false, fallbackSignature='';
      function stillOpen(){
        if(screen)return !screen.dead&&(!screen.isActive||screen.isActive());
        return !fallbackClosed&&(!ownerRevision||ownerRevision===selectRevision);
      }
      function closeFallback(){
        fallbackClosed=true;
        if(request)request.abort();
        L.Controller.toggle('content');
      }

      function present(title,rows,meta){
        if(!hasScreen){
          var signature=title+'\n'+rows.map(function(r){return r.key||r.release&&r.release.hash||r.t;}).join('\n');
          if(meta&&meta.progressive&&fallbackSignature===signature)return;
          fallbackSignature=signature;show(title,rows,closeFallback,true);ownerRevision=selectRevision;return;
        }
        if(screen&&screen.dead)return;
        if(!screen){
          screen={title:title,rows:rows,meta:meta,artwork:releaseArt(movie),returnFocus:returnFocus,onDirectProgress:function(card,item){
            if(!screen.isActive||!screen.isActive()||saved.key(card)!==saved.key(movie))return;
            var checkpoint=saved.release(movie);
            if(checkpoint&&checkpoint.hash===item.hash)list(false,true);
          },onLeave:function(){
            if(ownObservation)ownObservation.abort();
            if(request)request.abort();
            if(fileRequest)fileRequest.abort();
          },onDestroy:function(){this.onLeave();}};
          var data={component:'torrent_lab_tv_list',title:'Торрент Lab TV'};
          // Lampa stores enumerable Activity fields on every navigation. Keep releases and magnet links in runtime only.
          Object.defineProperty(data,'labScreen',{value:screen,enumerable:false});
          L.Activity.push(data);
        }else if(screen.update)screen.update(title,rows,meta);
        else{screen.title=title;screen.rows=rows;screen.meta=meta;}
      }
      var savedQuality=saved.getQuality(), qualityTouched=false;
      var selection={studio:'all',resolution:savedQuality||(on(setting('labtv_hd_default',true))?'high':'all'),hideCam:true,onlySeeded:false,format:'all',sort:'speed',season:'all'};
      function finishQuality(){
        if(!res.pending&&!savedQuality&&!qualityTouched&&selection.resolution==='high'&&res.entries.length&&
          !res.entries.some(function(o){return voiceMatch(o,selection.studio)&&qualityMatch(o,'high')&&!o.low;}))selection.resolution='all';
      }
      function backToReleaseList(){
        if(screen){
          if(!restorePlaybackFocus(L,screen))return;
          // Re-read the scoped playback checkpoint, but keep focus by release key.
          return list(false,true);
        }
        return list();
      }
      function continueRow(previous, ranked){
        if(!previous)return null;
        var item=ranked.find(function(o){return o.hash===previous.hash;});
        if(!item)return null;
        var last=previous.episodes[previous.episodeKey];
        if(typeof selection.season==='number'&&(!last||last.season!==selection.season))return null;
        var label=continueLabel(last), t=null, scope=historyProfile(L);
        if(serial&&last&&last.file>0){
          var ambiguous=String(previous.episodeKey).split(':').length>2;
          t=resumePoint(playbackProgress(L,item,{id:last.file},movie,last.season,last.episode,ambiguous),last,0);
          if(t){
            label=continueLabel(Object.assign({},last,{seconds:t.time,watched:watchedFromTimeline(t)}));
            if(t.updated>0&&!t.time&&!t.percent)label=label.replace('Продолжить','Выбрать серию');
          }
        }
        var progress=t?(t.percent||(t.duration?t.time*100/t.duration:0)):last&&last.duration?last.seconds*100/last.duration:0;
        return {key:'lab-continue',t:label,resumeRelease:item,studio:selection.studio,progress:progress,f:function(){
          if(scope!==historyProfile(L))return list(true);
          var current=res.entries.find(function(o){return o.hash===item.hash&&voiceMatch(o,selection.studio);});
          if(!current)return list();
          if(serial)seriesFiles(current,last,true);else playMovie(current);
        }};
      }
      function decorateItems(){
        var now=Date.now();
        Object.keys(memo).forEach(function(k){if(now-memo[k].at>=observationTTL)delete memo[k];});
        res.entries.forEach(function(o){o.measured=memo[o.hash]||null;});
      }
      function empty(progressive){
        var sources=res.sources||[], pending=res.pending>0;
        var unavailable=sources.some(function(s){return s.error&&!/^HTTP 400$/.test(s.error);});
        var needsSource=sources.length&&sources.every(function(x){return x.disabled||/^HTTP 400$/.test(x.error||'');});
        var title=pending?'Ищу раздачи…':res.localOffline?'Локальный TorrServer недоступен':
          needsSource?'Добавь источник поиска':unavailable?'Не все источники ответили':'Раздачи не найдены';
        var rows=[{key:'retry',t:'Повторить поиск',f:restart}];
        var reason=pending?'':
          res.localOffline?'Проверь, запущен ли TorrServer на телевизоре.':
          needsSource?'Включи поиск в TorrServer или выбери настроенный парсер Lampa.':
          unavailable?'Попробуй ещё раз или проверь состояние источников.':
          !serial&&sources.some(function(s){return s.count>0;})?'В ответах источников нет подходящих раздач для этого фильма.':
          'Проверь название в поиске Lampa или попробуй позже.';
        if(sources.length)rows.push({key:'state',t:'Состояние источников',f:function(){
          show('Источники',(res.sources||[]).map(function(s){
            var detail=s.disabled?'выключен в TorrServer':s.error?(s.error==='HTTP 400'&&s.name!=='Парсер Lampa'?'отключён или не настроен':'не ответил'):
              (s.count?'получено: '+s.count+' · нет подходящих раздач':'нет результатов');
            return {t:s.name+' · '+detail,f:function(){empty(false);}};
          }),function(){empty(false);},true);
        }});
        present(title,rows,{title:title,reason:reason,progressive:progressive});
      }
      function restart(){
        if(batch)batch.abort();
        if(screen&&!screen.dead)L.Activity.backward();
        return retry();
      }
      var specs=[['high','2160p + 1080p'],['4k','2160p'],['1080','1080p'],['720','720p'],['all','Все']];
      function nameFor(values,key){return (values.find(function(v){return v[0]===key;})||[])[1];}
      function chooseQuality(){
        var available=rank(res.entries,Object.assign({},selection,{resolution:'all'}),Date.now());
        show('Качество видео',specs.map(function(v){
          var count=available.filter(function(o){return qualityMatch(o,v[0]);}).length;
          return {t:v[1],status:'Раздач: '+count,selected:v[0]===selection.resolution,f:function(){
            qualityTouched=true;selection.resolution=v[0];saved.setQuality(v[0]);list(true);
          }};
        }),function(){list();},true);
      }
      function studioName(v){return v==='any'?'Любой язык':v==='all'?'Все русские озвучки':v==='unknown'?'Студия не указана':v;}
      function chooseVoice(){
        var counts=new Map(), any=rank(res.entries,Object.assign({},selection,{studio:'any'}),Date.now());
        var eligible=any.filter(function(o){return o.audioState==='ru';});
        eligible.forEach(function(o){
          (o.studios.length?o.studios:['unknown']).forEach(function(v){counts.set(v,(counts.get(v)||0)+1);});
        });
        var keys=Array.from(counts.keys()).filter(function(v){return v!=='unknown';});
        keys.sort(function(a,b){return counts.get(b)-counts.get(a)||a.localeCompare(b,'ru');});
        if(counts.has('unknown'))keys.push('unknown');
        if(selection.studio!=='all'&&selection.studio!=='any'&&!counts.has(selection.studio))keys.push(selection.studio);
        keys.unshift('all','any');
        show('Озвучка · язык и студия',keys.map(function(v){
          var count=v==='any'?any.length:v==='all'?eligible.length:counts.get(v)||0;
          return {t:studioName(v),status:'Раздач: '+count+(v==='any'?' · включая неизвестный язык':''),selected:v===selection.studio,f:function(){
            selection.studio=v;list(true);
          }};
        }),function(){list();},true);
      }
      function list(reset,progressive) {
        if(!res.entries.length)return empty(progressive);
        var all=rank(res.entries,selection,Date.now());
        if(serial&&all.some(function(item){return item.fileProblem;}))all.sort(function(a,b){return Number(!!a.fileProblem)-Number(!!b.fileProblem);});
        var ranked=all.slice(0,300);
        var anyLanguage=selection.studio==='any',voice=studioName(selection.studio), quality=nameFor(specs,selection.resolution);
        var menu=[
          {key:'quality',tool:'Качество · '+(selection.resolution==='high'?'4K + FHD':quality),t:'Качество · '+quality,selected:selection.resolution!=='high',f:chooseQuality},
          {key:'voice',tool:selection.studio==='all'?'Озвучка':'Озвучка · '+(selection.studio==='unknown'?'Не указана':voice.split(' (')[0]),t:'Озвучка · '+voice,selected:selection.studio!=='all',f:chooseVoice}
        ];
        if(serial)menu.unshift({key:'season',tool:selection.season==='all'?'Сезон':seasonName(selection.season),t:'Сезон: '+seasonName(selection.season),
          selected:selection.season!=='all',f:chooseSeason});
        var previous=saved.release(movie), preferred=previous&&previous.hash;
        var advanced=selection.format!=='all'||selection.onlySeeded||!selection.hideCam||selection.sort!=='speed';
        menu.push({key:'more',tool:advanced?'Ещё •':'Ещё',selected:advanced,t:advanced?'Ещё · фильтры активны':'Ещё',more:true,f:more});
        var keep=continueRow(previous,all);
        if(keep)menu.push(keep);
        ranked.forEach(function(o){
          var tag=hasScreen?"":[o.resolutionLabel||o.resolution,o.range,o.quality,o.codec,shownStudios(o,selection.studio).join(' / ')||o.audio,resolutionNote(o),o.size].filter(Boolean).join(' · ');
          var m=isFresh(o,Date.now())?o.measured:null;
          var speed=m?' · было '+m.mbps.toFixed(1)+' Мбит/с':'';
          menu.push({release:o,studio:selection.studio,measurement:m,remembered:o.hash===preferred,opened:!previous&&o.hash===saved.openedBefore(movie),t:hasScreen?"":(tag?'['+tag+'] ':'')+o.title+' · сиды '+o.seeds+speed,f:function(){
            if(serial)seriesFiles(o);else playMovie(o);
          }});
        });
        if(!ranked.length){
          if(!res.pending&&selection.studio==='all'&&res.entries.some(function(o){return o.audioState!=='ru';})&&
            rank(res.entries,Object.assign({},selection,{studio:'any'}),Date.now()).length)
            menu.push({key:'any-language',t:'Нет русской озвучки · Показать любой язык',f:function(){selection.studio='any';list(true);}});
          else if(!res.pending&&!anyLanguage&&selection.studio!=='all')menu.push({key:'clear-voice',t:'Нет совпадений · Показать все студии',f:function(){selection.studio='all';list(true);}});
          else if(!res.pending&&selection.onlySeeded)menu.push({key:'clear-seeds',t:'Нет раздач с сидами · Показать все по этим фильтрам',f:function(){selection.onlySeeded=false;list(true);}});
          else if(!res.pending&&selection.season!=='all'&&selection.resolution!=='all'&&rank(res.entries,Object.assign({},selection,{resolution:'all'}),Date.now()).length)
            menu.push({key:'other-quality',t:'Показать этот сезон в другом качестве',f:function(){qualityTouched=true;selection.resolution='all';list(true);}});
          else if(selection.season!=='all')menu.push({key:'clear-season',t:'Нет раздач: '+seasonName(selection.season)+' · Сбросить только сезон',f:function(){
            selection.season='all';list(true);
          }});
          else if(!res.pending&&selection.resolution!=='all')menu.push({key:'clear-quality',t:'Нет раздач этого качества · Показать все разрешения',f:function(){
            qualityTouched=true;selection.resolution='all';list(true);
          }});
          else if(!res.pending)menu.push({key:'clear-filters',t:'Сбросить фильтры видео',f:function(){
            selection.format='all';selection.onlySeeded=false;selection.hideCam=false;list(true);
          }});
        }
        present('Торрент Lab TV: '+q,menu,{
          title:q,count:all.length,serial:serial,
          audioText:anyLanguage?'Любой язык':'Русская озвучка',
          filterText:[anyLanguage||selection.studio==='all'?'':voice,selection.format==='hdr'?'HDR / Dolby Vision':selection.format==='sdr'?'SDR':'',
            selection.onlySeeded?'Есть сиды':'',selection.sort==='size'?'Сначала меньшие':selection.sort==='seeds'?'По сидам':''].filter(Boolean).join(' · '),
          page:res.pending?'Ещё источников: '+res.pending:all.length>ranked.length?'Показано '+ranked.length:'',
          rule:[res.pending&&!ranked.length?'Ждём остальные источники':serial?'Выбери раздачу — откроются серии':'Выбери раздачу — начнётся предзагрузка',
            anyLanguage?'Любой язык':'Только русская озвучка',
            selection.format==='hdr'?'HDR / Dolby Vision':selection.format==='sdr'?'SDR':''].filter(Boolean).join('  ·  '),
          reset:reset===true,progressive:progressive===true,preferred:keep?'lab-continue':preferred
        });
      }
      function chooseSeason(){
        var available=Object.create(null), unknown=0;
        var eligible=rank(res.entries,Object.assign({},selection,{season:'all'}),Date.now());
        // Count visible matches for the current quality, but do not hide seasons
        // detected under another quality: the user can still select them.
        res.entries.forEach(function(o){(o.seasons||[]).forEach(function(n){available[n]=0;});});
        (Array.isArray(movie.seasons)?movie.seasons:[]).slice(0,100).forEach(function(entry){
          if(!entry||entry.season_number==null)return;
          var n=Number(entry.season_number);
          if(Number.isInteger(n)&&n>=0&&n<=199)available[n]=0;
        });
        var catalog=Number(movie.number_of_seasons);
        if(Number.isInteger(catalog)&&catalog>0&&catalog<=50)for(var n=1;n<=catalog;n++)available[n]=0;
        eligible.forEach(function(o){if(!(o.seasons||[]).length)unknown++;else o.seasons.forEach(function(n){available[n]++;});});
        var values=['all'].concat(Object.keys(available).map(Number).sort(function(a,b){return a-b;}));
        if(res.entries.some(function(o){return !(o.seasons||[]).length;}))values.push('unknown');
        show('Сезон в раздаче',values.map(function(v){
          var count=v==='all'?eligible.length:v==='unknown'?unknown:available[v];
          return {t:seasonName(v)+' · '+count,selected:selection.season===v,f:function(){selection.season=v;list(true);}};
        }),function(){list();},true);
      }
      function more(){
        var rows=[
          {t:'Цвет: '+({all:'любой',hdr:'HDR / Dolby Vision',sdr:'SDR'}[selection.format]),
            f:function(){selection.format=({all:'hdr',hdr:'sdr',sdr:'all'}[selection.format]);list(true);}},
          {t:'Экранки: '+(selection.hideCam?'скрыты':'видны'),f:function(){selection.hideCam=!selection.hideCam;list(true);}},
          {t:'Только с сидами · '+(selection.onlySeeded?'да':'нет'),f:function(){selection.onlySeeded=!selection.onlySeeded;list(true);}},
          {t:'Сортировка · '+({speed:'по скорости и сидам',seeds:'по сидам',size:'сначала меньший размер'}[selection.sort]),f:function(){
            show('Сортировка',[['speed','По замерам скорости, затем по сидам'],['seeds','Больше сидов'],['size','Меньший размер']].map(function(v){
              return {t:v[1],selected:v[0]===selection.sort,f:function(){selection.sort=v[0];list(true);}};
            }),more,true);
          }},
          {t:'Сбросить все фильтры',f:function(){
            qualityTouched=true;selection={studio:'all',resolution:'all',season:'all',format:'all',hideCam:true,onlySeeded:false,sort:'speed'};
            saved.setQuality('all');list(true);
          }},
          {t:'Повторить поиск',f:restart},
          {t:'Источники',f:function(){
            show('Источники',(res.sources||[]).map(function(x){
              return {t:x.name+' · '+(x.disabled?'выключен в TorrServer':x.error?'недоступен: '+x.error:x.count+' результатов до очистки дублей'),f:more};
            }),more,true);
          }}
        ];
        if(batch)rows.push({t:'Остановить замер скорости',f:function(){batch.abort();list();}});
        else rows.push({t:'Проверить скорость активных раздач',f:function(){runObserve(rank(res.entries,selection,Date.now()));list();}});
        show('Фильтры и источники',rows,list,true);
      }
      function runObserve(rows) {
        if(batch||observing)return toast('Уже читаю статистику');
        if(!rows.length)return toast('Нет раздач под эти фильтры');
        var ctrl=new AbortController(), timeLimit=setTimeout(function(){ctrl.abort();},14000);
        batch=ownObservation=ctrl;
        toast('Проверяю только активные раздачи…');
        (async function(){
          try{
            var results=await observe(rows,ctrl.signal);
            if(ctrl.signal.aborted)return;
            rows.forEach(function(r){
              if(results[r.hash])r.measured=memo[r.hash]=results[r.hash];
              else {r.measured=null;delete memo[r.hash];}
            });
            var count=Object.keys(results).length;
            toast(count?'Получена скорость активных раздач: '+count:
              'Нет новых замеров. Сравнивай по сидам.');
          }catch(e){if(!ctrl.signal.aborted)toast(e.message);}
          finally {
            clearTimeout(timeLimit);batch=null;ownObservation=null;
            if(!launching&&!busyOpening&&screen&&screen.isActive&&screen.isActive()&&
              (!L.Controller.enabled||(L.Controller.enabled()||{}).name==='content'))list();
          }
        }());
      }
      var fileRequest=null, fileFailures=Object.create(null);
      function audioStillAvailable(o){
        if(res.entries.some(function(item){return item.hash===o.hash&&voiceMatch(item,selection.studio);}))return true;
        toast('Данные о звуке изменились. Выбери другую раздачу.');
        backToReleaseList();
        return false;
      }
      function seriesFiles(o,exact,fromContinue,extended){
        if(screen&&!screen.isActive())return;
        if(!audioStillAvailable(o))return;
        if(launching||serialLaunching)return toast('Уже открываю раздачу');
        if(!playbackBase(true))return toast('В Lampa должен быть выбран TorrServer на этом телевизоре');
        if(batch)batch.abort();
        launching=true;
        var ctl=new AbortController(), stopLoading=function(){};
        var scope=historyProfile(L);
        if(fileRequest)fileRequest.abort();fileRequest=ctl;
        function cancel(){ctl.abort();}
        if(screen&&screen.showBusy)stopLoading=screen.showBusy(o,cancel);
        else if(L.Loading&&L.Loading.start&&L.Loading.stop){
          L.Loading.start(cancel,'Получаю список серий…');
          stopLoading=function(){L.Loading.stop();stopLoading=function(){};};
        }
        findVideos(o,ctl.signal,extended).then(function(files){
          if(ctl.signal.aborted||(screen&&!screen.isActive())){stopLoading();return;}
          if(scope!==historyProfile(L)){stopLoading();return backToReleaseList();}
          var chosenSeason=!exact&&typeof selection.season==='number'?selection.season:null;
          delete fileFailures[o.hash];o.fileProblem=false;
          var data=releaseEpisodeRows(L,files,movie,o.title,chosenSeason), meta=Object.create(null);
          var serverTimes=Object.create(null);
          var remote=services.server.load(o.hash,ctl.signal), remoteReady=false;
          if(chosenSeason!==null&&!data.rows.length&&data.availableSeasons.length===0&&o.seasons.length===1&&o.seasons[0]===chosenSeason){
            data=releaseEpisodeRows(L,files,movie,o.title,null);
          }
          if(chosenSeason!==null&&!data.rows.length){
            stopLoading();
            show('В этой раздаче нет файлов: '+seasonName(chosenSeason),[
              {t:'К раздачам выбранного сезона',f:backToReleaseList},
              {t:'Выбрать другой сезон',f:chooseSeason},
              {t:'Показать файлы всех сезонов этой раздачи',f:function(){
                selection.season='all';seriesFiles(o,null,false);
              }}
            ],backToReleaseList,true);
            return;
          }
          var seasonIds=Array.from(new Set(data.rows.map(function(row){return row.season;}).filter(function(n){return n!==null;}))).slice(0,20);
          var lastEpisode=exact||saved.lastEpisode(movie,o.hash);
          var exactIndex=savedEpisodeIndex(data.rows,lastEpisode);
          if(exact&&exactIndex<0)throw new Error('Сохранённая серия недоступна в этой раздаче');
          var filePage=0, started=false, timer, resolved;
          function point(r){
            var t=playbackProgress(L,o,r.file,movie,r.season,r.episode,r.ambiguous);
            var entry=saved.episode(movie,o.hash,r);
            return resumePoint(t,entry,0);
          }
          function completed(r,t){
            return t&&(t.updated>0||t.time>0||t.percent>0)?watchedFromTimeline(t):saved.watched(movie,r);
          }
          function initial(){
            if(exactIndex>=0){
              var last=data.rows[exactIndex];
              if(!completed(last,point(last))||last.ambiguous)return exactIndex;
              var next=data.rows[exactIndex+1];
              if(next&&!next.ambiguous&&next.season===last.season&&next.episode===last.episode+1&&!completed(next,point(next)))return exactIndex+1;
              return exactIndex;
            }
            var first=data.rows.findIndex(function(r){return !completed(r,point(r));});
            return first<0?0:first;
          }
          var ready=new Promise(function(done){resolved=done;});
          function open(){
            if(started)return;
            if(scope!==historyProfile(L)||ctl.signal.aborted||(screen&&screen.dead)||(screen&&screen.isActive&&!screen.isActive())){started=true;clearTimeout(timer);stopLoading();resolved();return;}
            started=true;clearTimeout(timer);stopLoading();var i=initial();filePage=Math.floor(i/12);choose(data.rows[i]&&data.rows[i].file.id);resolved();
          }
          var visibleEpisodeRows=[], voice=releaseSummary(o,selection.studio).voice.split(' / ')[0]||o.audio;
          function decorate(row,o){
            var ep=meta[row.season+':'+row.episode]||{};
            var num=row.numbers.length>1?row.numbers.join(', '):row.episode;
            var label=row.episode===null?row.name:
              (row.numbers.length>1?seasonName(row.season)+' · Серии '+num:episodeLabel(row.season,num))+
              (ep.name?' · '+ep.name:'')+(row.ambiguous?' · '+row.name:'');
            var t=point(row), watched=completed(row,t);
            var remoteTime=serverTimes[row.file.id];
            var last=saved.lastEpisode(movie,o.hash)||lastEpisode;
            var state=watched?'Просмотрено':t&&t.time>0?continueLabel({seconds:t.time}):
              remoteTime&&t&&!t.updated?'TorrServer · '+continueLabel({seconds:remoteTime}).split(' · ').pop():'';
            if(!state&&last&&savedEpisodeIndex([row],last)>=0)state='Последний выбор';
            var badge=row.episode===null?'Файл '+row.file.id:row.numbers.length>1?num:(row.episode<10?'0':'')+row.episode;
            var caption=row.ambiguous||row.episode===null?row.name:ep.name||(row.numbers.length>1?'Серии '+num:num+' серия');
            return {episode:true,t:label,caption:caption,badge:badge,season:row.season,
              resume:!watched&&t&&t.time>0?continueLabel({seconds:t.time}).split(' · ').pop():'',
              status:state,seen:!!watched,server:!!(!watched&&remoteTime&&t&&!t.updated&&!t.time&&!t.percent),art:on(setting('labtv_light',false))?null:episodeArt(ep,movie)};
          }
          function choose(focused){
            visibleEpisodeRows=[];
            var rows=data.rows.slice(filePage*12,(filePage+1)*12).map(function(row,index){
              var entry=decorate(row,o);
              entry.position=filePage*12+index+1;
              entry.selected=focused==null?index===0:Number(row.file.id)===Number(focused);
              entry.f=function(){
                if(ctl.signal.aborted||scope!==historyProfile(L))return backToReleaseList();
                var t=point(row);
                if(!remoteReady&&t&&!t.time&&!t.percent&&!t.updated){
                  remote.then(function(){
                    if(ctl.signal.aborted||scope!==historyProfile(L)||screen&&!screen.isActive())return;
                    entry.f();
                  });
                  return;
                }
                var sec=serverTimes[row.file.id];
                function launch(serverTime){
                  if(scope!==historyProfile(L))return backToReleaseList();
                  openSeriesFile(o,row,files,data.maps[row.season],function(){
                  if(scope!==historyProfile(L)||ctl.signal.aborted)return backToReleaseList();
                  var i=savedEpisodeIndex(data.rows,saved.lastEpisode(movie,o.hash));
                  if(i>=0){filePage=Math.floor(i/12);choose(data.rows[i].file.id);}
                  else choose(row.file.id);
                },backToReleaseList,false,serverTime,scope);
                }
                if(sec&&t&&!t.updated&&!t.time&&!t.percent&&!completed(row,t)){
                  show('Позиция общего TorrServer',[
                    {t:continueLabel({seconds:sec}),f:function(){launch(sec);}},
                    {t:'С начала',f:function(){launch(0);}}
                  ],function(){choose(row.file.id);},true);
                }else launch(0);
              };
              visibleEpisodeRows.push({row:row,entry:entry});
              return entry;
            });
            if(filePage)rows.unshift({t:'Предыдущие серии',f:function(){
              var lastId=data.rows[filePage*12-1].file.id;
              filePage--;choose(lastId);
            }});
            if((filePage+1)*12<data.rows.length)rows.push({t:'Следующие серии',f:function(){filePage++;choose();}});
            var range=data.rows.length>12?'  ·  '+(filePage*12+1)+'–'+Math.min((filePage+1)*12,data.rows.length)+' из '+data.rows.length:'';
            show('Серии в раздаче'+(chosenSeason!==null?' · '+seasonName(chosenSeason):'')+range,rows,backToReleaseList,true,false,{
              name:movie.name||movie.title||movie.original_name||'Серии',total:data.rows.length,
              format:[o.resolutionLabel||o.resolution,voice].filter(Boolean).join('  ·  ')
            });
          }
          remote.then(function(times){
            remoteReady=true;
            if(ctl.signal.aborted||scope!==historyProfile(L))return;
            serverTimes=times;
            if(started&&Object.keys(times).length)metadata(null);
          });
          function metadata(payload){
            if(ctl.signal.aborted||scope!==historyProfile(L)||screen&&screen.dead)return;
            seasonIds.forEach(function(n){
              var eps=payload&&payload[n]&&payload[n].episodes;
              if(Array.isArray(eps))eps.forEach(function(ep){if(ep&&Number(ep.episode_number)>0)meta[n+':'+ep.episode_number]=ep;});
            });
            if(!started){open();return;}
            visibleEpisodeRows.forEach(function(x){
              var detail=decorate(x.row,o);
              Object.assign(x.entry,detail);
              if(x.entry.refresh)x.entry.refresh();
            });
          }
          if(!seasonIds.length||!movie.id||!L.Api||typeof L.Api.seasons!=='function'){open();return ready;}
          timer=setTimeout(open,240);
          try{L.Api.seasons(movie,seasonIds,metadata);}catch(_){open();}
          return ready;
        }).catch(function(e){
          if(ctl.signal.aborted){stopLoading();return;}
          return serverReady(ctl.signal).then(function(online){
            stopLoading();
            if(ctl.signal.aborted||(screen&&!screen.isActive()))return;
            if(online&&(e.metadata||e.noVideo)){fileFailures[o.hash]=true;o.fileProblem=true;}
            var alternatives=online&&!exact?rank(res.entries,selection,Date.now()).filter(function(r){
              return r.hash!==o.hash&&!fileFailures[r.hash]&&r.seeds>0&&
                (typeof selection.season==='number'||o.seasons.length===1&&r.seasons.indexOf(o.seasons[0])>=0);
            }):[];
            var next=alternatives[0], choices=[];
            if(next)choices.push({t:'Открыть другую раздачу',status:[next.resolutionLabel,next.size,'Сиды '+next.seeds].filter(Boolean).join('   ·   '),f:function(){seriesFiles(next,null,false);}});
            show(online?(e.noVideo?'В раздаче нет подходящих видеофайлов':e.metadata?'Не удалось получить список серий':exact?'Не удалось восстановить сохранённую серию':'Не получен список файлов раздачи'):'Локальный TorrServer недоступен',choices.concat([
              {t:e.metadata?'Подождать ещё до 45 секунд':'Повторить',f:function(){seriesFiles(o,exact,fromContinue,true);}},
              {t:fromContinue?'Повторить поиск раздач':'К раздачам',f:function(){if(fromContinue){if(screen&&!screen.dead)L.Activity.backward();retry();}else backToReleaseList();}}
            ]),backToReleaseList,true,true);
          });
        }).finally(function(){launching=false;});
      }
      async function openSeriesFile(o,row,files,nativeMap,reopen,backToList,continueExisting,serverTime,scope){
          if(scope!==historyProfile(L))return backToList();
          if(!audioStillAvailable(o))return;
          if(serialLaunching)return toast('Уже запускаю серию');
          serialLaunching=true;
          try {
          var file=row.file, season=row.season, episode=row.episode;
          var ordered=season!==null&&episode!==null&&!row.ambiguous ?
            episodeQueue(files,file,season,episode,null,nativeMap) : [{file:file,episode:episode}];
          var queue=ordered.map(function(x){
            var title=x.episode===null?String(x.file.path||x.file.name).split(/[\\/]/).pop():episodeLabel(season,x.episode);
            var entry={title:playerTitle(L,escape(title),selection.studio),url:stream(o,x.file),torrent_hash:o.hash,id:Number(x.file.id),season:season,episode:x.episode,card:movie,path:x.file.path||x.file.name};
            var timeline=playbackProgress(L,o,x.file,movie,season,x.episode,row.ambiguous);
            var localEntry=saved.episode(movie,o.hash,{file:x.file,season:season,episode:x.episode,ambiguous:row.ambiguous});
            timeline=resumePoint(timeline,localEntry,x.file.id===file.id?serverTime:0);
            if(timeline)entry.timeline=timeline;
            return entry;
          });
          var ctrl=new AbortController(), hw=L.Loading&&typeof L.Loading.start==='function'&&typeof L.Loading.setProgress==='function'&&typeof L.Loading.stop==='function';
          if(!hw)return toast('В этой версии Lampa недоступно окно предзагрузки серии');
          restorePlaybackFocus(L,screen);
          {
            L.Loading.start(function(){ctrl.abort();},'Предзагрузка серии…',{media:queue[0]});
            var error;
            try{await preloadEpisode(o,file,L,ctrl.signal,{continueExisting:continueExisting});}
            catch(e){error=e;}
            finally{L.Loading.stop();}
            if(screen&&!screen.isActive())return;
            if(scope!==historyProfile(L))return backToList();
            if(ctrl.signal.aborted){if(reopen)reopen();return;}
            if(!audioStillAvailable(o))return;
            if(error){
              var choices=(error.code==='limit'||error.code==='limit-idle')?[{t:'Продолжить ожидание',f:function(){openSeriesFile(o,row,files,nativeMap,reopen,backToList,true,serverTime,scope);}}]:
                [{t:'Повторить',f:function(){openSeriesFile(o,row,files,nativeMap,reopen,backToList,false,serverTime,scope);}}];
              choices.push({t:'К раздачам',f:backToList});
              show(error.message,choices,reopen,true);
              return;
            }
          }
          if(!ctrl.signal.aborted&&(!screen||screen.isActive())){
            restorePlaybackFocus(L,screen);
            var clearReturn=watchPlaybackReturn(L,screen,reopen);
            var cancelHistory=playbackHistory.startSeries(queue,o,movie,row.ambiguous);
            try{L.Player.play(Object.assign({},queue[0],{playlist:queue}));}
            catch(err){cancelHistory();clearReturn();throw err;}
          }
          } catch(e){toast(e.message);} finally{serialLaunching=false;}
        }
      function playMovie(o){
        if(screen&&!screen.isActive())return;
        if(!audioStillAvailable(o))return;
        if(busyOpening)return;
        if(batch)batch.abort();
        busyOpening=true;
        var cancelTracking=playbackHistory.expectMovie(o,movie,selection.studio);
        var unlockTimer;
        function unlock(){clearTimeout(unlockTimer);unlockTimer=setTimeout(function(){busyOpening=false;},500);}
        unlockTimer=setTimeout(unlock,18000);
        try{nativeTorrent(L,o,movie,unlock);}
        catch(e){unlock();cancelTracking();toast(e.message);}
        finally{if(!L.Listener||!L.Listener.follow)unlock();}
      }
      function drawFirst(){
        finishQuality();
        decorateItems();return list(false,false);
      }
      drawFirst();
      return {alive:stillOpen,update:function(next){
        res=next;finishQuality();decorateItems();if(stillOpen())list(false,true);
      }};
    }
    async function queryForCard(names,options){
      // Read flags only from the local server. Never store its settings payload.
      options.disabled=Object.create(null);
      try{
        var flags=await json('/settings',{action:'get'},650,options.signal);
        if(flags.EnableRutorSearch===false)options.disabled.RuTor=true;
        if(flags.EnableTorznabSearch===false)options.disabled.Torznab=true;
        flags=null;
      }catch(_){}
      options.includeAllAudio=true;
      var results=await searchReleases(names,options);
      // Try one Latin alias only after a successful search with no matching film.
      if(!results.entries.length&&options.card.alternate&&!options.signal.aborted&&results.sources.some(function(s){return s.success;})){
        var extra=await searchReleases([options.card.alternate],options);
        if(extra.entries.length)results=extra;
      }
      var locals=results.sources.filter(function(s){return s.name==='RuTor'||s.name==='Torznab';});
      if(!results.entries.length&&locals.some(function(s){return !s.disabled;})&&locals.every(function(s){return s.disabled||s.error&&!/^HTTP 400$/.test(s.error);}))
        results.localOffline=!await serverReady(options&&options.signal);
      return results;
    }
    var activeSearch=null;
    function currentActivity(){return L.Activity&&typeof L.Activity.active==='function'?L.Activity.active():null;}
    function sameActivity(a,b){return !a||!b||a===b||!!(a.activity&&a.activity===b.activity);}
    L.Listener.follow('activity',function(e){
      var job=activeSearch;
      if(job&&e&&e.type==='start'&&!job.opening&&!job.alive())job.ctrl.abort();
    });
    L.Listener.follow('full',function(e) {
      if(e.type!=='complite'||!e.data||!e.data.movie)return;
      var movie=e.data.movie, body=e.body?root.$(e.body):null;
      if((!body||!body.length)&&e.object&&e.object.activity)body=e.object.activity.render();
      if(!body||!body.length)return;
      var direct=body.find('.full-start-new__buttons, .full-start__buttons').first();
      var area=direct.length?direct:body.find('.buttons--container').first();
      if(!area.length||body.find('.view--torrent-lab-tv').length)return;
      var el=root.$('<div class="full-start__button selector view--torrent-lab-tv"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3v15m-4-4 4 4 4-4m6 7V6m-4 4 4-4 4 4"/></svg><span>Торрент Lab TV</span></div>');
      if(direct.length){
        el.addClass('labtv-direct').css({display:'inline-flex',width:'auto',maxWidth:'none',gap:'.4em',alignItems:'center',padding:'0 .72em',whiteSpace:'nowrap'});
        el.find('span').attr('style','display:block!important;position:static!important;padding:0!important;margin:0!important;font-size:.92em;');
        el.find('svg').attr('style','display:block!important;width:1em;height:1em;flex:none;margin:0!important;');
      }
      el.on('hover:enter',function(){
        var names=russianFirst([movie.title||movie.name,movie.original_title||movie.original_name]);
        var serial=isSeriesCard(movie), node=body[0];
        async function work(){
          if(!names.length||(node&&node.isConnected===false))return;
          if(activeSearch&&activeSearch.node===body&&activeSearch.alive()&&!activeSearch.viewer)return;
          if(activeSearch)activeSearch.ctrl.abort();
          var ctrl=new AbortController(), origin=currentActivity(), task, partialTimer=null, latestPartial=null;
          task={node:body,ctrl:ctrl,viewer:null,opening:false,alive:function(){
            return activeSearch===task&&!ctrl.signal.aborted&&!(node&&node.isConnected===false)&&
              (task.viewer?task.viewer.alive():sameActivity(origin,currentActivity()));
          }};
          activeSearch=task;var searchNote=setTimeout(function(){if(task.alive()&&!task.viewer)toast('Ищу раздачи…');},900);
          function display(result){
            if(!task.alive()){ctrl.abort();return;}
            if(!task.viewer&&!result.entries.length&&result.pending)return;
            if(task.viewer){task.viewer.update(result);return;}
            task.opening=true;
            try{task.viewer=listing(result,names[0],movie,serial,work,ctrl,function(){
              setTimeout(function(){
                if(!sameActivity(origin,currentActivity())||!el[0].isConnected||!el[0].offsetParent)return;
                var mode=L.Controller.enabled&&L.Controller.enabled();
                if(!mode||!['content','full_start'].includes(mode.name))return;
                var current=body.find('.selector.focus').first();
                if(!current.length||current.hasClass('button--play'))L.Controller.collectionFocus(el[0],node,true);
              },160);
            });}
            finally{task.opening=false;}
          }
          try{
            if(portable){
              var state=await preparePortable(L,function(){return serverReady(ctrl.signal);});
              if(!task.alive())return;
              if(state!=='ready'){setupHelp(state,work);return;}
            }
            var opts={L:on(setting('labtv_parser',portable&&parserConfigured(L)))?L:null,force:true,signal:ctrl.signal,card:cardIdentity(movie),onPartial:function(result){
              // Coalesce responses from the same event-loop turn, without waiting for slow sources.
              if(!result.entries.length||!result.pending)return;
              latestPartial=result;
              if(partialTimer===null)partialTimer=setTimeout(function(){
                partialTimer=null;if(latestPartial)display(latestPartial);
              },task.viewer?90:0);
            }};
            var result=await queryForCard(names,opts);
            if(partialTimer!==null){clearTimeout(partialTimer);partialTimer=null;}
            if(task.alive())display(result);
          }catch(e){
            if(task.alive())show('Не удалось выполнить поиск',[{t:'Повторить поиск',f:work}],null,true);
          }finally{clearTimeout(searchNote);if(partialTimer!==null)clearTimeout(partialTimer);if(activeSearch===task)activeSearch=null;}
        }
        return work();
      });
      var watch=direct.length?direct.find('.button--play').first():null;
      if(watch&&watch.length)el.insertAfter(watch);
      else if(direct.length)area.prepend(el);
      else area.append(el);
      if(direct.length){
        setTimeout(function(){focusNewCard(L,body,area,el);},115);
        setTimeout(function(){focusNewCard(L,body,area,el);},420);
      }
      if(!portable&&direct.length){
        function hideModsButton(){
          direct.children('.full-start__button').each(function(){
            var b=root.$(this);
            var label=String(b.text()||b.attr('aria-label')||'').trim().toLowerCase().replace(/[\s'’]/g,'');
            if(label==='mods'||label==='modss'){
              b.removeClass('selector');
              this.style.setProperty('display','none','important');
            }
          });
        }
        hideModsButton();
        if(root.MutationObserver){
          var cardObserver=new root.MutationObserver(hideModsButton);
          cardObserver.observe(direct[0],{childList:true,subtree:true});
          setTimeout(function(){cardObserver.disconnect();},8000);
        }
      }
    });
  }
  // integration
  if(typeof module==='object'&&module.exports) module.exports={playerTitle,markMovie,releaseArt,releaseSummary,rowDetails,seedText,parserConfigured,preparePortable,serverHistory,scopedLabState,resumePoint,continueLabel,playbackServices,releaseSeasons:releaseSeasons,russianAudio:russianAudio,russianFirst:russianFirst,seasonMatch:seasonMatch,labState:labState,savedEpisodeIndex:savedEpisodeIndex,installPlaybackHistory:installPlaybackHistory,historyProfile:historyProfile,localWatchJournal:localWatchJournal,installLocalWatchPanel:installLocalWatchPanel,playbackProgress:playbackProgress,watchedFromTimeline:watchedFromTimeline,serverReady:serverReady,releaseEpisodeRows:releaseEpisodeRows,searchSeriesReleases:searchReleases,episodeQueries:episodeQueries,pickEpisodeFile:pickEpisodeFile,episodeQueue:episodeQueue,nativeEpisodeMap:nativeEpisodeMap,selectSeriesFile:selectSeriesFile,episodeArt:episodeArt,restorePlaybackFocus:restorePlaybackFocus,focusNewCard:focusNewCard,preloadEpisode:preloadEpisode,watchPlaybackReturn:watchPlaybackReturn,cardIdentity:cardIdentity,audioMetadata:audioMetadata,normalize:normalize,infoHash:infoHash,videoFiles:videoFiles,search:search,observe:observe,tags:tags,rank:rank,nativeTorrent:nativeTorrent,registerScreen:registerScreen,officialPoster:officialPoster,installPosterRecovery:installPosterRecovery};
  if(root.Lampa && root.Lampa.Listener && !root.torrentLabTVLoaded) {
    if(!root.torrentLabEarlyInit&&root.Lampa.Timeline&&root.Lampa.Player){
      root.torrentLabEarlyInit=true;
      playbackServices(root.Lampa);
    }
    installPosterRecovery();
    if(root.appready)boot();
    else root.Lampa.Listener.follow('app',function(e){if(e.type==='ready')boot();});
  }
}(typeof window==='object'?window:globalThis));
