(function(){
const D=window.KKT_DATA||{},NO_TTS=!!D.noVoice;
const CSS=`*{box-sizing:border-box;-webkit-font-smoothing:antialiased;margin:0;padding:0;transition:background-color .2s,color .2s,border-color .2s}
:root{--bg:#FFF;--sub:#F6F6F6;--room:#ABC1D1;--rtop:rgba(171,193,209,.96);--top:rgba(255,255,255,.98);--pb:#FFF;--pt:#191919;--ps:#666;--mb:#FEE500;--mt:#191919;--acc:#FEE500;--acct:#191919;--un:#FFEC42;--meta:#4A5A6A;--lmeta:#8E8E93;--card:#FFF;--line:rgba(0,0,0,.07);--bot:#FFF;--inp:#F2F2F7}
body.theme-dark{--bg:#1B1B1D;--sub:#121214;--room:#161618;--rtop:rgba(22,22,24,.96);--top:rgba(27,27,29,.98);--pb:#2C2C2E;--pt:#F2F2F7;--ps:#A0A0A5;--mb:#FEE500;--mt:#191919;--acc:#FEE500;--acct:#191919;--un:#FEE500;--meta:#8E8E93;--lmeta:#8E8E93;--card:#242427;--line:rgba(255,255,255,.08);--bot:#1B1B1D;--inp:#2C2C2E}
body.theme-violet{--bg:#181420;--sub:#120F18;--room:#1D1828;--rtop:rgba(29,24,40,.96);--top:rgba(24,20,32,.98);--pb:#2B243A;--pt:#F5F2FA;--ps:#B0A4C4;--mb:#7E6B9E;--mt:#FFF;--acc:#8A76AD;--acct:#FFF;--un:#D8CEE8;--meta:#9B8EB2;--lmeta:#8E82A6;--card:#231D30;--line:rgba(216,206,232,.1);--bot:#181420;--inp:#292238}
html,body{width:100%;height:100vh;background:var(--bg);color:var(--pt);font-family:-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","PingFang SC",sans-serif;display:flex;flex-direction:column;overflow:hidden}
body.clean-shot .k-bottom-dock,body.clean-shot .k-input-bar,body.clean-shot .story-strip,body.clean-shot .sticker-studio,body.clean-shot .voice-rec-panel{display:none!important}
body.clean-shot .msg-stream{flex:1!important;overflow-y:auto!important;-webkit-overflow-scrolling:touch!important;padding-bottom:30px}
.k-toast{position:fixed;top:34px;left:50%;transform:translateX(-50%);z-index:120;background:rgba(24,20,32,.95);color:#FEE500;padding:7px 13px;border-radius:16px;font-size:10.5px;font-weight:800;box-shadow:0 4px 14px rgba(0,0,0,.3);border:1px solid rgba(254,229,0,.45);max-width:90%;text-align:center;opacity:0;pointer-events:none;transition:opacity .2s}.k-toast.show{opacity:1}
.dual-env{width:100%;max-width:480px;margin:0 auto;padding:5px 10px;background:#231F20;color:#FEE500;display:flex;justify-content:space-between;align-items:center;font-size:10px;font-weight:800;flex-shrink:0;gap:4px;white-space:nowrap;overflow-x:auto}
body.theme-violet .dual-env{background:#14101C;color:#EAE3F5;border-bottom:.5px solid rgba(216,206,232,.15)}
.k-page{flex:1;display:none;flex-direction:column;overflow:hidden;width:100%;max-width:480px;margin:0 auto;background:var(--bg)}.k-page.show{display:flex}
.k-header{padding:7px 14px;display:flex;justify-content:space-between;align-items:center;background:var(--top);border-bottom:.5px solid var(--line);flex-shrink:0}.kh-title{font-size:16px;font-weight:800}
.theme-pill{display:inline-flex;align-items:center;gap:4px;padding:4px 9px;border-radius:14px;font-size:10px;font-weight:800;cursor:pointer;border:1px solid rgba(0,0,0,.1);background:linear-gradient(135deg,#FEE500,#FFD000);color:#191919;box-shadow:0 2px 6px rgba(0,0,0,.1);user-select:none}
body.theme-dark .theme-pill{background:linear-gradient(135deg,#333,#1A1A1C);color:#FEE500;border-color:rgba(254,229,0,.45)}
body.theme-violet .theme-pill{background:linear-gradient(135deg,#7E6B9E,#4A3B69);color:#FFF;border-color:rgba(216,206,232,.4)}
.theme-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:7px}
.th-card{padding:7px 6px;border-radius:10px;font-size:10px;font-weight:800;text-align:center;cursor:pointer;border:1.5px solid var(--line);background:var(--inp);color:var(--pt)}.th-card.active{border-color:var(--acc);box-shadow:0 0 0 1px var(--acc)}
.edit-nick-tag{display:inline-flex;align-items:center;gap:2px;font-size:9px;font-weight:700;padding:1.5px 6px;border-radius:8px;background:rgba(255,255,255,.65);color:#191919;margin-left:4px;cursor:pointer;vertical-align:middle;border:.5px solid rgba(0,0,0,.1)}
body.theme-dark .edit-nick-tag,body.theme-violet .edit-nick-tag{background:rgba(255,255,255,.14);color:var(--pt);border-color:rgba(255,255,255,.15)}
.kh-btn{padding:4px 8px;border-radius:7px;background:var(--inp);border:.5px solid var(--line);color:var(--pt);cursor:pointer;font-weight:700;font-size:10px}.kh-btn.yel{background:var(--acc);color:var(--acct);border:none}
.k-list{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:8px 14px 20px;background:var(--sub)}
.hero{background:var(--card);border-radius:14px;overflow:hidden;border:.5px solid var(--line);margin-bottom:10px}
.h-bg{height:46px;background:linear-gradient(135deg,#FEE500,#F5B800);display:flex;justify-content:flex-end;align-items:flex-start;padding:6px 10px}
body.theme-violet .h-bg{background:linear-gradient(135deg,#7E6B9E,#3A2E4D)}
.h-bgm{background:rgba(25,25,25,.8);color:#FEE500;font-size:9px;font-weight:700;padding:2.5px 8px;border-radius:10px}
body.theme-violet .h-bgm{color:#EAE3F5}
.h-bd{padding:0 12px 11px;display:flex;align-items:flex-end;justify-content:space-between;margin-top:-20px}
.k-ava{width:40px;height:40px;border-radius:15px;overflow:hidden;flex-shrink:0;background:#CED8E2;border:1px solid rgba(0,0,0,.06);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:11px;color:#3A1D1D;cursor:pointer}
.k-ava.xl{width:50px;height:50px;border-radius:19px;border:2px solid var(--card);background:var(--acc);color:var(--acct)}.k-ava.sm{width:34px;height:34px;border-radius:13px;font-size:10px}
.k-ava img,.k-ava svg{width:100%;height:100%;object-fit:cover;display:block}
.wallet{background:var(--acc);color:var(--acct);border-radius:14px;padding:10px 13px;margin-bottom:10px}.w-bal{font-size:18px;font-weight:900;margin:3px 0 6px}
.w-btn{flex:1;background:rgba(20,18,24,.88);color:#FFF;border:none;border-radius:7px;padding:5.5px 0;font-size:10px;font-weight:800;cursor:pointer}
.card-box{background:var(--card);border-radius:14px;padding:10px 12px;border:.5px solid var(--line);margin-bottom:10px}
.gs-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:6px;margin-top:6px}.gs-it{background:var(--inp);border-radius:9px;padding:7px 9px;display:flex;flex-direction:column;gap:4px;border:.5px solid var(--line)}
.gs-buy{background:var(--acc);color:var(--acct);border:none;border-radius:5px;padding:4px 0;font-size:9.5px;font-weight:800;cursor:pointer}
.am-sec{font-size:10px;font-weight:800;background:rgba(138,118,173,.22);padding:2.5px 8px;border-radius:6px;margin:8px 0 4px;display:inline-block}
.am-row{display:flex;align-items:center;gap:4px;margin-top:5px}.am-lbl{width:64px;font-size:9.5px;font-weight:700;flex-shrink:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.am-inp{flex:1;background:var(--inp);border:.5px solid var(--line);border-radius:6px;padding:4.5px 6px;font-size:9.5px;color:var(--pt);outline:none;min-width:0}
.am-save{background:#262322;color:#FEE500;border:none;border-radius:6px;padding:4.5px 7px;font-size:9px;font-weight:800;cursor:pointer;white-space:nowrap}
body.theme-violet .am-save{background:#7E6B9E;color:#FFF}
.c-item{display:flex;align-items:center;justify-content:space-between;padding:8px 10px;margin-bottom:5px;background:var(--card);cursor:pointer;border-radius:12px;border:.5px solid var(--line)}
.fn-txt{font-size:13.5px;font-weight:700;display:flex;align-items:center;gap:5px}.rel-tag{font-size:8.5px;padding:1px 5px;border-radius:4px;background:rgba(138,118,173,.22);font-weight:700}
.fs-txt{font-size:11px;color:var(--lmeta);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:205px}
.u-badge{background:#FF3B30;color:#FFF;font-size:9.5px;font-weight:800;padding:1px 5.5px;border-radius:9px}
.gate-p{display:none;margin:4px 0 8px;padding:8px 10px;background:var(--card);border:1px solid var(--acc);border-radius:11px;font-size:10.5px}.gate-p.open{display:block}
.gate-chip{padding:4px 8px;border-radius:7px;background:var(--inp);color:var(--lmeta);border:.5px solid var(--line);cursor:pointer;font-size:9.5px;display:inline-block;margin:2px}.gate-chip.unlocked{background:var(--acc);color:var(--acct);font-weight:800}
#view-room{background:var(--room)}.r-nav{width:100%;padding:5px 8px;background:var(--rtop);display:flex;justify-content:space-between;align-items:center;border-bottom:.5px solid rgba(0,0,0,.06);flex-shrink:0;gap:4px}
.grp-notice{margin:5px 10px 0;padding:6px 10px;background:var(--card);color:var(--pt);border-radius:9px;font-size:10px;font-weight:700;border-left:3px solid var(--acc);box-shadow:0 1px 3px rgba(0,0,0,.06);display:none}
.at-tag{display:inline-block;background:var(--acc);color:var(--acct);font-size:9.5px;font-weight:800;padding:0 5px;border-radius:5px;margin-right:4px}
.ic-btn{width:25px;height:25px;border-radius:50%;background:rgba(255,255,255,.84);border:.5px solid rgba(0,0,0,.08);display:inline-flex;align-items:center;justify-content:center;font-size:11.5px;cursor:pointer}
body.theme-dark .ic-btn,body.theme-violet .ic-btn{background:var(--card);color:var(--pt)}
.shot-b{background:rgba(255,255,255,.84);color:#191919;border:.5px solid rgba(0,0,0,.1);border-radius:6px;padding:3px 5.5px;font-size:9px;font-weight:800;cursor:pointer}
body.clean-shot .shot-b{background:#FF3B30;color:#FFF}
.story-strip{display:flex;gap:7px;padding:5px 10px;overflow-x:auto;background:rgba(0,0,0,.06);flex-shrink:0}
.st-pill{display:flex;align-items:center;gap:5px;padding:2.5px 8px 2.5px 3px;border-radius:14px;background:rgba(255,255,255,.8);color:#191919;font-size:9.5px;font-weight:700;cursor:pointer;white-space:nowrap}
body.theme-dark .st-pill,body.theme-violet .st-pill{background:var(--card);color:var(--pt)}.st-pill.on{background:var(--acc);color:var(--acct)}
.st-ring{width:20px;height:20px;border-radius:50%;border:2px solid #1ED760;overflow:hidden;display:flex;align-items:center;justify-content:center;font-size:8px;background:#CED8E2;color:#191919;font-weight:800}.st-ring img,.st-ring svg{width:100%;height:100%;object-fit:cover}
.msg-stream{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:8px 11px 12px;display:flex;flex-direction:column;gap:6.5px}
.d-line{text-align:center;margin:2px 0}.d-line span{background:rgba(0,0,0,.18);color:#FFF;font-size:9.5px;padding:2.5px 10px;border-radius:10px;display:inline-block}
.sys-ban{text-align:center;margin:1px 0}.sys-ban span{background:rgba(255,255,255,.9);color:#262322;font-size:9.5px;padding:3px 9px;border-radius:8px;display:inline-block;font-weight:700}
.p-row{display:flex;align-items:flex-start;gap:7px}.p-col{display:flex;flex-direction:column;align-items:flex-start;gap:3px;max-width:80%}
.p-name{font-size:10.5px;color:var(--meta);font-weight:700;display:flex;align-items:center;gap:4px;cursor:pointer}.b-line{display:flex;align-items:flex-end;gap:4px}
.b-peer{background:var(--pb);color:var(--pt);font-size:12.5px;line-height:1.4;padding:7px 10.5px;border-radius:13px;border-top-left-radius:2.5px;box-shadow:0 1px 1.5px rgba(0,0,0,.07)}
.b-trans{display:block;font-size:10px;color:var(--ps);margin-top:2.5px;padding-top:2.5px;border-top:.5px solid var(--line)}
.drf-box{font-size:10px;color:var(--ps);border-left:2px solid #7E6B9E;padding-left:6px;margin-bottom:4px;font-style:italic}
.spoiler-mask{background:#1B1624;color:transparent;border-radius:4px;padding:0 4px;cursor:pointer}.spoiler-mask.on{background:#D8CEE8;color:#1B1624}
.live-box{background:#1B1624;color:#EAE3F5;border-radius:10px;padding:7px 9px;font-size:10.5px;max-width:220px}
.voice-bubble{min-width:165px;max-width:225px;padding:7px 11px;border-radius:13px;cursor:pointer;box-shadow:0 1px 2px rgba(0,0,0,.08)}
.voice-bubble.peer{background:var(--pb);color:var(--pt);border-top-left-radius:2.5px}.voice-bubble.my{background:var(--mb);color:var(--mt);border-top-right-radius:2.5px}
.vb-top{display:flex;align-items:center;gap:8px}.vb-play{width:22px;height:22px;border-radius:50%;background:var(--acc);color:var(--acct);display:flex;align-items:center;justify-content:center;font-size:9px;font-weight:900;flex-shrink:0}
.vb-waves{display:flex;align-items:center;gap:2.5px;height:14px;flex:1}.vb-waves i{display:inline-block;width:2.5px;background:currentColor;opacity:.65;border-radius:2px}
.voice-bubble.playing .vb-waves i:nth-child(odd){animation:vw .35s infinite alternate}.voice-bubble.playing .vb-waves i:nth-child(even){animation:vw .35s infinite alternate-reverse}
@keyframes vw{0%{height:4px}100%{height:14px}}.vb-stt{font-size:10px;margin-top:4px;padding-top:4px;border-top:.5px dashed rgba(128,128,128,.25);line-height:1.35}
.m-row{display:flex;align-items:flex-end;justify-content:flex-end;gap:4px}.b-my{background:var(--mb);color:var(--mt);font-size:12.5px;line-height:1.4;padding:7px 10.5px;border-radius:13px;border-top-right-radius:2.5px;max-width:78%;box-shadow:0 1px 1.5px rgba(0,0,0,.07)}
.m-meta{display:flex;flex-direction:column;line-height:1.1;white-space:nowrap}.m-meta.r{align-items:flex-end}.rcpt-txt{color:var(--un);font-size:8.5px;font-weight:800;text-shadow:0 .5px 1px rgba(0,0,0,.22)}.tm-txt{color:var(--meta);font-size:8px}
.emo-b{display:flex;flex-direction:column;align-items:center;gap:2px;width:76px;flex-shrink:0}.emo-box{width:76px!important;height:76px!important;border-radius:11px;overflow:hidden;background:#FFF;padding:3.5px;border:.5px solid rgba(0,0,0,.08);display:flex;align-items:center;justify-content:center}
.emo-box img{width:100%!important;height:100%!important;object-fit:contain!important}.emo-cap{font-size:8px;color:var(--meta);text-align:center;width:76px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:600}
.pay-c{width:188px;background:var(--pb);border-radius:12px;overflow:hidden;box-shadow:0 2px 5px rgba(0,0,0,.09)}.pc-hd{background:var(--acc);color:var(--acct);padding:7px 10px;display:flex;justify-content:space-between;font-weight:800;font-size:9.5px}
.pc-bd{padding:8px 10px;font-size:10.5px;color:var(--pt)}.pc-btn{width:100%;background:var(--inp);color:var(--pt);border:.5px solid var(--line);border-radius:6px;padding:5px 0;font-size:10px;font-weight:800;margin-top:6px;text-align:center;cursor:pointer}
.voice-rec-panel{display:none;background:var(--card);border-top:1px solid var(--line);padding:9px 12px;flex-direction:column;gap:6px;flex-shrink:0}.voice-rec-panel.open{display:flex}
.sticker-studio{display:none;flex-direction:column;background:var(--bot);border-top:1px solid var(--line);height:225px;flex-shrink:0}.sticker-studio.open{display:flex}
.ss-prev{padding:5px 10px;background:var(--card);border-bottom:.5px solid var(--line);display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:44px}
.ss-send{background:var(--acc);color:var(--acct);border:none;border-radius:7px;padding:6px 11px;font-size:10.5px;font-weight:800;cursor:pointer;opacity:.4;pointer-events:none}.ss-send.ready{opacity:1;pointer-events:auto}
.ss-tabs{display:flex;gap:5px;padding:5px 10px;border-bottom:.5px solid var(--line);overflow-x:auto;flex-shrink:0}.ss-tab{padding:3px 8px;border-radius:9px;font-size:9.5px;background:var(--inp);color:var(--lmeta);cursor:pointer;white-space:nowrap}.ss-tab.on{background:var(--acc);color:var(--acct);font-weight:800}
.ss-grid{flex:1;overflow-y:auto;padding:6px 10px;display:grid;grid-template-columns:repeat(4,1fr);gap:6px}.ss-card{background:var(--inp);border:1.5px solid transparent;border-radius:9px;padding:4px;display:flex;flex-direction:column;align-items:center;gap:3px;cursor:pointer}.ss-card.selected{border-color:var(--acc);background:rgba(138,118,173,.2)}
.ss-iw{width:50px!important;height:50px!important;border-radius:7px;background:#FFF;padding:2px;position:relative;display:flex;align-items:center;justify-content:center}.ss-iw img{width:100%!important;height:100%!important;object-fit:contain!important}
.ss-id{position:absolute;top:1px;left:1px;background:rgba(25,25,25,.82);color:#FEE500;font-size:7.5px;font-weight:800;padding:0 3px;border-radius:3px}
.k-input-bar{background:var(--bot);padding:5px 8px 6px;display:flex;align-items:center;gap:5px;border-top:.5px solid var(--line);flex-shrink:0}.k-plus{width:27px;height:27px;border-radius:50%;background:var(--inp);color:var(--pt);border:none;font-size:13px;cursor:pointer;flex-shrink:0}
.k-inp-w{flex:1;background:var(--inp);border-radius:16px;padding:5px 10px;display:flex;align-items:center;gap:5px}.k-inp-w input{flex:1;background:transparent;border:none;color:var(--pt);font-size:12px;outline:none}
.k-send-b{background:var(--acc);color:var(--acct);border:none;border-radius:12px;padding:5.5px 10px;font-size:11px;font-weight:800;cursor:pointer}
.k-bottom-dock{width:100%;max-width:480px;margin:0 auto;background:var(--bot);border-top:.5px solid var(--line);padding:4px 8px 7px;display:flex;align-items:center;justify-content:space-between;flex-shrink:0}
.k-tab{display:inline-flex;flex-direction:column;align-items:center;font-size:8.5px;color:var(--lmeta);cursor:pointer;margin-right:10px}.k-tab.on{color:var(--pt);font-weight:800}
.sb-btn{padding:5px 8px;border-radius:7px;font-size:9.5px;font-weight:800;border:none;cursor:pointer}.sb-btn.fast{background:var(--acc);color:var(--acct)}.sb-btn.edit{background:#262322;color:#FEE500}
.call-modal{display:none;position:fixed;inset:0;z-index:85;background:linear-gradient(180deg,#232029,#141218);color:#FFF;flex-direction:column;align-items:center;justify-content:space-between;padding:32px 18px 28px;text-align:center}.call-modal.open{display:flex}
.cm-ava{width:88px;height:88px;border-radius:30px;overflow:hidden;border:2.5px solid #FEE500;margin:8px auto;background:#CED8E2;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:900;color:#FEE500}.cm-ava img,.cm-ava svg{width:100%;height:100%;object-fit:cover}
.cm-pip{position:absolute;top:40px;right:16px;width:68px;height:92px;border-radius:12px;background:rgba(255,255,255,.12);border:1px solid rgba(254,229,0,.5);display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:9px;color:#FEE500}
.cm-box{width:100%;max-width:340px;background:rgba(255,255,255,.08);border:.5px solid rgba(254,229,0,.35);border-radius:14px;padding:12px;text-align:left;font-size:11.5px;line-height:1.45}
.cm-cir{width:48px;height:48px;border-radius:50%;background:rgba(255,255,255,.15);color:#FFF;border:none;font-size:17px;cursor:pointer;margin:0 8px}.cm-cir.hang{background:#FF3B30;width:54px;height:54px}
.modal-mask{display:none;position:fixed;inset:0;z-index:75;background:rgba(0,0,0,.68);backdrop-filter:blur(4px);align-items:flex-end;justify-content:center}.modal-mask.open{display:flex}
.rd-sheet{width:100%;max-width:480px;background:var(--card);border-radius:18px 18px 0 0;padding:14px 16px 22px;color:var(--pt)}.rd-ta{width:100%;height:96px;background:var(--inp);color:var(--pt);border:1px solid var(--line);border-radius:9px;padding:8px;font-size:10.5px;margin-top:6px;outline:none}`;

const stEl=document.createElement("style");stEl.textContent=CSS;document.head.appendChild(stEl);
const BLANK_SVG=`<svg viewBox="0 0 40 40"><rect width="40" height="40" fill="#CED8E2"/><circle cx="20" cy="15" r="7" fill="#F4F7FA"/><path d="M7 37c0-7.5 5.8-12 13-12s13 4.5 13 12" fill="#F4F7FA"/></svg>`;
const GRP_SVG=`<svg viewBox="0 0 40 40"><rect width="40" height="40" fill="#8E9AAF"/><circle cx="15" cy="15" r="5.5" fill="#F4F7FA"/><path d="M5 35c0-5.5 4.5-9.5 10-9.5s10 4 10 9.5" fill="#F4F7FA"/><circle cx="26.5" cy="16" r="4.5" fill="#DCE2EC"/><path d="M19.5 35c.4-4.5 3.6-7.5 7.8-7.5 4.2 0 7.7 3 7.7 7.5" fill="#DCE2EC"/></svg>`;

const [envL,envR]=D.env||["［实时位置 00:00］","［你的位置 00:00］"];
const callCfg=Object.assign({desc:"镜头接通，对方正看着屏幕等你说话。",emo:"calm",spd:"0.87",tts:"",kr:"네, 듣고 있어여.",cn:"「嗯，我在听呢。」"},D.call||{});
const chipsCfg=D.chips||[];

/* ★ 升级：全平台万能语音配置舱（支持 MiniMax / BreezeBlue·Fish / OpenAI中转 / ElevenLabs） ★ */
const mmCardHtml=NO_TTS?"":`<div class="card-box">
  <div style="font-size:11.5px;font-weight:800">🎙️ 全平台万能真人语音配置 (支持 MiniMax / BreezeBlue / Fish / 各类中转站)</div>
  <div id="mm-stat" style="font-size:9.5px;color:#1ED760;font-weight:700;margin-top:3px"></div>
  <div class="am-row"><span class="am-lbl">语音平台</span>
    <select class="am-inp" id="mm-prov" onchange="onProvChg(this.value)">
      <option value="auto">🤖 自动识别 (推荐·兼容全平台)</option>
      <option value="minimax">🎵 MiniMax 官方/海螺 (speech-2.8-hd)</option>
      <option value="breezeblue">🌊 BreezeBlue 微风蓝 (breezeblue.ai)</option>
      <option value="fish">🐟 Fish Audio 官方 (api.fish.audio)</option>
      <option value="openai">⚡ OpenAI / 硅基流动 / 万能中转站</option>
      <option value="elevenlabs">🎙️ ElevenLabs 海外原声</option>
    </select>
  </div>
  <div class="am-row"><span class="am-lbl">接口网址</span><input class="am-inp" id="mm-ep" placeholder="选填：自定义中转站网址 (默认自动匹配)"></div>
  <div class="am-row"><span class="am-lbl">API Key</span><input class="am-inp" id="mm-key" placeholder="粘贴对应平台的 API Key / Token..."></div>
  <div class="am-row"><span class="am-lbl">音色 ID</span><input class="am-inp" id="mm-vid" placeholder="填入 voice_id / reference_id"><button class="am-save" onclick="saveMM(this)">保存生效</button><button class="am-save" data-emo="calm" data-speed="0.88" data-tts="네, 목소리 잘 들려여?" onclick="testMM(this)"><span class="play-dot">🔊试听</span></button></div>
</div>`;

const subBannerTxt=NO_TTS?"🟢 点头像看24h快拍 ∣ 点上方✎随时改名":"🟢 点语音听真声(支持多平台) ∣ 点上方✎改备注";
const callVoiceHtml=NO_TTS?`<div style="margin-top:8px;padding:8px;background:rgba(254,229,0,.14);border-radius:9px;border:.5px solid rgba(254,229,0,.45)"><div><b>“${callCfg.kr}”</b></div><div style="font-size:10px;color:#CCC;margin-top:3px">${callCfg.cn}</div></div>`:`<div id="cm-voice-box" onclick="playMMVoice(this)" data-emo="${callCfg.emo}" data-speed="${callCfg.spd}" data-tts="${callCfg.tts||callCfg.kr}" style="margin-top:8px;padding:8px;background:rgba(254,229,0,.14);border-radius:9px;cursor:pointer;border:.5px solid rgba(254,229,0,.45)"><div style="display:flex;align-items:center;gap:6px"><span class="play-dot" style="background:#FEE500;color:#191919;padding:1px 6px;border-radius:8px;font-size:9.5px;font-weight:900">▶ 听原声</span><b>“${callCfg.kr}”</b></div><div style="font-size:10px;color:#CCC;margin-top:3px">${callCfg.cn}</div></div>`;

document.body.insertAdjacentHTML("beforeend",`
<div class="k-toast" id="k-toast"></div>
<div class="dual-env"><span>${envL}</span><span>${envR}</span></div>
<div class="k-page" id="view-home">
  <div class="k-header"><span class="kh-title">마이홈 ∣ 我的首页</span><div style="display:flex;gap:5px;align-items:center"><button class="kh-btn" onclick="resetCache()">🔄 重置缓存</button><div class="theme-pill" onclick="cycleTheme()"><span id="th-ic-1">💛 经典黄</span> ▾</div></div></div>
  <div class="k-list">
    <div class="hero"><div class="h-bg"><span class="h-bgm">${D.bgm||"♫ Music Playing"}</span></div><div class="h-bd"><div style="display:flex;align-items:flex-end;gap:10px"><div class="k-ava xl" id="u-home-ava"></div><div><div class="fn-txt">내 프로필 (我)</div><div class="fs-txt" id="u-st-txt">${D.status||"今日状态在线 ✦"}</div></div></div><button class="kh-btn yel" onclick="openStatusModal()">✎ 改签名</button></div></div>
    <div class="card-box"><div style="font-size:11.5px;font-weight:800">🎨 KKT 界面主题配色切换 (跨轮次记忆)</div><div class="theme-grid"><div class="th-card active" id="tc-0" onclick="setTheme(0)">💛 经典原版黄</div><div class="th-card" id="tc-1" onclick="setTheme(1)">🌙 暗夜流金黑</div><div class="th-card" id="tc-2" onclick="setTheme(2)">🔮 莫兰迪雾紫</div></div></div>
    ${mmCardHtml}
    <div class="wallet"><div style="display:flex;justify-content:space-between;font-size:10.5px;font-weight:800"><span>💬pay 내 지갑 (我的钱包)</span><span>实时余额</span></div><div class="w-bal" id="w-bal-txt">₩ 970,000</div><div style="display:flex;gap:6px"><button class="w-btn" onclick="switchView('view-room',2)">返回聊天室</button><button class="w-btn" onclick="topUpWallet()">+ 零花钱充值</button></div></div>
    <div class="card-box"><div style="display:flex;justify-content:space-between;font-size:11.5px;font-weight:800"><span>🎁 선물하기 (送礼进当前会话)</span><span id="g-tgt" style="font-size:9.5px;color:var(--lmeta)"></span></div><div class="gs-grid">
      <div class="gs-it"><b style="font-size:10.5px">☕ 冰美式双杯券</b><span style="font-size:9.5px;color:var(--lmeta)">9,800</span><button class="gs-buy" onclick="sendGift('特浓冰美式双杯券',9800)">赠送</button></div>
      <div class="gs-it"><b style="font-size:10.5px">🍊 济州砂糖橘礼盒</b><span style="font-size:9.5px;color:var(--lmeta)">28,000</span><button class="gs-buy" onclick="sendGift('清甜砂糖橘礼盒',28000)">赠送</button></div>
      <div class="gs-it"><b style="font-size:10.5px">🧴 雪松护手霜</b><span style="font-size:9.5px;color:var(--lmeta)">45,000</span><button class="gs-buy" onclick="sendGift('雪松木质调护手霜',45000)">赠送</button></div>
      <div class="gs-it"><b style="font-size:10.5px">🥩 深夜双人料理券</b><span style="font-size:9.5px;color:var(--lmeta)">68,000</span><button class="gs-buy" onclick="sendGift('深夜双人私房料理券',68000)">赠送</button></div>
    </div></div>
    <div class="card-box"><div style="font-size:11.5px;font-weight:800">🖼️ 常驻角色备注名 & 头像直链自由换绑中心</div><div style="font-size:9.5px;color:var(--lmeta);margin-top:2px">男主直链可随时换新(清空则显默认空白头像)；剧情临时路人自动配空白头像免配置</div><div class="am-sec">✦ 我的主页、★主角(男主) 与 重要亲友槽</div><div id="box-fam"></div><div class="am-sec">✦ 3 个常驻自定义重要配角槽</div><div id="box-cust"></div><div class="am-sec">✦ 队友扩展槽 (剧情网聊解锁后显示)</div><div id="box-bts"></div></div>
  </div>
</div>
<div class="k-page" id="view-chats">
  <div class="k-header"><span class="kh-title">채팅 ∣ 消息与群聊</span><div style="display:flex;gap:6px;align-items:center"><span class="kh-btn yel" onclick="document.getElementById('gate-p').classList.toggle('open')">➕ 手动开关</span><div class="theme-pill" onclick="cycleTheme()"><span id="th-ic-2">💛 经典</span></div></div></div>
  <div class="k-list"><div class="gate-p" id="gate-p"><div style="font-weight:800;margin-bottom:4px">🔒 默认仅显示已发生网聊/群聊的会话：</div><div id="gate-grid"></div></div><div id="chats-box"></div></div>
</div>
<div class="k-page show" id="view-room">
  <div class="r-nav">
    <div style="font-weight:800;cursor:pointer;min-width:38px" onclick="switchView('view-chats',1)">‹ <span id="u-tot">✓</span></div>
    <div style="text-align:center;flex:1;overflow:hidden"><div style="font-size:13px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis"><span id="r-title" onclick="openStory()" style="cursor:pointer"></span><span id="r-cnt-tag" style="font-size:11px;color:var(--meta);margin-left:3px"></span><span class="edit-nick-tag" onclick="openNickModal()">✎改名</span></div><div style="font-size:8.5px;color:var(--meta);font-weight:600" id="r-sub" onclick="openStory()">${subBannerTxt}</div></div>
    <div style="display:flex;gap:4px;align-items:center;flex-shrink:0"><div class="theme-pill" onclick="cycleTheme()"><span id="th-ic-3">💛</span></div><span class="ic-btn" onclick="startCall('voice')">📞</span><span class="ic-btn" onclick="startCall('video')">📹</span><button class="shot-b" onclick="toggleCleanShot(this)">📸清屏</button></div>
  </div>
  <div class="story-strip" id="top-chips"></div>
  <div class="grp-notice" id="grp-notice"></div>
  <div class="msg-stream" id="stream-box"></div>
  <div class="voice-rec-panel" id="v-panel"><div style="display:flex;justify-content:space-between;font-size:10.5px;font-weight:800"><span>🎤 发送语音条</span><span style="cursor:pointer" onclick="toggleVPanel()">✕</span></div><div style="display:flex;gap:5px"><input type="number" id="v-sec" value="4" style="width:42px;text-align:center" class="am-inp"><input type="text" id="v-txt" class="am-inp" placeholder="输入语音台词..." onkeydown="if(event.key==='Enter')sendVoice()"><button class="k-send-b" onclick="sendVoice()">发送</button></div></div>
  <div class="sticker-studio" id="st-studio">
    <div class="ss-prev"><div style="display:flex;align-items:center;gap:8px"><img id="sp-img" src="" style="width:34px;height:34px;object-fit:contain;background:#FFF;border-radius:6px;display:none"><div><div style="font-size:10.5px;font-weight:700" id="sp-tit">👆 点选下方表情预览</div><div style="font-size:8.5px;color:var(--lmeta)">统一 76×76px 正方形画框</div></div></div><button class="ss-send" id="sp-btn" onclick="confirmSt()">确认发送 ↑</button></div>
    <div class="ss-tabs"><span class="ss-tab on" onclick="filtSt('all',this)">全部(60)</span><span class="ss-tab" onclick="filtSt('love',this)">💗 撒娇喜欢</span><span class="ss-tab" onclick="filtSt('pout',this)">🥺 委屈想你</span><span class="ss-tab" onclick="filtSt('fun',this)">🐾 搞怪日常</span><span class="ss-tab" style="margin-left:auto" onclick="toggleSt()">✕</span></div>
    <div class="ss-grid" id="ss-grid"></div>
  </div>
  <div class="k-input-bar"><button class="k-plus" onclick="switchView('view-home',0)">🎁</button><button class="k-plus" style="background:var(--acc);color:var(--acct);font-weight:800" onclick="toggleVPanel()">🎤</button><div class="k-inp-w"><input type="text" id="k-inp" placeholder="메시지 입력 (可连发多条，记录进回执)..." onkeydown="if(event.key==='Enter')sendMsg()"><span style="cursor:pointer;font-size:15px" onclick="toggleSt()">☺</span></div><button class="k-send-b" onclick="sendMsg()">전송</button></div>
</div>
<div class="k-page" id="view-feed"><div class="k-header"><span class="kh-title">포스트 ∣ 朋友圈动态</span><div class="theme-pill" onclick="cycleTheme()"><span id="th-ic-4">💛 经典</span></div></div><div class="k-list" id="feed-box"></div></div>
<div class="k-bottom-dock">
  <div><div class="k-tab" id="kt-0" onclick="switchView('view-home',0)"><span>👤</span><span>마이홈</span></div><div class="k-tab" id="kt-1" onclick="switchView('view-chats',1)"><span>💬</span><span>채팅</span></div><div class="k-tab on" id="kt-2" onclick="switchView('view-room',2)"><span>💛</span><span>대화방</span></div><div class="k-tab" id="kt-3" onclick="switchView('view-feed',3)"><span>📸</span><span>포스트</span></div></div>
  <div style="display:flex;gap:5px"><button class="sb-btn fast" id="fast-b" onclick="fastCopy()">⚡ 秒拷回执 (<span id="r-cnt">0</span>)</button><button class="sb-btn edit" onclick="openDrawer()">📝 预览</button></div>
</div>
<div class="modal-mask" id="nick-modal" onclick="this.classList.remove('open')"><div class="rd-sheet" onclick="event.stopPropagation()">
  <div style="display:flex;justify-content:space-between;font-weight:800;font-size:13px"><span id="nm-title">✎ 修改专属备注名</span><span style="cursor:pointer" onclick="document.getElementById('nick-modal').classList.remove('open')">✕</span></div>
  <div style="font-size:10px;color:var(--lmeta);margin-top:4px" id="nm-desc">修改后立即生效，并自动记入回执同步给下一轮 AI！</div>
  <div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:8px" id="nm-presets"><span class="gate-chip unlocked" onclick="document.getElementById('nm-inp').value='我家猫猫PD 🐾'">我家猫猫PD 🐾</span><span class="gate-chip unlocked" onclick="document.getElementById('nm-inp').value='老公 🖤'">老公 🖤</span><span class="gate-chip unlocked" onclick="document.getElementById('nm-inp').value='哥哥 ✨'">哥哥 ✨</span></div>
  <input type="text" id="nm-inp" class="am-inp" style="width:100%;padding:9px 11px;font-size:13px;margin-top:8px" placeholder="输入你想要的任意备注或群名..." onkeydown="if(event.key==='Enter')confirmNickModal()">
  <button class="sb-btn fast" style="width:100%;padding:9px 0;font-size:12px;margin-top:10px" onclick="confirmNickModal()">✓ 确认保存并同步回执</button>
</div></div>
<div class="call-modal" id="call-modal">
  <div class="cm-pip" id="cm-pip"><div>🙂</div><div>我的镜头</div></div>
  <div><div style="font-size:11px;color:#FEE500;font-weight:800" id="cm-badge">📹 FACETALK ∣ 视频通话中</div><div style="font-size:19px;font-weight:900;margin-top:5px" id="cm-name"></div><div style="font-size:12px;color:#AEAEB2;font-family:monospace" id="cm-time">00:01</div><div class="cm-ava" id="cm-ava"></div></div>
  <div class="cm-box">
    <div style="font-size:10px;color:#FEE500;font-weight:800;margin-bottom:4px">▸ 镜头画面与通话台词：</div>
    <div style="color:#EAE3F5" id="cm-desc">${callCfg.desc}</div>
    ${callVoiceHtml}
    <div style="display:flex;gap:5px;margin-top:8px"><input type="text" id="cm-inp" class="am-inp" style="background:rgba(0,0,0,.4);color:#FFF" placeholder="在电话里跟他说句话..."><button class="sb-btn fast" onclick="sayCall()">回应</button></div>
  </div>
  <div><button class="cm-cir" onclick="switchCallMode()">🔄</button><button class="cm-cir hang" onclick="endCall()">✕</button></div>
</div>
<div class="modal-mask" id="st-modal" onclick="this.classList.remove('open')"><div class="rd-sheet" style="background:#222;color:#FFF" onclick="event.stopPropagation()"><div style="font-size:12.5px;font-weight:800;color:#1ED760;margin-bottom:8px" id="sm-tit">🟢 24h 快拍</div><div id="sm-body" style="font-size:12px;line-height:1.5;padding:12px;background:#333;border-radius:10px;margin-bottom:10px"></div><div style="display:flex;gap:6px"><input type="text" id="sm-inp" class="am-inp" style="background:#333;color:#FFF" placeholder="回复快拍..."><button class="sb-btn fast" onclick="repStory()">发送 ♥</button></div></div></div>
<div class="modal-mask" id="r-drawer" onclick="this.classList.remove('open')"><div class="rd-sheet" onclick="event.stopPropagation()">
  <div style="display:flex;justify-content:space-between;font-weight:800;font-size:13px"><span>📝《KKT 剧情·改备注·换头像回执》</span><span style="cursor:pointer" onclick="document.getElementById('r-drawer').classList.remove('open')">✕</span></div>
  <div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:7px" id="rd-chips"></div>
  <textarea class="rd-ta" id="rd-ta"></textarea>
  <div style="display:flex;gap:8px;margin-top:8px"><button class="sb-btn fast" style="flex:1;padding:8px 0" id="d-cp" onclick="cpDrawer()">📋 复制回执文本</button><button class="sb-btn edit" onclick="clearLogs()">🗑️ 清空</button></div>
</div></div>`);

const $=id=>document.getElementById(id),IB="https://yourimageshare.com/ib/";
const DEF_AVA={user_profile:"",suga:IB+"7mJQqTombN.jpg",char:"",rm:IB+"jloJ3cJDc8.jpg",jin:IB+"WqQiuodDdc.jpg",jhope:IB+"tKOpwcPwsZ.jpg",v:IB+"Jmpnq41c2q.jpg",jimin:IB+"QBBU2DJlsh.jpg",jk:IB+"BW8V5FgvxM.jpg",bestie:"",mom:"",dad:"",brother:"",sister:"",assistant:"",custom_1:"",custom_2:"",custom_3:""};
let AVAS=Object.assign({},DEF_AVA),userAvas={},manualUnlocks={},customNames={};
let MM_CFG={voiceId:"",apiKey:"",prov:"auto",ep:"",model:"speech-2.8-hd"},tstTm=null;

window.showToast=function(msg){const el=$("k-toast");if(!el)return;el.textContent=msg;el.classList.add("show");clearTimeout(tstTm);tstTm=setTimeout(()=>el.classList.remove("show"),2300)};

const ST_RAW="1:醒醒！:fun:aOpME34XdB|2:要哄 小猫:pout:RkrtzGD1Z8|3:想你…～:pout:JQdKb0s13c|4:等牵绳 小白狗:love:0GTOqAuZWh|5:想你 粉色小白鼠:pout:js519rxdl8|6:一起睡不？ 小白狗:love:tX8JMOuaFu|7:星星眼 小鸡:fun:f6CbPoBfiX|8:呼吸也要说 橘猫:pout:PR7PJTIpsX|9:捂脸趴地 萝卜头:fun:MxBjZujZ2v|10:肌肉壮士 小鸡:fun:J2n73ZqAUE|11:？:fun:jh7gprDJHO|12:做错事先卖萌:pout:l06xRiuFV8|13:最幸福之人～:love:TzcNERwin8|14:世界要对我做什么:fun:uMS1k5MNqN|15:送你小心心 小鸡:love:qRkpckduA7|16:被爱心击中 小白猫:love:UMVd45fu4u|17:不理你了 小白狗:pout:A8C5YjXnM7|18:不是我干的:fun:gs1VJr7mYt|19:蹭蹭 小白狗:love:O32wvbV4R7|20:别对我冷冰冰 小猫:pout:8UOUWomZhn|21:点赞 小鸡:fun:326oJzm8Ul|22:被窝共享申请:love:2yzKjd2lOZ|23:蹭裤腿 小猫:love:ILqA3HWc1H|24:惊吓 萝卜头:fun:4J1Kub3dCu|25:好开心 蝴蝶结猫:love:vekSiENznr|26:等待回复 小白狗:pout:DEv9B2fqJI|27:啃你胸肌:love:l8fOGXDprU|28:送你心心 粉狗:love:Av9lEzPA4J|29:累嘛了 小白狗:fun:Cg8Itoo9EP|30:飞吻 萝卜头:love:R3KFv2uLKw|31:好喜欢你～:love:J0LtlHXShV|32:摸摸头 小白狗:love:g0FrnKT1JJ|33:快说需要我:pout:9Xb1XJXAko|34:捧脸 萝卜头:love:qdm8gB6Pxc|35:好想你…:pout:WmZypbwkkr|36:心花怒放 小鸡:love:681KHtXiDu|37:嗯嗯点头 小白狗:fun:Nw5Z0pJaR9|38:害羞脸红 小白狗:love:uh5RQQzGYK|39:汗！萝卜头:fun:F3eQiNJtZT|40:老婆…:love:xPHxdfPGpR|41:好想你哭唧唧:pout:zupcqVao8J|42:委屈泪眼 小白狗:pout:JH0ndmgXnl|43:你有空理我不！:pout:3UNf80lYmH|44:你就是我的宝宝:love:w7vn3Goiyh|45:你怎么能凶我…:pout:WwtsKaXvT3|46:气得冒火 小白狗:pout:irlbJVjDSf|47:求抱抱 小白狗:love:wl2L1Al6AY|48:睡了 小白狗:fun:ENLzdUvD3o|49:问号 小鸡:fun:lLMeGPkfHR|50:说你特别爱我！:pout:jZ8SAfqRrD|51:我已经哭了:pout:dryXFVCJwU|52:亲亲～:love:NGOcWTlWO4|53:心里只有你呀:love:oV9noOPDaO|54:气鼓鼓叹气:pout:LWUeSTXMAy|55:心花怒放开心狗:love:d74tgVO4wj|56:电量百分之一:fun:y1QrWeGBWh|57:我要亲嘴！:love:70UK7hsBRT|58:想你吖 小白狗:pout:Xvz6qcADuO|59:讨厌你…:pout:mUOK35hwNw|60:开心小狗:love:wsMASMCCHD";
const STICKERS=ST_RAW.split("|").map(x=>{const [i,name,cat,code]=x.split(":");return{id:+i,name,cat,url:IB+code+".jpg"}});
const [DEF_ST]=STICKERS,getSt=n=>STICKERS.find(s=>s.id===n)||DEF_ST;

let curTheme=0,WALLET=D.wallet||970000,LOGS=[],curR=D.cur||"suga",editModalMode="nick",editTargetKey="suga",selSt=null,curCat="all",cMode="video",cSec=0,cInt=null,stTgt="suga";
const TH_CFG=[{cls:"",full:"💛 经典黄",short:"💛 经典",ic:"💛"},{cls:"theme-dark",full:"🌙 暗夜金",short:"🌙 暗夜",ic:"🌙"},{cls:"theme-violet",full:"🔮 雾紫黑",short:"🔮 雾紫",ic:"🔮"}];

$("rd-chips").innerHTML=chipsCfg.map(pair=>{const [l,a]=pair;return`<span class="gate-chip unlocked" onclick='addLog(${JSON.stringify(a)});showToast("✅ 已加入回执")'>${l}</span>`}).join("");

function mkRole(id,un,rel,nm,isPreset){
  return{id,unlocked:un,relation:rel,avaKey:id,origName:nm,name:nm,story24h:"📸 暂无最新24h快拍",unread:0,time:"",msgs:[],feed:null,isPreset:!!isPreset,group:false,members:0,notice:""};
}
const mainId=(D.roles&&D.roles.char&&!D.roles.suga)?"char":"suga";
const REG={
  [mainId]:mkRole(mainId,true,"特别置顶 ★",mainId==="char"?"他":"민윤기 (SUGA)",1),
  bestie:mkRole("bestie",false,"闺蜜好友","절친 (闺蜜)",1),
  mom:mkRole("mom",false,"家人·妈妈","엄마 (妈妈)",1),
  dad:mkRole("dad",false,"家人·爸爸","아빠 (爸爸)",1),
  brother:mkRole("brother",false,"亲哥哥","오빠 (哥哥)",1),
  sister:mkRole("sister",false,"亲姐姐","언니 (姐姐)",1),
  assistant:mkRole("assistant",false,"工作助理","비서 (助理)",1),
  custom_1:mkRole("custom_1",false,"自定义1","공석 1 (空白槽1)",1),
  custom_2:mkRole("custom_2",false,"自定义2","공석 2 (空白槽2)",1),
  custom_3:mkRole("custom_3",false,"自定义3","공석 3 (空白槽3)",1),
  rm:mkRole("rm",false,"队友","김남준 (RM)",1),
  jin:mkRole("jin",false,"队友","김석진 (Jin)",1),
  jhope:mkRole("jhope",false,"队友","정호석 (j-hope)",1),
  jimin:mkRole("jimin",false,"队友","박지민 (Jimin)",1),
  v:mkRole("v",false,"队友","김태형 (V)",1),
  jk:mkRole("jk",false,"队友","전정국 (Jung Kook)",1)
};
if(!REG[curR])curR=mainId;

try{
  let s=(window.top&&window.top.__KKT_V18)||JSON.parse(localStorage.getItem("__KKT_V18")||"null");
  if(s){
    if(s.userAvas){userAvas=s.userAvas;Object.keys(userAvas).forEach(k=>{if(typeof userAvas[k]==="string")AVAS[k]=userAvas[k]})}
    if(s.manualUnlocks)manualUnlocks=s.manualUnlocks;
    if(s.customNames){customNames=s.customNames;Object.keys(customNames).forEach(k=>{if(REG[k]&&customNames[k])REG[k].name=customNames[k]})}
    if(s.mm&&s.mm.apiKey){MM_CFG=Object.assign(MM_CFG,s.mm)}
    if(s.w)WALLET=s.w;if(s.logs)LOGS=s.logs;if(typeof s.th==="number")curTheme=s.th;
    if(s.sig&&!D.status)$("u-st-txt").textContent=s.sig;
    if(s.rels)Object.keys(s.rels).forEach(k=>{if(REG[k]&&s.rels[k])REG[k].relation=s.rels[k]});
    Object.keys(manualUnlocks).forEach(k=>{if(REG[k]&&manualUnlocks[k])REG[k].unlocked=true});
  }
}catch(e){}

if(typeof D.userAva==="string"&&userAvas.user_profile===undefined)AVAS.user_profile=D.userAva.trim();

if(D.roles){
  Object.keys(D.roles).forEach(k=>{
    const ov=D.roles[k],isGrp=!!(ov.group||k.startsWith("group_"));
    if(!REG[k])REG[k]=mkRole(k,true,ov.relation||(isGrp?"群聊":"临时联络"),ov.name||k,0);
    const r=REG[k];
    if(isGrp){r.group=true;r.members=ov.members||0;r.notice=ov.notice||""}
    if(typeof ov.ava==="string"&&userAvas[k]===undefined)AVAS[k]=ov.ava.trim();
    if(typeof ov.unlocked==="boolean")r.unlocked=ov.unlocked||!!manualUnlocks[k];else r.unlocked=true;
    if(ov.name&&!customNames[k])r.name=ov.name;
    if(ov.relation)r.relation=ov.relation;
    if(ov.time)r.time=ov.time;
    if(ov.story24h)r.story24h=ov.story24h;
    if(Array.isArray(ov.msgs))r.msgs=ov.msgs;
    if(typeof ov.unread==="number")r.unread=ov.unread;
    if(ov.feed)r.feed=Object.assign({likes:15,liked:false},ov.feed);
  });
}

/* 支持 mm: ["音色ID", "API_Key", "可选:平台名或自定义接口URL"] */
if(Array.isArray(D.mm)){
  const [dVid,dKey,dProv]=D.mm,ck=String(dKey||"").replace(/\s+/g,""),cv=String(dVid||"").replace(/\s+/g,""),cp=String(dProv||"").trim();
  if(ck&&!ck.includes("填入")&&cv&&!cv.includes("填入")){
    MM_CFG.apiKey=ck;MM_CFG.voiceId=cv;
    if(cp&&!cp.includes("填入")){
      if(cp.startsWith("http")){MM_CFG.ep=cp;MM_CFG.prov=cp.includes("breezeblue")?"breezeblue":cp.includes("fish.audio")?"fish":"openai"}
      else MM_CFG.prov=cp.toLowerCase();
    }
  }
}

function saveS(){
  const rels={};Object.keys(REG).forEach(k=>{if(REG[k].isPreset)rels[k]=REG[k].relation});
  const p={userAvas,manualUnlocks,customNames,rels,mm:MM_CFG,w:WALLET,logs:LOGS,th:curTheme,sig:$("u-st-txt").textContent};
  try{if(window.top)window.top.__KKT_V18=p}catch(e){}
  try{localStorage.setItem("__KKT_V18",JSON.stringify(p))}catch(e){}
}
window.resetCache=function(){
  userAvas={};manualUnlocks={};customNames={};LOGS=[];
  try{if(window.top)delete window.top.__KKT_V18;localStorage.removeItem("__KKT_V18")}catch(e){}
  AVAS=Object.assign({},DEF_AVA);window.refreshHome();window.renderAll();updBar();
  window.showToast("🔄 已清空本机缓存，恢复当前剧情初始状态");
};
const avaHtml=(k,isGrp)=>AVAS[k]?`<img src="${AVAS[k]}">`:(isGrp?GRP_SVG:BLANK_SVG);

window.onProvChg=function(v){
  const epInp=$("mm-ep");if(!epInp)return;
  if(v==="breezeblue"&&!epInp.value)epInp.value="https://breezeblue.ai";
  else if(v==="fish"&&!epInp.value)epInp.value="https://api.fish.audio";
};
function updMMStat(){
  const st=$("mm-stat");if(!st)return;
  st.style.color=(MM_CFG.apiKey&&MM_CFG.voiceId)?"#1ED760":"var(--lmeta)";
  st.textContent=(MM_CFG.apiKey&&MM_CFG.voiceId)?`✅ 语音已就绪 [${MM_CFG.prov.toUpperCase()}]（支持回执永久同步）`:"⚪ 未填语音密钥（支持MiniMax/BreezeBlue/Fish/各类中转站）";
}
window.saveMM=function(btn){
  if(!$("mm-key"))return;
  MM_CFG.prov=$("mm-prov").value||"auto";
  MM_CFG.ep=$("mm-ep").value.trim();
  MM_CFG.apiKey=$("mm-key").value.replace(/\s+/g,"");
  MM_CFG.voiceId=$("mm-vid").value.replace(/\s+/g,"");
  $("mm-key").value=MM_CFG.apiKey;$("mm-vid").value=MM_CFG.voiceId;saveS();updMMStat();
  if(MM_CFG.apiKey&&MM_CFG.voiceId){
    if(btn){btn.textContent="✅ 已激活";setTimeout(()=>btn.textContent="保存生效",1800)}
    window.addLog(`【语音配置更新】已设置语音平台为「${MM_CFG.prov}」`+(MM_CFG.ep?`（接口：${MM_CFG.ep}）`:"")+`，音色ID：「${MM_CFG.voiceId}」（请AI后续保持mm数组同步）`);
    window.showToast("✅ 语音配置已激活！点右侧「🔊试听」即可测试发声");
  }else window.showToast("⚠️ 请同时填好 API Key 与音色 ID");
};
window.testMM=function(btn){
  if($("mm-key")&&$("mm-key").value.trim())window.saveMM();
  window.playMMVoice(btn);
};
window.setTheme=function(idx){
  curTheme=idx%3;document.body.classList.remove("theme-dark","theme-violet");
  if(TH_CFG[curTheme].cls)document.body.classList.add(TH_CFG[curTheme].cls);
  const c=TH_CFG[curTheme];
  if($("th-ic-1"))$("th-ic-1").textContent=c.full;if($("th-ic-2"))$("th-ic-2").textContent=c.short;
  if($("th-ic-3"))$("th-ic-3").textContent=c.ic;if($("th-ic-4"))$("th-ic-4").textContent=c.short;
  TH_CFG.forEach((_,i)=>{const el=$("tc-"+i);if(el)el.classList.toggle("active",i===curTheme)});saveS();
};
window.cycleTheme=function(){window.setTheme(curTheme+1)};
window.toggleCleanShot=function(b){document.body.classList.toggle("clean-shot");b.textContent=document.body.classList.contains("clean-shot")?"✕恢复":"📸清屏"};
window.topUpWallet=function(){WALLET+=100000;window.refreshHome();saveS();window.showToast("💰 已充值 100,000")};
window.clearLogs=function(){LOGS=[];updBar();saveS();window.showToast("🗑️ 已清空回执记录")};
window.addLog=function(s){LOGS.push(s);updBar();saveS()};
function getRcptTxt(){return LOGS.length?`【KKT 实时交互回执（请AI在下一轮正文与HTML中承接以下互动，并永久保留修改后的备注名与头像直链）】：\n`+LOGS.map((x,i)=>`${i+1}. ${x}`).join("\n"):"【KKT 交互回执】（暂无新操作）"}
function updBar(){$("r-cnt").textContent=LOGS.length;const ta=$("rd-ta");if(ta)ta.value=getRcptTxt()}
function cpTxt(txt,b,old){
  try{const t=document.createElement("textarea");t.value=txt;t.style.position="fixed";t.style.opacity="0";document.body.appendChild(t);t.select();document.execCommand("copy");document.body.removeChild(t)}catch(e){}
  try{if(navigator.clipboard)navigator.clipboard.writeText(txt)}catch(e){}
  if(b){b.textContent="✅ 已复制!";setTimeout(()=>b.innerHTML=old,1800)}window.showToast("✅ 已复制回执，去聊天框粘贴发送吧！");
}
window.fastCopy=function(){cpTxt(getRcptTxt(),$("fast-b"),`⚡ 秒拷回执 (<span id="r-cnt">${LOGS.length}</span>)`)};
window.openDrawer=function(){updBar();$("r-drawer").classList.add("open")};
window.cpDrawer=function(){cpTxt($("rd-ta").value,$("d-cp"),"📋 复制回执文本")};

window.openNickModal=function(rKey){
  const k=rKey||curR;if(!REG[k])return;editModalMode="nick";editTargetKey=k;const r=REG[k];
  $("nm-title").textContent=r.group?`✎ 修改群聊名称`:`✎ 修改「${r.origName}」的专属备注`;
  $("nm-desc").textContent="保存后立即生效，并自动写入回执让下一轮 AI 同步使用！";
  $("nm-presets").style.display=(k===mainId)?"flex":"none";
  $("nm-inp").value=r.name;$("nick-modal").classList.add("open");
};
window.openStatusModal=function(){
  editModalMode="status";$("nm-title").textContent="✎ 修改我的个人主页签名";$("nm-desc").textContent="修改签名并自动记入回执：";
  $("nm-presets").style.display="none";$("nm-inp").value=$("u-st-txt").textContent;$("nick-modal").classList.add("open");
};
window.confirmNickModal=function(){
  const val=$("nm-inp").value.trim();if(!val)return;
  if(editModalMode==="status"){$("u-st-txt").textContent=val;window.addLog(`【个人签名更新】我将主页状态签名改为：“${val}”`)}
  else{const r=REG[editTargetKey];r.name=val;customNames[editTargetKey]=val;window.addLog(`【KKT 备注修改】我将「${r.origName}」的名称修改为：「${val}」（请下一轮正文与HTML同步使用）`);window.refreshHome();window.renderAll();if(curR===editTargetKey)window.openRoom(curR)}
  $("nick-modal").classList.remove("open");saveS();window.showToast("✅ 已保存并写入回执");
};

window.refreshHome=function(){
  const sym=D.curSym||"₩";
  $("u-home-ava").innerHTML=AVAS.user_profile?`<img src="${AVAS.user_profile}">`:BLANK_SVG;
  $("w-bal-txt").textContent=sym+" "+WALLET.toLocaleString();
  if($("mm-prov"))$("mm-prov").value=MM_CFG.prov||"auto";
  if($("mm-ep"))$("mm-ep").value=MM_CFG.ep||"";
  if($("mm-key"))$("mm-key").value=MM_CFG.apiKey||"";
  if($("mm-vid"))$("mm-vid").value=MM_CFG.voiceId||"";
  updMMStat();
  const fams=[`user_profile:我的主页`,`${mainId}:★主角/男主`,`bestie:闺蜜好友`,`mom:妈妈`,`dad:爸爸`,`brother:哥哥`,`sister:姐姐`,`assistant:工作助理`];
  $("box-fam").innerHTML=fams.map(s=>{
    const [k,lbl]=s.split(":");
    if(k==="user_profile")return`<div class="am-row"><span class="am-lbl">${lbl}</span><input class="am-inp" id="ai-${k}" value="${AVAS[k]||''}" placeholder="我的头像直链(空则空白头像)..."><button class="am-save" onclick="saveRole('${k}',0)">保存</button></div>`;
    return`<div class="am-row"><span class="am-lbl">${lbl}</span><input class="am-inp" style="flex:.65" id="rn-${k}" value="${REG[k].name}" placeholder="自定义备注"><input class="am-inp" id="ai-${k}" value="${AVAS[k]||''}" placeholder="头像直链(可自由换绑)..."><button class="am-save" onclick="saveRole('${k}',0)">保存</button></div>`;
  }).join("");
  $("box-cust").innerHTML=["custom_1","custom_2","custom_3"].map(k=>`<div class="am-row"><input class="am-inp" style="flex:.55" id="rn-${k}" value="${REG[k].name.includes('공석')?'':REG[k].name}" placeholder="姓名/备注"><input class="am-inp" style="flex:.45" id="cr-${k}" value="${REG[k].relation.includes('自定义')?'':REG[k].relation}" placeholder="关系"><input class="am-inp" id="ai-${k}" value="${AVAS[k]||''}" placeholder="直链(选填)..."><button class="am-save" onclick="saveRole('${k}',1)">入驻</button></div>`).join("");
  $("box-bts").innerHTML=["rm","jin","jhope","jimin","v","jk"].map(k=>{const [shortNm]=REG[k].origName.split(" ");return`<div class="am-row"><span class="am-lbl">${shortNm}</span><input class="am-inp" style="flex:.65" id="rn-${k}" value="${REG[k].name}" placeholder="备注名"><input class="am-inp" id="ai-${k}" value="${AVAS[k]||''}" placeholder="头像直链..."><button class="am-save" onclick="saveRole('${k}',0)">保存</button></div>`}).join("");
};
window.saveRole=function(k,isC){
  const u=$("ai-"+k).value.trim();AVAS[k]=u;userAvas[k]=u;
  if(k==="user_profile"){window.addLog(`【我的主页头像更新】直链设为：${u||'默认空白头像'}`);window.showToast("✅ 主页头像已保存")}
  else{
    const r=REG[k],nInp=$("rn-"+k);
    if(nInp&&nInp.value.trim()){r.name=nInp.value.trim();customNames[k]=r.name}
    if(isC)r.relation=$("cr-"+k).value.trim()||"好友";
    if(isC||k===mainId){r.unlocked=true;manualUnlocks[k]=true;curR=k}
    window.addLog(`【角色配置更新】槽位[${k}]备注设为「${r.name}」(${r.relation})，头像直链设为：${u||'默认空白头像'}（请下一轮HTML在roles.${k}.ava与name中同步保留）`);
    window.showToast(`✅ 已保存「${r.name}」配置并记入回执`);
  }
  saveS();window.refreshHome();window.renderAll();if(k===mainId||isC)window.openRoom(curR);
};
window.sendGift=function(nm,pr){
  const sym=D.curSym||"₩";
  if(WALLET<pr)return window.showToast("⚠️ 钱包余额不足，先点上方充值吧！");
  WALLET-=pr;window.refreshHome();const r=REG[curR],m={type:"my",text:`🎁 [선물하기] 赠送了《${nm}》(${sym}${pr.toLocaleString()})`,time:"방금"};
  r.msgs.push(m);window.addLog(`【赠送礼物】花费 ${sym}${pr.toLocaleString()} 在「${r.name}」会话中送出礼物《${nm}》`);window.openRoom(curR);
};
window.toggleRoleGate=function(id){
  REG[id].unlocked=!REG[id].unlocked;manualUnlocks[id]=REG[id].unlocked;
  if(REG[id].unlocked)window.addLog(`【手动开启会话】开启了与「${REG[id].name}」的聊天窗`);
  saveS();window.renderAll();
};
window.renderAll=function(){
  $("gate-grid").innerHTML=Object.values(REG).filter(c=>c.isPreset).map(c=>`<span class="gate-chip ${c.unlocked?'unlocked':''}" onclick="toggleRoleGate('${c.id}')">${c.unlocked?'✓ ':'+ '}${c.name}</span>`).join("");
  const ul=Object.values(REG).filter(c=>c.unlocked);let tot=0;
  $("chats-box").innerHTML=ul.map(c=>{
    tot+=(c.unread||0);const l=[...c.msgs].pop()||{};
    let pv=(l.kr||l.text||"暂无新消息").replace(/<[^>]+>/g,"");
    if(l.type==="st"||l.type==="my_st")pv=`[이모티콘: ${getSt(l.stickerId).name}]`;
    else if(l.type==="pay")pv=`[转账: ${l.amt}]`;
    else if(l.type==="voice"||l.type==="my_voice")pv=`[语音消息 ${l.dur}]`;
    if(c.group&&(l.name||l.from)){const sn=l.name||(REG[l.from]&&REG[l.from].name)||"";if(sn)pv=sn.split(" ")[0]+": "+pv}
    return`<div class="c-item" onclick="openRoom('${c.id}')"><div style="display:flex;align-items:center;gap:10px"><div class="k-ava">${avaHtml(c.avaKey,c.group)}</div><div><div class="fn-txt">${c.name}${c.group&&c.members?` <span style="color:var(--lmeta);font-size:11px">(${c.members})</span>`:""} <span class="rel-tag">${c.relation}</span></div><div class="fs-txt">${pv}</div></div></div><div style="text-align:right"><div style="font-size:9px;color:var(--lmeta)">${c.time}</div>${c.unread?`<span class="u-badge">${c.unread}</span>`:`<span style="font-size:8.5px;color:var(--lmeta)">${c.msgs.length?'✓✓ 읽음':''}</span>`}</div></div>`;
  }).join("");
  $("u-tot").textContent=tot||"✓";
  $("top-chips").innerHTML=ul.map(c=>`<div class="st-pill ${c.id===curR?'on':''}" onclick="openRoom('${c.id}')"><div class="st-ring" onclick="event.stopPropagation();openStory('${c.id}')">${avaHtml(c.avaKey,c.group)}</div><span>${c.name}</span></div>`).join("");
  const fds=ul.filter(c=>c.feed);
  $("feed-box").innerHTML=fds.length?fds.map(c=>{const f=c.feed;return`<div class="card-box"><div style="display:flex;align-items:center;gap:8px;margin-bottom:6px"><div class="k-ava sm">${avaHtml(c.avaKey,false)}</div><div><div class="fn-txt">${c.name}</div><div style="font-size:9px;color:var(--lmeta)">${f.time}</div></div></div><div style="padding:8px 10px;background:var(--inp);border-radius:8px;border-left:3px solid var(--acc);font-size:11.5px">${f.kr}${f.cn?`<div style="font-size:9.5px;color:var(--ps);margin-top:3px">${f.cn}</div>`:""}</div><div style="margin-top:7px"><button class="kh-btn ${f.liked?'yel':''}" onclick="likeFeed('${c.id}')">${f.liked?'♥ 已赞':'♡ 点赞'} (${f.likes})</button></div></div>`}).join(""):`<div class="card-box" style="text-align:center;color:var(--lmeta);font-size:11px">暂无最新朋友圈动态</div>`;
};
window.likeFeed=function(id){const f=REG[id].feed;if(!f)return;f.liked=!f.liked;f.likes+=f.liked?1:-1;if(f.liked)window.addLog(`【朋友圈点赞】给「${REG[id].name}」动态点了赞`);window.renderAll()};

window.openRoom=function(id){
  if(!REG[id])id=mainId;curR=id;const rm=REG[id];rm.unread=0;
  $("r-title").textContent=rm.name;
  $("r-cnt-tag").textContent=(rm.group&&rm.members)?`(${rm.members})`:"";
  $("g-tgt").textContent=rm.name;
  const gn=$("grp-notice");
  if(rm.group&&rm.notice){gn.style.display="block";gn.textContent="📢 群公告："+rm.notice}else gn.style.display="none";
  const sb=$("stream-box");sb.innerHTML="";
  if(!rm.msgs.length)sb.innerHTML=`<div class="d-line"><span>暂无聊天消息 · 可在下方输入框主动发消息</span></div>`;
  rm.msgs.forEach((m,i)=>{
    if(m.type==="date")sb.innerHTML+=`<div class="d-line"><span>${m.text}</span></div>`;
    else if(m.type==="sys")sb.innerHTML+=`<div class="sys-ban"><span>${m.text}</span></div>`;
    else if(m.type==="my")sb.innerHTML+=`<div class="m-row"><div class="m-meta r"><span class="rcpt-txt">읽음</span><span class="tm-txt">${m.time||"방금"}</span></div><div class="b-my">${m.text}</div></div>`;
    else if(m.type==="my_voice")sb.innerHTML+=`<div class="m-row"><div class="m-meta r"><span class="rcpt-txt">읽음</span><span class="tm-txt">방금</span></div><div class="voice-bubble my" onclick="this.classList.toggle('playing')"><div class="vb-top"><div class="vb-play">▶</div><div class="vb-waves"><i style="height:6px"></i><i style="height:13px"></i><i style="height:8px"></i><i style="height:12px"></i></div><b>${m.dur}</b></div><div class="vb-stt">▸ 语音：「${m.stt}」</div></div></div>`;
    else if(m.type==="my_st"){const s=getSt(m.stickerId);sb.innerHTML+=`<div class="m-row"><div class="m-meta r"><span class="rcpt-txt">읽음</span><span class="tm-txt">${m.time||"방금"}</span></div><div class="emo-b"><div class="emo-box"><img src="${s.url}"></div><div class="emo-cap">#${String(s.id).padStart(2,"0")} ${s.name}</div></div></div>`}
    else{
      const fk=m.from&&REG[m.from]?m.from:null;
      const sName=m.name||(fk?REG[fk].name:rm.name);
      const sRel=m.rel||(fk?REG[fk].relation:(rm.group?"":rm.relation));
      const sAva=m.ava?`<img src="${m.ava}">`:(fk?avaHtml(fk,false):(m.name&&rm.group?BLANK_SVG:avaHtml(rm.avaKey,false)));
      let bd="";
      const drf=m.drf?`<div class="drf-box">⌫ 删改草稿：${m.drf}</div>`:"";
      const atH=m.at?`<span class="at-tag">@提及你</span>`:"";
      if(m.type==="peer")bd=`<div class="b-peer">${drf}${atH}${m.kr||m.text||""}${m.cn?`<span class="b-trans">${m.cn}</span>`:""}</div>`;
      else if(m.type==="live")bd=`<div class="live-box">${m.text}</div>`;
      else if(m.type==="st"){const s=getSt(m.stickerId);bd=`<div class="emo-b"><div class="emo-box"><img src="${s.url}"></div><div class="emo-cap">#${String(s.id).padStart(2,"0")} ${s.name}</div></div>`}
      else if(m.type==="voice"){
        bd=NO_TTS?`<div class="voice-bubble peer" onclick="this.classList.toggle('playing')"><div class="vb-top"><div class="vb-play">▶</div><div class="vb-waves"><i style="height:7px"></i><i style="height:13px"></i><i style="height:9px"></i><i style="height:14px"></i><i style="height:8px"></i></div><b style="font-size:11px">${m.dur}</b></div><div class="vb-stt">▸ 语音转文字：「${m.stt}」</div></div>`
        :`<div class="voice-bubble peer" onclick="playMMVoice(this)" data-emo="${m.emo||'calm'}" data-speed="${m.spd||'0.87'}" data-tts="${m.tts||''}"><div class="vb-top"><div class="vb-play">▶</div><div class="vb-waves"><i style="height:7px"></i><i style="height:13px"></i><i style="height:9px"></i><i style="height:14px"></i><i style="height:8px"></i></div><b style="font-size:11px">${m.dur} (点听真声)</b></div><div class="vb-stt">▸ 语音转文字：「${m.stt}」</div></div>`;
      }
      else if(m.type==="pay")bd=`<div class="pay-c"><div class="pc-hd"><span>💬 pay 송금</span><span>${m.claimed?'✓ 수령완료':'송금봉투'}</span></div><div class="pc-bd"><b style="font-size:13.5px">${m.amt}</b><div>${m.kr||""}</div>${m.cn?`<div style="color:var(--ps)">${m.cn}</div>`:""}<div class="pc-btn" onclick="claimPay('${id}',${i})">${m.claimed?'✓✓ 已存入我的钱包':'点击收款'}</div></div></div>`;
      sb.innerHTML+=`<div class="p-row"><div class="k-ava sm" onclick="openStory('${fk||id}')">${sAva}</div><div class="p-col"><div class="p-name" onclick="${fk||!rm.group?`openNickModal('${fk||id}')`:''}"><span>${sName}</span>${sRel?`<span class="rel-tag">${sRel}</span>`:""}</div><div class="b-line">${bd}<div class="m-meta"><span class="rcpt-txt">${rm.group?'':'읽음'}</span><span class="tm-txt">${m.time||""}</span></div></div></div></div>`;
    }
  });
  window.renderAll();window.switchView("view-room",2);sb.scrollTop=sb.scrollHeight;
};
window.claimPay=function(id,i){const rm=REG[id],m=rm.msgs[i];if(m.claimed)return;m.claimed=true;WALLET+=(m.raw||52000);window.refreshHome();window.addLog(`【收款回执】领取了「${rm.name}」会话中的转账 ${m.amt}`);window.openRoom(id);window.showToast(`💰 已收款 ${m.amt}`)};

window.toggleVPanel=function(){$("st-studio").classList.remove("open");$("v-panel").classList.toggle("open")};
window.sendVoice=function(){
  const txt=$("v-txt").value.trim();if(!txt)return;
  const dur="0:"+String(Math.min(59,Math.max(1,+$("v-sec").value||4))).padStart(2,"0"),rm=REG[curR];
  rm.msgs.push({type:"my_voice",dur,stt:txt,time:"방금"});$("v-txt").value="";window.toggleVPanel();
  window.addLog(`【发送语音条】我在「${rm.name}」发送 ${dur} 语音：“${txt}”`);window.openRoom(curR);window.showToast("🎤 已发出并记入回执");
};
window.startCall=function(md){
  cMode=md;cSec=1;const rm=REG[curR];
  $("cm-name").textContent=rm.name;$("cm-ava").innerHTML=avaHtml(rm.avaKey,rm.group);
  $("cm-pip").style.display=(md==="video")?"flex":"none";
  $("cm-badge").textContent=(md==="video")?"📹 FACETALK ∣ 视频通话中":"📞 VOICETALK ∣ 语音通话中";
  $("call-modal").classList.add("open");
  clearInterval(cInt);cInt=setInterval(()=>{cSec++;$("cm-time").textContent=String(Math.floor(cSec/60)).padStart(2,"0")+":"+String(cSec%60).padStart(2,"0")},1000);
};
window.switchCallMode=function(){cMode=(cMode==="video")?"voice":"video";$("cm-pip").style.display=(cMode==="video")?"flex":"none";$("cm-badge").textContent=(cMode==="video")?"📹 FACETALK ∣ 视频通话中":"📞 VOICETALK ∣ 语音通话中"};
window.sayCall=function(){const inp=$("cm-inp");if(!inp.value.trim())return;window.addLog(`【通话对话】我对「${REG[curR].name}」说：“${inp.value.trim()}”`);inp.value="";window.showToast("✅ 已记录通话回应")};
window.endCall=function(){clearInterval(cInt);window.stopMMVoice();const d=$("cm-time").textContent,rm=REG[curR];$("call-modal").classList.remove("open");window.addLog(`【通话结束】与「${rm.name}」通话时长 ${d}`);window.openRoom(curR)};
window.openStory=function(id){const k=(id&&REG[id])?id:curR;stTgt=k;$("sm-tit").textContent=`🟢 ${REG[k].name} · 24h 快拍`;$("sm-body").textContent=REG[k].story24h;$("st-modal").classList.add("open")};
window.repStory=function(){const inp=$("sm-inp");if(!inp.value.trim())return;const rm=REG[stTgt];rm.msgs.push({type:"my",text:`[回复快拍]：${inp.value.trim()}`,time:"방금"});window.addLog(`【回复快拍】我回复「${rm.name}」：“${inp.value.trim()}”`);inp.value="";$("st-modal").classList.remove("open");window.openRoom(stTgt);window.showToast("✅ 已回复快拍并记入回执")};
function renderSt(cat){
  curCat=cat;const list=cat==="all"?STICKERS:STICKERS.filter(s=>s.cat===cat);
  $("ss-grid").innerHTML=list.map(s=>`<div class="ss-card ${selSt&&selSt.id===s.id?'selected':''}" onclick="pickSt(${s.id})"><div class="ss-iw"><img src="${s.url}" loading="lazy"><span class="ss-id">#${String(s.id).padStart(2,"0")}</span></div><div style="font-size:8.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:100%;text-align:center">${s.name}</div></div>`).join("");
}
window.pickSt=function(id){selSt=getSt(id);const im=$("sp-img");im.src=selSt.url;im.style.display="block";$("sp-tit").textContent=`已选 #${String(id).padStart(2,"0")}：${selSt.name}`;$("sp-btn").classList.add("ready");renderSt(curCat)};
window.filtSt=function(cat,el){document.querySelectorAll(".ss-tab").forEach(x=>x.classList.remove("on"));el.classList.add("on");renderSt(cat)};
window.toggleSt=function(){$("v-panel").classList.remove("open");const p=$("st-studio");p.classList.toggle("open");if(p.classList.contains("open"))renderSt(curCat)};
window.confirmSt=function(){if(!selSt)return;const rm=REG[curR];rm.msgs.push({type:"my_st",stickerId:selSt.id,time:"방금"});window.toggleSt();window.addLog(`【发送表情包】我在「${rm.name}」发送 #${String(selSt.id).padStart(2,"0")}［${selSt.name}］`);window.openRoom(curR);window.showToast("🐾 表情已发出并记入回执")};
window.sendMsg=function(){const inp=$("k-inp");if(!inp.value.trim())return;const rm=REG[curR],tx=inp.value.trim();rm.msgs.push({type:"my",text:tx,time:"방금"});window.addLog(`【发送消息】我在「${rm.name}」发送：“${tx}”`);inp.value="";window.openRoom(curR)};
window.switchView=function(v,idx){document.querySelectorAll(".k-page").forEach(p=>p.classList.remove("show"));$(v).classList.add("show");document.querySelectorAll(".k-tab").forEach((t,i)=>t.classList.toggle("on",i===idx));if(v==="view-home")window.refreshHome();else window.renderAll()};

/* ★ 全平台万能 TTS 语音合成核心 (MiniMax + BreezeBlue + Fish Audio + OpenAI中转 + ElevenLabs) ★ */
const mmCache=new Map();let mmAudio=null,mmActEl=null;
function mmHex2Url(h){const c=h.trim(),l=c.length/2,b=new Uint8Array(l);for(let i=0;i<l;i++)b[i]=parseInt(c.substr(i*2,2),16);return URL.createObjectURL(new Blob([b],{type:"audio/mpeg"}))}
async function parseAudioResp(r){
  if(!r.ok)throw new Error("HTTP "+r.status);
  const ct=(r.headers.get("content-type")||"").toLowerCase();
  if(ct.includes("audio")||ct.includes("octet-stream")||ct.includes("mpeg")||ct.includes("wav")){
    const blob=await r.blob();
    if(blob.size>100)return URL.createObjectURL(blob);
  }
  const d=await r.json();
  const a=(d&&d.data&&d.data.audio)||d.audio||d.audio_url||d.url;
  if(a){return a.startsWith("http")?a:(/^[\da-f]+$/i.test(a.slice(0,80))?mmHex2Url(a):"data:audio/mp3;base64,"+a)}
  throw new Error("Invalid Audio");
}
async function fetchUniversalTTS(rawTxt,emo="calm",spd=0.87){
  const cleanTxt=rawTxt.replace(/^\s*,?\s*/,"").trim();
  const noTagTxt=cleanTxt.replace(/\((sigh|breath|chuckle|cough)\)\s*,?\s*/gi,"").trim()||cleanTxt;
  const k=`${MM_CFG.prov}_${MM_CFG.voiceId}_${emo}_${spd}_${cleanTxt}`;
  if(mmCache.has(k))return mmCache.get(k);

  const key=MM_CFG.apiKey,vid=MM_CFG.voiceId,ep=(MM_CFG.ep||"").replace(/\/+$/,"");
  let prov=MM_CFG.prov||"auto";
  if(prov==="auto"){
    if(ep.includes("breezeblue"))prov="breezeblue";
    else if(ep.includes("fish.audio"))prov="fish";
    else if(ep.includes("elevenlabs"))prov="elevenlabs";
    else if(key.startsWith("sk-api-")||vid.startsWith("VC_"))prov="minimax";
    else prov="universal";
  }

  const tasks=[];
  if(prov==="minimax"||prov==="universal"){
    for(const mUrl of["https://api.minimaxi.com/v1/t2a_v2","https://api.minimax.chat/v1/t2a_v2"]){
      tasks.push(()=>fetch(mUrl,{method:"POST",headers:{"Content-Type":"application/json","Authorization":"Bearer "+key},body:JSON.stringify({model:"speech-2.8-hd",text:cleanTxt,stream:false,voice_setting:{voice_id:vid,speed:parseFloat(spd)||0.87,vol:1.0,pitch:0,emotion:emo},audio_setting:{sample_rate:32000,bitrate:128000,format:"mp3",channel:1}})}).then(parseAudioResp));
    }
  }
  if(prov==="breezeblue"||prov==="fish"||prov==="universal"){
    const bases=ep?[ep]:["https://api.breezeblue.ai","https://breezeblue.ai/api","https://breezeblue.ai","https://api.fish.audio"];
    for(const b of bases){
      tasks.push(()=>fetch(b+"/v1/tts",{method:"POST",headers:{"Content-Type":"application/json","Authorization":"Bearer "+key},body:JSON.stringify({text:noTagTxt,reference_id:vid,voice_id:vid,format:"mp3"})}).then(parseAudioResp));
      tasks.push(()=>fetch(b+"/v1/audio/speech",{method:"POST",headers:{"Content-Type":"application/json","Authorization":"Bearer "+key},body:JSON.stringify({model:"tts-1",input:noTagTxt,voice:vid,response_format:"mp3",speed:parseFloat(spd)||0.92})}).then(parseAudioResp));
    }
  }
  if(prov==="openai"||prov==="universal"){
    const oUrl=ep?(ep.endsWith("/audio/speech")?ep:ep.endsWith("/v1")?ep+"/audio/speech":ep+"/v1/audio/speech"):"https://api.openai.com/v1/audio/speech";
    tasks.push(()=>fetch(oUrl,{method:"POST",headers:{"Content-Type":"application/json","Authorization":"Bearer "+key},body:JSON.stringify({model:"tts-1",input:noTagTxt,voice:vid,response_format:"mp3",speed:parseFloat(spd)||0.92})}).then(parseAudioResp));
  }
  if(prov==="elevenlabs"||prov==="universal"){
    const eUrl=`https://api.elevenlabs.io/v1/text-to-speech/${vid}`;
    tasks.push(()=>fetch(eUrl,{method:"POST",headers:{"Content-Type":"application/json","xi-api-key":key},body:JSON.stringify({text:noTagTxt,model_id:"eleven_multilingual_v2"})}).then(parseAudioResp));
  }

  for(const fn of tasks){
    try{const u=await fn();if(u){mmCache.set(k,u);return u}}catch(e){}
  }
  throw new Error("All TTS endpoints failed");
}

window.stopMMVoice=function(){
  if(mmAudio){try{mmAudio.pause();mmAudio.currentTime=0}catch(e){}mmAudio=null}
  if(mmActEl){mmActEl.classList.remove("playing");const dot=mmActEl.querySelector(".vb-play,.play-dot");if(dot&&dot.dataset.o)dot.textContent=dot.dataset.o;mmActEl.style.opacity="1";mmActEl=null}
};
window.playMMVoice=async function(el){
  if(!el||NO_TTS){if(el)el.classList.toggle("playing");return}
  if(!MM_CFG.apiKey||!MM_CFG.voiceId){el.classList.toggle("playing");window.showToast("💡 尚未配语音Key：请点左下角「마이홈」选择平台并填入Key与音色ID");return}
  const txt=el.getAttribute("data-tts");if(!txt)return;
  if(mmActEl===el&&mmAudio&&!mmAudio.paused){window.stopMMVoice();return}
  window.stopMMVoice();mmActEl=el;
  const dot=el.querySelector(".vb-play,.play-dot");if(dot){if(!dot.dataset.o)dot.dataset.o=dot.textContent;dot.textContent="•••"}else el.style.opacity="0.75";
  try{
    const u=await fetchUniversalTTS(txt,el.getAttribute("data-emo")||"calm",el.getAttribute("data-speed")||"0.87");
    if(mmActEl!==el)return;if(dot)dot.textContent="❚❚";el.classList.add("playing");el.style.opacity="1";
    mmAudio=new Audio(u);mmAudio.playbackRate=1.0;mmAudio.onended=window.stopMMVoice;await mmAudio.play();
  }catch(e){window.stopMMVoice();window.showToast("⚠️ 语音请求失败，请检查所选平台、API Key 或接口地址")}
};

window.setTheme(curTheme);window.refreshHome();updBar();window.openRoom(curR);
})();
