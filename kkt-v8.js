(function(){
const D=window.KKT_DATA||{},NO_TTS=!!D.noVoice;
const CSS=`*{box-sizing:border-box;-webkit-font-smoothing:antialiased;margin:0;padding:0;transition:background-color .2s,color .2s,border-color .2s}
:root{--bg:#FFF;--sub:#F6F6F6;--room:#ABC1D1;--rtop:rgba(171,193,209,.96);--top:rgba(255,255,255,.98);--pb:#FFF;--pt:#191919;--ps:#666;--mb:#FEE500;--mt:#191919;--acc:#FEE500;--acct:#191919;--un:#FFEC42;--meta:#4A5A6A;--lmeta:#8E8E93;--card:#FFF;--line:rgba(0,0,0,.07);--bot:#FFF;--inp:#F2F2F7}
body.theme-dark{--bg:#1B1B1D;--sub:#121214;--room:#161618;--rtop:rgba(22,22,24,.96);--top:rgba(27,27,29,.98);--pb:#2C2C2E;--pt:#F2F2F7;--ps:#A0A0A5;--mb:#FEE500;--mt:#191919;--acc:#FEE500;--acct:#191919;--un:#FEE500;--meta:#8E8E93;--lmeta:#8E8E93;--card:#242427;--line:rgba(255,255,255,.08);--bot:#1B1B1D;--inp:#2C2C2E}
body.theme-violet{--bg:#181420;--sub:#120F18;--room:#1D1828;--rtop:rgba(29,24,40,.96);--top:rgba(24,20,32,.98);--pb:#2B243A;--pt:#F5F2FA;--ps:#B0A4C4;--mb:#7E6B9E;--mt:#FFF;--acc:#8A76AD;--acct:#FFF;--un:#D8CEE8;--meta:#9B8EB2;--lmeta:#8E82A6;--card:#231D30;--line:rgba(216,206,232,.1);--bot:#181420;--inp:#292238}
html,body{width:100%;height:100vh;background:var(--bg);color:var(--pt);font-family:-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","PingFang SC",sans-serif;display:flex;flex-direction:column;overflow:hidden}
body.clean-shot .k-bottom-dock,body.clean-shot .k-input-bar,body.clean-shot .story-strip,body.clean-shot .sticker-studio,body.clean-shot .voice-rec-panel,body.clean-shot .quote-bar{display:none!important}
body.clean-shot .msg-stream{flex:1!important;overflow-y:auto!important;-webkit-overflow-scrolling:touch!important;padding-bottom:30px}
.k-toast{position:fixed;top:34px;left:50%;transform:translateX(-50%);z-index:180;background:rgba(24,20,32,.95);color:#FEE500;padding:7px 13px;border-radius:16px;font-size:10.5px;font-weight:800;box-shadow:0 4px 14px rgba(0,0,0,.3);border:1px solid rgba(254,229,0,.45);max-width:90%;text-align:center;opacity:0;pointer-events:none;transition:opacity .2s}.k-toast.show{opacity:1}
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
.h-bg{height:46px;background:linear-gradient(135deg,#FEE500,#F5B800);display:flex;justify-content:flex-end;align-items:flex-start;padding:6px 10px;background-size:cover;background-position:center}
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
.am-row{display:flex;align-items:center;gap:4px;margin-top:5px}.am-lbl{width:54px;font-size:9.5px;font-weight:700;flex-shrink:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.am-inp{flex:1;background:var(--inp);border:.5px solid var(--line);border-radius:6px;padding:4.5px 5px;font-size:9.5px;color:var(--pt);outline:none;min-width:0}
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
.b-peer{background:var(--pb);color:var(--pt);font-size:12.5px;line-height:1.4;padding:7px 10.5px;border-radius:13px;border-top-left-radius:2.5px;box-shadow:0 1px 1.5px rgba(0,0,0,.07);cursor:pointer}
.b-trans{display:block;font-size:10px;color:var(--ps);margin-top:2.5px;padding-top:2.5px;border-top:.5px solid var(--line)}
.drf-box{font-size:10px;color:var(--ps);border-left:2px solid #7E6B9E;padding-left:6px;margin-bottom:4px;font-style:italic}
.q-in{font-size:10px;padding:3px 6px;margin-bottom:4px;border-left:2.5px solid var(--acc);background:rgba(128,128,128,.1);border-radius:0 6px 6px 0;line-height:1.35;color:var(--ps)}
.b-my .q-in{border-left-color:rgba(0,0,0,.35);background:rgba(0,0,0,.08);color:rgba(0,0,0,.68)}
body.theme-violet .b-my .q-in{border-left-color:#EAE3F5;background:rgba(255,255,255,.14);color:#EAE3F5}
.q-in b{display:block;font-size:9.5px;margin-bottom:1px}
.mini-ops{display:flex;gap:4px;align-items:center}
.q-btn{font-size:10.5px;color:var(--meta);opacity:.68;cursor:pointer;padding:1px 2px}.q-btn:active{opacity:1}
.quote-bar{display:none;background:var(--card);border-top:.5px solid var(--line);padding:6px 11px;align-items:center;gap:8px;flex-shrink:0}.quote-bar.open{display:flex}
.qb-txt{flex:1;font-size:10.5px;color:var(--ps);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;border-left:2.5px solid var(--acc);padding-left:7px}
.music-c{width:208px;background:var(--pb);color:var(--pt);border-radius:13px;overflow:hidden;box-shadow:0 2px 6px rgba(0,0,0,.09);border:.5px solid var(--line);cursor:pointer}
.music-c.my{background:var(--mb);color:var(--mt)}
.mc-top{display:flex;align-items:center;gap:8px;padding:9px 10px 7px}
.mc-cov{width:42px;height:42px;border-radius:9px;background:linear-gradient(135deg,#FEE500,#F5A623);display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0;overflow:hidden}
body.theme-violet .mc-cov{background:linear-gradient(135deg,#9A84C4,#4A3B69)}
.mc-cov img{width:100%;height:100%;object-fit:cover}
.mc-play{width:25px;height:25px;border-radius:50%;background:var(--acc);color:var(--acct);display:flex;align-items:center;justify-content:center;font-size:9.5px;font-weight:900;flex-shrink:0}
.music-c.my .mc-play{background:rgba(0,0,0,.18);color:inherit}
.mc-lyr{font-size:9.5px;opacity:.78;padding:0 10px 6px;line-height:1.35}
.mc-bar{height:2.5px;background:rgba(128,128,128,.2);margin:0 10px 7px;border-radius:2px;overflow:hidden}.mc-fill{height:100%;width:0;background:var(--acc);transition:width .18s linear}
.music-c.my .mc-fill{background:currentColor}
.mc-ft{font-size:8.5px;opacity:.6;padding:4px 10px;border-top:.5px solid rgba(128,128,128,.15);display:flex;justify-content:space-between}
.spoiler-mask{background:#1B1624;color:transparent;border-radius:4px;padding:0 4px;cursor:pointer}.spoiler-mask.on{background:#D8CEE8;color:#1B1624}
.live-box{background:#1B1624;color:#EAE3F5;border-radius:10px;padding:7px 9px;font-size:10.5px;max-width:220px}
.voice-bubble{min-width:165px;max-width:225px;padding:7px 11px;border-radius:13px;cursor:pointer;box-shadow:0 1px 2px rgba(0,0,0,.08)}
.voice-bubble.peer{background:var(--pb);color:var(--pt);border-top-left-radius:2.5px}.voice-bubble.my{background:var(--mb);color:var(--mt);border-top-right-radius:2.5px}
.vb-top{display:flex;align-items:center;gap:8px}.vb-play{width:22px;height:22px;border-radius:50%;background:var(--acc);color:var(--acct);display:flex;align-items:center;justify-content:center;font-size:9px;font-weight:900;flex-shrink:0}
.vb-waves{display:flex;align-items:center;gap:2.5px;height:14px;flex:1}.vb-waves i{display:inline-block;width:2.5px;background:currentColor;opacity:.65;border-radius:2px}
.voice-bubble.playing .vb-waves i:nth-child(odd){animation:vw .35s infinite alternate}.voice-bubble.playing .vb-waves i:nth-child(even){animation:vw .35s infinite alternate-reverse}
@keyframes vw{0%{height:4px}100%{height:14px}}.vb-stt{font-size:10px;margin-top:4px;padding-top:4px;border-top:.5px dashed rgba(128,128,128,.25);line-height:1.35}
.m-row{display:flex;align-items:flex-start;justify-content:flex-end;gap:6px}.b-my{background:var(--mb);color:var(--mt);font-size:12.5px;line-height:1.4;padding:7px 10.5px;border-radius:13px;border-top-right-radius:2.5px;max-width:72%;box-shadow:0 1px 1.5px rgba(0,0,0,.07);cursor:pointer}
.m-meta{display:flex;flex-direction:column;line-height:1.1;white-space:nowrap;align-self:flex-end}.m-meta.r{align-items:flex-end}.rcpt-txt{color:var(--un);font-size:8.5px;font-weight:800;text-shadow:0 .5px 1px rgba(0,0,0,.22)}.tm-txt{color:var(--meta);font-size:8px}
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
.k-input-bar{background:var(--bot);padding:5px 8px 6px;display:flex;align-items:center;gap:5px;border-top:.5px solid var(--line);flex-shrink:0}.k-plus{width:27px;height:27px;border-radius:50%;background:var(--inp);color:var(--pt);border:none;font-size:12.5px;cursor:pointer;flex-shrink:0}
.k-inp-w{flex:1;background:var(--inp);border-radius:16px;padding:5px 10px;display:flex;align-items:center;gap:5px}.k-inp-w input{flex:1;background:transparent;border:none;color:var(--pt);font-size:12px;outline:none}
.k-send-b{background:var(--acc);color:var(--acct);border:none;border-radius:12px;padding:5.5px 10px;font-size:11px;font-weight:800;cursor:pointer}
.k-bottom-dock{width:100%;max-width:480px;margin:0 auto;background:var(--bot);border-top:.5px solid var(--line);padding:4px 8px 7px;display:flex;align-items:center;justify-content:space-between;flex-shrink:0}
.k-tab{display:inline-flex;flex-direction:column;align-items:center;font-size:8.5px;color:var(--lmeta);cursor:pointer;margin-right:10px}.k-tab.on{color:var(--pt);font-weight:800}
.sb-btn{padding:5px 8px;border-radius:7px;font-size:9.5px;font-weight:800;border:none;cursor:pointer}.sb-btn.fast{background:var(--acc);color:var(--acct)}.sb-btn.edit{background:#262322;color:#FEE500}
.call-modal{display:none;position:fixed;inset:0;z-index:110;background:linear-gradient(180deg,#232029,#141218);color:#FFF;flex-direction:column;align-items:center;justify-content:space-between;padding:32px 18px 28px;text-align:center}.call-modal.open{display:flex}
.cm-ava{width:88px;height:88px;border-radius:30px;overflow:hidden;border:2.5px solid #FEE500;margin:8px auto;background:#CED8E2;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:900;color:#FEE500}.cm-ava img,.cm-ava svg{width:100%;height:100%;object-fit:cover}
.cm-pip{position:absolute;top:40px;right:16px;width:68px;height:92px;border-radius:12px;background:rgba(255,255,255,.12);border:1px solid rgba(254,229,0,.5);display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:9px;color:#FEE500}
.cm-box{width:100%;max-width:340px;background:rgba(255,255,255,.08);border:.5px solid rgba(254,229,0,.35);border-radius:14px;padding:12px;text-align:left;font-size:11.5px;line-height:1.45}
.cm-cir{width:48px;height:48px;border-radius:50%;background:rgba(255,255,255,.15);color:#FFF;border:none;font-size:17px;cursor:pointer;margin:0 8px}.cm-cir.hang{background:#FF3B30;width:54px;height:54px}
.modal-mask{display:none;position:fixed;inset:0;z-index:95;background:rgba(0,0,0,.68);backdrop-filter:blur(4px);align-items:flex-end;justify-content:center}.modal-mask.open{display:flex}
.rd-sheet{width:100%;max-width:480px;background:var(--card);border-radius:18px 18px 0 0;padding:14px 16px 22px;color:var(--pt);max-height:80vh;overflow-y:auto}.rd-ta{width:100%;height:96px;background:var(--inp);color:var(--pt);border:1px solid var(--line);border-radius:9px;padding:8px;font-size:10.5px;margin-top:6px;outline:none}
.pf-modal{display:none;position:fixed;inset:0;z-index:85;background:var(--sub);flex-direction:column;max-width:480px;margin:0 auto}.pf-modal.open{display:flex}
.pf-hero{height:165px;background:linear-gradient(145deg,#2B2635,#16141C);background-size:cover;background-position:center;position:relative;padding:10px 14px;display:flex;flex-direction:column;justify-content:space-between;flex-shrink:0}
body:not(.theme-dark):not(.theme-violet) .pf-hero{background:linear-gradient(145deg,#524B38,#2B2620)}
body.theme-violet .pf-hero{background:linear-gradient(145deg,#4A3B69,#1B1624)}
.pf-top{display:flex;justify-content:space-between;align-items:center;position:relative;z-index:2}
.pf-ic{padding:4px 9px;border-radius:14px;background:rgba(0,0,0,.45);color:#FFF;font-size:11px;font-weight:800;border:.5px solid rgba(255,255,255,.22);cursor:pointer}
.pf-avwrap{display:flex;flex-direction:column;align-items:center;margin-top:-42px;position:relative;z-index:3;padding:0 16px}
.pf-ava{width:76px;height:76px;border-radius:28px;border:3px solid var(--card);overflow:hidden;background:#CED8E2;box-shadow:0 6px 16px rgba(0,0,0,.22);cursor:pointer}.pf-ava img,.pf-ava svg{width:100%;height:100%;object-fit:cover;display:block}
.pf-actbar{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:10px 16px;background:var(--card);border-top:.5px solid var(--line);flex-shrink:0}
.pf-abtn{padding:8px 4px;border-radius:11px;background:var(--inp);color:var(--pt);border:.5px solid var(--line);font-size:11px;font-weight:800;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:3px}
.pf-abtn.pri{background:var(--acc);color:var(--acct);border:none}
.pf-row{display:flex;justify-content:space-between;align-items:center;padding:7.5px 0;border-bottom:.5px dashed var(--line);font-size:11.5px}.pf-row:last-child{border-bottom:none}`;

const stEl=document.createElement("style");stEl.textContent=CSS;document.head.appendChild(stEl);
const BLANK_SVG=`<svg viewBox="0 0 40 40"><rect width="40" height="40" fill="#CED8E2"/><circle cx="20" cy="15" r="7" fill="#F4F7FA"/><path d="M7 37c0-7.5 5.8-12 13-12s13 4.5 13 12" fill="#F4F7FA"/></svg>`;
const GRP_SVG=`<svg viewBox="0 0 40 40"><rect width="40" height="40" fill="#8E9AAF"/><circle cx="15" cy="15" r="5.5" fill="#F4F7FA"/><path d="M5 35c0-5.5 4.5-9.5 10-9.5s10 4 10 9.5" fill="#F4F7FA"/><circle cx="26.5" cy="16" r="4.5" fill="#DCE2EC"/><path d="M19.5 35c.4-4.5 3.6-7.5 7.8-7.5 4.2 0 7.7 3 7.7 7.5" fill="#DCE2EC"/></svg>`;

const [envL,envR]=D.env||["［首尔 实时位置 00:00］","［首尔 你的位置 00:00］"];
const callCfg=Object.assign({desc:"镜头接通，对方正看着屏幕等你说话。",emo:"calm",spd:"0.87",tts:"",kr:"네, 듣고 있어여.",cn:"「嗯，我在听呢。」"},D.call||{});
const chipsCfg=D.chips||[];
const mmCardHtml=NO_TTS?"":`<div class="card-box"><div style="font-size:11.5px;font-weight:800">🎙️ MiniMax 真人语音配置</div><div id="mm-stat" style="font-size:9.5px;color:#1ED760;font-weight:700;margin-top:3px"></div><div class="am-row"><span class="am-lbl">API Key</span><input class="am-inp" id="mm-key" placeholder="粘贴 sk-api-..."></div><div class="am-row"><span class="am-lbl">音色 ID</span><input class="am-inp" id="mm-vid" placeholder="填入 voice_id"><button class="am-save" onclick="saveMM(this)">保存生效</button><button class="am-save" data-emo="calm" data-speed="0.87" data-tts="네, 잘 들려여?" onclick="testMM(this)"><span class="play-dot">🔊试听</span></button></div></div>`;
const subBannerTxt=NO_TTS?"🟢 点头像看主页 ∣ 点消息可引用/收藏":"🟢 点语音听真声 ∣ 点头像看主页 ∣ 点消息可引用/收藏";
const callVoiceHtml=NO_TTS?`<div style="margin-top:8px;padding:8px;background:rgba(254,229,0,.14);border-radius:9px;border:.5px solid rgba(254,229,0,.45)"><div><b>“${callCfg.kr}”</b></div><div style="font-size:10px;color:#CCC;margin-top:3px">${callCfg.cn}</div></div>`:`<div id="cm-voice-box" onclick="playMMVoice(this)" data-emo="${callCfg.emo}" data-speed="${callCfg.spd}" data-tts="${callCfg.tts||callCfg.kr}" style="margin-top:8px;padding:8px;background:rgba(254,229,0,.14);border-radius:9px;cursor:pointer;border:.5px solid rgba(254,229,0,.45)"><div style="display:flex;align-items:center;gap:6px"><span class="play-dot" style="background:#FEE500;color:#191919;padding:1px 6px;border-radius:8px;font-size:9.5px;font-weight:900">▶ 听原声</span><b>“${callCfg.kr}”</b></div><div style="font-size:10px;color:#CCC;margin-top:3px">${callCfg.cn}</div></div>`;

document.body.insertAdjacentHTML("beforeend",`
<div class="k-toast" id="k-toast"></div>
<div class="dual-env"><span>${envL}</span><span>${envR}</span></div>
<div class="k-page" id="view-home">
  <div class="k-header"><span class="kh-title">마이홈 ∣ 我的首页</span><div style="display:flex;gap:5px;align-items:center"><button class="kh-btn" onclick="resetCache()">🔄 重置缓存</button><div class="theme-pill" onclick="cycleTheme()"><span id="th-ic-1">💛 经典黄</span> ▾</div></div></div>
  <div class="k-list">
    <div class="hero" style="cursor:pointer" onclick="openProfile('user_profile')"><div class="h-bg" id="u-hero-bg"><span class="h-bgm" id="u-bgm-tag">${D.bgm||"♫ Music Playing"}</span></div><div class="h-bd"><div style="display:flex;align-items:flex-end;gap:10px"><div class="k-ava xl" id="u-home-ava"></div><div><div class="fn-txt"><span id="u-nm-txt">내 프로필 (我)</span> <span style="font-size:9px;color:var(--lmeta)">主页›</span></div><div class="fs-txt" id="u-st-txt">${D.status||"今日状态在线 ✦"}</div></div></div><button class="kh-btn yel" onclick="event.stopPropagation();openProfile('user_profile')">👤 我的主页</button></div></div>
    <div class="card-box" style="display:flex;justify-content:space-between;align-items:center;cursor:pointer" onclick="openFavModal()"><div style="font-size:12px;font-weight:800">⭐ 나의 즐겨찾기 ∣ 我的永久收藏</div><span style="font-size:11px;color:var(--lmeta);font-weight:700"><span id="fav-cnt">0</span> 条 ›</span></div>
    <div class="card-box"><div style="font-size:11.5px;font-weight:800">🎨 KKT 界面主题配色切换 (跨轮次记忆)</div><div class="theme-grid"><div class="th-card active" id="tc-0" onclick="setTheme(0)">💛 经典原版黄</div><div class="th-card" id="tc-1" onclick="setTheme(1)">🌙 暗夜流金黑</div><div class="th-card" id="tc-2" onclick="setTheme(2)">🔮 莫兰迪雾紫</div></div></div>
    ${mmCardHtml}
    <div class="wallet"><div style="display:flex;justify-content:space-between;font-size:10.5px;font-weight:800"><span>💬pay 내 지갑 (我的钱包)</span><span>实时余额</span></div><div class="w-bal" id="w-bal-txt">₩ 970,000</div><div style="display:flex;gap:6px"><button class="w-btn" onclick="switchView('view-room',2)">返回聊天室</button><button class="w-btn" onclick="topUpWallet()">+ 零花钱充值</button></div></div>
    <div class="card-box"><div style="display:flex;justify-content:space-between;font-size:11.5px;font-weight:800"><span>🎁 선물하기 (送礼进当前会话)</span><span id="g-tgt" style="font-size:9.5px;color:var(--lmeta)"></span></div><div class="gs-grid">
      <div class="gs-it"><b style="font-size:10.5px">☕ 冰美式双杯券</b><span style="font-size:9.5px;color:var(--lmeta)">₩ 9,800</span><button class="gs-buy" onclick="sendGift('特浓冰美式双杯券',9800)">赠送</button></div>
      <div class="gs-it"><b style="font-size:10.5px">🍊 济州砂糖橘礼盒</b><span style="font-size:9.5px;color:var(--lmeta)">₩ 28,000</span><button class="gs-buy" onclick="sendGift('济州清甜砂糖橘礼盒',28000)">赠送</button></div>
      <div class="gs-it"><b style="font-size:10.5px">🧴 雪松护手霜</b><span style="font-size:9.5px;color:var(--lmeta)">₩ 45,000</span><button class="gs-buy" onclick="sendGift('雪松木质调护手霜',45000)">赠送</button></div>
      <div class="gs-it"><b style="font-size:10.5px">🥩 汉南洞羊肉串券</b><span style="font-size:9.5px;color:var(--lmeta)">₩ 68,000</span><button class="gs-buy" onclick="sendGift('汉南洞深夜羊肉串券',68000)">赠送</button></div>
    </div></div>
    <div class="card-box"><div style="font-size:11.5px;font-weight:800">🖼️ 常驻角色【本名】与【备注】分离配置中心</div><div style="font-size:9.5px;color:var(--lmeta);margin-top:2px">本名与备注完全分开！未填备注时聊天室自动显示本名，头像直链随时换绑</div><div class="am-sec">✦ 我的主页、★主角(男主) 与 重要亲友槽</div><div id="box-fam"></div><div class="am-sec">✦ 3 个常驻自定义重要配角槽</div><div id="box-cust"></div><div class="am-sec">✦ 队友扩展槽 (剧情网聊解锁后显示)</div><div id="box-bts"></div></div>
  </div>
</div>
<div class="k-page" id="view-chats">
  <div class="k-header"><span class="kh-title">채팅 ∣ 消息与群聊</span><div style="display:flex;gap:6px;align-items:center"><span class="kh-btn yel" onclick="document.getElementById('gate-p').classList.toggle('open')">➕ 手动开关</span><div class="theme-pill" onclick="cycleTheme()"><span id="th-ic-2">💛 经典</span></div></div></div>
  <div class="k-list"><div class="gate-p" id="gate-p"><div style="font-weight:800;margin-bottom:4px">🔒 默认仅显示已发生网聊/群聊的会话：</div><div id="gate-grid"></div></div><div id="chats-box"></div></div>
</div>
<div class="k-page show" id="view-room">
  <div class="r-nav">
    <div style="font-weight:800;cursor:pointer;min-width:38px" onclick="switchView('view-chats',1)">‹ <span id="u-tot">✓</span></div>
    <div style="text-align:center;flex:1;overflow:hidden"><div style="font-size:13px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis"><span id="r-title" onclick="openProfile()" style="cursor:pointer"></span><span id="r-cnt-tag" style="font-size:11px;color:var(--meta);margin-left:3px"></span><span class="edit-nick-tag" onclick="openNickModal()">✎备注</span></div><div style="font-size:8.5px;color:var(--meta);font-weight:600" id="r-sub" onclick="openProfile()">${subBannerTxt}</div></div>
    <div style="display:flex;gap:4px;align-items:center;flex-shrink:0"><div class="theme-pill" onclick="cycleTheme()"><span id="th-ic-3">💛</span></div><span class="ic-btn" onclick="startCall('voice')">📞</span><span class="ic-btn" onclick="startCall('video')">📹</span><button class="shot-b" onclick="toggleCleanShot(this)">📸清屏</button></div>
  </div>
  <div class="story-strip" id="top-chips"></div>
  <div class="grp-notice" id="grp-notice"></div>
  <div class="msg-stream" id="stream-box"></div>
  <div class="quote-bar" id="quote-bar"><span class="qb-txt" id="qb-txt"></span><span style="cursor:pointer;font-size:14px;color:var(--lmeta);padding:0 4px" onclick="cancelQuote()">✕</span></div>
  <div class="voice-rec-panel" id="v-panel"><div style="display:flex;justify-content:space-between;font-size:10.5px;font-weight:800"><span>🎤 发送语音条</span><span style="cursor:pointer" onclick="toggleVPanel()">✕</span></div><div style="display:flex;gap:5px"><input type="number" id="v-sec" value="4" style="width:42px;text-align:center" class="am-inp"><input type="text" id="v-txt" class="am-inp" placeholder="输入语音台词..." onkeydown="if(event.key==='Enter')sendVoice()"><button class="k-send-b" onclick="sendVoice()">发送</button></div></div>
  <div class="sticker-studio" id="st-studio">
    <div class="ss-prev"><div style="display:flex;align-items:center;gap:8px"><img id="sp-img" src="" style="width:34px;height:34px;object-fit:contain;background:#FFF;border-radius:6px;display:none"><div><div style="font-size:10.5px;font-weight:700" id="sp-tit">👆 点选下方表情预览</div><div style="font-size:8.5px;color:var(--lmeta)">统一 76×76px 正方形画框</div></div></div><button class="ss-send" id="sp-btn" onclick="confirmSt()">确认发送 ↑</button></div>
    <div class="ss-tabs"><span class="ss-tab on" onclick="filtSt('all',this)">全部(60)</span><span class="ss-tab" onclick="filtSt('love',this)">💗 撒娇喜欢</span><span class="ss-tab" onclick="filtSt('pout',this)">🥺 委屈想你</span><span class="ss-tab" onclick="filtSt('fun',this)">🐾 搞怪日常</span><span class="ss-tab" style="margin-left:auto" onclick="toggleSt()">✕</span></div>
    <div class="ss-grid" id="ss-grid"></div>
  </div>
  <div class="k-input-bar"><button class="k-plus" onclick="switchView('view-home',0)" title="礼物">🎁</button><button class="k-plus" style="background:var(--acc);color:var(--acct);font-weight:800" onclick="toggleVPanel()" title="语音">🎤</button><button class="k-plus" onclick="openMusicModal()" title="分享音乐">🎵</button><div class="k-inp-w"><input type="text" id="k-inp" placeholder="메시지 입력 (可连发/引用)..." onkeydown="if(event.key==='Enter')sendMsg()"><span style="cursor:pointer;font-size:15px" onclick="toggleSt()">☺</span></div><button class="k-send-b" onclick="sendMsg()">전송</button></div>
</div>
<div class="k-page" id="view-feed"><div class="k-header"><span class="kh-title">포스트 ∣ 朋友圈动态</span><div class="theme-pill" onclick="cycleTheme()"><span id="th-ic-4">💛 经典</span></div></div><div class="k-list" id="feed-box"></div></div>
<div class="k-bottom-dock">
  <div><div class="k-tab" id="kt-0" onclick="switchView('view-home',0)"><span>👤</span><span>마이홈</span></div><div class="k-tab" id="kt-1" onclick="switchView('view-chats',1)"><span>💬</span><span>채팅</span></div><div class="k-tab on" id="kt-2" onclick="switchView('view-room',2)"><span>💛</span><span>대화방</span></div><div class="k-tab" id="kt-3" onclick="switchView('view-feed',3)"><span>📸</span><span>포스트</span></div></div>
  <div style="display:flex;gap:5px"><button class="sb-btn fast" id="fast-b" onclick="fastCopy()">⚡ 秒拷回执 (<span id="r-cnt">0</span>)</button><button class="sb-btn edit" onclick="openDrawer()">📝 预览</button></div>
</div>

<div class="pf-modal" id="pf-modal">
  <div class="pf-hero" id="pf-hero">
    <div class="pf-top">
      <button class="pf-ic" onclick="closeProfile()">‹ 返回</button>
      <div style="display:flex;gap:6px"><button class="pf-ic" id="pf-bgm-tag">♫ 暂无背景音乐</button><button class="pf-ic" id="pf-edit-btn">✎ 备注</button></div>
    </div>
    <div style="display:flex;justify-content:flex-end"><button class="pf-ic" style="font-size:9.5px" onclick="document.getElementById('pf-cov-box').style.display=document.getElementById('pf-cov-box').style.display==='flex'?'none':'flex'">🖼️ 换封面</button></div>
  </div>
  <div class="pf-avwrap">
    <div class="pf-ava" id="pf-ava"></div>
    <div style="font-size:17px;font-weight:900;margin-top:8px" id="pf-disp"></div>
    <div style="font-size:11px;color:var(--lmeta);margin-top:2px" id="pf-real"></div>
    <div style="font-size:12px;color:var(--pt);margin-top:6px;text-align:center;font-weight:600" id="pf-sig"></div>
    <div style="font-size:10.5px;color:var(--ps);margin-top:2px;text-align:center" id="pf-sig-cn"></div>
  </div>
  <div id="pf-cov-box" style="display:none;gap:5px;padding:8px 16px 0"><input class="am-inp" id="pf-cov-inp" placeholder="粘贴主页封面图直链 URL..."><button class="am-save" onclick="savePfCover()">保存封面</button></div>
  <div class="k-list" id="pf-body" style="padding-top:10px"></div>
  <div class="pf-actbar" id="pf-actbar"></div>
</div>

<div class="modal-mask" id="fav-modal" onclick="this.classList.remove('open')"><div class="rd-sheet" onclick="event.stopPropagation()">
  <div style="display:flex;justify-content:space-between;font-weight:800;font-size:13px;margin-bottom:8px"><span>⭐ 我的永久收藏 (跨轮次留存)</span><span style="cursor:pointer" onclick="document.getElementById('fav-modal').classList.remove('open')">✕</span></div>
  <div id="fav-list"></div>
</div></div>

<div class="modal-mask" id="music-modal" onclick="this.classList.remove('open')"><div class="rd-sheet" onclick="event.stopPropagation()">
  <div style="display:flex;justify-content:space-between;font-weight:800;font-size:13px"><span>🎵 分享 Kakao Music 音乐卡片</span><span style="cursor:pointer" onclick="document.getElementById('music-modal').classList.remove('open')">✕</span></div>
  <div style="display:flex;flex-wrap:wrap;gap:5px;margin:8px 0">
    <span class="gate-chip unlocked" onclick="fillMusic('People Pt.2','Agust D','哪怕世界喧嚣，我只想听你的声音')">People Pt.2</span>
    <span class="gate-chip unlocked" onclick="fillMusic('Snooze','Agust D','一切都会好起来的，别太累')">Snooze</span>
    <span class="gate-chip unlocked" onclick="fillMusic('보통의 하루','정승환','平淡的一天因为有你变得特别')">보통의 하루</span>
  </div>
  <input id="mc-nm" class="am-inp" style="width:100%;padding:8px 10px;font-size:12px;margin-bottom:6px" placeholder="歌曲名 (必填)">
  <input id="mc-ar" class="am-inp" style="width:100%;padding:8px 10px;font-size:12px;margin-bottom:6px" placeholder="歌手名">
  <input id="mc-ly" class="am-inp" style="width:100%;padding:8px 10px;font-size:12px;margin-bottom:6px" placeholder="附上一句歌词或想说的话 (选填)">
  <input id="mc-cv" class="am-inp" style="width:100%;padding:8px 10px;font-size:12px;margin-bottom:10px" placeholder="专辑封面图片直链 URL (选填)">
  <button class="sb-btn fast" style="width:100%;padding:9px 0;font-size:12px" onclick="sendMusicCard()">🎵 发送音乐卡片进聊天室</button>
</div></div>

<div class="modal-mask" id="nick-modal" onclick="this.classList.remove('open')"><div class="rd-sheet" onclick="event.stopPropagation()">
  <div style="display:flex;justify-content:space-between;font-weight:800;font-size:13px"><span id="nm-title">✎ 修改</span><span style="cursor:pointer" onclick="document.getElementById('nick-modal').classList.remove('open')">✕</span></div>
  <div style="font-size:10px;color:var(--lmeta);margin-top:4px" id="nm-desc">保存后立即生效并自动写入回执同步给下一轮 AI！</div>
  <div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:8px" id="nm-presets"><span class="gate-chip unlocked" onclick="document.getElementById('nm-inp').value='我家猫猫PD 🐾'">我家猫猫PD 🐾</span><span class="gate-chip unlocked" onclick="document.getElementById('nm-inp').value='咪咪'">咪咪</span><span class="gate-chip unlocked" onclick="document.getElementById('nm-inp').value=''">清空备注(显本名)</span></div>
  <input type="text" id="nm-inp" class="am-inp" style="width:100%;padding:9px 11px;font-size:13px;margin-top:8px" placeholder="输入内容..." onkeydown="if(event.key==='Enter')confirmNickModal()">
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
  <div style="display:flex;justify-content:space-between;font-weight:800;font-size:13px"><span>📝《KKT 剧情·改备注·收藏·换头像回执》</span><span style="cursor:pointer" onclick="document.getElementById('r-drawer').classList.remove('open')">✕</span></div>
  <div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:7px" id="rd-chips"></div>
  <textarea class="rd-ta" id="rd-ta"></textarea>
  <div style="display:flex;gap:8px;margin-top:8px"><button class="sb-btn fast" style="flex:1;padding:8px 0" id="d-cp" onclick="cpDrawer()">📋 复制回执文本</button><button class="sb-btn edit" onclick="clearLogs()">🗑️ 清空</button></div>
</div></div>`);

const $=id=>document.getElementById(id),IB="https://yourimageshare.com/ib/";
const DEF_AVA={user_profile:"",suga:IB+"7mJQqTombN.jpg",rm:IB+"jloJ3cJDc8.jpg",jin:IB+"WqQiuodDdc.jpg",jhope:IB+"tKOpwcPwsZ.jpg",v:IB+"Jmpnq41c2q.jpg",jimin:IB+"QBBU2DJlsh.jpg",jk:IB+"BW8V5FgvxM.jpg",bestie:"",mom:"",dad:"",brother:"",sister:"",assistant:"",custom_1:"",custom_2:"",custom_3:""};
let AVAS=Object.assign({},DEF_AVA),userAvas={},manualUnlocks={},customNames={},customRealNames={},pfCovers={};
let FAVS=Array.isArray(D.favs)?[...D.favs]:[];
let U_PROF={name:D.userName||"내 프로필 (我)",id:D.userId||"@my_kkt",region:D.userRegion||"中国 上海",sig:D.status||"今日状态在线 ✦",bgm:D.bgm||"♫ Music Playing",cover:D.userCover||""};
let MM_CFG={voiceId:"",apiKey:"",model:"speech-2.8-hd"},tstTm=null,quoteObj=null,pfKey="suga",mcTimer=null,mcPlayId=null;

window.showToast=function(msg){const el=$("k-toast");if(!el)return;el.textContent=msg;el.classList.add("show");clearTimeout(tstTm);tstTm=setTimeout(()=>el.classList.remove("show"),2300)};

const ST_RAW="1:醒醒！:fun:aOpME34XdB|2:要哄 小猫:pout:RkrtzGD1Z8|3:想你…～:pout:JQdKb0s13c|4:等牵绳 小白狗:love:0GTOqAuZWh|5:想你 粉色小白鼠:pout:js519rxdl8|6:一起睡不？ 小白狗:love:tX8JMOuaFu|7:星星眼 小鸡:fun:f6CbPoBfiX|8:呼吸也要说 橘猫:pout:PR7PJTIpsX|9:捂脸趴地 萝卜头:fun:MxBjZujZ2v|10:肌肉壮士 小鸡:fun:J2n73ZqAUE|11:？:fun:jh7gprDJHO|12:做错事先卖萌:pout:l06xRiuFV8|13:最幸福之人～:love:TzcNERwin8|14:世界要对我做什么:fun:uMS1k5MNqN|15:送你小心心 小鸡:love:qRkpckduA7|16:被爱心击中 小白猫:love:UMVd45fu4u|17:不理你了 小白狗:pout:A8C5YjXnM7|18:不是我干的:fun:gs1VJr7mYt|19:蹭蹭 小白狗:love:O32wvbV4R7|20:别对我冷冰冰 小猫:pout:8UOUWomZhn|21:点赞 小鸡:fun:326oJzm8Ul|22:被窝共享申请:love:2yzKjd2lOZ|23:蹭裤腿 小猫:love:ILqA3HWc1H|24:惊吓 萝卜头:fun:4J1Kub3dCu|25:好开心 蝴蝶结猫:love:vekSiENznr|26:等待回复 小白狗:pout:DEv9B2fqJI|27:啃你胸肌:love:l8fOGXDprU|28:送你心心 粉狗:love:Av9lEzPA4J|29:累嘛了 小白狗:fun:Cg8Itoo9EP|30:飞吻 萝卜头:love:R3KFv2uLKw|31:好喜欢你～:love:J0LtlHXShV|32:摸摸头 小白狗:love:g0FrnKT1JJ|33:快说需要我:pout:9Xb1XJXAko|34:捧脸 萝卜头:love:qdm8gB6Pxc|35:好想你…:pout:WmZypbwkkr|36:心花怒放 小鸡:love:681KHtXiDu|37:嗯嗯点头 小白狗:fun:Nw5Z0pJaR9|38:害羞脸红 小白狗:love:uh5RQQzGYK|39:汗！萝卜头:fun:F3eQiNJtZT|40:老婆…:love:xPHxdfPGpR|41:好想你哭唧唧:pout:zupcqVao8J|42:委屈泪眼 小白狗:pout:JH0ndmgXnl|43:你有空理我不！:pout:3UNf80lYmH|44:你就是我的宝宝:love:w7vn3Goiyh|45:你怎么能凶我…:pout:WwtsKaXvT3|46:气得冒火 小白狗:pout:irlbJVjDSf|47:求抱抱 小白狗:love:wl2L1Al6AY|48:睡了 小白狗:fun:ENLzdUvD3o|49:问号 小鸡:fun:lLMeGPkfHR|50:说你特别爱我！:pout:jZ8SAfqRrD|51:我已经哭了:pout:dryXFVCJwU|52:亲亲～:love:NGOcWTlWO4|53:心里只有你呀:love:oV9noOPDaO|54:气鼓鼓叹气:pout:LWUeSTXMAy|55:心花怒放开心狗:love:d74tgVO4wj|56:电量百分之一:fun:y1QrWeGBWh|57:我要亲嘴！:love:70UK7hsBRT|58:想你吖 小白狗:pout:Xvz6qcADuO|59:讨厌你…:pout:mUOK35hwNw|60:开心小狗:love:wsMASMCCHD";
const STICKERS=ST_RAW.split("|").map(x=>{const [i,name,cat,code]=x.split(":");return{id:+i,name,cat,url:IB+code+".jpg"}});
const [DEF_ST]=STICKERS,getSt=n=>STICKERS.find(s=>s.id===n)||DEF_ST;

let curTheme=0,WALLET=D.wallet||970000,LOGS=[],curR=D.cur||"suga",editModalMode="nick",editTargetKey="suga",selSt=null,curCat="all",cMode="video",cSec=0,cInt=null,stTgt="suga";
const TH_CFG=[{cls:"",full:"💛 经典黄",short:"💛 经典",ic:"💛"},{cls:"theme-dark",full:"🌙 暗夜金",short:"🌙 暗夜",ic:"🌙"},{cls:"theme-violet",full:"🔮 雾紫黑",short:"🔮 雾紫",ic:"🔮"}];

$("rd-chips").innerHTML=chipsCfg.map(pair=>{const [l,a]=pair;return`<span class="gate-chip unlocked" onclick='addLog(${JSON.stringify(a)});showToast("✅ 已加入回执")'>${l}</span>`}).join("");

function mkRole(id,un,rel,realName,isPreset){
  return{id,unlocked:un,relation:rel,avaKey:id,origName:realName,realName:realName,name:"",kktId:"@kkt_"+id,region:"韩国 首尔",sig:"오늘도 좋은 하루 ✦",sigCn:"「今天也是美好的一天」",bgm:"",cover:"",story24h:"📸 暂无最新24h快拍",unread:0,time:"",msgs:[],feed:null,isPreset:!!isPreset,group:false,members:0,notice:""};
}
const dispName=r=>r?(r.name||r.realName||r.origName):"";
const REG={
  suga:mkRole("suga",true,"特别置顶 ★","민윤기 (SUGA)",1),
  bestie:mkRole("bestie",false,"闺蜜好友","闺蜜",1),
  mom:mkRole("mom",false,"家人·妈妈","妈妈",1),
  dad:mkRole("dad",false,"家人·爸爸","爸爸",1),
  brother:mkRole("brother",false,"亲哥哥","哥哥",1),
  sister:mkRole("sister",false,"亲姐姐","姐姐",1),
  assistant:mkRole("assistant",false,"工作助理","助理",1),
  custom_1:mkRole("custom_1",false,"自定义1","空槽1",1),
  custom_2:mkRole("custom_2",false,"自定义2","空槽2",1),
  custom_3:mkRole("custom_3",false,"自定义3","空槽3",1),
  rm:mkRole("rm",false,"队友","김남준 (RM)",1),
  jin:mkRole("jin",false,"队友","김석진 (Jin)",1),
  jhope:mkRole("jhope",false,"队友","정호석 (j-hope)",1),
  jimin:mkRole("jimin",false,"队友","박지민 (Jimin)",1),
  v:mkRole("v",false,"队友","김태형 (V)",1),
  jk:mkRole("jk",false,"队友","전정국 (Jung Kook)",1)
};

try{
  let s=(window.top&&window.top.__KKT_V21)||JSON.parse(localStorage.getItem("__KKT_V21")||"null");
  if(s){
    if(s.userAvas){userAvas=s.userAvas;Object.keys(userAvas).forEach(k=>{if(typeof userAvas[k]==="string")AVAS[k]=userAvas[k]})}
    if(s.pfCovers)pfCovers=s.pfCovers;
    if(s.manualUnlocks)manualUnlocks=s.manualUnlocks;
    if(s.customRealNames){customRealNames=s.customRealNames;Object.keys(customRealNames).forEach(k=>{if(REG[k]&&customRealNames[k])REG[k].realName=customRealNames[k]})}
    if(s.customNames){customNames=s.customNames;Object.keys(customNames).forEach(k=>{if(REG[k])REG[k].name=customNames[k]})}
    if(Array.isArray(s.favs)){s.favs.forEach(f=>{if(!FAVS.some(x=>x.text===f.text&&x.who===f.who))FAVS.push(f)})}
    if(s.uProf){const dm={name:"userName",id:"userId",region:"userRegion",sig:"status",bgm:"bgm",cover:"userCover"};Object.keys(s.uProf).forEach(k=>{if(s.uProf[k]&&!D[dm[k]])U_PROF[k]=s.uProf[k]})}
    if(s.mm&&s.mm.apiKey){MM_CFG.apiKey=s.mm.apiKey;MM_CFG.voiceId=s.mm.voiceId||""}
    if(s.w)WALLET=s.w;if(s.logs)LOGS=s.logs;if(typeof s.th==="number")curTheme=s.th;
    if(s.rels)Object.keys(s.rels).forEach(k=>{if(REG[k]&&s.rels[k])REG[k].relation=s.rels[k]});
    Object.keys(manualUnlocks).forEach(k=>{if(REG[k]&&manualUnlocks[k])REG[k].unlocked=true});
  }
}catch(e){}

if(typeof D.userAva==="string"&&userAvas.user_profile===undefined)AVAS.user_profile=D.userAva.trim();
if(D.roles){
  Object.keys(D.roles).forEach(k=>{
    const ov=D.roles[k],isGrp=!!(ov.group||k.startsWith("group_"));
    if(!REG[k])REG[k]=mkRole(k,true,ov.relation||(isGrp?"群聊":"临时联络"),ov.realName||ov.name||k,0);
    const r=REG[k];
    if(isGrp){r.group=true;r.members=ov.members||0;r.notice=ov.notice||""}
    if(typeof ov.ava==="string"&&userAvas[k]===undefined)AVAS[k]=ov.ava.trim();
    if(typeof ov.unlocked==="boolean")r.unlocked=ov.unlocked||!!manualUnlocks[k];else r.unlocked=true;
    if(ov.realName&&!customRealNames[k])r.realName=ov.realName;
    if(typeof ov.name==="string"&&customNames[k]===undefined)r.name=ov.name;
    if(ov.relation)r.relation=ov.relation;
    if(ov.kktId)r.kktId=ov.kktId;if(ov.region)r.region=ov.region;
    if(ov.sig)r.sig=ov.sig;if(ov.sigCn!==undefined)r.sigCn=ov.sigCn;
    if(ov.bgm)r.bgm=ov.bgm;if(ov.cover&&!pfCovers[k])r.cover=ov.cover;
    if(ov.time)r.time=ov.time;if(ov.story24h)r.story24h=ov.story24h;
    if(Array.isArray(ov.msgs))r.msgs=ov.msgs;if(typeof ov.unread==="number")r.unread=ov.unread;
    if(ov.feed)r.feed=Object.assign({likes:15,liked:false},ov.feed);
  });
}
if(Array.isArray(D.mm)){
  const [dVid,dKey]=D.mm,ck=String(dKey||"").replace(/\s+/g,""),cv=String(dVid||"").replace(/\s+/g,"");
  if(ck&&!ck.includes("填入")&&cv&&!cv.includes("填入")){MM_CFG.apiKey=ck;MM_CFG.voiceId=cv}
}

function saveS(){
  const rels={};Object.keys(REG).forEach(k=>{if(REG[k].isPreset)rels[k]=REG[k].relation});
  const p={userAvas,pfCovers,manualUnlocks,customNames,customRealNames,rels,favs:FAVS,uProf:U_PROF,mm:{apiKey:MM_CFG.apiKey,voiceId:MM_CFG.voiceId},w:WALLET,logs:LOGS,th:curTheme};
  try{if(window.top)window.top.__KKT_V21=p}catch(e){}
  try{localStorage.setItem("__KKT_V21",JSON.stringify(p))}catch(e){}
}
window.resetCache=function(){
  userAvas={};pfCovers={};manualUnlocks={};customNames={};customRealNames={};LOGS=[];FAVS=[];
  try{if(window.top)delete window.top.__KKT_V21;localStorage.removeItem("__KKT_V21")}catch(e){}
  AVAS=Object.assign({},DEF_AVA);window.refreshHome();window.renderAll();updBar();
  window.showToast("🔄 已清空本机缓存");
};
const avaHtml=(k,isGrp)=>AVAS[k]?`<img src="${AVAS[k]}">`:(isGrp?GRP_SVG:BLANK_SVG);
const userAvaHtml=()=>AVAS.user_profile?`<img src="${AVAS.user_profile}">`:BLANK_SVG;

function updMMStat(){
  const st=$("mm-stat");if(!st)return;
  st.style.color=(MM_CFG.apiKey&&MM_CFG.voiceId)?"#1ED760":"var(--lmeta)";
  st.textContent=(MM_CFG.apiKey&&MM_CFG.voiceId)?"✅ 当前状态：真人音色已就绪":"⚪ 当前状态：未填密钥（可在此粘贴激活，或发给AI自动代填）";
}
window.saveMM=function(btn){
  if(!$("mm-key"))return;
  MM_CFG.apiKey=$("mm-key").value.replace(/\s+/g,"");MM_CFG.voiceId=$("mm-vid").value.replace(/\s+/g,"");
  $("mm-key").value=MM_CFG.apiKey;$("mm-vid").value=MM_CFG.voiceId;saveS();updMMStat();
  if(MM_CFG.apiKey&&MM_CFG.voiceId){if(btn){btn.textContent="✅ 已激活";setTimeout(()=>btn.textContent="保存生效",1800)}window.showToast("✅ 语音密钥已激活")}
  else window.showToast("⚠️ 请同时填好 API Key 与音色 ID");
};
window.testMM=function(btn){
  if($("mm-key")&&$("mm-key").value.trim())MM_CFG.apiKey=$("mm-key").value.replace(/\s+/g,"");
  if($("mm-vid")&&$("mm-vid").value.trim())MM_CFG.voiceId=$("mm-vid").value.replace(/\s+/g,"");
  saveS();updMMStat();window.playMMVoice(btn);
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
window.topUpWallet=function(){WALLET+=100000;window.refreshHome();saveS();window.showToast("💰 已充值 ₩100,000")};
window.clearLogs=function(){LOGS=[];updBar();saveS();window.showToast("🗑️ 已清空回执记录")};
window.addLog=function(s){LOGS.push(s);updBar();saveS()};
function getRcptTxt(){return LOGS.length?`【KKT 实时交互回执（请AI在下一轮正文与HTML中承接以下互动，并永久保留修改后的资料、本名、备注名、永久收藏favs、主页封面与头像直链）】：\n`+LOGS.map((x,i)=>`${i+1}. ${x}`).join("\n"):"【KKT 交互回执】（暂无新操作）"}
function updBar(){$("r-cnt").textContent=LOGS.length;const ta=$("rd-ta");if(ta)ta.value=getRcptTxt()}
function cpTxt(txt,b,old){
  try{const t=document.createElement("textarea");t.value=txt;t.style.position="fixed";t.style.opacity="0";document.body.appendChild(t);t.select();document.execCommand("copy");document.body.removeChild(t)}catch(e){}
  try{if(navigator.clipboard)navigator.clipboard.writeText(txt)}catch(e){}
  if(b){b.textContent="✅ 已复制!";setTimeout(()=>b.innerHTML=old,1800)}window.showToast("✅ 已复制回执，去聊天框粘贴发送吧！");
}
window.fastCopy=function(){cpTxt(getRcptTxt(),$("fast-b"),`⚡ 秒拷回执 (<span id="r-cnt">${LOGS.length}</span>)`)};
window.openDrawer=function(){updBar();$("r-drawer").classList.add("open")};
window.cpDrawer=function(){cpTxt($("rd-ta").value,$("d-cp"),"📋 复制回执文本")};

window.addFav=function(idx){
  const rm=REG[curR],m=rm.msgs[idx];if(!m)return;
  const isMy=m.type.startsWith("my");
  const who=isMy?U_PROF.name:(m.name||(m.from&&REG[m.from]?dispName(REG[m.from]):dispName(rm)));
  let txt=m.kr?(m.kr+(m.cn?" "+m.cn:"")):(m.text||m.stt||(m.type==="music"||m.type==="my_music"?`🎵 ${m.name} - ${m.artist}`:"[消息]"));
  txt=String(txt).replace(/<[^>]+>/g,"");
  const item={who,text:txt,time:m.time||"방금"};
  if(!FAVS.some(x=>x.text===item.text&&x.who===item.who))FAVS.unshift(item);
  saveS();window.refreshHome();
  window.addLog(`【KKT 永久收藏同步】请AI在后续每轮KKT_DATA.favs中保留：{who:${JSON.stringify(who)},text:${JSON.stringify(txt)},time:${JSON.stringify(item.time)}}`);
  window.showToast("⭐ 已加入永久收藏并写入回执");
};
window.openFavModal=function(){
  const box=$("fav-list");
  box.innerHTML=FAVS.length?FAVS.map((f,i)=>`<div class="card-box" style="margin-bottom:7px"><div style="display:flex;justify-content:space-between;font-size:10px;color:var(--lmeta);margin-bottom:4px"><span>来自：<b>${f.who}</b> · ${f.time}</span><span style="color:#FF3B30;cursor:pointer" onclick="delFav(${i})">删除</span></div><div style="font-size:12px;line-height:1.45">${f.text}</div></div>`).join(""):`<div style="text-align:center;color:var(--lmeta);padding:26px 0;font-size:12px">暂无收藏，点击聊天消息旁的 ☆ 即可永久收藏</div>`;
  $("fav-modal").classList.add("open");
};
window.delFav=function(i){FAVS.splice(i,1);saveS();window.refreshHome();window.openFavModal()};

window.openProfile=function(rKey){
  const k=rKey||curR;pfKey=k;
  $("pf-cov-box").style.display="none";
  if(k==="user_profile"){
    const cov=pfCovers.user_profile||U_PROF.cover||"";
    $("pf-hero").style.backgroundImage=cov?`linear-gradient(rgba(0,0,0,.25),rgba(0,0,0,.45)),url('${cov}')`:"";
    $("pf-bgm-tag").textContent=U_PROF.bgm||"♫ 设置主页BGM";
    $("pf-edit-btn").textContent="✎ 改签名";$("pf-edit-btn").onclick=()=>openEditU("sig","个性签名");
    $("pf-ava").innerHTML=userAvaHtml();$("pf-ava").onclick=()=>switchView("view-home",0);
    $("pf-disp").textContent=U_PROF.name;$("pf-real").textContent=`내 프로필 ∣ ${U_PROF.id}`;
    $("pf-sig").textContent=U_PROF.sig;$("pf-sig-cn").textContent="";
    $("pf-cov-inp").value=cov;
    $("pf-body").innerHTML=`
      <div class="card-box">
        <div style="font-size:11px;font-weight:800;margin-bottom:4px;color:var(--lmeta)">👤 我的个人档案（点击任意项修改并同步回执）</div>
        <div class="pf-row" style="cursor:pointer" onclick="openEditU('name','我的昵称')"><span style="color:var(--lmeta)">我的名字</span><b>${U_PROF.name} ✎</b></div>
        <div class="pf-row" style="cursor:pointer" onclick="openEditU('id','我的 Kakao ID')"><span style="color:var(--lmeta)">Kakao ID</span><span>${U_PROF.id} ✎</span></div>
        <div class="pf-row" style="cursor:pointer" onclick="openEditU('region','所在地区')"><span style="color:var(--lmeta)">所在地区</span><span>${U_PROF.region} ✎</span></div>
        <div class="pf-row" style="cursor:pointer" onclick="openEditU('bgm','主页背景音乐')"><span style="color:var(--lmeta)">主页 BGM</span><span>${U_PROF.bgm} ✎</span></div>
        <div class="pf-row" style="cursor:pointer" onclick="openEditU('sig','个性签名')"><span style="color:var(--lmeta)">个性签名</span><span>${U_PROF.sig} ✎</span></div>
      </div>
      <div class="card-box" style="cursor:pointer;display:flex;justify-content:space-between;align-items:center" onclick="openFavModal()">
        <span style="font-size:12px;font-weight:800">⭐ 我的永久收藏消息</span>
        <span style="font-size:11px;color:var(--lmeta)">${FAVS.length} 条 ›</span>
      </div>`;
    $("pf-actbar").innerHTML=`
      <button class="pf-abtn pri" onclick="openEditU('sig','个性签名')"><span>✎</span><span>修改签名</span></button>
      <button class="pf-abtn" onclick="openFavModal()"><span>⭐</span><span>我的收藏</span></button>
      <button class="pf-abtn" onclick="closeProfile()"><span>💬</span><span>返回聊天</span></button>`;
    $("pf-modal").classList.add("open");return;
  }
  if(!REG[k])return;if(REG[k].group)return window.showToast("📢 当前为群聊会话");
  const r=REG[k],cov=pfCovers[k]||r.cover||"";
  $("pf-hero").style.backgroundImage=cov?`linear-gradient(rgba(0,0,0,.25),rgba(0,0,0,.45)),url('${cov}')`:"";
  $("pf-bgm-tag").textContent=r.bgm||"♫ 未设置主页BGM";
  $("pf-edit-btn").textContent="✎ 备注";$("pf-edit-btn").onclick=()=>openNickModal(k);
  $("pf-ava").innerHTML=avaHtml(r.avaKey,false);$("pf-ava").onclick=()=>openStory(k);
  $("pf-disp").textContent=dispName(r);
  $("pf-real").textContent=`본명: ${r.realName} ∣ ${r.relation}`;
  $("pf-sig").textContent=r.sig||"";
  $("pf-sig-cn").textContent=r.sigCn||"";
  $("pf-cov-inp").value=cov;
  const grps=Object.values(REG).filter(x=>x.unlocked&&x.group);
  $("pf-body").innerHTML=`
    <div class="card-box">
      <div style="font-size:11px;font-weight:800;margin-bottom:4px;color:var(--lmeta)">📋 联系人基本档案</div>
      <div class="pf-row"><span style="color:var(--lmeta)">真实本名</span><b>${r.realName}</b></div>
      <div class="pf-row"><span style="color:var(--lmeta)">专属备注</span><span style="cursor:pointer;font-weight:700" onclick="openNickModal('${k}')">${r.name||'未设置 (点击添加)'} ✎</span></div>
      <div class="pf-row"><span style="color:var(--lmeta)">Kakao ID</span><span>${r.kktId||('@kkt_'+k)}</span></div>
      <div class="pf-row"><span style="color:var(--lmeta)">所在地区</span><span>${r.region||'首尔'}</span></div>
    </div>
    <div class="card-box" onclick="openStory('${k}')" style="cursor:pointer">
      <div style="font-size:11px;font-weight:800;color:#1ED760;margin-bottom:4px">🟢 24h 密友快拍 (点击回复)</div>
      <div style="font-size:11.5px;line-height:1.45">${r.story24h}</div>
    </div>
    ${r.feed?`<div class="card-box">
      <div style="display:flex;justify-content:space-between;font-size:11px;font-weight:800;margin-bottom:5px"><span>📸 最近动态 (포스트)</span><span style="color:var(--lmeta)">${r.feed.time}</span></div>
      <div style="font-size:11.5px;line-height:1.45">${r.feed.kr}</div>
      ${r.feed.cn?`<div style="font-size:10px;color:var(--ps);margin-top:3px">${r.feed.cn}</div>`:""}
      <div style="margin-top:7px"><button class="kh-btn ${r.feed.liked?'yel':''}" onclick="likeFeed('${k}');openProfile('${k}')">${r.feed.liked?'♥ 已赞':'♡ 点赞'} (${r.feed.likes})</button></div>
    </div>`:""}
    <div class="card-box">
      <div style="font-size:11px;font-weight:800;color:var(--lmeta);margin-bottom:4px">👥 共同群聊 (${grps.length})</div>
      ${grps.length?grps.map(g=>`<div style="font-size:11.5px;padding:4px 0;cursor:pointer" onclick="closeProfile();openRoom('${g.id}')">💬 ${dispName(g)}</div>`).join(""):`<div style="font-size:11px;color:var(--lmeta)">暂无共同群聊</div>`}
    </div>`;
  $("pf-actbar").innerHTML=`
    <button class="pf-abtn pri" onclick="pfChat()"><span>💬</span><span>1:1 聊天</span></button>
    <button class="pf-abtn" onclick="pfCall('voice')"><span>📞</span><span>语音通话</span></button>
    <button class="pf-abtn" onclick="pfCall('video')"><span>📹</span><span>视频通话</span></button>`;
  $("pf-modal").classList.add("open");
};
window.closeProfile=function(){$("pf-modal").classList.remove("open")};
window.savePfCover=function(){
  const u=$("pf-cov-inp").value.trim();pfCovers[pfKey]=u;
  if(pfKey==="user_profile"){U_PROF.cover=u;window.addLog(`【我的主页封面更新】请AI在后续KKT_DATA永久保留 userCover="${u}"`)}
  else{REG[pfKey].cover=u;window.addLog(`【主页封面更新】将「${dispName(REG[pfKey])}」的KKT主页封面设为：${u||'默认'}`)}
  saveS();window.refreshHome();window.openProfile(pfKey);window.showToast("✅ 封面已保存并写入回执");
};
window.pfChat=function(){closeProfile();if(!REG[pfKey].unlocked){REG[pfKey].unlocked=true;manualUnlocks[pfKey]=true;saveS()}openRoom(pfKey)};
window.pfCall=function(md){closeProfile();curR=pfKey;startCall(md)};

let uEditField="sig",uEditLbl="个性签名";
window.openEditU=function(f,lbl){
  editModalMode="uprof";uEditField=f;uEditLbl=lbl;
  $("nm-title").textContent=`✎ 修改${lbl}`;$("nm-desc").textContent="保存后永久同步至我的主页与回执！";
  $("nm-presets").style.display="none";$("nm-inp").value=U_PROF[f]||"";$("nick-modal").classList.add("open");
};

window.pickQuote=function(idx){
  const rm=REG[curR],m=rm.msgs[idx];if(!m)return;
  const isMy=m.type.startsWith("my");
  const sender=isMy?"我":(m.name||(m.from&&REG[m.from]?dispName(REG[m.from]):dispName(rm)));
  let txt=m.kr||m.text||m.stt||(m.type==="music"||m.type==="my_music"?`🎵 ${m.name} - ${m.artist}`:(m.type==="pay"?`转账 ${m.amt}`:"[表情包]"));
  txt=String(txt).replace(/<[^>]+>/g,"").slice(0,36);
  quoteObj={sender,text:txt};
  $("qb-txt").textContent=`↪ 引用 ${sender}：${txt}`;
  $("quote-bar").classList.add("open");$("k-inp").focus();
};
window.cancelQuote=function(){quoteObj=null;$("quote-bar").classList.remove("open")};
window.openMusicModal=function(){$("st-studio").classList.remove("open");$("v-panel").classList.remove("open");$("music-modal").classList.add("open")};
window.fillMusic=function(n,a,l){$("mc-nm").value=n;$("mc-ar").value=a;$("mc-ly").value=l};
window.sendMusicCard=function(){
  const name=$("mc-nm").value.trim();if(!name)return window.showToast("⚠️ 请填写歌曲名");
  const artist=$("mc-ar").value.trim()||"未知歌手",lyric=$("mc-ly").value.trim(),cover=$("mc-cv").value.trim();
  const rm=REG[curR];
  rm.msgs.push({type:"my_music",name,artist,lyric,cover,dur:"03:30",time:"방금"});
  $("music-modal").classList.remove("open");$("mc-nm").value="";$("mc-ar").value="";$("mc-ly").value="";$("mc-cv").value="";
  window.addLog(`【分享音乐卡片】我在「${dispName(rm)}」分享了歌曲《${name} - ${artist}》${lyric?'，附歌词：“'+lyric+'”':''}`);
  window.openRoom(curR);window.showToast("🎵 音乐卡片已发出并记入回执");
};
window.playMusicCard=function(uid){
  if(mcPlayId===uid){clearInterval(mcTimer);mcTimer=null;const b=$("mp-"+uid);if(b)b.textContent="▶";mcPlayId=null;return}
  if(mcPlayId){clearInterval(mcTimer);const ob=$("mp-"+mcPlayId),of=$("mf-"+mcPlayId);if(ob)ob.textContent="▶";if(of)of.style.width="0%"}
  mcPlayId=uid;const b=$("mp-"+uid),f=$("mf-"+uid);if(b)b.textContent="❚❚";
  let pct=0;mcTimer=setInterval(()=>{pct+=2.5;if(f)f.style.width=pct+"%";if(pct>=100){clearInterval(mcTimer);mcTimer=null;if(b)b.textContent="▶";if(f)f.style.width="0%";mcPlayId=null}},160);
};

window.openNickModal=function(rKey){
  const k=rKey||curR;if(!REG[k])return;editModalMode="nick";editTargetKey=k;const r=REG[k];
  $("nm-title").textContent=r.group?`✎ 修改群聊名称`:`✎ 修改「${r.realName}」的专属备注`;
  $("nm-desc").textContent="修改备注名不会覆盖真实本名，留空则恢复显示本名！";
  $("nm-presets").style.display=(k==="suga")?"flex":"none";
  $("nm-inp").value=r.name||"";$("nick-modal").classList.add("open");
};
window.confirmNickModal=function(){
  const val=$("nm-inp").value.trim();
  if(editModalMode==="uprof"){
    if(!val)return;U_PROF[uEditField]=val;
    const mapKey={name:"userName",id:"userId",region:"userRegion",sig:"status",bgm:"bgm"}[uEditField]||uEditField;
    window.addLog(`【我的主页资料永久同步】请AI在后续KKT_DATA中永久保留 ${mapKey}="${val}"`);
    window.refreshHome();if($("pf-modal").classList.contains("open")&&pfKey==="user_profile")window.openProfile("user_profile");
  }else{
    const r=REG[editTargetKey];r.name=val;customNames[editTargetKey]=val;
    window.addLog(`【KKT 备注修改】我将「${r.realName}」的专属备注修改为：「${val||'无(显示本名)'}」（真实本名仍为「${r.realName}」，请下一轮HTML同步保留）`);
    window.refreshHome();window.renderAll();if(curR===editTargetKey)window.openRoom(curR);if($("pf-modal").classList.contains("open")&&pfKey===editTargetKey)window.openProfile(pfKey);
  }
  $("nick-modal").classList.remove("open");saveS();window.showToast("✅ 已保存并写入回执");
};

window.refreshHome=function(){
  $("u-home-ava").innerHTML=userAvaHtml();
  $("u-nm-txt").textContent=U_PROF.name;$("u-st-txt").textContent=U_PROF.sig;$("u-bgm-tag").textContent=U_PROF.bgm;
  const ucov=pfCovers.user_profile||U_PROF.cover||"";
  $("u-hero-bg").style.backgroundImage=ucov?`linear-gradient(rgba(0,0,0,.2),rgba(0,0,0,.35)),url('${ucov}')`:"";
  $("fav-cnt").textContent=FAVS.length;
  $("w-bal-txt").textContent="₩ "+WALLET.toLocaleString();
  if($("mm-key"))$("mm-key").value=MM_CFG.apiKey||"";if($("mm-vid"))$("mm-vid").value=MM_CFG.voiceId||"";updMMStat();
  const fams=["user_profile:我的主页","suga:★主角","bestie:闺蜜","mom:妈妈","dad:爸爸","brother:哥哥","sister:姐姐","assistant:助理"];
  $("box-fam").innerHTML=fams.map(s=>{
    const [k,lbl]=s.split(":");
    if(k==="user_profile")return`<div class="am-row"><span class="am-lbl">${lbl}</span><input class="am-inp" id="ai-${k}" value="${AVAS[k]||''}" placeholder="我的头像直链(同步聊天气泡)..."><button class="am-save" onclick="saveRole('${k}',0)">保存</button></div>`;
    return`<div class="am-row"><span class="am-lbl">${lbl}</span><input class="am-inp" style="flex:.55" id="rr-${k}" value="${REG[k].realName}" placeholder="本名"><input class="am-inp" style="flex:.55" id="rn-${k}" value="${REG[k].name}" placeholder="备注(空则显本名)"><input class="am-inp" id="ai-${k}" value="${AVAS[k]||''}" placeholder="头像直链..."><button class="am-save" onclick="saveRole('${k}',0)">保存</button></div>`;
  }).join("");
  $("box-cust").innerHTML=["custom_1","custom_2","custom_3"].map(k=>`<div class="am-row"><input class="am-inp" style="flex:.45" id="rr-${k}" value="${REG[k].realName.includes('空槽')?'':REG[k].realName}" placeholder="本名"><input class="am-inp" style="flex:.45" id="rn-${k}" value="${REG[k].name}" placeholder="备注"><input class="am-inp" style="flex:.35" id="cr-${k}" value="${REG[k].relation.includes('自定义')?'':REG[k].relation}" placeholder="关系"><input class="am-inp" id="ai-${k}" value="${AVAS[k]||''}" placeholder="直链..."><button class="am-save" onclick="saveRole('${k}',1)">入驻</button></div>`).join("");
  $("box-bts").innerHTML=["rm","jin","jhope","jimin","v","jk"].map(k=>{const [shortNm]=REG[k].origName.split(" ");return`<div class="am-row"><span class="am-lbl">${shortNm}</span><input class="am-inp" style="flex:.55" id="rr-${k}" value="${REG[k].realName}" placeholder="本名"><input class="am-inp" style="flex:.55" id="rn-${k}" value="${REG[k].name}" placeholder="备注(选填)"><input class="am-inp" id="ai-${k}" value="${AVAS[k]||''}" placeholder="头像直链..."><button class="am-save" onclick="saveRole('${k}',0)">保存</button></div>`}).join("");
};
window.saveRole=function(k,isC){
  const u=$("ai-"+k).value.trim();AVAS[k]=u;userAvas[k]=u;
  if(k==="user_profile"){window.addLog(`【我的头像更新】直链设为：${u||'默认空白头像'}`);window.showToast("✅ 我的头像已保存并同步气泡");window.openRoom(curR)}
  else{
    const r=REG[k],rInp=$("rr-"+k),nInp=$("rn-"+k);
    if(rInp&&rInp.value.trim()){r.realName=rInp.value.trim();customRealNames[k]=r.realName}
    if(nInp){r.name=nInp.value.trim();customNames[k]=r.name}
    if(isC)r.relation=$("cr-"+k).value.trim()||"好友";
    if(isC||k==="suga"){r.unlocked=true;manualUnlocks[k]=true;curR=k}
    window.addLog(`【角色配置更新】槽位[${k}]本名设为「${r.realName}」，专属备注设为「${r.name||'无'}」(${r.relation})，头像直链设为：${u||'默认空白头像'}（请下一轮HTML在roles.${k}中同步保留realName、name与ava）`);
    window.showToast(`✅ 已保存「${dispName(r)}」并记入回执`);
  }
  saveS();window.refreshHome();window.renderAll();if(k==="suga"||isC)window.openRoom(curR);
};
window.sendGift=function(nm,pr){
  if(WALLET<pr)return window.showToast("⚠️ 钱包余额不足，先点上方充值吧！");
  WALLET-=pr;window.refreshHome();const r=REG[curR],m={type:"my",text:`🎁 [선물하기] 赠送了《${nm}》(₩${pr.toLocaleString()})`,time:"방금"};
  r.msgs.push(m);window.addLog(`【赠送礼物】花费 ₩${pr.toLocaleString()} 在「${dispName(r)}」会话中送出礼物《${nm}》`);window.openRoom(curR);
};
window.toggleRoleGate=function(id){
  REG[id].unlocked=!REG[id].unlocked;manualUnlocks[id]=REG[id].unlocked;
  if(REG[id].unlocked)window.addLog(`【手动开启会话】开启了与「${dispName(REG[id])}」的聊天窗`);
  saveS();window.renderAll();
};
window.renderAll=function(){
  $("gate-grid").innerHTML=Object.values(REG).filter(c=>c.isPreset).map(c=>`<span class="gate-chip ${c.unlocked?'unlocked':''}" onclick="toggleRoleGate('${c.id}')">${c.unlocked?'✓ ':'+ '}${dispName(c)}</span>`).join("");
  const ul=Object.values(REG).filter(c=>c.unlocked);let tot=0;
  $("chats-box").innerHTML=ul.map(c=>{
    tot+=(c.unread||0);const l=[...c.msgs].pop()||{};
    let pv=(l.kr||l.text||"暂无新消息").replace(/<[^>]+>/g,"");
    if(l.type==="st"||l.type==="my_st")pv=`[이모티콘: ${getSt(l.stickerId).name}]`;
    else if(l.type==="pay")pv=`[송금: ${l.amt}]`;
    else if(l.type==="music"||l.type==="my_music")pv=`[🎵 ${l.name}]`;
    else if(l.type==="voice"||l.type==="my_voice")pv=`[음성메시지 ${l.dur}]`;
    if(c.group&&(l.name||l.from)){const sn=l.name||(REG[l.from]&&dispName(REG[l.from]))||"";if(sn)pv=sn.split(" ")[0]+": "+pv}
    return`<div class="c-item" onclick="openRoom('${c.id}')"><div style="display:flex;align-items:center;gap:10px"><div class="k-ava" onclick="event.stopPropagation();openProfile('${c.id}')">${avaHtml(c.avaKey,c.group)}</div><div><div class="fn-txt">${dispName(c)}${c.group&&c.members?` <span style="color:var(--lmeta);font-size:11px">(${c.members})</span>`:""} <span class="rel-tag">${c.relation}</span></div><div class="fs-txt">${pv}</div></div></div><div style="text-align:right"><div style="font-size:9px;color:var(--lmeta)">${c.time}</div>${c.unread?`<span class="u-badge">${c.unread}</span>`:`<span style="font-size:8.5px;color:var(--lmeta)">${c.msgs.length?'✓✓ 읽음':''}</span>`}</div></div>`;
  }).join("");
  $("u-tot").textContent=tot||"✓";
  $("top-chips").innerHTML=ul.map(c=>`<div class="st-pill ${c.id===curR?'on':''}" onclick="openRoom('${c.id}')"><div class="st-ring" onclick="event.stopPropagation();openStory('${c.id}')">${avaHtml(c.avaKey,c.group)}</div><span>${dispName(c)}</span></div>`).join("");
  const fds=ul.filter(c=>c.feed);
  $("feed-box").innerHTML=fds.length?fds.map(c=>{const f=c.feed;return`<div class="card-box"><div style="display:flex;align-items:center;gap:8px;margin-bottom:6px"><div class="k-ava sm" onclick="openProfile('${c.id}')">${avaHtml(c.avaKey,false)}</div><div><div class="fn-txt" style="cursor:pointer" onclick="openProfile('${c.id}')">${dispName(c)}</div><div style="font-size:9px;color:var(--lmeta)">${f.time}</div></div></div><div style="padding:8px 10px;background:var(--inp);border-radius:8px;border-left:3px solid var(--acc);font-size:11.5px">${f.kr}<div style="font-size:9.5px;color:var(--ps);margin-top:3px">${f.cn||""}</div></div><div style="margin-top:7px"><button class="kh-btn ${f.liked?'yel':''}" onclick="likeFeed('${c.id}')">${f.liked?'♥ 已赞':'♡ 点赞'} (${f.likes})</button></div></div>`}).join(""):`<div class="card-box" style="text-align:center;color:var(--lmeta);font-size:11px">暂无最新朋友圈动态</div>`;
};
window.likeFeed=function(id){const f=REG[id].feed;if(!f)return;f.liked=!f.liked;f.likes+=f.liked?1:-1;if(f.liked)window.addLog(`【朋友圈点赞】给「${dispName(REG[id])}」动态点了赞`);window.renderAll()};

function qHtml(q){
  if(!q)return"";
  if(typeof q==="string")return`<div class="q-in">↪ ${q}</div>`;
  return`<div class="q-in"><b>↪ ${q.sender||""}</b><span>${q.text||""}</span></div>`;
}
function musicHtml(m,uid,isMy){
  return`<div class="music-c ${isMy?'my':''}" onclick="playMusicCard('${uid}')"><div class="mc-top"><div class="mc-cov">${m.cover?`<img src="${m.cover}">`:'🎵'}</div><div style="flex:1;min-width:0"><div style="font-size:11.5px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${m.name||"未命名曲目"}</div><div style="font-size:9.5px;opacity:.7;margin-top:1px">${m.artist||""}</div></div><div class="mc-play" id="mp-${uid}">▶</div></div>${m.lyric?`<div class="mc-lyr">${m.lyric}</div>`:""}<div class="mc-bar"><div class="mc-fill" id="mf-${uid}"></div></div><div class="mc-ft"><span>🍈 Kakao Music</span><span>${m.dur||"03:30"}</span></div></div>`;
}

window.openRoom=function(id){
  if(!REG[id])id="suga";curR=id;const rm=REG[id];rm.unread=0;
  $("r-title").textContent=dispName(rm);
  $("r-cnt-tag").textContent=(rm.group&&rm.members)?`(${rm.members})`:"";
  $("g-tgt").textContent=dispName(rm);
  const gn=$("grp-notice");
  if(rm.group&&rm.notice){gn.style.display="block";gn.textContent="📢 群公告："+rm.notice}else gn.style.display="none";
  const sb=$("stream-box");sb.innerHTML="";
  if(!rm.msgs.length)sb.innerHTML=`<div class="d-line"><span>暂无聊天消息 · 可在下方输入框主动发消息</span></div>`;
  const uAva=userAvaHtml();
  rm.msgs.forEach((m,i)=>{
    const uid=`${id}_${i}`;
    if(m.type==="date")sb.innerHTML+=`<div class="d-line"><span>${m.text}</span></div>`;
    else if(m.type==="sys")sb.innerHTML+=`<div class="sys-ban"><span>${m.text}</span></div>`;
    else if(m.type==="my")sb.innerHTML+=`<div class="m-row"><div class="m-meta r"><div class="mini-ops"><span class="q-btn" onclick="addFav(${i})">☆</span><span class="q-btn" onclick="pickQuote(${i})">↩</span></div><span class="rcpt-txt">읽음</span><span class="tm-txt">${m.time||"방금"}</span></div><div class="b-my" onclick="pickQuote(${i})">${qHtml(m.quote)}${m.text}</div><div class="k-ava sm" onclick="openProfile('user_profile')">${uAva}</div></div>`;
    else if(m.type==="my_music")sb.innerHTML+=`<div class="m-row"><div class="m-meta r"><div class="mini-ops"><span class="q-btn" onclick="addFav(${i})">☆</span><span class="q-btn" onclick="pickQuote(${i})">↩</span></div><span class="rcpt-txt">읽음</span><span class="tm-txt">${m.time||"방금"}</span></div>${musicHtml(m,uid,1)}<div class="k-ava sm" onclick="openProfile('user_profile')">${uAva}</div></div>`;
    else if(m.type==="my_voice")sb.innerHTML+=`<div class="m-row"><div class="m-meta r"><div class="mini-ops"><span class="q-btn" onclick="addFav(${i})">☆</span><span class="q-btn" onclick="pickQuote(${i})">↩</span></div><span class="rcpt-txt">읽음</span><span class="tm-txt">방금</span></div><div class="voice-bubble my" onclick="this.classList.toggle('playing')"><div class="vb-top"><div class="vb-play">▶</div><div class="vb-waves"><i style="height:6px"></i><i style="height:13px"></i><i style="height:8px"></i><i style="height:12px"></i></div><b>${m.dur}</b></div><div class="vb-stt">▸ 语音：「${m.stt}」</div></div><div class="k-ava sm" onclick="openProfile('user_profile')">${uAva}</div></div>`;
    else if(m.type==="my_st"){const s=getSt(m.stickerId);sb.innerHTML+=`<div class="m-row"><div class="m-meta r"><span class="rcpt-txt">읽음</span><span class="tm-txt">${m.time||"방금"}</span></div><div class="emo-b"><div class="emo-box"><img src="${s.url}"></div><div class="emo-cap">#${String(s.id).padStart(2,"0")} ${s.name}</div></div><div class="k-ava sm" onclick="openProfile('user_profile')">${uAva}</div></div>`}
    else{
      const fk=m.from&&REG[m.from]?m.from:null,pk=fk||id;
      const sName=m.name||(fk?dispName(REG[fk]):dispName(rm));
      const sRel=m.rel||(fk?REG[fk].relation:(rm.group?"":rm.relation));
      const sAva=m.ava?`<img src="${m.ava}">`:(fk?avaHtml(fk,false):(m.name&&rm.group?BLANK_SVG:avaHtml(rm.avaKey,false)));
      let bd="";
      const drf=m.drf?`<div class="drf-box">⌫ 删改草稿：${m.drf}</div>`:"";
      const atH=m.at?`<span class="at-tag">@提及你</span>`:"";
      if(m.type==="peer")bd=`<div class="b-peer" onclick="pickQuote(${i})">${drf}${qHtml(m.quote)}${atH}${m.kr||m.text||""}${m.cn?`<span class="b-trans">${m.cn}</span>`:""}</div>`;
      else if(m.type==="music")bd=musicHtml(m,uid,0);
      else if(m.type==="live")bd=`<div class="live-box">${m.text}</div>`;
      else if(m.type==="st"){const s=getSt(m.stickerId);bd=`<div class="emo-b"><div class="emo-box"><img src="${s.url}"></div><div class="emo-cap">#${String(s.id).padStart(2,"0")} ${s.name}</div></div>`}
      else if(m.type==="voice"){
        bd=NO_TTS?`<div class="voice-bubble peer" onclick="this.classList.toggle('playing')"><div class="vb-top"><div class="vb-play">▶</div><div class="vb-waves"><i style="height:7px"></i><i style="height:13px"></i><i style="height:9px"></i><i style="height:14px"></i><i style="height:8px"></i></div><b style="font-size:11px">${m.dur}</b></div><div class="vb-stt">▸ 语音转文字：「${m.stt}」</div></div>`
        :`<div class="voice-bubble peer" onclick="playMMVoice(this)" data-emo="${m.emo||'calm'}" data-speed="${m.spd||'0.87'}" data-tts="${m.tts||''}"><div class="vb-top"><div class="vb-play">▶</div><div class="vb-waves"><i style="height:7px"></i><i style="height:13px"></i><i style="height:9px"></i><i style="height:14px"></i><i style="height:8px"></i></div><b style="font-size:11px">${m.dur} (点听真声)</b></div><div class="vb-stt">▸ 语音转文字：「${m.stt}」</div></div>`;
      }
      else if(m.type==="pay")bd=`<div class="pay-c"><div class="pc-hd"><span>💬 pay 송금</span><span>${m.claimed?'✓ 수령완료':'송금봉투'}</span></div><div class="pc-bd"><b style="font-size:13.5px">${m.amt}</b><div>${m.kr||""}</div><div style="color:var(--ps)">${m.cn||""}</div><div class="pc-btn" onclick="claimPay('${id}',${i})">${m.claimed?'✓✓ 已存入我的钱包':'송금 받기 (点击收款)'}</div></div></div>`;
      sb.innerHTML+=`<div class="p-row"><div class="k-ava sm" onclick="openProfile('${pk}')">${sAva}</div><div class="p-col"><div class="p-name" onclick="openProfile('${pk}')"><span>${sName}</span>${sRel?`<span class="rel-tag">${sRel}</span>`:""}</div><div class="b-line">${bd}<div class="m-meta"><div class="mini-ops"><span class="q-btn" onclick="pickQuote(${i})">↩</span><span class="q-btn" onclick="addFav(${i})">☆</span></div><span class="rcpt-txt">${rm.group?'':'읽음'}</span><span class="tm-txt">${m.time||""}</span></div></div></div></div>`;
    }
  });
  window.renderAll();window.switchView("view-room",2);sb.scrollTop=sb.scrollHeight;
};
window.claimPay=function(id,i){const rm=REG[id],m=rm.msgs[i];if(m.claimed)return;m.claimed=true;WALLET+=(m.raw||150000);window.refreshHome();window.addLog(`【收款回执】领取了「${dispName(rm)}」会话中的转账 ${m.amt}`);window.openRoom(id);window.showToast(`💰 已收款 ${m.amt}`)};
window.toggleVPanel=function(){$("st-studio").classList.remove("open");$("v-panel").classList.toggle("open")};
window.sendVoice=function(){
  const txt=$("v-txt").value.trim();if(!txt)return;
  const dur="0:"+String(Math.min(59,Math.max(1,+$("v-sec").value||4))).padStart(2,"0"),rm=REG[curR];
  rm.msgs.push({type:"my_voice",dur,stt:txt,time:"방금"});$("v-txt").value="";window.toggleVPanel();
  window.addLog(`【发送语音条】我在「${dispName(rm)}」发送 ${dur} 语音：“${txt}”`);window.openRoom(curR);window.showToast("🎤 已发出并记入回执");
};
window.startCall=function(md){
  cMode=md;cSec=1;const rm=REG[curR];
  $("cm-name").textContent=dispName(rm);$("cm-ava").innerHTML=avaHtml(rm.avaKey,rm.group);
  $("cm-pip").style.display=(md==="video")?"flex":"none";
  $("cm-badge").textContent=(md==="video")?"📹 FACETALK ∣ 视频通话中":"📞 VOICETALK ∣ 语音通话中";
  $("call-modal").classList.add("open");
  clearInterval(cInt);cInt=setInterval(()=>{cSec++;$("cm-time").textContent=String(Math.floor(cSec/60)).padStart(2,"0")+":"+String(cSec%60).padStart(2,"0")},1000);
};
window.switchCallMode=function(){cMode=(cMode==="video")?"voice":"video";$("cm-pip").style.display=(cMode==="video")?"flex":"none";$("cm-badge").textContent=(cMode==="video")?"📹 FACETALK ∣ 视频通话中":"📞 VOICETALK ∣ 语音通话中"};
window.sayCall=function(){const inp=$("cm-inp");if(!inp.value.trim())return;window.addLog(`【通话对话】我对「${dispName(REG[curR])}」说：“${inp.value.trim()}”`);inp.value="";window.showToast("✅ 已记录通话回应")};
window.endCall=function(){clearInterval(cInt);window.stopMMVoice();const d=$("cm-time").textContent,rm=REG[curR];$("call-modal").classList.remove("open");window.addLog(`【通话结束】与「${dispName(rm)}」通话时长 ${d}`);window.openRoom(curR)};
window.openStory=function(id){const k=(id&&REG[id])?id:curR;stTgt=k;$("sm-tit").textContent=`🟢 ${dispName(REG[k])} · 24h 快拍`;$("sm-body").textContent=REG[k].story24h;$("st-modal").classList.add("open")};
window.repStory=function(){const inp=$("sm-inp");if(!inp.value.trim())return;const rm=REG[stTgt];rm.msgs.push({type:"my",text:`[回复快拍]：${inp.value.trim()}`,time:"방금"});window.addLog(`【回复快拍】我回复「${dispName(rm)}」：“${inp.value.trim()}”`);inp.value="";$("st-modal").classList.remove("open");window.openRoom(stTgt);window.showToast("✅ 已回复快拍并记入回执")};
function renderSt(cat){
  curCat=cat;const list=cat==="all"?STICKERS:STICKERS.filter(s=>s.cat===cat);
  $("ss-grid").innerHTML=list.map(s=>`<div class="ss-card ${selSt&&selSt.id===s.id?'selected':''}" onclick="pickSt(${s.id})"><div class="ss-iw"><img src="${s.url}" loading="lazy"><span class="ss-id">#${String(s.id).padStart(2,"0")}</span></div><div style="font-size:8.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:100%;text-align:center">${s.name}</div></div>`).join("");
}
window.pickSt=function(id){selSt=getSt(id);const im=$("sp-img");im.src=selSt.url;im.style.display="block";$("sp-tit").textContent=`已选 #${String(id).padStart(2,"0")}：${selSt.name}`;$("sp-btn").classList.add("ready");renderSt(curCat)};
window.filtSt=function(cat,el){document.querySelectorAll(".ss-tab").forEach(x=>x.classList.remove("on"));el.classList.add("on");renderSt(cat)};
window.toggleSt=function(){$("v-panel").classList.remove("open");const p=$("st-studio");p.classList.toggle("open");if(p.classList.contains("open"))renderSt(curCat)};
window.confirmSt=function(){if(!selSt)return;const rm=REG[curR];rm.msgs.push({type:"my_st",stickerId:selSt.id,time:"방금"});window.toggleSt();window.addLog(`【发送表情包】我在「${dispName(rm)}」发送了表情包（stickerId:${selSt.id}，［${selSt.name}］）`);window.openRoom(curR);window.showToast("🐾 表情已发出并记入回执")};
window.sendMsg=function(){
  const inp=$("k-inp");if(!inp.value.trim())return;
  const rm=REG[curR],tx=inp.value.trim();
  const mObj={type:"my",text:tx,time:"방금"};
  if(quoteObj){mObj.quote=Object.assign({},quoteObj);window.addLog(`【引用回复】我在「${dispName(rm)}」引用了「${quoteObj.sender}：${quoteObj.text}」并回复：“${tx}”`);cancelQuote()}
  else window.addLog(`【发送消息】我在「${dispName(rm)}」发送：“${tx}”`);
  rm.msgs.push(mObj);inp.value="";window.openRoom(curR);
};
window.switchView=function(v,idx){document.querySelectorAll(".k-page").forEach(p=>p.classList.remove("show"));$(v).classList.add("show");document.querySelectorAll(".k-tab").forEach((t,i)=>t.classList.toggle("on",i===idx));if(v==="view-home")window.refreshHome();else window.renderAll()};

const mmCache=new Map();let mmAudio=null,mmActEl=null;
function mmHex2Url(h){const c=h.trim(),l=c.length/2,b=new Uint8Array(l);for(let i=0;i<l;i++)b[i]=parseInt(c.substr(i*2,2),16);return URL.createObjectURL(new Blob([b],{type:"audio/mpeg"}))}
async function fetchMM(txt,emo="calm",spd=0.87){
  const k=`${MM_CFG.voiceId}_${emo}_${spd}_${txt}`;if(mmCache.has(k))return mmCache.get(k);
  for(const ep of["https://api.minimaxi.com/v1/t2a_v2","https://api.minimax.chat/v1/t2a_v2"]){
    try{
      const r=await fetch(ep,{method:"POST",headers:{"Content-Type":"application/json","Authorization":"Bearer "+MM_CFG.apiKey},body:JSON.stringify({model:MM_CFG.model,text:txt,stream:false,voice_setting:{voice_id:MM_CFG.voiceId,speed:parseFloat(spd)||0.87,vol:1.0,pitch:0,emotion:emo},audio_setting:{sample_rate:32000,bitrate:128000,format:"mp3",channel:1}})});
      const d=await r.json();
      if(d&&d.data&&d.data.audio){const a=d.data.audio,u=a.startsWith("http")?a:(/^[\da-f]+$/i.test(a.slice(0,80))?mmHex2Url(a):"data:audio/mp3;base64,"+a);mmCache.set(k,u);return u}
    }catch(e){}
  }
  throw new Error("TTS Error");
}
window.stopMMVoice=function(){
  if(mmAudio){try{mmAudio.pause();mmAudio.currentTime=0}catch(e){}mmAudio=null}
  if(mmActEl){mmActEl.classList.remove("playing");const dot=mmActEl.querySelector(".vb-play,.play-dot");if(dot&&dot.dataset.o)dot.textContent=dot.dataset.o;mmActEl.style.opacity="1";mmActEl=null}
};
window.playMMVoice=async function(el){
  if(!el||NO_TTS){if(el)el.classList.toggle("playing");return}
  if(!MM_CFG.apiKey||!MM_CFG.voiceId){el.classList.toggle("playing");window.showToast("💡 尚未配语音Key：请点左下角「마이홈」粘贴或发给AI自动代填");return}
  const txt=el.getAttribute("data-tts");if(!txt)return;
  if(mmActEl===el&&mmAudio&&!mmAudio.paused){window.stopMMVoice();return}
  window.stopMMVoice();mmActEl=el;
  const dot=el.querySelector(".vb-play,.play-dot");if(dot){if(!dot.dataset.o)dot.dataset.o=dot.textContent;dot.textContent="•••"}else el.style.opacity="0.75";
  try{
    const u=await fetchMM(txt,el.getAttribute("data-emo")||"calm",el.getAttribute("data-speed")||"0.87");
    if(mmActEl!==el)return;if(dot)dot.textContent="❚❚";el.classList.add("playing");el.style.opacity="1";
    mmAudio=new Audio(u);mmAudio.playbackRate=1.0;mmAudio.onended=window.stopMMVoice;await mmAudio.play();
  }catch(e){window.stopMMVoice();window.showToast("⚠️ 语音请求失败，请检查 Key 或网络")}
};

window.setTheme(curTheme);window.refreshHome();updBar();window.openRoom(curR);
})();
