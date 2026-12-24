(function(){
const D=window.WX_DATA||{},NO_TTS=!!D.noVoice;
const CSS=`*{box-sizing:border-box;-webkit-font-smoothing:antialiased;margin:0;padding:0;-webkit-tap-highlight-color:transparent}
:root{--bg:#EDEDED;--nav:#EDEDED;--room:#EDEDED;--pb:#FFF;--mb:#95EC69;--tx:#191919;--mt:#888;--lnk:#576B95;--ac:#07C160;--bd:rgba(0,0,0,.07);--inp:#FFF;--card:#FFF;--sub:#F7F7F7;--qt:rgba(0,0,0,.06);--trbg:rgba(255,255,255,.58)}
body.dark{--bg:#111;--nav:#191919;--room:#111;--pb:#2C2C2C;--mb:#3EB575;--tx:#E5E5E5;--mt:#7D7D7D;--lnk:#7D90A9;--ac:#07C160;--bd:rgba(255,255,255,.08);--inp:#252525;--card:#1E1E1E;--sub:#252525;--qt:rgba(255,255,255,.08);--trbg:rgba(255,255,255,.06)}
html,body{width:100%;height:100vh;background:var(--bg);color:var(--tx);font-family:-apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;display:flex;flex-direction:column;overflow:hidden}
.dual-env{width:100%;max-width:480px;margin:0 auto;padding:4px 10px;background:#191919;color:#07C160;display:flex;justify-content:space-between;font-size:10px;font-weight:700;flex-shrink:0;white-space:nowrap;overflow-x:auto}
.wx-toast{position:fixed;top:36px;left:50%;transform:translateX(-50%);z-index:290;background:rgba(0,0,0,.84);color:#FFF;padding:6px 14px;border-radius:16px;font-size:11px;font-weight:700;opacity:0;pointer-events:none;transition:.2s}.wx-toast.on{opacity:1}
.page{flex:1;display:none;flex-direction:column;overflow:hidden;width:100%;max-width:480px;margin:0 auto;background:var(--bg)}.page.show{display:flex}
.hd{height:44px;padding:0 10px;background:var(--nav);display:flex;justify-content:space-between;align-items:center;border-bottom:.5px solid var(--bd);flex-shrink:0;position:relative}
.hd.white{background:var(--card);border-bottom:none}
.hd-c{position:absolute;left:50%;transform:translateX(-50%);font-size:15.5px;font-weight:600;max-width:46%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:pointer}
.ic-b{font-size:12.5px;padding:3px 6px;border-radius:6px;background:transparent;cursor:pointer;font-weight:600;border:none;color:var(--tx)}
.ic-b.pill{background:rgba(128,128,128,.12);font-size:10.5px;padding:3px 7px}
.scroll{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch}
.s-bar{margin:8px 10px;background:var(--card);border-radius:6px;padding:6px;text-align:center;font-size:12px;color:var(--mt)}
.c-row{display:flex;align-items:center;gap:11px;padding:10px 14px;background:var(--card);border-bottom:.5px solid var(--bd);cursor:pointer}
.m-row-it{display:flex;align-items:center;justify-content:space-between;padding:13px 15px;background:var(--card);border-bottom:.5px solid var(--bd);cursor:pointer;font-size:14.5px}
.m-gap{height:8px;background:var(--bg)}
.ava{width:44px;height:44px;border-radius:6px;background:#CED8E2;overflow:hidden;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:13px;color:#333;position:relative;cursor:pointer}
.ava.sm{width:38px;height:38px;border-radius:5px}.ava.xl{width:62px;height:62px;border-radius:8px}
.ava img,.ava svg{width:100%;height:100%;object-fit:cover;display:block}
.red-dot{width:8px;height:8px;border-radius:50%;background:#FA5151;display:inline-block}
.vc-dot{width:7px;height:7px;border-radius:50%;background:#FA5151;align-self:center;flex-shrink:0}
.stream{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:12px 12px 20px;display:flex;flex-direction:column;gap:9px;background:var(--room)}
.sys{text-align:center;font-size:10.5px;color:var(--mt);margin:2px 0}.sys span{background:rgba(128,128,128,.12);padding:2px 8px;border-radius:4px}
.row{display:flex;align-items:flex-start;gap:9px}.row.me{justify-content:flex-end}
.col{display:flex;flex-direction:column;align-items:flex-start;max-width:74%;position:relative}.row.me .col{align-items:flex-end}
.bub{max-width:100%;padding:7.5px 10.5px;border-radius:5px;background:var(--pb);color:var(--tx);font-size:13.5px;line-height:1.42;position:relative;word-break:break-word;box-shadow:0 .5px 1px rgba(0,0,0,.04);cursor:pointer}
.bub::before{content:"";position:absolute;top:11px;left:-5px;border-width:5px 6px 5px 0;border-style:solid;border-color:transparent var(--pb) transparent transparent}
.row.me .bub{background:var(--mb);color:#111}.row.me .bub::before{left:auto;right:-5px;border-width:5px 0 5px 6px;border-color:transparent transparent transparent var(--mb)}
.tr-out{margin-top:3px;padding:3px 8px;border-radius:4px;background:var(--trbg);color:var(--mt);font-size:10.5px;line-height:1.35;border-left:2px solid var(--ac);max-width:100%;word-break:break-word}.tr-out.hide{display:none}
.qt-box{margin-top:3px;padding:4px 8px;border-radius:4px;background:var(--qt);color:var(--mt);font-size:11px;line-height:1.35;max-width:100%;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.pop-menu{position:absolute;top:-36px;left:0;z-index:60;background:#2C2C2C;color:#FFF;border-radius:7px;padding:5px 4px;display:flex;align-items:center;gap:2px;box-shadow:0 4px 12px rgba(0,0,0,.28);white-space:nowrap}
.pop-menu.down{top:auto;bottom:-36px}.row.me .pop-menu{left:auto;right:0}
.pop-menu span{padding:2px 8px;font-size:11px;font-weight:600;cursor:pointer;border-right:.5px solid rgba(255,255,255,.16)}.pop-menu span:last-child{border-right:none}
.qt-bar{display:none;background:var(--nav);padding:5px 10px 2px;border-top:.5px solid var(--bd);flex-shrink:0}.qt-bar.on{display:flex;align-items:center;justify-content:space-between;gap:8px}
.qt-pill{flex:1;background:var(--qt);color:var(--mt);font-size:11px;padding:4px 8px;border-radius:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.more-dot{font-size:11px;opacity:.4;cursor:pointer;padding:4px 2px;align-self:center;user-select:none}
.rp-card{width:215px;border-radius:6px;overflow:hidden;background:#FA9D3B;color:#FFF;cursor:pointer;box-shadow:0 1px 2px rgba(0,0,0,.1)}
.rp-card.tr{background:#F39C12}.rp-card.opened{opacity:.65}.rp-top{padding:11px 12px;display:flex;align-items:center;gap:10px}.rp-bot{background:var(--card);color:var(--mt);font-size:10px;padding:3px 10px}
.loc-card{width:220px;border-radius:6px;overflow:hidden;background:var(--card);border:.5px solid var(--bd);box-shadow:0 1px 3px rgba(0,0,0,.08)}
.loc-map{height:82px;background:linear-gradient(90deg,#E8EFEA 25%,#F4F6F4 25%,#F4F6F4 50%,#DDE8F0 50%,#DDE8F0 75%,#E8EFEA 75%);background-size:44px 44px;position:relative;display:flex;align-items:center;justify-content:center}
.loc-pin{width:22px;height:22px;border-radius:50%;background:#07C160;border:3px solid #FFF;box-shadow:0 2px 6px rgba(0,0,0,.3)}
.vc-bub{display:flex;align-items:center;gap:8px;min-width:110px;cursor:pointer}.vc-bub.playing{color:var(--ac);font-weight:700}
.vc-waves{display:inline-flex;align-items:center;gap:2.5px;height:14px}.vc-waves i{display:inline-block;width:2.5px;background:currentColor;border-radius:2px;height:5px}
.vc-bub.playing .vc-waves i:nth-child(odd){animation:wxw .35s infinite alternate}.vc-bub.playing .vc-waves i:nth-child(even){animation:wxw .35s infinite alternate-reverse}
@keyframes wxw{0%{height:4px}100%{height:14px}}
.st-img{width:76px;height:76px;background:#FFF;border-radius:6px;padding:3px;object-fit:contain;display:block}
.ibar{background:var(--nav);padding:6px 8px;border-top:.5px solid var(--bd);display:flex;align-items:center;gap:6px;flex-shrink:0}
.inp{flex:1;background:var(--inp);border:.5px solid var(--bd);border-radius:5px;padding:7px 10px;font-size:13.5px;color:var(--tx);outline:none}
.send-b{background:var(--ac);color:#FFF;border:none;border-radius:5px;padding:6px 12px;font-size:12.5px;font-weight:600;cursor:pointer}
.dock{width:100%;max-width:480px;margin:0 auto;background:var(--nav);border-top:.5px solid var(--bd);padding:4px 8px 6px;display:flex;justify-content:space-between;align-items:center;flex-shrink:0}
.tabs{display:flex;gap:14px;padding-left:4px}.tab{display:flex;flex-direction:column;align-items:center;font-size:9.5px;color:var(--mt);cursor:pointer}.tab.on{color:var(--ac);font-weight:700}
.sync-b{padding:5px 8px;border-radius:5px;font-size:10px;font-weight:700;border:none;cursor:pointer}
.pnl{background:var(--nav);border-top:.5px solid var(--bd);max-height:230px;overflow-y:auto;display:none}.pnl.on{display:block}
.pgrid{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;padding:16px 14px;text-align:center}
.pit{display:flex;flex-direction:column;align-items:center;gap:5px;font-size:11px;color:var(--mt);cursor:pointer}
.pit-ic{width:48px;height:48px;border-radius:12px;background:var(--card);display:flex;align-items:center;justify-content:center;font-size:21px;border:.5px solid var(--bd)}
.sgrid{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;padding:10px}
.sit{display:flex;flex-direction:column;align-items:center;cursor:pointer;border:1.5px solid transparent;border-radius:8px;padding:3px}.sit.sel{border-color:var(--ac);background:rgba(7,193,96,.1)}
.sit img{width:54px;height:54px;object-fit:contain;background:#FFF;border-radius:6px}
.st-tabs{display:flex;gap:6px;padding:6px 10px;border-bottom:.5px solid var(--bd);overflow-x:auto}
.st-tab{padding:3px 9px;border-radius:12px;font-size:10.5px;background:var(--card);color:var(--mt);cursor:pointer;white-space:nowrap}.st-tab.on{background:var(--ac);color:#FFF;font-weight:700}
.mdl{position:fixed;inset:0;z-index:260;background:rgba(0,0,0,.62);display:none;align-items:center;justify-content:center;padding:18px}.mdl.on{display:flex}
.as-mask{position:fixed;inset:0;z-index:210;background:rgba(0,0,0,.55);display:none;align-items:flex-end;justify-content:center}.as-mask.on{display:flex}
.as-sheet{width:100%;max-width:480px;background:var(--bg);border-radius:14px 14px 0 0;overflow:hidden;animation:asUp .2s ease}
@keyframes asUp{from{transform:translateY(100%)}to{transform:translateY(0)}}
.as-item{background:var(--card);padding:15px;text-align:center;font-size:15.5px;font-weight:500;color:var(--tx);border-bottom:.5px solid var(--bd);cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px}
.as-cancel{margin-top:8px;background:var(--card);padding:15px 15px 22px;text-align:center;font-size:15.5px;color:var(--tx);cursor:pointer}
.call-mdl{position:fixed;inset:0;z-index:220;background:linear-gradient(180deg,#1F232A,#111317);color:#FFF;display:none;flex-direction:column;align-items:center;justify-content:space-between;padding:36px 16px 18px;text-align:center;overflow:hidden}.call-mdl.on{display:flex}
.cm-vid-bg{position:absolute;inset:0;background-size:cover;background-position:center;z-index:0;transition:background-image .25s ease}
.cm-vid-bg.blur{filter:blur(14px) brightness(.5);transform:scale(1.08)}
.cm-vid-grad{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.4) 0%,transparent 22%,transparent 65%,rgba(0,0,0,.78) 100%);z-index:1;pointer-events:none}
.cm-layer{position:relative;z-index:2;width:100%;max-width:440px}
.cm-top-bar{display:flex;justify-content:space-between;align-items:flex-start;width:100%}
.cm-pip{width:92px;height:132px;border-radius:10px;background:rgba(20,22,28,.82);border:1.5px solid rgba(255,255,255,.42);overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:10px;box-shadow:0 6px 20px rgba(0,0,0,.5);flex-shrink:0;cursor:pointer;position:relative;transition:transform .15s}.cm-pip:active{transform:scale(.95)}
.cm-pip img{width:100%;height:100%;object-fit:cover;display:block}
.cm-pip-tag{position:absolute;bottom:4px;left:50%;transform:translateX(-50%);background:rgba(0,0,0,.52);color:rgba(255,255,255,.9);font-size:8.5px;padding:1px 5px;border-radius:6px;white-space:nowrap}
.cm-ava-wrap{position:relative;width:88px;height:88px;margin:18px auto;display:flex;align-items:center;justify-content:center}
.cm-ring{position:absolute;inset:-8px;border-radius:18px;border:2px solid rgba(7,193,96,.7);animation:wxRing 1.5s cubic-bezier(.2,.6,.4,1) infinite}.cm-ring.r2{animation-delay:.75s}
@keyframes wxRing{0%{transform:scale(.95);opacity:.9}100%{transform:scale(1.48);opacity:0}}
.cm-conn-box{width:100%;background:rgba(15,17,22,.56);backdrop-filter:blur(10px);border:.5px solid rgba(255,255,255,.16);padding:11px 12px;border-radius:13px;text-align:left;font-size:12.5px;line-height:1.45;animation:fadeUp .35s ease;margin-bottom:14px}
@keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
.cm-btns{display:flex;gap:28px;align-items:center;justify-content:center}
.cm-cir{width:54px;height:54px;border-radius:50%;background:rgba(255,255,255,.18);color:#FFF;border:none;font-size:19px;cursor:pointer;backdrop-filter:blur(10px);display:flex;align-items:center;justify-content:center}.cm-cir.hang{background:#FA5151;width:60px;height:60px;font-size:21px}
.cm-lbl{font-size:10px;color:rgba(255,255,255,.85);margin-top:5px;text-shadow:0 1px 2px rgba(0,0,0,.6)}
.cm-mini-foot{margin-top:14px;display:flex;justify-content:center;align-items:center;gap:14px;font-size:10px;color:rgba(255,255,255,.52)}.cm-mini-foot span{cursor:pointer;padding:2px 4px}
.vid-tab{flex:1;padding:6px;text-align:center;font-size:11.5px;font-weight:700;border-radius:6px;cursor:pointer;background:var(--sub);color:var(--mt)}.vid-tab.on{background:var(--ac);color:#FFF}
.rp-pop{width:260px;background:linear-gradient(180deg,#F25543,#D94333);border-radius:14px;padding:24px 18px;text-align:center;color:#FFE2B1;box-shadow:0 10px 30px rgba(0,0,0,.4)}
.rp-kai{width:64px;height:64px;border-radius:50%;background:#EBCD99;color:#333;font-size:24px;font-weight:900;border:none;margin:20px auto 8px;cursor:pointer;display:flex;align-items:center;justify-content:center}
.srv-top{margin:10px;background:#07C160;border-radius:10px;padding:22px 10px;display:grid;grid-template-columns:1fr 1fr;text-align:center;color:#FFF;font-weight:700;font-size:14px}
.srv-box{margin:10px;background:var(--card);border-radius:10px;padding:12px}.srv-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;text-align:center;font-size:11px;margin-top:10px}
.mom-cov{height:195px;background:linear-gradient(135deg,#2C3446,#463859);background-size:cover;background-position:center;position:relative;margin-bottom:38px}
.mom-prof{position:absolute;right:14px;bottom:-22px;display:flex;flex-direction:column;align-items:flex-end}
.pf-hd{background:var(--card);padding:14px 18px 20px;display:flex;gap:15px;align-items:flex-start;border-bottom:.5px solid var(--bd)}
.pf-info h2{font-size:19px;font-weight:700;display:flex;align-items:center;gap:6px}.pf-meta{font-size:12.5px;color:var(--mt);margin-top:4px;line-height:1.55}
.pf-cell{background:var(--card);padding:14px 18px;border-bottom:.5px solid var(--bd);cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:12px}
.pf-thumbs{display:flex;gap:6px;flex:1;overflow:hidden;margin-left:14px}.pf-th{width:46px;height:46px;border-radius:4px;background:var(--sub);display:flex;align-items:center;justify-content:center;font-size:18px;overflow:hidden;flex-shrink:0;border:.5px solid var(--bd)}
.pf-act{background:var(--card);padding:14px;text-align:center;color:var(--lnk);font-size:15px;font-weight:600;border-bottom:.5px solid var(--bd);cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px}
.alb-wrap{background:var(--card);min-height:100%}
.alb-cov{height:225px;background:linear-gradient(145deg,#252B3B,#463956);background-size:cover;background-position:center;position:relative}
.alb-cov::after{content:"";position:absolute;left:0;right:0;bottom:0;height:60px;background:linear-gradient(transparent,rgba(0,0,0,.38));pointer-events:none}
.alb-nav{position:absolute;top:0;left:0;right:0;height:44px;padding:0 12px;display:flex;justify-content:space-between;align-items:center;z-index:5;color:#FFF}
.alb-prof{position:absolute;right:14px;bottom:-22px;z-index:6;display:flex;align-items:flex-end;gap:12px}
.alb-pname{color:#FFF;font-size:17px;font-weight:700;margin-bottom:26px;text-shadow:0 1px 4px rgba(0,0,0,.6)}
.alb-sig{padding:28px 16px 14px;text-align:right;font-size:12.5px;color:var(--mt)}
.alb-row{display:flex;padding:12px 16px;gap:14px;align-items:flex-start}
.alb-dt{width:54px;flex-shrink:0;line-height:1.1}.alb-dt .d{font-size:21px;font-weight:700}.alb-dt .m{font-size:11px;font-weight:600;margin-left:2px}.alb-dt.lbl{font-size:18px;font-weight:700;padding-top:4px}
.alb-pin-grid{display:flex;gap:4px;flex:1}.alb-pin-it{flex:1;aspect-ratio:1/1;border-radius:3px;background:var(--sub);display:flex;align-items:center;justify-content:center;font-size:22px;border:.5px solid var(--bd)}
.alb-pub-grid{display:flex;gap:8px}.alb-pub-box{width:76px;height:76px;background:var(--sub);border-radius:4px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;color:var(--mt);font-size:11px;cursor:pointer}
.alb-item{flex:1;display:flex;gap:8px;min-width:0;cursor:pointer}.alb-thumb{width:68px;height:68px;border-radius:3px;background:var(--sub);display:flex;align-items:center;justify-content:center;font-size:24px;flex-shrink:0;border:.5px solid var(--bd)}
.alb-music{flex:1;background:var(--sub);padding:8px 10px;border-radius:4px;display:flex;align-items:center;gap:9px;font-size:12.5px;line-height:1.4}
.am-row{display:flex;gap:4px;margin-top:6px;align-items:center}.am-inp{flex:1;background:var(--sub);border:.5px solid var(--bd);border-radius:5px;padding:5px 6px;font-size:10px;color:var(--tx);min-width:0;outline:none}
.g2048{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;background:#BBADA0;padding:8px;border-radius:8px;margin:10px 0}.g2048 div{aspect-ratio:1/1;border-radius:5px;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:16px;background:#CDC1B4;color:#776E65}
.chip-amt{padding:4px 9px;border-radius:12px;background:var(--sub);border:.5px solid var(--bd);font-size:11px;font-weight:700;cursor:pointer;display:inline-block;margin:2px}
.clean .dual-env,.clean .hd,.clean .ibar,.clean .dock,.clean .pnl,.clean .qt-bar{display:none!important}
.exit-c{display:none;position:fixed;top:10px;right:10px;z-index:99;background:rgba(0,0,0,.6);color:#FFF;border:0;padding:4px 9px;border-radius:12px;font-size:11px}.clean .exit-c{display:block}`;

const stEl=document.createElement("style");stEl.textContent=CSS;document.head.appendChild(stEl);
const [envL,envR]=D.env||["［角色实时位置 00:00］","［你的实时位置 00:00］"];
document.body.insertAdjacentHTML("beforeend",`
<button class="exit-c" onclick="document.body.classList.remove('clean')">✕ 退出清屏</button>
<div class="wx-toast" id="toast"></div>
<div class="dual-env"><span id="env-l">${envL}</span><span id="env-r">${envR}</span></div>
<div class="page" id="p-list"><div class="hd"><span style="font-size:16px;font-weight:600">微信</span><div style="display:flex;gap:6px"><button class="ic-b" onclick="WX.togDark()">🌙</button><button class="ic-b" style="font-size:18px" onclick="WX.openAddNpc()">⊕</button></div></div><div class="scroll"><div class="s-bar">🔍 搜索</div><div id="list-box"></div></div></div>
<div class="page" id="p-cont"><div class="hd"><span class="hd-c">通讯录</span><span></span><button class="ic-b" style="font-size:18px" onclick="WX.openAddNpc()">＋</button></div><div class="scroll"><div class="s-bar">🔍 搜索</div><div class="m-row-it" onclick="WX.openAddNpc()"><span>🟠 添加新朋友 / 自定义NPC</span><span style="color:var(--mt)">›</span></div><div class="m-row-it" onclick="WX.openGroup()"><span>🟢 群聊 (家族群)</span><span style="color:var(--mt)">›</span></div><div style="padding:5px 14px;font-size:11px;color:var(--mt)">星标与联系人</div><div id="cont-box"></div></div></div>
<div class="page" id="p-disc"><div class="hd"><span class="hd-c">发现</span><span></span><span></span></div><div class="scroll"><div class="m-row-it" onclick="WX.go('p-mom',2)"><span>🎡 朋友圈</span><div style="display:flex;align-items:center;gap:6px"><span class="red-dot"></span><span style="color:var(--mt)">›</span></div></div><div class="m-gap"></div><div class="m-row-it" onclick="WX.toast('视频号暂未开启')"><span>🟠 视频号</span><span style="color:var(--mt)">›</span></div><div class="m-gap"></div><div class="m-row-it" onclick="WX.toast('扫一扫已就绪')"><span>🔵 扫一扫</span><span style="color:var(--mt)">›</span></div><div class="m-row-it" onclick="WX.toast('搜一搜已就绪')"><span>🟡 搜一搜</span><span style="color:var(--mt)">›</span></div><div class="m-gap"></div><div class="m-row-it" onclick="WX.go('p-mini',2)"><span>🟣 小程序 · 微信小游戏</span><span style="color:var(--mt)">›</span></div></div></div>
<div class="page" id="p-mini"><div class="hd"><button class="ic-b" onclick="WX.go('p-disc',2)">‹ 发现</button><span class="hd-c">小程序游戏厅</span><span></span></div><div class="scroll" id="mini-box" style="padding:12px"></div></div>
<div class="page" id="p-mom"><div class="hd"><button class="ic-b" onclick="WX.go('p-disc',2)">‹ 发现</button><span class="hd-c">朋友圈</span><button class="ic-b" onclick="WX.togPub()">📷</button></div><div class="scroll" id="mom-box"></div></div>
<div class="page" id="p-me"><div class="hd"><span></span><span></span><button class="ic-b" onclick="WX.togDark()">🌙</button></div><div class="scroll"><div style="background:var(--card);padding:18px 16px;display:flex;gap:14px;align-items:center;border-bottom:.5px solid var(--bd)" onclick="WX.go('p-prof',3)"><div class="ava xl" id="me-ava"></div><div style="flex:1"><b style="font-size:18px" id="me-nm"></b><div style="font-size:12px;color:var(--mt);margin-top:4px" id="me-id"></div><div style="display:inline-block;margin-top:6px;padding:2px 8px;border:1px solid var(--bd);border-radius:12px;font-size:11px;color:var(--mt)" id="me-sig"></div></div><span style="color:var(--mt)">›</span></div><div class="m-gap"></div><div class="m-row-it" onclick="WX.go('p-srv',3)"><span>💚 服务</span><span style="color:var(--mt);font-size:12px" id="me-wal"></span></div><div class="m-gap"></div><div class="m-row-it" onclick="WX.go('p-fav',3)"><span>🟧 收藏 (永久留存全部收藏消息)</span><span style="color:var(--mt);font-size:12px" id="me-fav"></span></div><div class="m-row-it" onclick="WX.go('p-cfg',3)"><span>⚙️ 角色、双方视频镜头库与NPC管理</span><span style="color:var(--mt)">›</span></div></div></div>
<div class="page" id="p-fav"><div class="hd"><button class="ic-b" onclick="WX.go('p-me',3)">‹ 我</button><span class="hd-c">我的收藏</span><span></span></div><div class="scroll" id="fav-box" style="padding:10px"></div></div>
<div class="page" id="p-prof"><div class="hd"><button class="ic-b" onclick="WX.go('p-me',3)">‹ 我</button><span class="hd-c">个人资料</span><span></span></div><div class="scroll" id="prof-box"></div></div>
<div class="page" id="p-srv"><div class="hd"><button class="ic-b" onclick="WX.go('p-me',3)">‹ 我</button><span class="hd-c">服务</span><span>⋯</span></div><div class="scroll" id="srv-box"></div></div>
<div class="page" id="p-wal"><div class="hd"><button class="ic-b" onclick="WX.go('p-srv',3)">‹ 服务</button><span class="hd-c">钱包</span><button class="ic-b" onclick="WX.go('p-bill',3)">账单</button></div><div class="scroll" id="wal-box"></div></div>
<div class="page" id="p-bill"><div class="hd"><button class="ic-b" onclick="WX.go('p-wal',3)">‹ 钱包</button><span class="hd-c">微信账单</span><span></span></div><div class="scroll" id="bill-box"></div></div>
<div class="page" id="p-kin"><div class="hd"><button class="ic-b" onclick="WX.go('p-wal',3)">‹ 钱包</button><span class="hd-c">亲属卡</span><span></span></div><div class="scroll" id="kin-box" style="padding:12px"></div></div>
<div class="page" id="p-cfg"><div class="hd"><button class="ic-b" onclick="WX.go('p-me',3)">‹ 我</button><span class="hd-c">角色与镜头管理</span><button class="ic-b" onclick="WX.openAddNpc()">＋NPC</button></div><div class="scroll" id="cfg-box"></div></div>
<div class="page" id="p-fprof"><div class="hd white"><button class="ic-b" onclick="WX.openR(WX.curKey(),1)">‹</button><span></span><div style="display:flex;gap:8px"><button class="ic-b" onclick="WX.editFProf()">👤✎</button><button class="ic-b" onclick="WX.openVidLib('char')">📷镜头库</button></div></div><div class="scroll" id="fprof-box"></div></div>
<div class="page" id="p-falbum"><div class="scroll" id="falbum-box"></div></div>
<div class="page" id="p-mprof"><div class="hd white"><button class="ic-b" onclick="WX.openR(WX.curKey(),1)">‹</button><span></span><button class="ic-b" onclick="WX.openVidLib('user')">📷我的镜头</button></div><div class="scroll" id="mprof-box"></div></div>
<div class="page" id="p-malbum"><div class="scroll" id="malbum-box"></div></div>
<div class="page show" id="p-room">
  <div class="hd"><button class="ic-b" onclick="WX.go('p-list',0)">‹ 微信</button><span class="hd-c" id="r-tit" onclick="WX.openNick()"></span><div style="display:flex;gap:3px;align-items:center"><button class="ic-b pill" id="tr-btn" onclick="event.stopPropagation();WX.togAllTr()">🌐译:显</button><button class="ic-b" onclick="document.body.classList.add('clean')">📸</button><button class="ic-b" onclick="WX.openNick()">⋯</button></div></div>
  <div class="stream" id="stream" onclick="WX.closePop()"></div>
  <div class="qt-bar" id="qt-bar"><div class="qt-pill" id="qt-txt"></div><button class="ic-b" onclick="WX.clearQt()">✕</button></div>
  <div class="pnl" id="pnl"></div>
  <div class="ibar"><button class="ic-b" onclick="WX.togP('vc')">🎙️</button><input class="inp" id="inp" placeholder="点气泡可引用/藏译/收藏..." onkeydown="if(event.key==='Enter')WX.send()"><button class="ic-b" style="font-size:18px" onclick="WX.togP('st')">☺</button><button class="ic-b" style="font-size:18px" onclick="WX.togP('pl')">⊕</button><button class="send-b" onclick="WX.send()">发送</button></div>
</div>
<div class="dock"><div class="tabs"><div class="tab on" id="t-0" onclick="WX.go('p-list',0)"><span>💬</span><span>微信</span></div><div class="tab" id="t-1" onclick="WX.go('p-cont',1)"><span>👥</span><span>通讯录</span></div><div class="tab" id="t-2" onclick="WX.go('p-disc',2)"><span>🧭</span><span>发现</span></div><div class="tab" id="t-3" onclick="WX.go('p-me',3)"><span>👤</span><span>我</span></div></div><div style="display:flex;gap:5px"><button class="sync-b" style="background:#07C160;color:#FFF" id="cp-b" onclick="WX.cpR()">⚡ 秒拷回执(<span id="rc">0</span>)</button><button class="sync-b" style="background:rgba(128,128,128,.16);color:var(--tx)" onclick="WX.openDrw()">📝 预览</button></div></div>
<div class="mdl" id="mdl" onclick="this.classList.remove('on')"></div>
<div class="as-mask" id="as-mask" onclick="this.classList.remove('on')"><div class="as-sheet" onclick="event.stopPropagation()"><div class="as-item" onclick="WX.pickCall('视频通话')">📹 视频通话</div><div class="as-item" onclick="WX.pickCall('语音通话')">📞 语音通话</div><div class="as-cancel" onclick="document.getElementById('as-mask').classList.remove('on')">取消</div></div></div>
<div class="call-mdl" id="call-mdl"></div>`);

const $=id=>document.getElementById(id),IB="https://yourimageshare.com/ib/";
const SVG=`<svg viewBox="0 0 40 40"><rect width="40" height="40" fill="#CED8E2"/><circle cx="20" cy="15" r="7" fill="#F4F7FA"/><path d="M7 37c0-7.5 5.8-12 13-12s13 4.5 13 12" fill="#F4F7FA"/></svg>`;
const WAVES=`<span class="vc-waves"><i style="height:6px"></i><i style="height:12px"></i><i style="height:8px"></i><i style="height:13px"></i></span>`;
const ST="1:醒醒！:fun:aOpME34XdB|2:要哄 小猫:pout:RkrtzGD1Z8|3:想你…～:pout:JQdKb0s13c|4:等牵绳 小白狗:love:0GTOqAuZWh|5:想你 粉色小白鼠:pout:js519rxdl8|6:一起睡不？ 小白狗:love:tX8JMOuaFu|7:星星眼 小鸡:fun:f6CbPoBfiX|8:呼吸也要说 橘猫:pout:PR7PJTIpsX|9:捂脸趴地 萝卜头:fun:MxBjZujZ2v|10:肌肉壮士 小鸡:fun:J2n73ZqAUE|11:？:fun:jh7gprDJHO|12:做错事先卖萌:pout:l06xRiuFV8|13:最幸福之人～:love:TzcNERwin8|14:世界要对我做什么:fun:uMS1k5MNqN|15:送你小心心 小鸡:love:qRkpckduA7|16:被爱心击中 小白猫:love:UMVd45fu4u|17:不理你了 小白狗:pout:A8C5YjXnM7|18:不是我干的:fun:gs1VJr7mYt|19:蹭蹭 小白狗:love:O32wvbV4R7|20:别对我冷冰冰 小猫:pout:8UOUWomZhn|21:点赞 小鸡:fun:326oJzm8Ul|22:被窝共享申请:love:2yzKjd2lOZ|23:蹭裤腿 小猫:love:ILqA3HWc1H|24:惊吓 萝卜头:fun:4J1Kub3dCu|25:好开心 蝴蝶结猫:love:vekSiENznr|26:等待回复 小白狗:pout:DEv9B2fqJI|27:啃你胸肌:love:l8fOGXDprU|28:送你心心 粉狗:love:Av9lEzPA4J|29:累嘛了 小白狗:fun:Cg8Itoo9EP|30:飞吻 萝卜头:love:R3KFv2uLKw|31:好喜欢你～:love:J0LtlHXShV|32:摸摸头 小白狗:love:g0FrnKT1JJ|33:快说需要我:pout:9Xb1XJXAko|34:捧脸 萝卜头:love:qdm8gB6Pxc|35:好想你…:pout:WmZypbwkkr|36:心花怒放 小鸡:love:681KHtXiDu|37:嗯嗯点头 小白狗:fun:Nw5Z0pJaR9|38:害羞脸红 小白狗:love:uh5RQQzGYK|39:汗！萝卜头:fun:F3eQiNJtZT|40:老婆…:love:xPHxdfPGpR|41:好想你哭唧唧:pout:zupcqVao8J|42:委屈泪眼 小白狗:pout:JH0ndmgXnl|43:你有空理我不！:pout:3UNf80lYmH|44:你就是我的宝宝:love:w7vn3Goiyh|45:你怎么能凶我…:pout:WwtsKaXvT3|46:气得冒火 小白狗:pout:irlbJVjDSf|47:求抱抱 小白狗:love:wl2L1Al6AY|48:睡了 小白狗:fun:ENLzdUvD3o|49:问号 小鸡:fun:lLMeGPkfHR|50:说你特别爱我！:pout:jZ8SAfqRrD|51:我已经哭了:pout:dryXFVCJwU|52:亲亲～:love:NGOcWTlWO4|53:心里只有你呀:love:oV9noOPDaO|54:气鼓鼓叹气:pout:LWUeSTXMAy|55:心花怒放开心狗:love:d74tgVO4wj|56:电量百分之一:fun:y1QrWeGBWh|57:我要亲嘴！:love:70UK7hsBRT|58:想你吖 小白狗:pout:Xvz6qcADuO|59:讨厌你…:pout:mUOK35hwNw|60:开心小狗:love:wsMASMCCHD".split("|").map(x=>{const[i,n,c,u]=x.split(":");return{id:+i,n,c,u:IB+u+".jpg"}});

let S={dark:0,showAllTr:true,wal:52000.00,lqt:12500.00,uAva:D.userAva||"",covImg:D.covImg||"",uName:D.uName||"我",wxid:D.wxid||"wxid_user",region:D.region||"",patTxt:D.patTxt||"小脑袋",sig:D.sig||"今日份好心情",cur:D.cur||"",logs:[],bills:[],kins:[],favs:Array.isArray(D.favs)?D.favs:[],videoImgs:Array.isArray(D.videoImgs)?D.videoImgs:[],myVideoImgs:Array.isArray(D.myVideoImgs)?D.myVideoImgs:[],myPins:D.myPins||[{em:"🎬"},{em:"🌃"},{em:"✨"}],myAlbums:Array.isArray(D.myAlbums)?D.myAlbums:[],roles:D.roles||{},moms:D.moms||[]};
Object.keys(S.roles).forEach(k=>{if(S.roles[k].un===undefined)S.roles[k].un=1});
if(!S.cur||!S.roles[S.cur]){const ks=Object.keys(S.roles);S.cur=ks.find(k=>!S.roles[k].grp&&!k.startsWith("group_"))||ks[0]||"suga"}

let MM_CFG={voiceId:"",apiKey:"",model:"speech-2.8-hd"};
if(Array.isArray(D.mm)){const[v,k]=D.mm;if(v&&!v.includes("填入")&&k&&!k.includes("填入")){MM_CFG.voiceId=v.trim();MM_CFG.apiKey=k.trim()}}
try{
  let sv=(window.top&&(window.top.__WX_V7||window.top.__WX_V6||window.top.__WX_V5))||JSON.parse(localStorage.getItem("__WX_V7")||localStorage.getItem("__WX_V6")||localStorage.getItem("__WX_V5")||"null");
  if(sv){
    if(Array.isArray(sv.favs)){sv.favs.forEach(f=>{if(!S.favs.some(x=>x.txt===f.txt&&x.who===f.who))S.favs.push(f)})}
    if(Array.isArray(sv.videoImgs)&&!S.videoImgs.length)S.videoImgs=sv.videoImgs;
    if(Array.isArray(sv.myVideoImgs)&&!S.myVideoImgs.length)S.myVideoImgs=sv.myVideoImgs;
    if(Array.isArray(sv.myAlbums)&&!S.myAlbums.length)S.myAlbums=sv.myAlbums;
    if(typeof sv.showAllTr==="boolean")S.showAllTr=sv.showAllTr;
    if(sv.bills&&!S.bills.length)S.bills=sv.bills;if(sv.kins&&!S.kins.length)S.kins=sv.kins;
    if(sv.uAva&&!D.userAva)S.uAva=sv.uAva;if(sv.covImg&&!D.covImg)S.covImg=sv.covImg;
    if(sv.sig&&!D.sig)S.sig=sv.sig;if(sv.uName&&!D.uName)S.uName=sv.uName;
    if(sv.wxid&&!D.wxid)S.wxid=sv.wxid;if(sv.region&&!D.region)S.region=sv.region;if(sv.patTxt&&!D.patTxt)S.patTxt=sv.patTxt;
    if(sv.mm&&sv.mm.apiKey&&!MM_CFG.apiKey)MM_CFG=Object.assign(MM_CFG,sv.mm);
  }
}catch(e){}
function svL(){
  const p={favs:S.favs,videoImgs:S.videoImgs,myVideoImgs:S.myVideoImgs,myAlbums:S.myAlbums,showAllTr:S.showAllTr,bills:S.bills,kins:S.kins,uAva:S.uAva,covImg:S.covImg,sig:S.sig,uName:S.uName,wxid:S.wxid,region:S.region,patTxt:S.patTxt,mm:MM_CFG};
  try{if(window.top)window.top.__WX_V7=p}catch(e){}
  try{localStorage.setItem("__WX_V7",JSON.stringify(p))}catch(e){}
}

const dn=r=>r?(r.rm||r.rn||r.name):"",avaH=u=>u?`<img src="${u}">`:SVG;
function peerAva(r,m){if(m.ava)return avaH(m.ava);if(m.from){const fk=Object.keys(S.roles).find(x=>x===m.from||dn(S.roles[x])===m.from);if(fk)return avaH(S.roles[fk].ava);return SVG}return avaH(r.ava)}
function toast(m){const e=$("toast");e.textContent=m;e.classList.add("on");setTimeout(()=>e.classList.remove("on"),2000)}
function log(s){S.logs.push(s);$("rc").textContent=S.logs.length}
function playBeep(){try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;const ctx=new AC(),o=ctx.createOscillator(),g=ctx.createGain();o.type="sine";o.frequency.value=440;g.gain.setValueAtTime(0.05,ctx.currentTime);g.gain.exponentialRampToValueAtTime(0.001,ctx.currentTime+0.55);o.connect(g);g.connect(ctx.destination);o.start();o.stop(ctx.currentTime+0.55)}catch(e){}}

const mmCache=new Map();let mmAudio=null,mmAct=null;
function hex2u(h){const c=h.trim(),l=c.length/2,b=new Uint8Array(l);for(let i=0;i<l;i++)b[i]=parseInt(c.substr(i*2,2),16);return URL.createObjectURL(new Blob([b],{type:"audio/mpeg"}))}
async function fetchMM(txt,emo="calm",spd=0.87){
  const k=`${MM_CFG.voiceId}_${emo}_${spd}_${txt}`;if(mmCache.has(k))return mmCache.get(k);
  for(const ep of["https://api.minimaxi.com/v1/t2a_v2","https://api.minimax.chat/v1/t2a_v2"]){
    try{const r=await fetch(ep,{method:"POST",headers:{"Content-Type":"application/json","Authorization":"Bearer "+MM_CFG.apiKey},body:JSON.stringify({model:MM_CFG.model,text:txt,stream:false,voice_setting:{voice_id:MM_CFG.voiceId,speed:parseFloat(spd)||0.87,vol:1,pitch:0,emotion:emo},audio_setting:{sample_rate:32000,bitrate:128000,format:"mp3",channel:1}})}),d=await r.json();if(d&&d.data&&d.data.audio){const a=d.data.audio,u=a.startsWith("http")?a:(/^[\da-f]+$/i.test(a.slice(0,80))?hex2u(a):"data:audio/mp3;base64,"+a);mmCache.set(k,u);return u}}catch(e){}
  }throw new Error("TTS");
}
function stopMM(){if(mmAudio){try{mmAudio.pause();mmAudio.currentTime=0}catch(e){}mmAudio=null}if(mmAct){mmAct.classList.remove("playing");mmAct.style.opacity="1";mmAct=null}}
async function playMM(el,k,i){
  if(k!==undefined&&i!==undefined&&S.roles[k]&&S.roles[k].msgs[i]){S.roles[k].msgs[i].rd=1;const dt=document.getElementById(`vd-${k}-${i}`);if(dt)dt.style.display="none"}
  if(!el||NO_TTS){if(el)el.classList.toggle("playing");return}
  if(!MM_CFG.apiKey||!MM_CFG.voiceId)return toast("💡 请在【我-角色与镜头管理】配置语音Key或发给AI代填");
  const txt=el.getAttribute("data-tts");if(!txt)return;
  if(mmAct===el&&mmAudio&&!mmAudio.paused){stopMM();return}stopMM();mmAct=el;el.style.opacity=".7";
  try{const u=await fetchMM(txt,el.getAttribute("data-emo")||"calm",el.getAttribute("data-spd")||"0.87");if(mmAct!==el)return;el.classList.add("playing");el.style.opacity="1";mmAudio=new Audio(u);mmAudio.playbackRate=1.0;mmAudio.onended=stopMM;await mmAudio.play()}catch(e){stopMM();toast("⚠️ 语音请求失败")}
}

function pickVid(list,fallbackUrl,envTxt,msgs){
  const pool=(list||[]).filter(x=>x.url&&x.url.trim());
  if(!pool.length)return{url:fallbackUrl||"",label:"默认画面"};
  const ctx=(envTxt||"")+" "+(msgs||[]).slice(-3).map(m=>m.kr||m.v||"").join(" ");
  for(const it of pool){
    const kws=(it.scene||"").split(/[\s,，/、]+/).filter(Boolean);
    if(kws.some(w=>ctx.includes(w)))return{url:it.url,label:it.scene||"场景匹配"};
  }
  const rnd=pool[Math.floor(Math.random()*pool.length)];
  return{url:rnd.url,label:rnd.scene||"随机镜头"};
}

let selS=null,stCat="all",openPopIdx=-1,curQt=null,tapT=null,cInt=null,cDialTm=null,cSec=0,fProfKey=S.cur;
let vidTab="char",vidSwapped=false,curCharVid=null,curUserVid=null,hideCallSub=false;
let bd=[2,0,4,0,0,2,0,0,0,0,0,0,0,0,0,0],score=0,rxSt=0,rxT=0,rxRes="点击开始测试";

window.WX={
  toast,curKey:()=>S.cur,isVidSwapped:()=>vidSwapped,playMM,stopMM,
  togDark(){S.dark=!S.dark;document.body.classList.toggle("dark",!!S.dark)},
  go(p,ti){openPopIdx=-1;document.querySelectorAll(".page").forEach(x=>x.classList.remove("show"));$(p).classList.add("show");if(ti!==undefined)document.querySelectorAll(".tab").forEach((x,i)=>x.classList.toggle("on",i===ti));
    if(p==="p-list")WX.rList();if(p==="p-cont")WX.rCont();if(p==="p-mom")WX.rMom();if(p==="p-me")WX.rMe();if(p==="p-cfg")WX.rCfg();if(p==="p-prof")WX.rProf();if(p==="p-srv")WX.rSrv();if(p==="p-wal")WX.rWal();if(p==="p-bill")WX.rBill();if(p==="p-kin")WX.rKin();if(p==="p-mini")WX.rMini();if(p==="p-fav")WX.rFav();if(p==="p-fprof")WX.rFProf();if(p==="p-falbum")WX.rFAlb();if(p==="p-mprof")WX.rMProf();if(p==="p-malbum")WX.rMAlb()},
  openFProf(k){fProfKey=k;WX.go("p-fprof")},
  openGroup(){const gk=Object.keys(S.roles).find(k=>k.startsWith("group_")||S.roles[k].grp);if(gk)WX.openR(gk);else toast("当前剧情暂无群聊会话")},
  togAllTr(){S.showAllTr=!S.showAllTr;(S.roles[S.cur].msgs||[]).forEach(m=>delete m.showTr);svL();$("tr-btn").textContent=S.showAllTr?"🌐译:显":"🌐译:藏";toast(S.showAllTr?"极简译文常显":"已折叠译文（点气泡查看）");WX.openR(S.cur,1)},
  closePop(){if(openPopIdx!==-1){openPopIdx=-1;WX.openR(S.cur,1)}},
  tapBub(i,e){if(e)e.stopPropagation();openPopIdx=openPopIdx===i?-1:i;WX.openR(S.cur,1)},
  doQt(i,e){if(e)e.stopPropagation();const r=S.roles[S.cur],m=r.msgs[i],isMe=m.t.startsWith("my")||m.t==="img"||m.t==="game",who=isMe?S.uName:(m.from||dn(r)),txt=m.kr||m.v||m.stt||m.tit||m.desc||"[消息]";curQt=`${who}：${txt}`;$("qt-txt").textContent=curQt;$("qt-bar").classList.add("on");openPopIdx=-1;WX.openR(S.cur,1);$("inp").focus()},
  clearQt(){curQt=null;$("qt-bar").classList.remove("on")},
  doTr(i,e){if(e)e.stopPropagation();const m=S.roles[S.cur].msgs[i];m.showTr=!(m.showTr!==undefined?m.showTr:S.showAllTr);openPopIdx=-1;WX.openR(S.cur,1)},
  doFav(i,e){if(e)e.stopPropagation();openPopIdx=-1;WX.addFav(S.cur,i)},
  clickPeerAva(k,e){if(e)e.stopPropagation();if(tapT){clearTimeout(tapT);tapT=null;WX.pat(k);return}tapT=setTimeout(()=>{tapT=null;fProfKey=k;WX.go("p-fprof")},230)},
  clickMeAva(e){if(e)e.stopPropagation();WX.go("p-mprof")},

  openVidLib(tab){
    if(tab)vidTab=tab;
    const m=$("mdl");m.classList.add("on");
    const list=vidTab==="char"?S.videoImgs:S.myVideoImgs;
    const rows=(list||[]).map((v,i)=>`<div class="am-row" style="margin-bottom:6px"><input class="am-inp" style="flex:.55" id="vs-${i}" value="${v.scene||''}" placeholder="适用场景(如:睡前/工作)"><input class="am-inp" id="vu-${i}" value="${v.url||''}" placeholder="图片直链 URL..."><button class="ic-b" style="color:#FA5151" onclick="WX.delVid(${i})">✕</button></div>`).join("");
    m.innerHTML=`<div style="background:var(--card);padding:15px;border-radius:12px;width:325px;max-height:78vh;overflow-y:auto" onclick="event.stopPropagation()">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:9px"><b style="font-size:13.5px">📹 双人视频通话镜头图库</b><span style="cursor:pointer" onclick="document.getElementById('mdl').classList.remove('on')">✕</span></div>
      <div style="display:flex;gap:6px;margin-bottom:8px">
        <div class="vid-tab ${vidTab==='char'?'on':''}" onclick="WX.swVidTab('char')">👤 对方镜头 (${S.videoImgs.length})</div>
        <div class="vid-tab ${vidTab==='user'?'on':''}" onclick="WX.swVidTab('user')">🦢 我的镜头 (${S.myVideoImgs.length})</div>
      </div>
      <div style="font-size:10.5px;color:var(--mt);margin-bottom:9px;line-height:1.45">填好「适用场景」与「图片直链」：视频接通时自动匹配对应场景，未匹配则随机使用；通话中点右上角小窗可互换大小画面！</div>
      <div>${rows||'<div style="font-size:11px;color:var(--mt);text-align:center;padding:10px">暂无镜头，点下方新增</div>'}</div>
      <div style="display:flex;gap:6px;margin-top:10px">
        <button class="ic-b pill" style="flex:1;padding:7px" onclick="WX.addVidRow()">＋ 添加新场景镜头</button>
        <button class="send-b" style="flex:1;padding:7px" onclick="WX.svVidLib()">💾 保存并写入回执</button>
      </div>
    </div>`;
  },
  syncVidInputs(){const k=vidTab==="char"?"videoImgs":"myVideoImgs";S[k]=(S[k]||[]).map((v,i)=>({scene:$("vs-"+i)?$("vs-"+i).value.trim():v.scene,url:$("vu-"+i)?$("vu-"+i).value.trim():v.url}))},
  swVidTab(t){WX.syncVidInputs();WX.openVidLib(t)},
  addVidRow(){WX.syncVidInputs();const k=vidTab==="char"?"videoImgs":"myVideoImgs";S[k].push({scene:"",url:""});WX.openVidLib()},
  delVid(i){WX.syncVidInputs();const k=vidTab==="char"?"videoImgs":"myVideoImgs";S[k].splice(i,1);WX.openVidLib()},
  svVidLib(){
    WX.syncVidInputs();S.videoImgs=S.videoImgs.filter(x=>x.url||x.scene);S.myVideoImgs=S.myVideoImgs.filter(x=>x.url||x.scene);
    svL();$("mdl").classList.remove("on");
    log(`【双人视频镜头库永久同步】请AI在后续WX_DATA中永久保留：videoImgs=${JSON.stringify(S.videoImgs)}；myVideoImgs=${JSON.stringify(S.myVideoImgs)}`);
    toast("✅ 双人镜头图库已保存并写入回执！");
    if($("call-mdl").classList.contains("on")){
      const r=S.roles[S.cur];
      curCharVid=pickVid(S.videoImgs,r.ava,$("env-l").textContent,r.msgs);
      curUserVid=pickVid(S.myVideoImgs,S.uAva,$("env-r").textContent,r.msgs);
      WX.applyVidViews();
    }
  },

  rFProf(){const c=S.roles[fProfKey]||S.roles[S.cur];$("fprof-box").innerHTML=`<div class="pf-hd"><div class="ava xl">${avaH(c.ava)}</div><div class="pf-info"><h2>${dn(c)} <span style="font-size:13px;color:#576B95">${c.gender||''}</span></h2><div class="pf-meta">${c.rm?`<div>昵称：${c.rn}</div>`:""}<div>微信号：${c.wxid||'wxid_'+fProfKey}</div>${c.region?`<div>地区：${c.region}</div>`:''}</div></div></div><div class="pf-cell" onclick="WX.editFProf()"><div><div style="font-size:15px">朋友资料</div><div style="font-size:12px;color:var(--mt);margin-top:4px">修改备注名、个性签名、朋友圈封面背景</div></div><span style="color:var(--mt)">›</span></div><div class="pf-cell" onclick="WX.openVidLib('char')"><div><div style="font-size:15px">📹 对方视频通话镜头库 (${S.videoImgs.length}张)</div><div style="font-size:12px;color:var(--mt);margin-top:4px">设定睡前/工作等场景专属视频直链</div></div><span style="color:var(--mt)">›</span></div><div class="m-gap"></div><div class="pf-cell" onclick="WX.go('p-falbum')"><span style="font-size:15px;flex-shrink:0">朋友圈</span><div class="pf-thumbs">${(c.pins||[{em:'📷'}]).map(p=>`<div class="pf-th">${p.em}</div>`).join("")}</div><span style="color:var(--mt)">›</span></div><div class="m-gap"></div><div class="pf-act" onclick="WX.openR('${fProfKey}')">💬 发消息</div><div class="pf-act" onclick="WX.openCallSheet()">📹 音视频通话</div>`},
  openCallSheet(){$("as-mask").classList.add("on")},
  pickCall(tp){$("as-mask").classList.remove("on");S.cur=fProfKey;WX.callM(tp)},
  editFProf(){const c=S.roles[fProfKey],m=$("mdl");m.classList.add("on");m.innerHTML=`<div style="background:var(--card);padding:16px;border-radius:12px;width:290px" onclick="event.stopPropagation()"><b>编辑「${c.rn}」的资料与封面</b><input class="inp" id="ef-rm" value="${c.rm||''}" placeholder="专属备注(空显昵称)" style="width:100%;margin:8px 0 6px"><input class="inp" id="ef-sg" value="${c.sig||''}" placeholder="对方的个性签名" style="width:100%;margin-bottom:6px"><input class="inp" id="ef-cv" value="${c.cov||''}" placeholder="对方朋友圈封面图直链" style="width:100%;margin-bottom:10px"><button class="send-b" style="width:100%" onclick="WX.svFProf()">保存</button></div>`},
  svFProf(){const c=S.roles[fProfKey];c.rm=$("ef-rm").value.trim();c.sig=$("ef-sg").value.trim();c.cov=$("ef-cv").value.trim();$("mdl").classList.remove("on");log(`【好友资料更新】槽位[${fProfKey}]备注:${c.rm||'无'},签名:${c.sig},封面:${c.cov||'默认'}`);WX.rFProf();toast("✅ 已更新并写入回执")},
  rFAlb(){const c=S.roles[fProfKey]||S.roles[S.cur],cov=c.cov?`background-image:url('${c.cov}')`:"background:linear-gradient(145deg,#F3ECD8,#E7DEC5)";$("falbum-box").innerHTML=`<div class="alb-wrap"><div class="alb-cov" style="${cov}"><div class="alb-nav"><button class="ic-b" style="color:#FFF;font-size:20px" onclick="WX.go('p-fprof')">‹</button><button class="ic-b" style="color:#FFF" onclick="WX.editFProf()">⋯</button></div><div class="alb-prof"><span class="alb-pname">${dn(c)}</span><div class="ava xl" style="border:2px solid var(--card)">${avaH(c.ava)}</div></div></div><div class="alb-sig">${c.sig||'暂无个性签名'}</div><div class="alb-row"><div class="alb-dt lbl">置顶</div><div class="alb-pin-grid">${(c.pins||[{em:'✨'},{em:'🌙'},{em:'📷'}]).map(p=>`<div class="alb-pin-it">${p.em}</div>`).join("")}</div><span style="color:var(--mt);align-self:center">›</span></div>${(c.albums||[]).map(a=>`<div class="alb-row"><div class="alb-dt"><span class="d">${a.d}</span><span class="m">${a.m}</span></div>${a.music?`<div class="alb-music"><span>💿</span><span>${a.txt}</span></div>`:`<div class="alb-item" onclick="WX.toast('已查看动态')"><div class="alb-thumb">${a.em||'📷'}</div><div style="font-size:13.5px;line-height:1.45">${a.txt}</div></div>`}</div>`).join("")}</div>`},
  rMProf(){$("mprof-box").innerHTML=`<div class="pf-hd"><div class="ava xl">${avaH(S.uAva)}</div><div class="pf-info"><h2>${S.uName}</h2><div class="pf-meta"><div>微信号：${S.wxid}</div>${S.region?`<div>地区：${S.region}</div>`:''}</div></div></div><div class="m-gap"></div><div class="pf-cell" onclick="WX.openVidLib('user')"><div><div style="font-size:15px">📹 我的视频通话镜头库 (${S.myVideoImgs.length}张)</div><div style="font-size:12px;color:var(--mt);margin-top:4px">设定我方睡前/居家等场景视频直链</div></div><span style="color:var(--mt)">›</span></div><div class="m-gap"></div><div class="pf-cell" onclick="WX.go('p-malbum')"><span style="font-size:15px;flex-shrink:0">朋友圈</span><div class="pf-thumbs">${S.myPins.map(p=>`<div class="pf-th">${p.em}</div>`).join("")}</div><span style="color:var(--mt)">›</span></div><div class="pf-cell" onclick="WX.toast('我的视频号主页')"><span style="font-size:15px;flex-shrink:0">视频号</span><div class="pf-thumbs"><div class="pf-th">🎬</div><div class="pf-th">✨</div></div><span style="color:var(--mt)">›</span></div><div class="m-gap"></div><div class="pf-act" onclick="WX.openR(WX.curKey(),1)">💬 返回聊天</div>`},
  rMAlb(){const cov=S.covImg?`background-image:url('${S.covImg}')`:"";$("malbum-box").innerHTML=`<div class="alb-wrap"><div class="alb-cov" style="${cov}" onclick="WX.edMyAlb()"><div class="alb-nav"><button class="ic-b" style="color:#FFF;font-size:20px" onclick="event.stopPropagation();WX.go('p-mprof')">‹</button><button class="ic-b" style="color:#FFF" onclick="event.stopPropagation();WX.edMyAlb()">⋯</button></div><div class="alb-prof"><span class="alb-pname">${S.uName}</span><div class="ava xl" style="border:2px solid var(--card)">${avaH(S.uAva)}</div></div></div><div class="alb-sig" onclick="WX.edMyAlb()" style="cursor:pointer">${S.sig} ✎</div><div class="alb-row"><div class="alb-dt lbl">置顶</div><div class="alb-pin-grid">${S.myPins.map(p=>`<div class="alb-pin-it">${p.em}</div>`).join("")}</div><span style="color:var(--mt);align-self:center">›</span></div><div class="alb-row"><div class="alb-dt lbl">今天</div><div class="alb-pub-grid"><div class="alb-pub-box" onclick="WX.pubMy(0)"><span style="font-size:22px">📷</span><span>发表</span></div><div class="alb-pub-box" onclick="WX.pubMy(1)"><span style="font-size:22px">🔒</span><span>私密发表</span></div></div></div>${S.myAlbums.map(a=>`<div class="alb-row"><div class="alb-dt"><span class="d">${a.d}</span><span class="m">${a.m}</span></div><div class="alb-item"><div class="alb-thumb">${a.em}</div><div style="font-size:13.5px;line-height:1.45">${a.priv?'🔒 ':''}${a.txt}</div></div></div>`).join("")}</div>`},
  edMyAlb(){const m=$("mdl");m.classList.add("on");m.innerHTML=`<div style="background:var(--card);padding:16px;border-radius:12px;width:285px" onclick="event.stopPropagation()"><b>修改我的相册签名与封面</b><input class="inp" id="em-sg" value="${S.sig}" placeholder="个性签名" style="width:100%;margin:8px 0 6px"><input class="inp" id="em-cv" value="${S.covImg}" placeholder="封面背景直链" style="width:100%;margin-bottom:10px"><button class="send-b" style="width:100%" onclick="WX.svMyAlb()">保存</button></div>`},
  svMyAlb(){S.sig=$("em-sg").value.trim()||S.sig;S.covImg=$("em-cv").value.trim();svL();$("mdl").classList.remove("on");log(`【个人资料永久同步】请AI在后续WX_DATA中永久保留 sig="${S.sig}"，covImg="${S.covImg}"`);WX.rMAlb();WX.rMe();toast("✅ 已保存并写入回执")},
  pubMy(priv){const m=$("mdl");m.classList.add("on");m.innerHTML=`<div style="background:var(--card);padding:16px;border-radius:12px;width:285px" onclick="event.stopPropagation()"><b>${priv?'🔒 私密发表 (仅自己可见)':'📷 发表到朋友圈'}</b><input class="inp" id="pm-t" placeholder="写下此刻动态..." style="width:100%;margin:10px 0"><button class="send-b" style="width:100%" onclick="WX.doPubMy(${priv})">发表</button></div>`},
  doPubMy(priv){const v=$("pm-t").value.trim();if(!v)return;S.myAlbums.unshift({d:"今",m:"天",em:priv?"🔒":"✨",txt:v,priv});if(!priv)S.moms.unshift({id:Date.now(),who:"me",time:"刚刚",txt:v,lk:[],cmts:[]});svL();$("mdl").classList.remove("on");log((priv?"私密发表朋友圈：":"发表朋友圈：")+v);WX.rMAlb();toast("✅ 发表成功")},

  callM(tp){
    clearTimeout(cDialTm);clearInterval(cInt);hideCallSub=false;vidSwapped=false;
    const r=S.roles[S.cur],c=$("call-mdl"),cc=D.call||{},isVid=(tp==="视频通话");
    curCharVid=pickVid(S.videoImgs,r.ava,$("env-l").textContent,r.msgs);
    curUserVid=pickVid(S.myVideoImgs,S.uAva,$("env-r").textContent,r.msgs);
    c.classList.add("on");playBeep();
    c.innerHTML=`${isVid&&curCharVid.url?`<div class="cm-vid-bg blur" id="cm-vbg" style="background-image:url('${curCharVid.url}')"></div><div class="cm-vid-grad"></div>`:''}
    <div class="cm-layer" style="margin-top:26px">
      <div class="cm-ava-wrap"><div class="cm-ring"></div><div class="cm-ring r2"></div><div class="ava xl" style="width:84px;height:84px;border-radius:14px;z-index:2">${avaH(r.ava)}</div></div>
      <div style="font-size:21px;font-weight:700;margin-top:10px">${dn(r)}</div>
      <div style="font-size:13px;color:rgba(255,255,255,.78);margin-top:8px" id="cm-st">正在等待对方接受${tp}邀请...</div>
    </div>
    <div class="cm-layer" style="font-size:12px;color:rgba(255,255,255,.55)">嘟…… 嘟……</div>
    <div class="cm-layer cm-btns"><div><button class="cm-cir hang" onclick="WX.endCall('${tp}',0)">✕</button><div class="cm-lbl">取消</div></div></div>`;

    cDialTm=setTimeout(()=>{
      playBeep();
      const st=$("cm-st");if(st)st.textContent="对方已接听，正在连接画面...";
      cDialTm=setTimeout(()=>{
        cSec=1;
        const callLine=`<div onclick="WX.playMM(this)" data-emo="${cc.emo||'calm'}" data-spd="${cc.spd||'0.87'}" data-tts="${cc.tts||''}" style="cursor:pointer">${NO_TTS?'':'🔊 '}“${cc.kr||'喂？怎么啦？'}”${cc.cn?`<div style="font-size:11px;opacity:.72;margin-top:3px">${cc.cn}</div>`:''}</div>`;
        if(isVid){
          c.innerHTML=`<div class="cm-vid-bg" id="cm-vbg"></div><div class="cm-vid-grad"></div>
          <div class="cm-layer cm-top-bar">
            <div style="text-align:left;padding-top:4px;text-shadow:0 1px 4px rgba(0,0,0,.75)">
              <div style="font-size:17px;font-weight:700">${dn(r)}</div>
              <div style="font-size:12px;font-family:monospace;opacity:.85;margin-top:2px" id="cm-tm">00:01</div>
            </div>
            <div class="cm-pip" id="cm-pip" onclick="WX.swapVid()"></div>
          </div>
          <div class="cm-layer" style="margin-top:auto">
            <div class="cm-conn-box" id="cm-sub-box">${callLine}<div style="display:flex;gap:5px;margin-top:9px"><input class="inp" id="ci" style="background:rgba(0,0,0,.45);color:#FFF;border-color:rgba(255,255,255,.22)" placeholder="在视频通话里说话..."><button class="send-b" onclick="WX.sayCall()">说</button></div></div>
            <div class="cm-btns">
              <div><button class="cm-cir" onclick="WX.toast('已静音')">🔇</button><div class="cm-lbl">静音</div></div>
              <div><button class="cm-cir hang" onclick="WX.endCall('${tp}',1)">✕</button><div class="cm-lbl">挂断</div></div>
              <div><button class="cm-cir" onclick="WX.toast('已开启免提')">🔊</button><div class="cm-lbl">免提</div></div>
            </div>
            <div class="cm-mini-foot">
              <span onclick="WX.openVidLib(WX.isVidSwapped()?'user':'char')">📷 镜头库</span><span>·</span>
              <span id="cm-sub-t" onclick="WX.togCallSub()">👁️ 隐藏字幕</span><span>·</span>
              <span id="cm-sc-lbl" onclick="WX.swapVid()"></span>
            </div>
          </div>`;
          WX.applyVidViews();
        }else{
          c.innerHTML=`<div class="cm-layer">
            <div style="font-size:12px;color:#07C160;font-weight:700">微信语音通话 · 已接通</div>
            <div style="font-size:20px;font-weight:800;margin-top:6px">${dn(r)}</div>
            <div style="font-size:12.5px;opacity:.8;margin-top:4px;font-family:monospace" id="cm-tm">00:01</div>
            <div class="ava xl" style="width:78px;height:78px;border-radius:14px;margin:18px auto">${avaH(r.ava)}</div>
          </div>
          <div class="cm-layer cm-conn-box">${callLine}<div style="display:flex;gap:5px;margin-top:9px"><input class="inp" id="ci" style="background:rgba(0,0,0,.45);color:#FFF;border-color:rgba(255,255,255,.22)" placeholder="在语音通话里说话..."><button class="send-b" onclick="WX.sayCall()">说</button></div></div>
          <div class="cm-layer cm-btns">
            <div><button class="cm-cir" onclick="WX.toast('已静音')">🔇</button><div class="cm-lbl">静音</div></div>
            <div><button class="cm-cir hang" onclick="WX.endCall('${tp}',1)">✕</button><div class="cm-lbl">挂断</div></div>
            <div><button class="cm-cir" onclick="WX.toast('已开启免提')">🔊</button><div class="cm-lbl">免提</div></div>
          </div>`;
        }
        cInt=setInterval(()=>{cSec++;const el=$("cm-tm");if(el)el.textContent=String(Math.floor(cSec/60)).padStart(2,"0")+":"+String(cSec%60).padStart(2,"0")},1000);
      },700);
    },1800);
  },
  applyVidViews(){
    const big=vidSwapped?curUserVid:curCharVid,sml=vidSwapped?curCharVid:curUserVid;
    const bg=$("cm-vbg"),pip=$("cm-pip"),lb=$("cm-sc-lbl");
    if(bg)bg.style.backgroundImage=big.url?`url('${big.url}')`:"";
    if(pip)pip.innerHTML=(sml.url?`<img src="${sml.url}">`:`<div style="font-size:24px">${vidSwapped?'👤':'🙂'}</div>`)+`<span class="cm-pip-tag">${vidSwapped?'点看对方':'点放大我'}</span>`;
    if(lb)lb.textContent=`${vidSwapped?'我的画面':'对方画面'}·${big.label}`;
  },
  swapVid(){vidSwapped=!vidSwapped;WX.applyVidViews()},
  togCallSub(){hideCallSub=!hideCallSub;const b=$("cm-sub-box"),t=$("cm-sub-t");if(b)b.style.display=hideCallSub?"none":"block";if(t)t.textContent=hideCallSub?"👁️ 显示字幕":"👁️ 隐藏字幕"},
  endCall(tp,connected){clearTimeout(cDialTm);clearInterval(cInt);stopMM();const d=$("cm-tm")?$("cm-tm").textContent:"00:00";$("call-mdl").classList.remove("on");if(connected){log(`与「${dn(S.roles[S.cur])}」结束了微信${tp}，通话时长 ${d}`);toast(`通话已结束 (${d})`)}else{log(`取消了向「${dn(S.roles[S.cur])}」发起的微信${tp}`);toast("已取消呼叫")}},
  sayCall(){const v=$("ci").value.trim();if(!v)return;log("微信通话中我说："+v);$("ci").value="";toast("已记录通话发言")},

  rList(){const ul=Object.keys(S.roles).filter(k=>S.roles[k].un);$("list-box").innerHTML=ul.map(k=>{const r=S.roles[k],l=[...(r.msgs||[])].pop()||{};let pv=l.kr||l.v||(l.t==="rp"||l.t==="my_rp"?"[微信红包] "+l.txt:l.t==="tr"||l.t==="my_tr"?"[微信转账] ¥"+l.amt:l.t==="loc"||l.t==="my_loc"?"[位置] "+l.tit:l.t==="img"?"[图片] "+(l.desc||""):l.t==="game"?"[小游戏] "+l.tit:l.t==="voice"||l.t==="my_voice"?"[语音] "+l.d:l.t==="my_st"?"[动画表情]":"暂无消息");return`<div class="c-row" onclick="WX.openR('${k}')"><div class="ava">${avaH(r.ava)}</div><div style="flex:1;min-width:0"><div style="display:flex;justify-content:space-between"><b style="font-size:14.5px;font-weight:500">${dn(r)}</b><span style="font-size:10.5px;color:var(--mt)">${r.time||""}</span></div><div style="font-size:12px;color:var(--mt);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:3px">${pv}</div></div></div>`}).join("")},
  rCont(){$("cont-box").innerHTML=Object.keys(S.roles).filter(k=>S.roles[k].un).map(k=>`<div class="c-row" onclick="WX.openR('${k}')"><div class="ava sm">${avaH(S.roles[k].ava)}</div><span style="font-size:14.5px">${dn(S.roles[k])}</span></div>`).join("")},
  rMom(){const cov=S.covImg?`background-image:url('${S.covImg}')`:"";$("mom-box").innerHTML=`<div class="mom-cov" style="${cov}"><div class="mom-prof"><div style="display:flex;align-items:flex-end;gap:10px"><span style="color:#FFF;font-weight:700;font-size:15px;margin-bottom:8px;text-shadow:0 1px 3px rgba(0,0,0,.6)">${S.uName}</span><div class="ava xl" onclick="WX.go('p-malbum')">${avaH(S.uAva)}</div></div><div style="font-size:11.5px;color:var(--mt);margin-top:4px">${S.sig}</div></div></div>${(S.moms||[]).map((m,mi)=>{const r=m.who==="me"?{rn:S.uName,ava:S.uAva}:(S.roles[m.who]||{rn:m.who,ava:""});const lks=m.lk||[],cts=m.cmts||[];return`<div style="display:flex;gap:10px;padding:12px 14px;background:var(--card);border-bottom:.5px solid var(--bd)"><div class="ava sm" onclick="${m.who!=='me'?`WX.openFProf('${m.who}')`:`WX.go('p-mprof')`}">${avaH(r.ava)}</div><div style="flex:1"><b style="color:var(--lnk);font-size:14px">${m.who==="me"?S.uName:dn(r)}</b><div style="font-size:13.5px;margin:4px 0 6px">${m.txt}</div><div style="display:flex;justify-content:space-between;font-size:11px;color:var(--mt)"><span>${m.time}</span><span style="cursor:pointer;color:var(--lnk)" onclick="WX.lkMom(${mi})">♡ 赞</span></div><div style="margin-top:6px;background:var(--sub);padding:6px 8px;border-radius:4px;font-size:12px">${lks.length?`<div style="color:var(--lnk);font-weight:600;border-bottom:.5px solid var(--bd);padding-bottom:3px;margin-bottom:3px">♡ ${lks.join("，")}</div>`:""}${cts.map(c=>`<div><b style="color:var(--lnk)">${c.u}：</b>${c.t}</div>`).join("")}<div style="display:flex;gap:4px;margin-top:5px"><input class="am-inp" id="mci-${mi}" placeholder="评论..."><button class="send-b" style="padding:3px 8px;font-size:10px" onclick="WX.cmtMom(${mi})">发</button></div></div></div></div>`}).join("")}`},
  lkMom(i){const m=S.moms[i];m.lk=m.lk||[];if(!m.lk.includes(S.uName))m.lk.push(S.uName);log("在微信朋友圈点赞");WX.rMom()},
  cmtMom(i){const v=$("mci-"+i).value.trim();if(!v)return;S.moms[i].cmts=S.moms[i].cmts||[];S.moms[i].cmts.push({u:S.uName,t:v});log("在朋友圈评论："+v);WX.rMom()},
  rMe(){$("me-ava").innerHTML=avaH(S.uAva);$("me-nm").textContent=S.uName;$("me-id").textContent="微信号："+S.wxid;$("me-sig").textContent="+ "+S.sig;$("me-wal").textContent="¥ "+S.wal.toFixed(2)+" ›";$("me-fav").textContent=S.favs.length+" 条 ›"},
  rFav(){$("fav-box").innerHTML=S.favs.length?S.favs.map((f,i)=>`<div style="background:var(--card);padding:12px;border-radius:8px;margin-bottom:8px;border:.5px solid var(--bd)"><div style="display:flex;justify-content:space-between;font-size:11px;color:var(--mt);margin-bottom:5px"><span>来自：<b>${f.who}</b> · ${f.tm}</span><span style="color:#FA5151;cursor:pointer" onclick="WX.delFav(${i})">删除</span></div><div style="font-size:13.5px;line-height:1.5">${f.txt}</div></div>`).join(""):`<div style="text-align:center;color:var(--mt);padding:40px 0;font-size:13px">暂无收藏，点击任意聊天气泡选「⭐ 收藏」即可永久留存</div>`},
  delFav(i){S.favs.splice(i,1);svL();WX.rFav();WX.rMe()},
  addFav(k,i){const r=S.roles[k],m=r.msgs[i],txt=m.kr?(m.kr+(m.cn?" "+m.cn:"")):m.stt||m.v||m.txt||m.tit||"[消息]";const item={who:m.from||dn(r),txt,tm:new Date().toLocaleTimeString().slice(0,5)};S.favs.unshift(item);svL();log(`【永久收藏同步】请AI在后续WX_DATA.favs中保留：{who:"${item.who}",txt:${JSON.stringify(item.txt)},tm:"${item.tm}"}`);toast("⭐ 已永久收藏并写入回执");WX.rMe();WX.openR(k,1)},
  rProf(){$("prof-box").innerHTML=`<div style="margin-top:8px"><div class="m-row-it" onclick="WX.edP('uAva','头像直链','userAva')"><span>头像</span><div class="ava sm">${avaH(S.uAva)}</div></div><div class="m-row-it" onclick="WX.edP('uName','微信名字','uName')"><span>名字</span><span style="color:var(--mt)">${S.uName} ›</span></div><div class="m-row-it" onclick="WX.edP('wxid','微信号','wxid')"><span>微信号</span><span style="color:var(--mt)">${S.wxid} ›</span></div><div class="m-row-it" onclick="WX.edP('region','地区','region')"><span>地区</span><span style="color:var(--mt)">${S.region||'未填'} ›</span></div><div class="m-row-it" onclick="WX.edP('patTxt','拍一拍后缀','patTxt')"><span>拍一拍</span><span style="color:var(--mt)">${S.patTxt} ›</span></div><div class="m-row-it" onclick="WX.edP('sig','个性签名','sig')"><span>签名</span><span style="color:var(--mt)">${S.sig} ›</span></div><div class="m-row-it" onclick="WX.edP('covImg','朋友圈背景直链','covImg')"><span>朋友圈背景</span><span style="color:var(--mt)">${S.covImg?'已设置':'默认'} ›</span></div></div>`},
  edP(k,lbl,dk){const m=$("mdl");m.classList.add("on");m.innerHTML=`<div style="background:var(--card);padding:16px;border-radius:12px;width:290px" onclick="event.stopPropagation()"><b>修改${lbl}</b><input class="inp" id="epi" value="${S[k]||''}" style="width:100%;margin:10px 0"><button class="send-b" style="width:100%" onclick="WX.svP('${k}','${lbl}','${dk}')">保存</button></div>`},
  svP(k,lbl,dk){S[k]=$("epi").value.trim();svL();$("mdl").classList.remove("on");log(`【个人资料永久同步】请AI在后续WX_DATA中永久保留 ${dk}="${S[k]}"`);WX.rProf();WX.rMe()},
  rSrv(){$("srv-box").innerHTML=`<div class="srv-top"><div onclick="WX.toast('出示微信收付款码')"><span>⛶</span><div style="margin-top:6px">收付款</div></div><div onclick="WX.go('p-wal',3)"><span>👛</span><div style="margin-top:6px">钱包</div><div style="font-size:11px;opacity:.9;margin-top:2px">¥ ${S.wal.toFixed(2)}</div></div></div><div class="srv-box"><b style="font-size:12px;color:var(--mt)">金融理财</b><div class="srv-grid"><div>💳<br>信用卡还款</div><div>📈<br>理财通</div><div>🛡️<br>保险服务</div><div></div></div></div><div class="srv-box"><b style="font-size:12px;color:var(--mt)">生活服务</b><div class="srv-grid"><div>📱<br>手机充值</div><div>💧<br>生活缴费</div><div>🐧<br>Q币充值</div><div>🏙️<br>城市服务</div><div>🌺<br>腾讯公益</div><div>🏥<br>医疗健康</div></div></div><div class="srv-box"><b style="font-size:12px;color:var(--mt)">交通出行</b><div class="srv-grid"><div>🧭<br>出行服务</div><div>🚄<br>火车机票</div><div>🚕<br>滴滴出行</div><div>🏨<br>酒店民宿</div></div></div>`},
  rWal(){$("wal-box").innerHTML=`<div style="margin-top:8px"><div class="m-row-it" onclick="WX.addWal()"><span>🟡 零钱 (点击+1000)</span><span style="color:var(--mt)">¥ ${S.wal.toFixed(2)} ›</span></div><div class="m-row-it" onclick="WX.toLqt()"><span>💎 零钱通 (点转入500)</span><span style="color:var(--mt)">¥ ${S.lqt.toFixed(2)} ›</span></div><div class="m-gap"></div><div class="m-row-it" onclick="WX.go('p-kin',3)"><span>🧡 亲属卡 (${S.kins.length}张已开通)</span><span style="color:var(--mt)">管理 ›</span></div><div class="m-row-it" onclick="WX.go('p-bill',3)"><span>🧾 微信账单 (${S.bills.length}笔明细)</span><span style="color:var(--mt)">查看 ›</span></div></div>`},
  addWal(){S.wal+=1000;S.bills.unshift({t:"零钱充值",v:"+1000.00",tm:"刚刚"});svL();WX.rWal();WX.rMe();toast("零钱已充值 +¥1000")},
  toLqt(){if(S.wal<500)return toast("零钱不足");S.wal-=500;S.lqt+=500;S.bills.unshift({t:"转入零钱通",v:"-500.00",tm:"刚刚"});svL();WX.rWal();WX.rMe();toast("已转入零钱通 ¥500")},
  rBill(){$("bill-box").innerHTML=S.bills.map(b=>`<div class="m-row-it"><div><div>${b.t}</div><div style="font-size:11px;color:var(--mt)">${b.tm}</div></div><b style="color:${b.v.startsWith('+')?'#07C160':'var(--tx)'}">${b.v}</b></div>`).join("")},
  rKin(){$("kin-box").innerHTML=`<div style="background:var(--card);padding:14px;border-radius:10px;margin-bottom:10px"><b>🧡 赠送亲属卡</b><select class="inp" id="kn-t" style="width:100%;margin:8px 0">${Object.keys(S.roles).map(k=>`<option value="${k}">${dn(S.roles[k])}</option>`).join("")}</select><input class="inp" id="kn-a" type="number" value="5000" placeholder="每月消费额度" style="width:100%;margin-bottom:8px"><button class="send-b" style="width:100%" onclick="WX.giveKin()">确认赠送</button></div>${S.kins.map(k=>`<div style="background:linear-gradient(135deg,#FF9B30,#F25543);color:#FFF;padding:14px;border-radius:10px;margin-bottom:8px"><b>亲属卡 · ${k.who}</b><div style="font-size:18px;font-weight:800;margin-top:6px">月额度 ¥ ${k.amt}</div></div>`).join("")}`},
  giveKin(){const k=$("kn-t").value,a=$("kn-a").value||5000;S.kins.push({who:dn(S.roles[k]),amt:a});svL();log(`向「${dn(S.roles[k])}」赠送了月额度 ¥${a} 的微信亲属卡`);toast("已赠送亲属卡");WX.rKin()},
  mv(dir){const rot=m=>{let n=Array(16).fill(0);for(let r=0;r<4;r++)for(let c=0;c<4;c++)n[c*4+(3-r)]=m[r*4+c];return n};let m=[...bd];for(let i=0;i<dir;i++)m=rot(m);for(let r=0;r<4;r++){let row=m.slice(r*4,r*4+4).filter(x=>x);for(let i=0;i<row.length-1;i++)if(row[i]===row[i+1]){row[i]*=2;score+=row[i];row.splice(i+1,1)}while(row.length<4)row.push(0);m.splice(r*4,4,...row)}for(let i=0;i<(4-dir)%4;i++)m=rot(m);let emp=[];m.forEach((v,i)=>{if(!v)emp.push(i)});if(emp.length)m[emp[Math.floor(Math.random()*emp.length)]]=Math.random()<.9?2:4;bd=m;WX.rMini()},
  rMini(){$("mini-box").innerHTML=`<div style="background:var(--card);padding:14px;border-radius:10px;margin-bottom:12px"><div style="display:flex;justify-content:space-between;align-items:center"><b>🔢 小游戏：2048 挑战</b><b style="color:var(--ac)">得分：${score}</b></div><div class="g2048">${bd.map(v=>`<div style="background:${v?'#F3D078':'#CDC1B4'};color:#333">${v||''}</div>`).join("")}</div><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:8px"><button class="ic-b" style="background:var(--sub)" onclick="WX.mv(0)">⬅️</button><button class="ic-b" style="background:var(--sub)" onclick="WX.mv(3)">⬆️</button><button class="ic-b" style="background:var(--sub)" onclick="WX.mv(1)">⬇️</button><button class="ic-b" style="background:var(--sub)" onclick="WX.mv(2)">➡️</button></div><button class="send-b" style="width:100%" onclick="WX.shareG('2048挑战','我刚在2048拿了 '+${score}+' 分，敢不敢来破我纪录？')">📤 分享战绩给好友</button></div><div style="background:var(--card);padding:14px;border-radius:10px"><b>⚡ 小游戏：手速反应力测试</b><div onclick="WX.tapRx()" style="margin:10px 0;padding:22px;border-radius:8px;text-align:center;font-weight:800;cursor:pointer;color:#FFF;background:${rxSt===1?'#FA5151':rxSt===2?'#07C160':'#576B95'}">${rxSt===1?'等变绿立刻点！':rxSt===2?'快点！！':rxRes}</div><button class="send-b" style="width:100%" onclick="WX.shareG('手速测试',${JSON.stringify(rxRes)})">📤 分享手速给好友</button></div>`},
  tapRx(){if(rxSt===0){rxSt=1;WX.rMini();setTimeout(()=>{if(rxSt===1){rxSt=2;rxT=Date.now();WX.rMini()}},1200+Math.random()*1500)}else if(rxSt===2){rxRes=`⚡ 反应速度 ${Date.now()-rxT} ms！`;rxSt=0;WX.rMini()}},
  shareG(tit,desc){const m=$("mdl");m.classList.add("on");m.innerHTML=`<div style="background:var(--card);padding:16px;border-radius:12px;width:290px" onclick="event.stopPropagation()"><b>选择分享的好友</b><div style="margin:10px 0">${Object.keys(S.roles).map(k=>`<div class="c-row" onclick="WX.doShare('${k}',${JSON.stringify(tit)},${JSON.stringify(desc)})">${dn(S.roles[k])}</div>`).join("")}</div></div>`},
  doShare(k,tit,desc){S.roles[k].un=1;S.roles[k].msgs.push({t:"game",tit,desc});$("mdl").classList.remove("on");log(`分享微信小游戏【${tit}】给「${dn(S.roles[k])}」：${desc}`);WX.openR(k)},
  rCfg(){$("cfg-box").innerHTML=`<div style="background:var(--card);padding:14px;margin-bottom:8px"><div style="display:flex;justify-content:space-between;align-items:center"><b>📹 双人视频通话镜头图库</b><button class="send-b" style="padding:4px 9px;font-size:11px" onclick="WX.openVidLib('char')">⚙️ 管理图库</button></div><div style="font-size:11px;color:var(--mt);margin-top:4px">对方(${S.videoImgs.length}张) · 我方(${S.myVideoImgs.length}张)｜支持场景匹配与点击小窗互换</div></div>${NO_TTS?'':`<div style="background:var(--card);padding:14px;margin-bottom:8px"><b>🎙️ MiniMax 真人语音配置</b><div class="am-row"><input class="am-inp" id="wx-mk" value="${MM_CFG.apiKey}" placeholder="API Key (sk-api-...)"><input class="am-inp" id="wx-mv" value="${MM_CFG.voiceId}" placeholder="音色 ID"><button class="send-b" style="padding:4px 8px;font-size:10px" onclick="WX.svMM()">存</button></div></div>`}<div style="background:var(--card);padding:14px"><b style="font-size:12.5px">🖼️ 角色与NPC管理（【本名】与【备注】分离，支持自由新增）</b>${Object.keys(S.roles).map(k=>{const r=S.roles[k];return`<div class="am-row"><input class="am-inp" id="rn-${k}" value="${r.rn||''}" placeholder="本名"><input class="am-inp" id="rm-${k}" value="${r.rm||''}" placeholder="备注(空显本名)"><input class="am-inp" id="av-${k}" value="${r.ava||''}" placeholder="头像直链"><button class="send-b" style="padding:4px 8px;font-size:10px" onclick="WX.svR('${k}')">存</button></div>`}).join("")}<button class="send-b" style="width:100%;margin-top:12px" onclick="WX.openAddNpc()">➕ 添加更多新角色 / 自定义NPC</button></div>`},
  svMM(){MM_CFG.apiKey=$("wx-mk").value.trim();MM_CFG.voiceId=$("wx-mv").value.trim();svL();toast("✅ 语音密钥已保存本机")},
  svR(k){const r=S.roles[k];r.rn=$("rn-"+k).value.trim()||r.rn;r.rm=$("rm-"+k).value.trim();r.ava=$("av-"+k).value.trim();r.un=1;log(`更新[${k}]本名:${r.rn},备注:${r.rm||'无'},头像:${r.ava||'空白'}`);toast("已保存并写入回执");WX.rCfg()},
  openAddNpc(){const m=$("mdl");m.classList.add("on");m.innerHTML=`<div style="background:var(--card);padding:16px;border-radius:12px;width:295px" onclick="event.stopPropagation()"><b>➕ 新增角色 / NPC</b><input class="inp" id="an-rn" placeholder="真实本名 (必填)" style="width:100%;margin:8px 0 6px"><input class="inp" id="an-rm" placeholder="专属备注 (选填)" style="width:100%;margin-bottom:6px"><input class="inp" id="an-rl" placeholder="关系 (如: 助理/学长)" style="width:100%;margin-bottom:6px"><input class="inp" id="an-av" placeholder="头像直链 (选填，空则空白)" style="width:100%;margin-bottom:10px"><button class="send-b" style="width:100%" onclick="WX.addNpc()">确认添加并打开聊天</button></div>`},
  addNpc(){const rn=$("an-rn").value.trim();if(!rn)return toast("请填写本名");const id="npc_"+Date.now();S.roles[id]={un:1,rn,rm:$("an-rm").value.trim(),rel:$("an-rl").value.trim()||"好友",ava:$("an-av").value.trim(),time:"刚刚",sig:"",pins:[{em:"✨"}],albums:[],msgs:[]};$("mdl").classList.remove("on");log(`新增微信联系人「${rn}」`);WX.openR(id)},

  openR(k,keep){
    if(!S.roles[k])k=Object.keys(S.roles)[0];S.cur=k;const r=S.roles[k];
    $("r-tit").textContent=dn(r);$("tr-btn").textContent=S.showAllTr?"🌐译:显":"🌐译:藏";
    const st=$("stream"),pt=st.scrollTop;st.innerHTML="";
    (r.msgs||[]).forEach((m,i)=>{
      const trVal=m.cn||m.stt||"",trOn=!!trVal&&(m.showTr!==undefined?m.showTr:S.showAllTr);
      const pop=openPopIdx===i?`<div class="pop-menu ${i<=1?'down':''}"><span onclick="WX.doQt(${i},event)">↩ 引用</span>${trVal?`<span onclick="WX.doTr(${i},event)">🌐 ${trOn?'藏译':'译文'}</span>`:''}<span onclick="WX.doFav(${i},event)">⭐ 收藏</span></div>`:"";
      const qtH=m.q?`<div class="qt-box">${m.q}</div>`:"",trH=trVal?`<div class="tr-out ${trOn?'':'hide'}">${trVal}</div>`:"";
      if(m.t==="date"||m.t==="sys")st.innerHTML+=`<div class="sys"><span>${m.v}</span></div>`;
      else if(m.t==="my")st.innerHTML+=`<div class="row me"><div class="col">${pop}<div class="bub" onclick="WX.tapBub(${i},event)">${m.v}</div>${qtH}</div><div class="ava sm" onclick="WX.clickMeAva(event)">${avaH(S.uAva)}</div></div>`;
      else if(m.t==="my_voice")st.innerHTML+=`<div class="row me"><span class="more-dot" onclick="WX.tapBub(${i},event)">⋯</span><div class="col">${pop}<div class="bub"><div class="vc-bub" onclick="this.classList.toggle('playing')">${WAVES}<b>${m.d||'4"'}</b></div></div><div class="tr-out ${S.showAllTr?'':'hide'}">${m.v}</div>${qtH}</div><div class="ava sm" onclick="WX.clickMeAva(event)">${avaH(S.uAva)}</div></div>`;
      else if(m.t==="my_st"){const s=ST.find(x=>x.id===m.sid)||ST[0];st.innerHTML+=`<div class="row me"><img class="st-img" src="${s.u}"><div class="ava sm" onclick="WX.clickMeAva(event)">${avaH(S.uAva)}</div></div>`}
      else if(m.t==="img")st.innerHTML+=`<div class="row me"><div class="col">${pop}<div class="bub" style="padding:5px" onclick="WX.tapBub(${i},event)">${m.url?`<img src="${m.url}" style="max-width:170px;border-radius:4px;display:block;margin-bottom:4px">`:'🖼️ [发送照片] '}<div style="font-size:12px">${m.desc||""}</div></div>${qtH}</div><div class="ava sm" onclick="WX.clickMeAva(event)">${avaH(S.uAva)}</div></div>`;
      else if(m.t==="my_rp")st.innerHTML+=`<div class="row me"><div class="rp-card"><div class="rp-top"><span style="font-size:24px">🧧</span><div><b style="font-size:13px">${m.txt}</b><div style="font-size:10px;opacity:.9">¥ ${m.amt} · 已发出</div></div></div><div class="rp-bot">微信红包</div></div><div class="ava sm" onclick="WX.clickMeAva(event)">${avaH(S.uAva)}</div></div>`;
      else if(m.t==="my_tr")st.innerHTML+=`<div class="row me"><div class="rp-card tr"><div class="rp-top"><span style="font-size:22px">💸</span><div><b style="font-size:14px">¥ ${m.amt}</b><div style="font-size:10px;opacity:.9">${m.txt}</div></div></div><div class="rp-bot">微信转账</div></div><div class="ava sm" onclick="WX.clickMeAva(event)">${avaH(S.uAva)}</div></div>`;
      else if(m.t==="my_loc")st.innerHTML+=`<div class="row me"><div class="loc-card"><div style="padding:8px 10px"><b style="font-size:13px">${m.tit}</b><div style="font-size:10.5px;color:var(--mt);margin-top:2px">${m.addr}</div></div><div class="loc-map"><div class="loc-pin"></div></div></div><div class="ava sm" onclick="WX.clickMeAva(event)">${avaH(S.uAva)}</div></div>`;
      else if(m.t==="game")st.innerHTML+=`<div class="row me"><div class="col">${pop}<div class="bub" style="background:var(--card);color:var(--tx);border:.5px solid var(--bd)" onclick="WX.tapBub(${i},event)"><b style="font-size:12px;color:var(--ac)">🎮 微信小游戏 · ${m.tit}</b><div style="font-size:12px;margin-top:3px">${m.desc}</div></div></div><div class="ava sm" onclick="WX.clickMeAva(event)">${avaH(S.uAva)}</div></div>`;
      else if(m.t==="loc")st.innerHTML+=`<div class="row"><div class="ava sm" onclick="WX.clickPeerAva('${k}',event)">${peerAva(r,m)}</div><div class="col">${pop}<div class="loc-card" onclick="WX.tapBub(${i},event)"><div style="padding:8px 10px"><b style="font-size:13px">${m.tit}</b><div style="font-size:10.5px;color:var(--mt);margin-top:2px">${m.addr}</div></div><div class="loc-map"><div class="loc-pin"></div></div></div></div></div>`;
      else if(m.t==="peer")st.innerHTML+=`<div class="row"><div class="ava sm" onclick="WX.clickPeerAva('${k}',event)">${peerAva(r,m)}</div><div class="col">${pop}${m.from?`<div style="font-size:10px;color:var(--mt);margin-bottom:2px">${m.from}</div>`:""}<div class="bub" onclick="WX.tapBub(${i},event)">${m.kr||m.v}</div>${trH}${qtH}</div></div>`;
      else if(m.t==="voice")st.innerHTML+=`<div class="row"><div class="ava sm" onclick="WX.clickPeerAva('${k}',event)">${peerAva(r,m)}</div><div class="col">${pop}<div class="bub"><div class="vc-bub" onclick="event.stopPropagation();WX.playMM(this,'${k}',${i})" data-emo="${m.emo||'calm'}" data-spd="${m.spd||'0.87'}" data-tts="${m.tts||''}">${WAVES}<b>${m.d}</b></div></div>${trH}${qtH}</div>${m.rd?'':`<span class="vc-dot" id="vd-${k}-${i}"></span>`}<span class="more-dot" onclick="WX.tapBub(${i},event)">⋯</span></div>`;
      else if(m.t==="rp")st.innerHTML+=`<div class="row"><div class="ava sm" onclick="WX.clickPeerAva('${k}',event)">${peerAva(r,m)}</div><div class="rp-card ${m.op?'opened':''}" onclick="WX.openRP('${k}',${i})"><div class="rp-top"><span style="font-size:24px">🧧</span><div><b style="font-size:13px">${m.txt}</b><div style="font-size:10px;opacity:.9">${m.op?'已领取':'点击拆开红包'}</div></div></div><div class="rp-bot">微信红包</div></div></div>`;
      else if(m.t==="tr")st.innerHTML+=`<div class="row"><div class="ava sm" onclick="WX.clickPeerAva('${k}',event)">${peerAva(r,m)}</div><div class="rp-card tr ${m.op?'opened':''}" onclick="WX.claimTR('${k}',${i})"><div class="rp-top"><span style="font-size:22px">💸</span><div><b style="font-size:14px">¥ ${m.amt.toFixed(2)}</b><div style="font-size:10px;opacity:.9">${m.op?'已收款':'请收款 · '+m.txt}</div></div></div><div class="rp-bot">微信转账</div></div></div>`;
    });
    if(!keep){document.querySelectorAll(".page").forEach(x=>x.classList.remove("show"));$("p-room").classList.add("show");document.querySelectorAll(".tab").forEach((x,idx)=>x.classList.toggle("on",idx===0));st.scrollTop=st.scrollHeight}else st.scrollTop=pt;
  },
  pat(k){$("pnl").classList.remove("on");const r=S.roles[k];r.msgs.push({t:"sys",v:`你拍了拍“${dn(r)}”的${S.patTxt}`});log(`拍了拍「${dn(r)}」的${S.patTxt}`);WX.openR(k)},
  openRP(k,i){const m=S.roles[k].msgs[i];if(m.op)return toast("红包已领取");const md=$("mdl");md.classList.add("on");md.innerHTML=`<div class="rp-pop" onclick="event.stopPropagation()"><div style="font-size:13px">${dn(S.roles[k])} 发出的红包</div><div style="font-size:17px;font-weight:800;margin-top:10px;color:#FFF">${m.txt}</div><button class="rp-kai" onclick="WX.claimRP('${k}',${i})">開</button></div>`},
  claimRP(k,i){const m=S.roles[k].msgs[i];m.op=1;S.wal+=m.amt;S.bills.unshift({t:`收到${dn(S.roles[k])}微信红包`,v:`+${m.amt.toFixed(2)}`,tm:"刚刚"});svL();WX.rMe();$("mdl").classList.remove("on");log(`拆开了「${dn(S.roles[k])}」的微信红包 ¥${m.amt.toFixed(2)}`);toast(`💰 已存入零钱 +¥${m.amt}`);WX.openR(k)},
  claimTR(k,i){const m=S.roles[k].msgs[i];if(m.op)return toast("转账已收款");m.op=1;S.wal+=m.amt;S.bills.unshift({t:`收到${dn(S.roles[k])}微信转账`,v:`+${m.amt.toFixed(2)}`,tm:"刚刚"});svL();WX.rMe();log(`确认收款「${dn(S.roles[k])}」的微信转账 ¥${m.amt.toFixed(2)}`);toast(`💰 已收款 +¥${m.amt}`);WX.openR(k)},
  send(){const v=$("inp").value.trim();if(!v)return;S.roles[S.cur].msgs.push({t:"my",v,q:curQt||""});log(curQt?`在微信「${dn(S.roles[S.cur])}」引用「${curQt}」回复：“${v}”`:`在微信「${dn(S.roles[S.cur])}」发送：“${v}”`);$("inp").value="";WX.clearQt();WX.openR(S.cur)},
  togP(tp){const p=$("pnl");if(p.dataset.t===tp&&p.classList.contains("on")){p.classList.remove("on");return}p.dataset.t=tp;p.classList.add("on");if(tp==="st")WX.rSt();else if(tp==="vc")p.innerHTML=`<div style="padding:10px;display:flex;gap:6px"><input class="inp" id="vi" placeholder="输入语音转文字内容..."><button class="send-b" onclick="WX.sendVc()">发送</button></div>`;else p.innerHTML=`<div class="pgrid"><div class="pit" onclick="WX.opAlbum()"><div class="pit-ic">🖼️</div><span>相册</span></div><div class="pit" onclick="WX.pat(WX.curKey())"><div class="pit-ic">👋</div><span>拍一拍</span></div><div class="pit" onclick="WX.callM('语音通话')"><div class="pit-ic">📞</div><span>语音通话</span></div><div class="pit" onclick="WX.callM('视频通话')"><div class="pit-ic">📹</div><span>视频通话</span></div><div class="pit" onclick="WX.opLoc()"><div class="pit-ic">📍</div><span>位置</span></div><div class="pit" onclick="WX.opMoney('rp')"><div class="pit-ic">🧧</div><span>红包</span></div><div class="pit" onclick="WX.opMoney('tr')"><div class="pit-ic">💸</div><span>转账</span></div><div class="pit" onclick="WX.openVidLib('char')"><div class="pit-ic">📷</div><span>视频镜头库</span></div></div>`},
  sendVc(){const v=$("vi").value.trim();if(!v)return;S.roles[S.cur].msgs.push({t:"my_voice",d:'4"',v,q:curQt||""});log(curQt?`引用「${curQt}」发送微信语音：${v}`:`发送微信语音：${v}`);WX.clearQt();$("pnl").classList.remove("on");WX.openR(S.cur)},
  opAlbum(){const m=$("mdl");m.classList.add("on");m.innerHTML=`<div style="background:var(--card);padding:16px;border-radius:12px;width:295px" onclick="event.stopPropagation()"><b>🖼️ 发送相册照片</b><input class="inp" id="al-u" placeholder="图片直链 URL (选填)" style="width:100%;margin:8px 0 6px"><textarea class="inp" id="al-d" rows="3" placeholder="描述你发送的是什么照片..." style="width:100%;margin-bottom:8px"></textarea><button class="send-b" style="width:100%" onclick="WX.sendAlbum()">发送照片</button></div>`},
  sendAlbum(){const u=$("al-u").value.trim(),d=$("al-d").value.trim();if(!u&&!d)return toast("请填写照片直链或描述");S.roles[S.cur].msgs.push({t:"img",url:u,desc:d,q:curQt||""});log("在微信发送照片："+d+(u?` [${u}]`:""));WX.clearQt();$("mdl").classList.remove("on");$("pnl").classList.remove("on");WX.openR(S.cur)},
  opLoc(){const m=$("mdl");m.classList.add("on");m.innerHTML=`<div style="background:var(--card);padding:16px;border-radius:12px;width:295px" onclick="event.stopPropagation()"><b>📍 发送当前位置</b><input class="inp" id="lc-t" placeholder="地点名称" style="width:100%;margin:8px 0 6px"><input class="inp" id="lc-a" placeholder="详细街道地址" style="width:100%;margin-bottom:8px"><button class="send-b" style="width:100%" onclick="WX.sendLoc()">发送位置</button></div>`},
  sendLoc(){const t=$("lc-t").value.trim()||"当前位置",a=$("lc-a").value.trim()||"实时定位";S.roles[S.cur].msgs.push({t:"my_loc",tit:t,addr:a});log(`发送微信位置：${t} (${a})`);$("mdl").classList.remove("on");$("pnl").classList.remove("on");WX.openR(S.cur)},
  opMoney(tp){const m=$("mdl");m.classList.add("on");m.innerHTML=`<div style="background:var(--card);padding:16px;border-radius:12px;width:295px" onclick="event.stopPropagation()"><b>${tp==='rp'?'🧧 发微信红包':'💸 微信转账'}</b><div style="margin:8px 0">${[5.20,52.00,520.00,1314.00].map(v=>`<span class="chip-amt" onclick="document.getElementById('mn-a').value='${v}'">¥${v}</span>`).join("")}</div><input class="inp" id="mn-a" type="number" step="0.01" placeholder="输入金额 (零钱 ¥${S.wal.toFixed(2)})" style="width:100%;margin-bottom:6px"><input class="inp" id="mn-t" placeholder="${tp==='rp'?'恭喜发财，大吉大利':'转账说明'}" style="width:100%;margin-bottom:10px"><button class="send-b" style="width:100%" onclick="WX.sendMoney('${tp}')">塞钱发送</button></div>`},
  sendMoney(tp){const a=parseFloat($("mn-a").value)||0,t=$("mn-t").value.trim()||(tp==="rp"?"恭喜发财":"转账");if(a<=0||a>S.wal)return toast("余额不足或金额无效");S.wal-=a;const lbl=tp==="rp"?"发微信红包":"微信转账";S.bills.unshift({t:`${lbl}-${dn(S.roles[S.cur])}`,v:`-${a.toFixed(2)}`,tm:"刚刚"});svL();WX.rMe();S.roles[S.cur].msgs.push({t:`my_${tp}`,amt:a.toFixed(2),txt:t});log(`${lbl} ¥${a.toFixed(2)}：${t}`);$("mdl").classList.remove("on");$("pnl").classList.remove("on");WX.openR(S.cur)},
  rSt(){const ls=stCat==="all"?ST:ST.filter(s=>s.c===stCat);$("pnl").innerHTML=`<div class="st-tabs">${[["all","全部(60)"],["love","💗喜欢"],["pout","🥺撒娇"],["fun","🐾搞怪"]].map(a=>`<span class="st-tab ${stCat===a[0]?'on':''}" onclick="WX.setCat('${a[0]}')">${a[1]}</span>`).join("")}</div><div style="padding:6px 10px;display:flex;justify-content:space-between;align-items:center;border-bottom:.5px solid var(--bd)"><span style="font-size:11px">${selS?'已选 #'+selS.id+'：'+selS.n:'点选表情预览'}</span>${selS?`<button class="send-b" onclick="WX.sndSt()">确认发送</button>`:''}</div><div class="sgrid">${ls.map(s=>`<div class="sit ${selS&&selS.id===s.id?'sel':''}" onclick="WX.pkSt(${s.id})"><img src="${s.u}"></div>`).join("")}</div>`},
  setCat(c){stCat=c;WX.rSt()},pkSt(id){selS=ST.find(x=>x.id===id);WX.rSt()},sndSt(){if(!selS)return;S.roles[S.cur].msgs.push({t:"my_st",sid:selS.id});log(`发送微信表情(stickerId:${selS.id}，${selS.n})`);selS=null;$("pnl").classList.remove("on");WX.openR(S.cur)},
  openNick(){const r=S.roles[S.cur],m=$("mdl");m.classList.add("on");m.innerHTML=`<div style="background:var(--card);padding:16px;border-radius:12px;width:280px" onclick="event.stopPropagation()"><b>修改「${r.rn}」的备注</b><input class="inp" id="ni" value="${r.rm||''}" style="width:100%;margin:10px 0" placeholder="留空则显示本名"><button class="send-b" style="width:100%" onclick="WX.svN()">保存</button></div>`},
  svN(){S.roles[S.cur].rm=$("ni").value.trim();$("mdl").classList.remove("on");log(`修改「${S.roles[S.cur].rn}」备注为：${S.roles[S.cur].rm||'无'}`);WX.openR(S.cur)},
  togPub(){const m=$("mdl");m.classList.add("on");m.innerHTML=`<div style="background:var(--card);padding:16px;border-radius:12px;width:280px" onclick="event.stopPropagation()"><b>发朋友圈</b><input class="inp" id="pmi" style="width:100%;margin:10px 0" placeholder="这一刻的想法..."><button class="send-b" style="width:100%" onclick="WX.pubMom()">发表</button></div>`},
  pubMom(){const v=$("pmi").value.trim();if(!v)return;S.moms.unshift({id:Date.now(),who:"me",time:"刚刚",txt:v,lk:[],cmts:[]});S.myAlbums.unshift({d:"今",m:"天",em:"✨",txt:v,priv:0});svL();log("发微信朋友圈："+v);$("mdl").classList.remove("on");WX.rMom()},
  openDrw(){const m=$("mdl");m.classList.add("on");const txt=S.logs.length?"【微信交互回执】：\n"+S.logs.join("\n"):"暂无操作";m.innerHTML=`<div style="background:var(--card);padding:16px;border-radius:12px;width:300px" onclick="event.stopPropagation()"><b>📝 微信交互回执预览</b><textarea id="dta" style="width:100%;height:100px;margin:8px 0;padding:6px;font-size:11px;background:var(--sub);color:var(--tx);border:.5px solid var(--bd)">${txt}</textarea><button class="send-b" style="width:100%" onclick="WX.cpR();document.getElementById('mdl').classList.remove('on')">复制并关闭</button></div>`},
  cpR(){const t=S.logs.length?"【微信交互回执】：\n"+S.logs.join("\n"):"暂无操作";try{const a=document.createElement("textarea");a.value=t;document.body.appendChild(a);a.select();document.execCommand("copy");document.body.removeChild(a)}catch(e){}try{if(navigator.clipboard)navigator.clipboard.writeText(t)}catch(e){}toast("✅ 已复制微信回执！")}
};
WX.openR(S.cur);
})();
