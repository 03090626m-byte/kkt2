(function(){
const D=window.KKT_DATA||{},NO_TTS=!!D.noVoice;
const CSS=`*{box-sizing:border-box;-webkit-font-smoothing:antialiased;margin:0;padding:0;-webkit-tap-highlight-color:transparent;transition:background-color .2s,color .2s,border-color .2s}
:root{--bg:#FFF;--sub:#F3F4F6;--room:#ABC1D1;--rtop:rgba(171,193,209,.96);--top:rgba(255,255,255,.98);--pb:#FFF;--pt:#191919;--ps:#5A6570;--mb:#FEE500;--mt:#191919;--acc:#FEE500;--acct:#191919;--un:#FFEC42;--meta:#4A5A6A;--lmeta:#8E8E93;--card:#FFF;--line:rgba(0,0,0,.07);--bot:#FFF;--inp:#F2F2F7;--trbg:rgba(255,255,255,.56);--qt:rgba(0,0,0,.07)}
body.theme-dark{--bg:#1B1B1D;--sub:#121214;--room:#161618;--rtop:rgba(22,22,24,.96);--top:rgba(27,27,29,.98);--pb:#2C2C2E;--pt:#F2F2F7;--ps:#A0A0A5;--mb:#FEE500;--mt:#191919;--acc:#FEE500;--acct:#191919;--un:#FEE500;--meta:#8E8E93;--lmeta:#8E8E93;--card:#242427;--line:rgba(255,255,255,.08);--bot:#1B1B1D;--inp:#2C2C2E;--trbg:rgba(255,255,255,.08);--qt:rgba(255,255,255,.09)}
body.theme-violet{--bg:#181420;--sub:#120F18;--room:#1D1828;--rtop:rgba(29,24,40,.96);--top:rgba(24,20,32,.98);--pb:#2B243A;--pt:#F5F2FA;--ps:#B0A4C4;--mb:#7E6B9E;--mt:#FFF;--acc:#8A76AD;--acct:#FFF;--un:#D8CEE8;--meta:#9B8EB2;--lmeta:#8E82A6;--card:#231D30;--line:rgba(216,206,232,.1);--bot:#181420;--inp:#292238;--trbg:rgba(216,206,232,.09);--qt:rgba(216,206,232,.12)}
html,body{width:100%;height:100vh;background:var(--bg);color:var(--pt);font-family:-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","PingFang SC",sans-serif;display:flex;flex-direction:column;overflow:hidden}
body.clean-shot .k-bottom-dock,body.clean-shot .k-input-bar,body.clean-shot .story-strip,body.clean-shot .sticker-studio,body.clean-shot .voice-rec-panel,body.clean-shot .qt-bar{display:none!important}
.k-toast{position:fixed;top:34px;left:50%;transform:translateX(-50%);z-index:295;background:rgba(24,20,32,.95);color:#FEE500;padding:7px 13px;border-radius:16px;font-size:10.5px;font-weight:800;box-shadow:0 4px 14px rgba(0,0,0,.3);border:1px solid rgba(254,229,0,.45);max-width:90%;text-align:center;opacity:0;pointer-events:none;transition:opacity .2s}.k-toast.show{opacity:1}
.dual-env{width:100%;max-width:480px;margin:0 auto;padding:5px 10px;background:#231F20;color:#FEE500;display:flex;justify-content:space-between;align-items:center;font-size:10px;font-weight:800;flex-shrink:0;gap:4px;white-space:nowrap;overflow-x:auto}
body.theme-violet .dual-env{background:#14101C;color:#EAE3F5;border-bottom:.5px solid rgba(216,206,232,.15)}
.k-page{flex:1;display:none;flex-direction:column;overflow:hidden;width:100%;max-width:480px;margin:0 auto;background:var(--bg)}.k-page.show{display:flex}
.k-header{padding:7px 14px;display:flex;justify-content:space-between;align-items:center;background:var(--top);border-bottom:.5px solid var(--line);flex-shrink:0}.kh-title{font-size:15.5px;font-weight:800}
.theme-pill{display:inline-flex;align-items:center;gap:3px;padding:4px 8px;border-radius:14px;font-size:10px;font-weight:800;cursor:pointer;border:1px solid rgba(0,0,0,.1);background:linear-gradient(135deg,#FEE500,#FFD000);color:#191919}
body.theme-dark .theme-pill{background:linear-gradient(135deg,#333,#1A1A1C);color:#FEE500;border-color:rgba(254,229,0,.45)}
body.theme-violet .theme-pill{background:linear-gradient(135deg,#7E6B9E,#4A3B69);color:#FFF;border-color:rgba(216,206,232,.4)}
.theme-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:7px}
.th-card{padding:7px 6px;border-radius:10px;font-size:10px;font-weight:800;text-align:center;cursor:pointer;border:1.5px solid var(--line);background:var(--inp);color:var(--pt)}.th-card.active{border-color:var(--acc);box-shadow:0 0 0 1px var(--acc)}
.kh-btn{padding:4px 8px;border-radius:7px;background:var(--inp);border:.5px solid var(--line);color:var(--pt);cursor:pointer;font-weight:700;font-size:10px}.kh-btn.yel{background:var(--acc);color:var(--acct);border:none}
.k-list{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:8px 14px 20px;background:var(--sub)}
.hero{background:var(--card);border-radius:14px;overflow:hidden;border:.5px solid var(--line);margin-bottom:10px}
.h-bg{height:48px;background:linear-gradient(135deg,#FEE500,#F5B800);display:flex;justify-content:flex-end;align-items:flex-start;padding:6px 10px}
body.theme-violet .h-bg{background:linear-gradient(135deg,#7E6B9E,#3A2E4D)}
.h-bgm{background:rgba(25,25,25,.8);color:#FEE500;font-size:9px;font-weight:700;padding:2.5px 8px;border-radius:10px}
.h-bd{padding:0 12px 11px;display:flex;align-items:flex-end;justify-content:space-between;margin-top:-20px}
.k-ava{width:40px;height:40px;border-radius:15px;overflow:hidden;flex-shrink:0;background:#CED8E2;border:1px solid rgba(0,0,0,.06);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:11px;color:#3A1D1D;cursor:pointer}
.k-ava.xl{width:52px;height:52px;border-radius:19px;border:2px solid var(--card)}.k-ava.sm{width:35px;height:35px;border-radius:13px;font-size:10px}
.k-ava img,.k-ava svg{width:100%;height:100%;object-fit:cover;display:block}
.wallet{background:var(--acc);color:var(--acct);border-radius:14px;padding:10px 13px;margin-bottom:10px}.w-bal{font-size:18px;font-weight:900;margin:3px 0 6px}
.w-btn{flex:1;background:rgba(20,18,24,.88);color:#FFF;border:none;border-radius:7px;padding:5.5px 0;font-size:10px;font-weight:800;cursor:pointer}
.card-box{background:var(--card);border-radius:14px;padding:10px 12px;border:.5px solid var(--line);margin-bottom:10px}
.gs-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:6px;margin-top:6px}.gs-it{background:var(--inp);border-radius:9px;padding:7px 9px;display:flex;flex-direction:column;gap:4px;border:.5px solid var(--line)}
.gs-buy{background:var(--acc);color:var(--acct);border:none;border-radius:5px;padding:4px 0;font-size:9.5px;font-weight:800;cursor:pointer}
.am-sec{font-size:10px;font-weight:800;background:rgba(138,118,173,.2);padding:2.5px 8px;border-radius:6px;margin:8px 0 4px;display:inline-block}
.am-row{display:flex;align-items:center;gap:4px;margin-top:5px}.am-lbl{width:46px;font-size:9.5px;font-weight:700;flex-shrink:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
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
.edit-nick-tag{display:inline-flex;align-items:center;font-size:9px;font-weight:700;padding:1.5px 5px;border-radius:7px;background:rgba(255,255,255,.65);color:#191919;margin-left:3px;cursor:pointer;vertical-align:middle}
body.theme-dark .edit-nick-tag,body.theme-violet .edit-nick-tag{background:rgba(255,255,255,.14);color:var(--pt)}
.grp-notice{margin:5px 10px 0;padding:6px 10px;background:var(--card);color:var(--pt);border-radius:9px;font-size:10px;font-weight:700;border-left:3px solid var(--acc);display:none}
.at-tag{display:inline-block;background:var(--acc);color:var(--acct);font-size:9.5px;font-weight:800;padding:0 5px;border-radius:5px;margin-right:4px}
.ic-btn{width:24px;height:24px;border-radius:50%;background:rgba(255,255,255,.84);border:.5px solid rgba(0,0,0,.08);display:inline-flex;align-items:center;justify-content:center;font-size:11px;cursor:pointer}
body.theme-dark .ic-btn,body.theme-violet .ic-btn{background:var(--card);color:var(--pt)}
.shot-b{background:rgba(255,255,255,.84);color:#191919;border:.5px solid rgba(0,0,0,.1);border-radius:7px;padding:3px 5.5px;font-size:9px;font-weight:800;cursor:pointer}
body.theme-dark .shot-b,body.theme-violet .shot-b{background:var(--card);color:var(--pt)}
body.clean-shot .shot-b.cs{background:#FF3B30;color:#FFF}
.story-strip{display:flex;gap:7px;padding:5px 10px;overflow-x:auto;background:rgba(0,0,0,.06);flex-shrink:0}
.st-pill{display:flex;align-items:center;gap:5px;padding:2.5px 8px 2.5px 3px;border-radius:14px;background:rgba(255,255,255,.8);color:#191919;font-size:9.5px;font-weight:700;cursor:pointer;white-space:nowrap}
body.theme-dark .st-pill,body.theme-violet .st-pill{background:var(--card);color:var(--pt)}.st-pill.on{background:var(--acc);color:var(--acct)}
.st-ring{width:20px;height:20px;border-radius:50%;border:2px solid #1ED760;overflow:hidden;display:flex;align-items:center;justify-content:center;background:#CED8E2}.st-ring img,.st-ring svg{width:100%;height:100%;object-fit:cover}
.msg-stream{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:10px 11px 16px;display:flex;flex-direction:column;gap:8px}
.d-line{text-align:center;margin:2px 0}.d-line span{background:rgba(0,0,0,.18);color:#FFF;font-size:9.5px;padding:2.5px 10px;border-radius:10px;display:inline-block}
.sys-ban{text-align:center;margin:1px 0}.sys-ban span{background:rgba(255,255,255,.9);color:#262322;font-size:9.5px;padding:3px 9px;border-radius:8px;display:inline-block;font-weight:700}
.p-row{display:flex;align-items:flex-start;gap:7px}.p-col{display:flex;flex-direction:column;align-items:flex-start;gap:3px;max-width:78%;position:relative}
.p-name{font-size:10.5px;color:var(--meta);font-weight:700;display:flex;align-items:center;gap:4px;cursor:pointer}.b-line{display:flex;align-items:flex-end;gap:4px}
.b-peer{background:var(--pb);color:var(--pt);font-size:13px;line-height:1.42;padding:7.5px 11px;border-radius:13px;border-top-left-radius:2.5px;box-shadow:0 1px 1.5px rgba(0,0,0,.07);cursor:pointer;word-break:break-word}
.drf-box{font-size:10px;color:var(--ps);border-left:2px solid #7E6B9E;padding-left:6px;margin-bottom:4px;font-style:italic}
.live-box{background:#1B1624;color:#EAE3F5;border-radius:10px;padding:7px 9px;font-size:10.5px;max-width:220px}
.tr-out{padding:3px 8px;border-radius:8px;background:var(--trbg);color:var(--ps);font-size:10.5px;line-height:1.35;border-left:2px solid var(--acc);max-width:100%;word-break:break-word}.tr-out.hide{display:none}
.qt-in{font-size:10.5px;color:var(--ps);background:var(--qt);padding:4px 7px;border-radius:7px;margin-bottom:5px;border-left:2px solid var(--acc);line-height:1.3}
.mus-c{width:208px;background:var(--pb);color:var(--pt);border-radius:13px;padding:9px 10px;box-shadow:0 1px 3px rgba(0,0,0,.08);cursor:pointer}.mus-c.my{background:var(--mb);color:var(--mt)}
.mus-top{display:flex;align-items:center;gap:9px}.mus-disc{width:38px;height:38px;border-radius:50%;background:radial-gradient(circle,#FEE500 20%,#191919 24%,#2C2C2C 60%,#111 100%);flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:10px;color:#FFF}
.mus-c.play .mus-disc{animation:mSpin 3s linear infinite}@keyframes mSpin{to{transform:rotate(360deg)}}
.pop-menu{position:absolute;top:-34px;left:0;z-index:60;background:#242129;color:#FEE500;border-radius:10px;padding:4px 3px;display:flex;align-items:center;gap:2px;box-shadow:0 4px 12px rgba(0,0,0,.3);white-space:nowrap;border:.5px solid rgba(254,229,0,.3)}
.pop-menu.down{top:auto;bottom:-34px}.m-col .pop-menu{left:auto;right:0}
.pop-menu span{padding:2px 8px;font-size:10.5px;font-weight:700;cursor:pointer;border-right:.5px solid rgba(255,255,255,.15)}.pop-menu span:last-child{border-right:none}
.qt-bar{display:none;background:var(--bot);padding:5px 10px 2px;border-top:.5px solid var(--line);flex-shrink:0}.qt-bar.on{display:flex;align-items:center;justify-content:space-between;gap:8px}
.qt-pill{flex:1;background:var(--inp);color:var(--lmeta);font-size:10.5px;padding:4px 8px;border-radius:8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.voice-bubble{min-width:150px;padding:7px 11px;border-radius:13px;cursor:pointer;box-shadow:0 1px 2px rgba(0,0,0,.08)}
.voice-bubble.peer{background:var(--pb);color:var(--pt);border-top-left-radius:2.5px}.voice-bubble.my{background:var(--mb);color:var(--mt);border-top-right-radius:2.5px}
.vb-top{display:flex;align-items:center;gap:8px}.vb-play{width:22px;height:22px;border-radius:50%;background:var(--acc);color:var(--acct);display:flex;align-items:center;justify-content:center;font-size:9px;font-weight:900;flex-shrink:0}
.vb-waves{display:flex;align-items:center;gap:2.5px;height:14px;flex:1}.vb-waves i{display:inline-block;width:2.5px;background:currentColor;opacity:.65;border-radius:2px}
.voice-bubble.playing .vb-waves i:nth-child(odd){animation:vw .35s infinite alternate}.voice-bubble.playing .vb-waves i:nth-child(even){animation:vw .35s infinite alternate-reverse}
@keyframes vw{0%{height:4px}100%{height:14px}}
.m-row{display:flex;align-items:flex-start;justify-content:flex-end;gap:6px}.m-col{display:flex;flex-direction:column;align-items:flex-end;gap:3px;max-width:74%;position:relative}
.b-my{background:var(--mb);color:var(--mt);font-size:13px;line-height:1.42;padding:7.5px 11px;border-radius:13px;border-top-right-radius:2.5px;box-shadow:0 1px 1.5px rgba(0,0,0,.07);cursor:pointer;word-break:break-word}
.m-meta{display:flex;flex-direction:column;line-height:1.1;white-space:nowrap;align-self:flex-end}.m-meta.r{align-items:flex-end}.rcpt-txt{color:var(--un);font-size:8.5px;font-weight:800;text-shadow:0 .5px 1px rgba(0,0,0,.22)}.tm-txt{color:var(--meta);font-size:8px}
.emo-b{display:flex;flex-direction:column;align-items:center;gap:2px;width:76px;flex-shrink:0}.emo-box{width:76px;height:76px;border-radius:11px;overflow:hidden;background:#FFF;padding:3.5px;border:.5px solid rgba(0,0,0,.08);display:flex;align-items:center;justify-content:center}.emo-box img{width:100%;height:100%;object-fit:contain}.emo-cap{font-size:8px;color:var(--meta);text-align:center;width:76px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:600}
.pay-c{width:188px;background:var(--pb);border-radius:12px;overflow:hidden;box-shadow:0 2px 5px rgba(0,0,0,.09)}.pc-hd{background:var(--acc);color:var(--acct);padding:7px 10px;display:flex;justify-content:space-between;font-weight:800;font-size:9.5px}
.pc-bd{padding:8px 10px;font-size:10.5px;color:var(--pt)}.pc-btn{width:100%;background:var(--inp);color:var(--pt);border:.5px solid var(--line);border-radius:6px;padding:5px 0;font-size:10px;font-weight:800;margin-top:6px;text-align:center;cursor:pointer}
.voice-rec-panel{display:none;background:var(--card);border-top:1px solid var(--line);padding:9px 12px;flex-direction:column;gap:6px;flex-shrink:0}.voice-rec-panel.open{display:flex}
.sticker-studio{display:none;flex-direction:column;background:var(--bot);border-top:1px solid var(--line);height:230px;flex-shrink:0}.sticker-studio.open{display:flex}
.ss-prev{padding:5px 10px;background:var(--card);border-bottom:.5px solid var(--line);display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:44px}
.ss-send{background:var(--acc);color:var(--acct);border:none;border-radius:7px;padding:6px 11px;font-size:10.5px;font-weight:800;cursor:pointer;opacity:.4;pointer-events:none}.ss-send.ready{opacity:1;pointer-events:auto}
.ss-tabs{display:flex;gap:5px;padding:5px 10px;border-bottom:.5px solid var(--line);overflow-x:auto;flex-shrink:0}.ss-tab{padding:3px 8px;border-radius:9px;font-size:9.5px;background:var(--inp);color:var(--lmeta);cursor:pointer;white-space:nowrap}.ss-tab.on{background:var(--acc);color:var(--acct);font-weight:800}
.ss-grid{flex:1;overflow-y:auto;padding:6px 10px;display:grid;grid-template-columns:repeat(4,1fr);gap:6px}.ss-card{background:var(--inp);border:1.5px solid transparent;border-radius:9px;padding:4px;display:flex;flex-direction:column;align-items:center;gap:3px;cursor:pointer}.ss-card.selected{border-color:var(--acc)}
.ss-iw{width:50px;height:50px;border-radius:7px;background:#FFF;padding:2px;position:relative;display:flex;align-items:center;justify-content:center}.ss-iw img{width:100%;height:100%;object-fit:contain}.ss-id{position:absolute;top:1px;left:1px;background:rgba(25,25,25,.82);color:#FEE500;font-size:7.5px;font-weight:800;padding:0 3px;border-radius:3px}
.k-input-bar{background:var(--bot);padding:5px 8px 6px;display:flex;align-items:center;gap:5px;border-top:.5px solid var(--line);flex-shrink:0}.k-plus{width:27px;height:27px;border-radius:50%;background:var(--inp);color:var(--pt);border:none;font-size:13px;cursor:pointer;flex-shrink:0}
.k-inp-w{flex:1;background:var(--inp);border-radius:16px;padding:5px 10px;display:flex;align-items:center;gap:5px}.k-inp-w input{flex:1;background:transparent;border:none;color:var(--pt);font-size:12px;outline:none}
.k-send-b{background:var(--acc);color:var(--acct);border:none;border-radius:12px;padding:5.5px 10px;font-size:11px;font-weight:800;cursor:pointer}
.k-bottom-dock{width:100%;max-width:480px;margin:0 auto;background:var(--bot);border-top:.5px solid var(--line);padding:4px 8px 7px;display:flex;align-items:center;justify-content:space-between;flex-shrink:0}
.k-tab{display:inline-flex;flex-direction:column;align-items:center;font-size:8.5px;color:var(--lmeta);cursor:pointer;margin-right:10px}.k-tab.on{color:var(--pt);font-weight:800}
.sb-btn{padding:5px 8px;border-radius:7px;font-size:9.5px;font-weight:800;border:none;cursor:pointer}.sb-btn.fast{background:var(--acc);color:var(--acct)}.sb-btn.edit{background:#262322;color:#FEE500}
.pf-overlay{display:none;position:fixed;inset:0;z-index:200;background:var(--sub);flex-direction:column;width:100%;max-width:480px;margin:0 auto}.pf-overlay.open{display:flex}
.pf-scroll{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;padding-bottom:16px}
.pf-cov{height:165px;background:linear-gradient(155deg,#47412F,#2B2822,#1C1B19);background-size:cover;background-position:center;position:relative;padding:12px 14px;display:flex;flex-direction:column;justify-content:space-between}
.pf-cov-top{display:flex;justify-content:space-between;align-items:center;gap:6px}
.pf-pill{background:rgba(0,0,0,.46);color:#FFF;padding:5px 11px;border-radius:16px;font-size:11px;font-weight:700;backdrop-filter:blur(8px);cursor:pointer;border:.5px solid rgba(255,255,255,.16);display:inline-flex;align-items:center;gap:4px}
.pf-head{text-align:center;padding:0 16px 14px;position:relative}
.pf-ava{width:84px;height:84px;border-radius:30px;margin:-42px auto 9px;border:3.5px solid var(--card);overflow:hidden;background:#CED8E2;box-shadow:0 4px 14px rgba(0,0,0,.15);position:relative;z-index:2}.pf-ava img,.pf-ava svg{width:100%;height:100%;object-fit:cover}
.pf-name{font-size:19px;font-weight:900;color:var(--pt)}.pf-sub{font-size:11.5px;color:var(--lmeta);margin-top:4px}.pf-sig{font-size:13px;font-weight:800;color:var(--pt);margin-top:8px}.pf-sig-cn{font-size:11.5px;color:var(--lmeta);margin-top:3px}
.pf-card{margin:10px 14px;background:var(--card);border-radius:16px;padding:13px 15px;box-shadow:0 1px 4px rgba(0,0,0,.04);border:.5px solid var(--line)}
.pf-ctit{font-size:12px;font-weight:800;color:var(--lmeta);margin-bottom:8px;display:flex;justify-content:space-between;align-items:center}
.pf-row{display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:.5px solid var(--line);font-size:13px}.pf-row:last-child{border-bottom:none;padding-bottom:2px}
.pf-row-l{color:var(--lmeta);font-size:12.5px}.pf-row-r{font-weight:700;color:var(--pt);text-align:right;cursor:pointer}
.pf-lk-btn{display:inline-flex;align-items:center;gap:4px;padding:4px 11px;border-radius:14px;background:var(--inp);border:.5px solid var(--line);font-size:11.5px;font-weight:700;color:var(--pt);margin-top:9px;cursor:pointer}.pf-lk-btn.on{background:var(--acc);color:var(--acct);border-color:transparent}
.pf-dock{padding:10px 14px 16px;background:var(--card);border-top:.5px solid var(--line);display:grid;grid-template-columns:repeat(3,1fr);gap:10px;flex-shrink:0}
.pf-btn{padding:10px 6px;border-radius:13px;border:none;background:var(--inp);color:var(--pt);font-size:12px;font-weight:800;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:4px}.pf-btn.pri{background:var(--acc);color:var(--acct)}
.call-modal{display:none;position:fixed;inset:0;z-index:230;background:linear-gradient(180deg,#232029,#141218);color:#FFF;flex-direction:column;align-items:center;justify-content:space-between;padding:38px 16px 20px;text-align:center;overflow:hidden}.call-modal.open{display:flex}
.cm-vbg{position:absolute;inset:0;background-size:cover;background-position:center;z-index:0;transition:background-image .25s ease}.cm-vbg.blur{filter:blur(14px) brightness(.5);transform:scale(1.08)}
.cm-vgrad{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.4) 0%,transparent 24%,transparent 62%,rgba(0,0,0,.8) 100%);z-index:1;pointer-events:none}
.cm-layer{position:relative;z-index:2;width:100%;max-width:440px}
.cm-pip{width:90px;height:128px;border-radius:14px;background:rgba(20,22,28,.8);border:1.5px solid rgba(254,229,0,.55);overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:10px;cursor:pointer;position:relative;box-shadow:0 6px 18px rgba(0,0,0,.5)}
.cm-pip img{width:100%;height:100%;object-fit:cover;display:block}
.cm-pip-tag{position:absolute;bottom:4px;left:50%;transform:translateX(-50%);background:rgba(0,0,0,.58);color:#FEE500;font-size:8.5px;padding:1px 6px;border-radius:6px;white-space:nowrap;font-weight:700}
.cm-ring-w{position:relative;width:88px;height:88px;margin:16px auto;display:flex;align-items:center;justify-content:center}
.cm-ring{position:absolute;inset:-8px;border-radius:30px;border:2px solid rgba(254,229,0,.72);animation:kRing 1.5s infinite}.cm-ring.r2{animation-delay:.75s}
@keyframes kRing{0%{transform:scale(.95);opacity:.9}100%{transform:scale(1.48);opacity:0}}
.cm-box{width:100%;background:rgba(16,14,22,.58);backdrop-filter:blur(10px);border:.5px solid rgba(254,229,0,.35);border-radius:14px;padding:11px 12px;text-align:left;font-size:12px;line-height:1.45;margin-bottom:14px}
.cm-cir{width:52px;height:52px;border-radius:50%;background:rgba(255,255,255,.16);color:#FFF;border:none;font-size:18px;cursor:pointer;backdrop-filter:blur(8px)}.cm-cir.hang{background:#FF3B30;width:58px;height:58px}
.cm-mini{margin-top:13px;display:flex;justify-content:center;gap:14px;font-size:10px;color:rgba(255,255,255,.55)}.cm-mini span{cursor:pointer}
.modal-mask{display:none;position:fixed;inset:0;z-index:260;background:rgba(0,0,0,.65);backdrop-filter:blur(4px);align-items:center;justify-content:center;padding:16px}.modal-mask.open{display:flex}
.rd-sheet{width:100%;max-width:340px;background:var(--card);border-radius:16px;padding:14px 16px 18px;color:var(--pt);max-height:80vh;overflow-y:auto}
.vid-tab{flex:1;padding:6px;text-align:center;font-size:11px;font-weight:800;border-radius:8px;cursor:pointer;background:var(--inp);color:var(--lmeta)}.vid-tab.on{background:var(--acc);color:var(--acct)}`;

const stEl=document.createElement("style");stEl.textContent=CSS;document.head.appendChild(stEl);
const [envL,envR]=D.env||["［首尔 实时位置 00:00］","［你的实时位置 00:00］"];
const mmCardHtml=NO_TTS?"":`<div class="card-box"><div style="font-size:11.5px;font-weight:800">🎙️ MiniMax 真人语音配置</div><div id="mm-stat" style="font-size:9.5px;color:#1ED760;font-weight:700;margin-top:2px"></div><div class="am-row"><span class="am-lbl">API Key</span><input class="am-inp" id="mm-key" placeholder="粘贴 sk-api-..."></div><div class="am-row"><span class="am-lbl">音色 ID</span><input class="am-inp" id="mm-vid" placeholder="填入 voice_id"><button class="am-save" onclick="KA.saveMM(this)">保存生效</button><button class="am-save" data-emo="calm" data-speed="0.87" data-tts="네, 잘 들려여?" onclick="KA.testMM(this)"><span class="play-dot">🔊试听</span></button></div></div>`;

document.body.insertAdjacentHTML("beforeend",`
<div class="k-toast" id="k-toast"></div>
<div class="dual-env"><span id="env-l">${envL}</span><span id="env-r">${envR}</span></div>
<div class="k-page" id="view-home">
  <div class="k-header"><span class="kh-title">마이홈 ∣ 我的首页 (ARMY)</span><div style="display:flex;gap:5px;align-items:center"><button class="kh-btn" onclick="KA.resetCache()">🔄 重置缓存</button><div class="theme-pill" onclick="KA.cycleTheme()"><span id="th-ic-1">💛 经典黄</span> ▾</div></div></div>
  <div class="k-list">
    <div class="hero"><div class="h-bg"><span class="h-bgm" id="u-bgm-t"></span></div><div class="h-bd"><div style="display:flex;align-items:flex-end;gap:10px"><div class="k-ava xl" id="u-home-ava" onclick="KA.openProfile('me')"></div><div><div class="fn-txt" id="u-nm-t"></div><div class="fs-txt" id="u-st-txt"></div></div></div><button class="kh-btn yel" onclick="KA.openProfile('me')">我的主页</button></div></div>
    <div class="card-box"><div style="font-size:11.5px;font-weight:800">🎨 KKT 界面主题配色切换 (跨轮次记忆)</div><div class="theme-grid"><div class="th-card active" id="tc-0" onclick="KA.setTheme(0)">💛 经典原版黄</div><div class="th-card" id="tc-1" onclick="KA.setTheme(1)">🌙 暗夜流金黑</div><div class="th-card" id="tc-2" onclick="KA.setTheme(2)">🔮 莫兰迪雾紫</div></div></div>
    ${mmCardHtml}
    <div class="card-box"><div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:11.5px">📹 페이스톡 双人视频镜头图库</b><button class="kh-btn yel" onclick="KA.openVidLib('char')">⚙️ 管理图库</button></div><div style="font-size:10px;color:var(--lmeta);margin-top:4px" id="vid-stat"></div></div>
    <div class="card-box"><div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:11.5px">⭐ 즐겨찾기 (永久收藏夹)</b><span style="font-size:10px;color:var(--lmeta)" id="fav-cnt">0 条</span></div><div id="fav-list" style="margin-top:6px"></div></div>
    <div class="wallet"><div style="display:flex;justify-content:space-between;font-size:10.5px;font-weight:800"><span>💬pay 내 지갑 (我的钱包)</span><span>实时余额</span></div><div class="w-bal" id="w-bal-txt">₩ 970,000</div><div style="display:flex;gap:6px"><button class="w-btn" onclick="KA.switchView('view-room',2)">返回聊天室</button><button class="w-btn" onclick="KA.topUp()">+ 零花钱充值</button></div></div>
    <div class="card-box"><div style="display:flex;justify-content:space-between;font-size:11.5px;font-weight:800"><span>🎁 선물하기 (送礼进当前会话)</span><span id="g-tgt" style="font-size:9.5px;color:var(--lmeta)"></span></div><div class="gs-grid">
      <div class="gs-it"><b style="font-size:10.5px">☕ 冰美式双杯券</b><span style="font-size:9.5px;color:var(--lmeta)">₩ 9,800</span><button class="gs-buy" onclick="KA.sendGift('特浓冰美式双杯券',9800)">赠送</button></div>
      <div class="gs-it"><b style="font-size:10.5px">🍊 济州砂糖橘礼盒</b><span style="font-size:9.5px;color:var(--lmeta)">₩ 28,000</span><button class="gs-buy" onclick="KA.sendGift('济州清甜砂糖橘礼盒',28000)">赠送</button></div>
      <div class="gs-it"><b style="font-size:10.5px">🧴 雪松护手霜</b><span style="font-size:9.5px;color:var(--lmeta)">₩ 45,000</span><button class="gs-buy" onclick="KA.sendGift('雪松木质调护手霜',45000)">赠送</button></div>
      <div class="gs-it"><b style="font-size:10.5px">🥩 汉南洞烤肉券</b><span style="font-size:9.5px;color:var(--lmeta)">₩ 68,000</span><button class="gs-buy" onclick="KA.sendGift('汉南洞深夜烤肉礼券',68000)">赠送</button></div>
    </div></div>
    <div class="card-box">
      <div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:11.5px">🖼️ BTS七人动态档案 & 亲友管理 (可自由换图改名)</b><button class="kh-btn yel" onclick="KA.openAddNpc()">＋自由新增NPC</button></div>
      <div style="font-size:9.5px;color:var(--lmeta);margin-top:2px">动态随剧情识别男主！7人预设头像可随时替换，本名与备注完全分开</div>
      <div class="am-sec">💜 BTS 七位成员 (自动匹配当前存档男主 · 均可自由修改)</div><div id="box-bts"></div>
      <div class="am-sec">✦ 我的主页 & 重要亲友槽</div><div id="box-fam"></div>
      <div class="am-sec">✦ 3 个常驻自定义配角槽</div><div id="box-cust"></div>
    </div>
  </div>
</div>
<div class="k-page" id="view-chats">
  <div class="k-header"><span class="kh-title">채팅 ∣ 消息与群聊</span><div style="display:flex;gap:6px;align-items:center"><span class="kh-btn yel" onclick="document.getElementById('gate-p').classList.toggle('open')">➕ 手动开关</span><div class="theme-pill" onclick="KA.cycleTheme()"><span id="th-ic-2">💛 经典</span></div></div></div>
  <div class="k-list"><div class="gate-p" id="gate-p"><div style="font-weight:800;margin-bottom:4px">🔒 默认仅显示已发生网聊/群聊的会话：</div><div id="gate-grid"></div></div><div id="chats-box"></div></div>
</div>
<div class="k-page show" id="view-room">
  <div class="r-nav">
    <div style="font-weight:800;cursor:pointer;min-width:34px" onclick="KA.switchView('view-chats',1)">‹ <span id="u-tot">✓</span></div>
    <div style="text-align:center;flex:1;overflow:hidden"><div style="font-size:13px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis"><span id="r-title" onclick="KA.openProfile(KA.curKey())" style="cursor:pointer"></span><span id="r-cnt-tag" style="font-size:11px;color:var(--meta);margin-left:3px"></span><span class="edit-nick-tag" onclick="KA.editProf(KA.curKey())">✎备注</span></div><div style="font-size:8.5px;color:var(--meta);font-weight:600" onclick="KA.openProfile(KA.curKey())">${NO_TTS?'🟢 点头像看KKT主页 ∣ 点气泡引用收藏':'🟢 点语音听真声 ∣ 点头像看主页 ∣ 点气泡引用'}</div></div>
    <div style="display:flex;gap:3px;align-items:center;flex-shrink:0"><button class="shot-b" id="tr-btn" onclick="KA.togAllTr()">🌐显</button><div class="theme-pill" onclick="KA.cycleTheme()"><span id="th-ic-3">💛</span></div><span class="ic-btn" onclick="KA.startCall('voice')">📞</span><span class="ic-btn" onclick="KA.startCall('video')">📹</span><button class="shot-b cs" onclick="KA.toggleCleanShot(this)">📸</button></div>
  </div>
  <div class="story-strip" id="top-chips"></div>
  <div class="grp-notice" id="grp-notice"></div>
  <div class="msg-stream" id="stream-box" onclick="KA.closePop()"></div>
  <div class="qt-bar" id="qt-bar"><div class="qt-pill" id="qt-txt"></div><button class="kh-btn" onclick="KA.clearQt()">✕</button></div>
  <div class="voice-rec-panel" id="v-panel"><div style="display:flex;justify-content:space-between;font-size:10.5px;font-weight:800"><span>🎤 发送语音条</span><span style="cursor:pointer" onclick="KA.toggleVPanel()">✕</span></div><div style="display:flex;gap:5px"><input type="number" id="v-sec" value="4" style="width:42px;text-align:center" class="am-inp"><input type="text" id="v-txt" class="am-inp" placeholder="输入语音台词..." onkeydown="if(event.key==='Enter')KA.sendVoice()"><button class="k-send-b" onclick="KA.sendVoice()">发送</button></div></div>
  <div class="sticker-studio" id="st-studio">
    <div class="ss-prev"><div style="display:flex;align-items:center;gap:8px"><img id="sp-img" src="" style="width:34px;height:34px;object-fit:contain;background:#FFF;border-radius:6px;display:none"><div><div style="font-size:10.5px;font-weight:700" id="sp-tit">👆 点选下方表情预览</div><div style="font-size:8.5px;color:var(--lmeta)">60张全量萌宠表情库</div></div></div><button class="ss-send" id="sp-btn" onclick="KA.confirmSt()">确认发送 ↑</button></div>
    <div class="ss-tabs"><span class="ss-tab on" onclick="KA.filtSt('all',this)">全部(60)</span><span class="ss-tab" onclick="KA.filtSt('love',this)">💗 撒娇喜欢</span><span class="ss-tab" onclick="KA.filtSt('pout',this)">🥺 委屈想你</span><span class="ss-tab" onclick="KA.filtSt('fun',this)">🐾 搞怪日常</span><span class="ss-tab" style="margin-left:auto" onclick="KA.toggleSt()">✕</span></div>
    <div class="ss-grid" id="ss-grid"></div>
  </div>
  <div class="k-input-bar"><button class="k-plus" onclick="KA.switchView('view-home',0)">🎁</button><button class="k-plus" style="background:var(--acc);color:var(--acct);font-weight:800" onclick="KA.toggleVPanel()">🎤</button><div class="k-inp-w"><input type="text" id="k-inp" placeholder="메시지 입력 (可连发多条记入回执)..." onkeydown="if(event.key==='Enter')KA.sendMsg()"><span style="cursor:pointer;font-size:15px" onclick="KA.toggleSt()">☺</span></div><button class="k-send-b" onclick="KA.sendMsg()">전송</button></div>
</div>
<div class="k-page" id="view-feed"><div class="k-header"><span class="kh-title">포스트 ∣ 朋友圈动态</span><div class="theme-pill" onclick="KA.cycleTheme()"><span id="th-ic-4">💛 经典</span></div></div><div class="k-list" id="feed-box"></div></div>
<div class="k-bottom-dock">
  <div><div class="k-tab" id="kt-0" onclick="KA.switchView('view-home',0)"><span>👤</span><span>마이홈</span></div><div class="k-tab" id="kt-1" onclick="KA.switchView('view-chats',1)"><span>💬</span><span>채팅</span></div><div class="k-tab on" id="kt-2" onclick="KA.switchView('view-room',2)"><span>💛</span><span>대화방</span></div><div class="k-tab" id="kt-3" onclick="KA.switchView('view-feed',3)"><span>📸</span><span>포스트</span></div></div>
  <div style="display:flex;gap:5px"><button class="sb-btn fast" id="fast-b" onclick="KA.fastCopy()">⚡ 秒拷回执 (<span id="r-cnt">0</span>)</button><button class="sb-btn edit" onclick="KA.openDrawer()">📝 预览</button></div>
</div>
<div class="pf-overlay" id="pf-overlay"></div>
<div class="call-modal" id="call-modal"></div>
<div class="modal-mask" id="mdl" onclick="this.classList.remove('open')"></div>`);

const $=id=>document.getElementById(id),IB="https://yourimageshare.com/ib/";
const SVG=`<svg viewBox="0 0 40 40"><rect width="40" height="40" fill="#CED8E2"/><circle cx="20" cy="15" r="7" fill="#F4F7FA"/><path d="M7 37c0-7.5 5.8-12 13-12s13 4.5 13 12" fill="#F4F7FA"/></svg>`;
const GRP_SVG=`<svg viewBox="0 0 40 40"><rect width="40" height="40" fill="#8E9AAF"/><circle cx="15" cy="15" r="5.5" fill="#F4F7FA"/><path d="M5 35c0-5.5 4.5-9.5 10-9.5s10 4 10 9.5" fill="#F4F7FA"/><circle cx="26.5" cy="16" r="4.5" fill="#DCE2EC"/><path d="M19.5 35c.4-4.5 3.6-7.5 7.8-7.5 4.2 0 7.7 3 7.7 7.5" fill="#DCE2EC"/></svg>`;
const ST_RAW="1:醒醒！:fun:aOpME34XdB|2:要哄 小猫:pout:RkrtzGD1Z8|3:想你…～:pout:JQdKb0s13c|4:等牵绳 小白狗:love:0GTOqAuZWh|5:想你 粉色小白鼠:pout:js519rxdl8|6:一起睡不？ 小白狗:love:tX8JMOuaFu|7:星星眼 小鸡:fun:f6CbPoBfiX|8:呼吸也要说 橘猫:pout:PR7PJTIpsX|9:捂脸趴地 萝卜头:fun:MxBjZujZ2v|10:肌肉壮士 小鸡:fun:J2n73ZqAUE|11:？:fun:jh7gprDJHO|12:做错事先卖萌:pout:l06xRiuFV8|13:最幸福之人～:love:TzcNERwin8|14:世界要对我做什么:fun:uMS1k5MNqN|15:送你小心心 小鸡:love:qRkpckduA7|16:被爱心击中 小白猫:love:UMVd45fu4u|17:不理你了 小白狗:pout:A8C5YjXnM7|18:不是我干的:fun:gs1VJr7mYt|19:蹭蹭 小白狗:love:O32wvbV4R7|20:别对我冷冰冰 小猫:pout:8UOUWomZhn|21:点赞 小鸡:fun:326oJzm8Ul|22:被窝共享申请:love:2yzKjd2lOZ|23:蹭裤腿 小猫:love:ILqA3HWc1H|24:惊吓 萝卜头:fun:4J1Kub3dCu|25:好开心 蝴蝶结猫:love:vekSiENznr|26:等待回复 小白狗:pout:DEv9B2fqJI|27:啃你胸肌:love:l8fOGXDprU|28:送你心心 粉狗:love:Av9lEzPA4J|29:累嘛了 小白狗:fun:Cg8Itoo9EP|30:飞吻 萝卜头:love:R3KFv2uLKw|31:好喜欢你～:love:J0LtlHXShV|32:摸摸头 小白狗:love:g0FrnKT1JJ|33:快说需要我:pout:9Xb1XJXAko|34:捧脸 萝卜头:love:qdm8gB6Pxc|35:好想你…:pout:WmZypbwkkr|36:心花怒放 小鸡:love:681KHtXiDu|37:嗯嗯点头 小白狗:fun:Nw5Z0pJaR9|38:害羞脸红 小白狗:love:uh5RQQzGYK|39:汗！萝卜头:fun:F3eQiNJtZT|40:老婆…:love:xPHxdfPGpR|41:好想你哭唧唧:pout:zupcqVao8J|42:委屈泪眼 小白狗:pout:JH0ndmgXnl|43:你有空理我不！:pout:3UNf80lYmH|44:你就是我的宝宝:love:w7vn3Goiyh|45:你怎么能凶我…:pout:WwtsKaXvT3|46:气得冒火 小白狗:pout:irlbJVjDSf|47:求抱抱 小白狗:love:wl2L1Al6AY|48:睡了 小白狗:fun:ENLzdUvD3o|49:问号 小鸡:fun:lLMeGPkfHR|50:说你特别爱我！:pout:jZ8SAfqRrD|51:我已经哭了:pout:dryXFVCJwU|52:亲亲～:love:NGOcWTlWO4|53:心里只有你呀:love:oV9noOPDaO|54:气鼓鼓叹气:pout:LWUeSTXMAy|55:心花怒放开心狗:love:d74tgVO4wj|56:电量百分之一:fun:y1QrWeGBWh|57:我要亲嘴！:love:70UK7hsBRT|58:想你吖 小白狗:pout:Xvz6qcADuO|59:讨厌你…:pout:mUOK35hwNw|60:开心小狗:love:wsMASMCCHD";
const ST=ST_RAW.split("|").map(x=>{const[i,name,cat,c]=x.split(":");return{id:+i,name,cat,url:IB+c+".jpg"}}),getSt=n=>ST.find(s=>s.id===n)||ST[0];
const DEF_AVA={user_profile:"",rm:IB+"jloJ3cJDc8.jpg",jin:IB+"WqQiuodDdc.jpg",suga:IB+"7mJQqTombN.jpg",jhope:IB+"tKOpwcPwsZ.jpg",jimin:IB+"QBBU2DJlsh.jpg",v:IB+"Jmpnq41c2q.jpg",jk:IB+"BW8V5FgvxM.jpg",bestie:"",mom:"",dad:"",brother:"",sister:"",assistant:"",custom_1:"",custom_2:"",custom_3:""};

function mkR(id,un,rel,rn,isP){return{id,unlocked:un,relation:rel,avaKey:id,origName:rn,realName:rn,name:"",kktId:"@"+id,region:"首尔",sig:"",sigCn:"",bgm:"♫ Music",cover:"",story24h:"📸 暂无最新24h快拍",unread:0,time:"",msgs:[],feed:null,isPreset:!!isP,group:false,members:0,notice:""}}
/* 7人全部初始待机，不锁死任何人为男主，完全随剧情 KKT_DATA.cur 动态决定男主！ */
const REG={
  rm:mkR("rm",false,"成员","김남준 (金南俊)",1),jin:mkR("jin",false,"成员","김석진 (金硕珍)",1),suga:mkR("suga",false,"成员","민윤기 (闵玧其)",1),
  jhope:mkR("jhope",false,"成员","정호석 (郑号锡)",1),jimin:mkR("jimin",false,"成员","박지민 (朴智旻)",1),v:mkR("v",false,"成员","김태형 (金泰亨)",1),
  jk:mkR("jk",false,"成员","전정국 (田柾国)",1),bestie:mkR("bestie",false,"闺蜜好友","闺蜜",1),mom:mkR("mom",false,"家人·妈妈","妈妈",1),
  dad:mkR("dad",false,"家人·爸爸","爸爸",1),brother:mkR("brother",false,"亲哥哥","哥哥",1),sister:mkR("sister",false,"亲姐姐","姐姐",1),
  assistant:mkR("assistant",false,"工作助理","助理",1),custom_1:mkR("custom_1",false,"自定义1","空槽1",1),custom_2:mkR("custom_2",false,"自定义2","空槽2",1),custom_3:mkR("custom_3",false,"自定义3","空槽3",1)
};

let AVAS=Object.assign({},DEF_AVA),userAvas={},manualUnlocks={},customNames={},customRealNames={},peerMeta={};
let MM_CFG={voiceId:"",apiKey:"",model:"speech-2.8-hd"};
let S={th:0,showAllTr:true,wal:D.wallet||970000,cur:D.cur||"",userName:D.userName||"내 프로필 (我)",userId:D.userId||"@army_kkt",userRegion:D.userRegion||"",userCover:D.userCover||"",status:D.status||"今日状态在线 ✦",bgm:D.bgm||"♫ Music Playing",logs:[],favs:Array.isArray(D.favs)?D.favs:[],videoImgs:Array.isArray(D.videoImgs)?D.videoImgs:[],myVideoImgs:Array.isArray(D.myVideoImgs)?D.myVideoImgs:[]};

try{
  let sv=(window.top&&window.top.__KKT_ARMY_V1)||JSON.parse(localStorage.getItem("__KKT_ARMY_V1")||"null");
  if(sv){
    if(sv.userAvas){userAvas=sv.userAvas;Object.keys(userAvas).forEach(k=>{if(typeof userAvas[k]==="string")AVAS[k]=userAvas[k]})}
    if(sv.manualUnlocks){manualUnlocks=sv.manualUnlocks;Object.keys(manualUnlocks).forEach(k=>{if(REG[k]&&manualUnlocks[k])REG[k].unlocked=true})}
    if(sv.customRealNames){customRealNames=sv.customRealNames;Object.keys(customRealNames).forEach(k=>{if(REG[k]&&customRealNames[k])REG[k].realName=customRealNames[k]})}
    if(sv.customNames){customNames=sv.customNames;Object.keys(customNames).forEach(k=>{if(REG[k])REG[k].name=customNames[k]})}
    if(sv.peerMeta){peerMeta=sv.peerMeta;Object.keys(peerMeta).forEach(k=>{if(REG[k])Object.assign(REG[k],peerMeta[k])})}
    if(Array.isArray(sv.favs)){sv.favs.forEach(f=>{if(!S.favs.some(x=>x.text===f.text&&x.who===f.who))S.favs.push(f)})}
    if(Array.isArray(sv.videoImgs)&&!S.videoImgs.length)S.videoImgs=sv.videoImgs;
    if(Array.isArray(sv.myVideoImgs)&&!S.myVideoImgs.length)S.myVideoImgs=sv.myVideoImgs;
    if(typeof sv.showAllTr==="boolean")S.showAllTr=sv.showAllTr;
    if(sv.mm&&sv.mm.apiKey){MM_CFG.apiKey=sv.mm.apiKey;MM_CFG.voiceId=sv.mm.voiceId||""}
    if(sv.w&&!D.wallet)S.wal=sv.w;if(typeof sv.th==="number")S.th=sv.th;
    if(sv.userName&&!D.userName)S.userName=sv.userName;if(sv.userId&&!D.userId)S.userId=sv.userId;
    if(sv.userRegion&&!D.userRegion)S.userRegion=sv.userRegion;if(sv.userCover&&!D.userCover)S.userCover=sv.userCover;
    if(sv.sig&&!D.status)S.status=sv.sig;if(sv.bgm&&!D.bgm)S.bgm=sv.bgm;
  }
}catch(e){}

if(typeof D.userAva==="string"&&userAvas.user_profile===undefined)AVAS.user_profile=D.userAva.trim();
if(D.roles){
  Object.keys(D.roles).forEach(k=>{
    const ov=D.roles[k],isG=!!(ov.group||k.startsWith("group_"));
    if(!REG[k])REG[k]=mkR(k,true,ov.relation||(isG?"群聊":"好友"),ov.realName||ov.name||k,0);
    const r=REG[k];
    if(isG){r.group=true;r.members=ov.members||0;r.notice=ov.notice||""}
    if(typeof ov.ava==="string"&&userAvas[k]===undefined)AVAS[k]=ov.ava.trim();
    if(typeof ov.unlocked==="boolean")r.unlocked=ov.unlocked||!!manualUnlocks[k];else r.unlocked=true;
    if(ov.realName&&!customRealNames[k])r.realName=ov.realName;
    if(typeof ov.name==="string"&&customNames[k]===undefined)r.name=ov.name;
    ["relation","kktId","region","sig","sigCn","bgm","cover","time","story24h"].forEach(f=>{if(ov[f]!==undefined&&!(peerMeta[k]&&peerMeta[k][f]))r[f]=ov[f]});
    if(Array.isArray(ov.msgs))r.msgs=ov.msgs;
    if(typeof ov.unread==="number")r.unread=ov.unread;
    if(ov.feed)r.feed=Object.assign({likes:15,liked:false},ov.feed);
  });
}
if(Array.isArray(D.mm)){const[v,k]=D.mm,ck=String(k||"").replace(/\s+/g,""),cv=String(v||"").replace(/\s+/g,"");if(ck&&!ck.includes("填入")&&cv&&!cv.includes("填入")){MM_CFG.apiKey=ck;MM_CFG.voiceId=cv}}
if(!S.cur||!REG[S.cur]||!REG[S.cur].unlocked){
  const ul=Object.keys(REG).filter(k=>REG[k].unlocked);
  S.cur=ul.find(k=>!REG[k].group)||ul[0]||"rm";
  if(!ul.length)REG[S.cur].unlocked=true;
}

function saveS(){
  const p={userAvas,manualUnlocks,customNames,customRealNames,peerMeta,favs:S.favs,videoImgs:S.videoImgs,myVideoImgs:S.myVideoImgs,showAllTr:S.showAllTr,mm:{apiKey:MM_CFG.apiKey,voiceId:MM_CFG.voiceId},w:S.wal,th:S.th,userName:S.userName,userId:S.userId,userRegion:S.userRegion,userCover:S.userCover,sig:S.status,bgm:S.bgm};
  try{if(window.top)window.top.__KKT_ARMY_V1=p}catch(e){}
  try{localStorage.setItem("__KKT_ARMY_V1",JSON.stringify(p))}catch(e){}
}

const TH=[{cls:"",f:"💛 经典黄",s:"💛 经典",i:"💛"},{cls:"theme-dark",f:"🌙 暗夜金",s:"🌙 暗夜",i:"🌙"},{cls:"theme-violet",f:"🔮 雾紫黑",s:"🔮 雾紫",i:"🔮"}];
const dn=r=>r?(r.name||r.realName||r.origName):"",avaH=(k,isG)=>AVAS[k]?`<img src="${AVAS[k]}">`:(isG?GRP_SVG:SVG),uAvaH=()=>AVAS.user_profile?`<img src="${AVAS.user_profile}">`:SVG;
let openPop=-1,curQt=null,selSt=null,curCat="all",cInt=null,cDial=null,cSec=0,vidTab="char",vidSwapped=false,curCV=null,curUV=null,hideSub=false,tstTm=null;
function toast(m){const e=$("k-toast");if(!e)return;e.textContent=m;e.classList.add("show");clearTimeout(tstTm);tstTm=setTimeout(()=>e.classList.remove("show"),2200)}
function log(s){S.logs.push(s);$("r-cnt").textContent=S.logs.length;saveS()}
function beep(){try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;const ctx=new AC(),o=ctx.createOscillator(),g=ctx.createGain();o.type="sine";o.frequency.value=460;g.gain.setValueAtTime(0.05,ctx.currentTime);g.gain.exponentialRampToValueAtTime(0.001,ctx.currentTime+0.5);o.connect(g);g.connect(ctx.destination);o.start();o.stop(ctx.currentTime+0.5)}catch(e){}}
function pickV(list,fb,env,msgs){const p=(list||[]).filter(x=>x.url&&x.url.trim());if(!p.length)return{url:fb||"",label:"默认画面"};const txt=(env||"")+" "+(msgs||[]).slice(-3).map(m=>m.kr||m.text||"").join(" ");for(const it of p){const ks=(it.scene||"").split(/[\s,，/、]+/).filter(Boolean);if(ks.some(w=>txt.includes(w)))return{url:it.url,label:it.scene||"场景匹配"}}const r=p[Math.floor(Math.random()*p.length)];return{url:r.url,label:r.scene||"随机镜头"}}

const mmCache=new Map();let mmAudio=null,mmAct=null;
function hex2u(h){const c=h.trim(),l=c.length/2,b=new Uint8Array(l);for(let i=0;i<l;i++)b[i]=parseInt(c.substr(i*2,2),16);return URL.createObjectURL(new Blob([b],{type:"audio/mpeg"}))}
async function fetchMM(txt,emo="calm",spd=0.87){
  const k=`${MM_CFG.voiceId}_${emo}_${spd}_${txt}`;if(mmCache.has(k))return mmCache.get(k);
  for(const ep of["https://api.minimaxi.com/v1/t2a_v2","https://api.minimax.chat/v1/t2a_v2"]){
    try{const r=await fetch(ep,{method:"POST",headers:{"Content-Type":"application/json","Authorization":"Bearer "+MM_CFG.apiKey},body:JSON.stringify({model:MM_CFG.model,text:txt,stream:false,voice_setting:{voice_id:MM_CFG.voiceId,speed:parseFloat(spd)||0.87,vol:1,pitch:0,emotion:emo},audio_setting:{sample_rate:32000,bitrate:128000,format:"mp3",channel:1}})}),d=await r.json();if(d&&d.data&&d.data.audio){const a=d.data.audio,u=a.startsWith("http")?a:(/^[\da-f]+$/i.test(a.slice(0,80))?hex2u(a):"data:audio/mp3;base64,"+a);mmCache.set(k,u);return u}}catch(e){}
  }throw new Error("TTS");
}
function stopMM(){if(mmAudio){try{mmAudio.pause();mmAudio.currentTime=0}catch(e){}mmAudio=null}if(mmAct){mmAct.classList.remove("playing");const dot=mmAct.querySelector(".vb-play,.play-dot");if(dot&&dot.dataset.o)dot.textContent=dot.dataset.o;mmAct.style.opacity="1";mmAct=null}}
async function playMM(el){
  if(!el||NO_TTS){if(el)el.classList.toggle("playing");return}
  if(!MM_CFG.apiKey||!MM_CFG.voiceId){el.classList.toggle("playing");return toast("💡 请在左下角「마이홈」配置语音Key或发给AI代填")}
  const txt=el.getAttribute("data-tts");if(!txt)return;
  if(mmAct===el&&mmAudio&&!mmAudio.paused){stopMM();return}
  stopMM();mmAct=el;const dot=el.querySelector(".vb-play,.play-dot");if(dot){if(!dot.dataset.o)dot.dataset.o=dot.textContent;dot.textContent="•••"}else el.style.opacity=".7";
  try{const u=await fetchMM(txt,el.getAttribute("data-emo")||"calm",el.getAttribute("data-speed")||"0.87");if(mmAct!==el)return;if(dot)dot.textContent="❚❚";el.classList.add("playing");el.style.opacity="1";mmAudio=new Audio(u);mmAudio.playbackRate=1.0;mmAudio.onended=stopMM;await mmAudio.play()}catch(e){stopMM();toast("⚠️ 语音请求失败，请检查 Key 或网络")}
}
function updMMStat(){const st=$("mm-stat");if(!st)return;st.style.color=(MM_CFG.apiKey&&MM_CFG.voiceId)?"#1ED760":"var(--lmeta)";st.textContent=(MM_CFG.apiKey&&MM_CFG.voiceId)?"✅ 当前状态：真人音色已就绪（保存后会自动写入回执）":"⚪ 未填密钥（保存后自动写入回执，发给AI即永久生效）"}

function getRcpt(){return S.logs.length?`【KKT 实时交互回执（请AI在下一轮正文与HTML中承接以下互动，并永久保留语音Key、资料、本名/备注、头像、收藏与双人视频镜头库）】：\n`+S.logs.map((x,i)=>`${i+1}. ${x}`).join("\n"):"【KKT 交互回执】（暂无新操作）"}
function cpTxt(txt,b,old){
  try{const t=document.createElement("textarea");t.value=txt;t.style.position="fixed";t.style.opacity="0";document.body.appendChild(t);t.select();document.execCommand("copy");document.body.removeChild(t)}catch(e){}
  try{if(navigator.clipboard)navigator.clipboard.writeText(txt)}catch(e){}
  if(b){b.textContent="✅ 已复制!";setTimeout(()=>b.innerHTML=old,1800)}toast("✅ 已复制 KKT 回执，去聊天框粘贴发送吧！");
}

window.KA={
  curKey:()=>S.cur,isVidSwapped:()=>vidSwapped,toast,playMM,stopMM,
  setTheme(i){S.th=i%3;document.body.classList.remove("theme-dark","theme-violet");if(TH[S.th].cls)document.body.classList.add(TH[S.th].cls);const c=TH[S.th];["th-ic-1","th-ic-2","th-ic-3","th-ic-4"].forEach((id,k)=>{if($(id))$(id).textContent=k===0?c.f:k===2?c.i:c.s});[0,1,2].forEach(x=>{if($("tc-"+x))$("tc-"+x).classList.toggle("active",x===S.th)});saveS()},
  cycleTheme(){KA.setTheme(S.th+1)},
  toggleCleanShot(b){document.body.classList.toggle("clean-shot");b.textContent=document.body.classList.contains("clean-shot")?"✕":"📸"},
  resetCache(){userAvas={};manualUnlocks={};customNames={};customRealNames={};peerMeta={};S.logs=[];S.favs=[];S.videoImgs=[];S.myVideoImgs=[];try{if(window.top)delete window.top.__KKT_ARMY_V1;localStorage.removeItem("__KKT_ARMY_V1")}catch(e){}AVAS=Object.assign({},DEF_AVA);KA.refreshHome();KA.renderAll();$("r-cnt").textContent="0";toast("🔄 已清空本机缓存")},
  saveMM(b){
    if(!$("mm-key"))return;
    MM_CFG.apiKey=$("mm-key").value.replace(/\s+/g,"");MM_CFG.voiceId=$("mm-vid").value.replace(/\s+/g,"");saveS();updMMStat();
    if(MM_CFG.apiKey&&MM_CFG.voiceId){
      log(`【MiniMax语音配置永久同步】请AI在后续每轮KKT_DATA.mm中永久填入：["${MM_CFG.voiceId}","${MM_CFG.apiKey}"]`);
      if(b){b.textContent="✅";setTimeout(()=>b.textContent="保存生效",1500)}toast("✅ 语音密钥已激活并写入回执！");
    }else toast("⚠️ 请填完整 Key 与音色 ID");
  },
  testMM(b){if($("mm-key")&&$("mm-key").value.trim())MM_CFG.apiKey=$("mm-key").value.replace(/\s+/g,"");if($("mm-vid")&&$("mm-vid").value.trim())MM_CFG.voiceId=$("mm-vid").value.replace(/\s+/g,"");saveS();updMMStat();playMM(b)},
  togAllTr(){S.showAllTr=!S.showAllTr;(REG[S.cur].msgs||[]).forEach(m=>delete m.showTr);saveS();$("tr-btn").textContent=S.showAllTr?"🌐显":"🌐藏";toast(S.showAllTr?"极简译文常显":"已折叠译文（点气泡查看）");KA.openRoom(S.cur,1)},
  closePop(){if(openPop!==-1){openPop=-1;KA.openRoom(S.cur,1)}},
  tapBub(i,e){if(e)e.stopPropagation();openPop=openPop===i?-1:i;KA.openRoom(S.cur,1)},
  doQt(i,e){if(e)e.stopPropagation();const r=REG[S.cur],m=r.msgs[i],isM=m.type.startsWith("my"),isMus=(m.type==="music"||m.type==="my_music"),sender=isM?S.userName:((!isMus&&m.name)||m.sender||(m.from&&REG[m.from]?dn(REG[m.from]):dn(r))),text=m.kr||m.text||m.stt||(m.name?`♫ ${m.name}`:"[消息]");curQt={sender,text};$("qt-txt").textContent=`${sender}：${text}`;$("qt-bar").classList.add("on");openPop=-1;KA.openRoom(S.cur,1);$("k-inp").focus()},
  clearQt(){curQt=null;$("qt-bar").classList.remove("on")},
  doTr(i,e){if(e)e.stopPropagation();const m=REG[S.cur].msgs[i];m.showTr=!(m.showTr!==undefined?m.showTr:S.showAllTr);openPop=-1;KA.openRoom(S.cur,1)},
  doFav(i,e){if(e)e.stopPropagation();const r=REG[S.cur],m=r.msgs[i],isM=m.type.startsWith("my"),isMus=(m.type==="music"||m.type==="my_music"),who=isM?S.userName:((!isMus&&m.name)||m.sender||(m.from&&REG[m.from]?dn(REG[m.from]):dn(r))),txt=m.kr?(m.kr+(m.cn?" "+m.cn:"")):m.stt||m.text||(m.name?`♫ ${m.name} - ${m.artist||''}`:"[消息]");const item={who,text:txt,time:m.time||"방금"};S.favs.unshift(item);openPop=-1;log(`【永久收藏同步】请AI在后续KKT_DATA.favs中保留：{who:"${item.who}",text:${JSON.stringify(item.text)},time:"${item.time}"}`);toast("⭐ 已存入永久收藏夹并写入回执");KA.refreshHome();KA.openRoom(S.cur,1)},
  delFav(i){const rm=S.favs.splice(i,1)[0];saveS();if(rm)log(`【删除收藏同步】请AI在后续KKT_DATA.favs中移除：${JSON.stringify(rm.text)}`);KA.refreshHome();toast("已删除并写入回执")},
  playMusic(el,id,i){el.classList.toggle("play");const m=REG[id].msgs[i];if(m)toast(`🎵 ${m.name||"音乐"} - ${m.artist||""}`)},

  openProfile(who){
    const isMe=(who==="me"),r=isMe?null:REG[who],ov=$("pf-overlay");
    if(!isMe&&(!r||r.group))return;
    const covUrl=isMe?S.userCover:r.cover,covSt=covUrl?`background-image:url('${covUrl}')`:"";
    const grps=Object.values(REG).filter(x=>x.group&&x.unlocked);
    ov.classList.add("open");
    ov.innerHTML=`<div class="pf-scroll">
      <div class="pf-cov" style="${covSt}">
        <div class="pf-cov-top"><span class="pf-pill" onclick="document.getElementById('pf-overlay').classList.remove('open')">‹ 返回</span><div style="display:flex;gap:6px"><span class="pf-pill">${isMe?S.bgm:r.bgm}</span><span class="pf-pill" onclick="KA.editProf('${who}')">✎ ${isMe?'资料':'备注'}</span></div></div>
        <div style="display:flex;justify-content:flex-end"><span class="pf-pill" onclick="KA.editCover('${who}')">🖼️ 换封面</span></div>
      </div>
      <div class="pf-head">
        <div class="pf-ava">${isMe?uAvaH():avaH(r.avaKey,0)}</div>
        <div class="pf-name">${isMe?S.userName:dn(r)}</div>
        <div class="pf-sub">${isMe?`Kakao ID: ${S.userId}${S.userRegion?' ∣ '+S.userRegion:''}`:`본명: ${r.realName} ∣ ${r.relation}`}</div>
        <div class="pf-sig">${isMe?S.status:(r.sig||'暂无个性签名')}</div>
        ${!isMe&&r.sigCn?`<div class="pf-sig-cn">${r.sigCn}</div>`:""}
      </div>
      <div class="pf-card">
        <div class="pf-ctit"><span>📋 ${isMe?'我的基本档案':'联系人基本档案'}</span></div>
        ${isMe?`
          <div class="pf-row"><span class="pf-row-l">我的名字</span><span class="pf-row-r" onclick="KA.editProf('me')">${S.userName} ✎</span></div>
          <div class="pf-row"><span class="pf-row-l">Kakao ID</span><span class="pf-row-r">${S.userId}</span></div>
          <div class="pf-row"><span class="pf-row-l">所在地区</span><span class="pf-row-r">${S.userRegion||'未填写'}</span></div>
          <div class="pf-row"><span class="pf-row-l">视频镜头库</span><span class="pf-row-r" onclick="KA.openVidLib('user')">我的镜头 (${S.myVideoImgs.length}张) ›</span></div>
        `:`
          <div class="pf-row"><span class="pf-row-l">真实本名</span><span class="pf-row-r">${r.realName}</span></div>
          <div class="pf-row"><span class="pf-row-l">专属备注</span><span class="pf-row-r" onclick="KA.editProf('${who}')">${r.name||'未设置(点击填写)'} ✎</span></div>
          <div class="pf-row"><span class="pf-row-l">Kakao ID</span><span class="pf-row-r">${r.kktId||'@'+who}</span></div>
          <div class="pf-row"><span class="pf-row-l">所在地区</span><span class="pf-row-r">${r.region||'首尔'}</span></div>
          <div class="pf-row"><span class="pf-row-l">视频镜头库</span><span class="pf-row-r" onclick="KA.openVidLib('char')">对方镜头 (${S.videoImgs.length}张) ›</span></div>
        `}
      </div>
      ${!isMe?`
        <div class="pf-card" style="cursor:pointer" onclick="KA.repStoryModal('${who}')"><div class="pf-ctit" style="color:#16A34A"><span>🟢 24h 密友快拍 (点击回复)</span></div><div style="font-size:12.5px;line-height:1.5">${r.story24h}</div></div>
        ${r.feed?`<div class="pf-card"><div class="pf-ctit"><span>📸 最近动态 (포스트)</span><span style="font-weight:500">${r.feed.time}</span></div><div style="font-size:13px;line-height:1.5;font-weight:600">${r.feed.kr}</div><div style="font-size:11.5px;color:var(--lmeta);margin-top:5px">${r.feed.cn||''}</div><button class="pf-lk-btn ${r.feed.liked?'on':''}" onclick="KA.likeFeed('${who}')">${r.feed.liked?'♥':'♡'} 点赞 (${r.feed.likes})</button></div>`:""}
        <div class="pf-card"><div class="pf-ctit"><span>👥 共同群聊 (${grps.length})</span></div><div style="font-size:12px;color:var(--lmeta)">${grps.length?grps.map(g=>`<div style="padding:4px 0;color:var(--pt);font-weight:700;cursor:pointer" onclick="document.getElementById('pf-overlay').classList.remove('open');KA.openRoom('${g.id}')">💬 ${dn(g)} (${g.members||''}) ›</div>`).join(""):'暂无共同群聊'}</div></div>
      `:""}
    </div>
    <div class="pf-dock">
      ${isMe?`
        <button class="pf-btn pri" onclick="document.getElementById('pf-overlay').classList.remove('open')"><span>💬</span><span>返回聊天</span></button>
        <button class="pf-btn" onclick="KA.openVidLib('user')"><span>📷</span><span>我的镜头库</span></button>
        <button class="pf-btn" onclick="KA.editProf('me')"><span>✎</span><span>编辑资料</span></button>
      `:`
        <button class="pf-btn pri" onclick="document.getElementById('pf-overlay').classList.remove('open');KA.openRoom('${who}')"><span>💬</span><span>1:1 聊天</span></button>
        <button class="pf-btn" onclick="document.getElementById('pf-overlay').classList.remove('open');KA.startCall('voice')"><span>📞</span><span>语音通话</span></button>
        <button class="pf-btn" onclick="document.getElementById('pf-overlay').classList.remove('open');KA.startCall('video')"><span>📹</span><span>视频通话</span></button>
      `}
    </div>`;
  },
  likeFeed(who){const f=REG[who].feed;if(!f)return;f.liked=!f.liked;f.likes+=f.liked?1:-1;log(`【朋友圈点赞】给「${dn(REG[who])}」动态点了赞`);if($("pf-overlay").classList.contains("open"))KA.openProfile(who);KA.renderAll()},
  repStoryModal(who){const m=$("mdl");m.classList.add("open");m.innerHTML=`<div class="rd-sheet" onclick="event.stopPropagation()"><b>🟢 回复「${dn(REG[who])}」的 24h 快拍</b><input class="am-inp" id="rs-i" placeholder="回复内容..." style="width:100%;margin:10px 0;padding:7px"><button class="sb-btn fast" style="width:100%;padding:8px" onclick="KA.doRepStory('${who}')">发送 ♥</button></div>`},
  doRepStory(who){const v=$("rs-i").value.trim();if(!v)return;REG[who].msgs.push({type:"my",text:`[回复快拍]：${v}`,time:"방금"});log(`【回复快拍】我回复「${dn(REG[who])}」：“${v}”`);$("mdl").classList.remove("open");$("pf-overlay").classList.remove("open");KA.openRoom(who)},
  editCover(who){const isMe=who==="me",m=$("mdl");m.classList.add("open");m.innerHTML=`<div class="rd-sheet" onclick="event.stopPropagation()"><b>🖼️ 更换主页封面直链</b><input class="am-inp" id="ec-u" value="${isMe?S.userCover:(REG[who].cover||'')}" placeholder="粘贴图片直链 URL..." style="width:100%;margin:10px 0;padding:7px"><button class="sb-btn fast" style="width:100%;padding:8px" onclick="KA.svCover('${who}')">保存并写入回执</button></div>`},
  svCover(who){const u=$("ec-u").value.trim();if(who==="me"){S.userCover=u;log(`【个人主页封面更新】请AI在KKT_DATA中永久保留 userCover="${u}"`)}else{REG[who].cover=u;peerMeta[who]=Object.assign(peerMeta[who]||{},{cover:u});log(`【联系人封面永久同步】请AI在KKT_DATA.roles["${who}"]中永久保留 cover="${u}"`)}saveS();$("mdl").classList.remove("open");KA.openProfile(who);toast("✅ 封面已更新并写入回执")},
  editProf(who){
    const isMe=who==="me",r=isMe?null:REG[who],m=$("mdl");m.classList.add("open");
    m.innerHTML=`<div class="rd-sheet" onclick="event.stopPropagation()"><b>✎ 编辑 ${isMe?'我的资料':'「'+r.realName+'」的备注与资料'}</b>
    <input class="am-inp" id="ep-n" value="${isMe?S.userName:(r.name||'')}" placeholder="${isMe?'我的名字':'专属备注(留空显本名)'}" style="width:100%;margin:8px 0 6px;padding:7px">
    ${isMe?`<input class="am-inp" id="ep-id" value="${S.userId}" placeholder="我的 Kakao ID" style="width:100%;margin-bottom:6px;padding:7px"><input class="am-inp" id="ep-rg" value="${S.userRegion}" placeholder="所在地区" style="width:100%;margin-bottom:6px;padding:7px">`:''}
    <input class="am-inp" id="ep-s" value="${isMe?S.status:(r.sig||'')}" placeholder="个性签名" style="width:100%;margin-bottom:6px;padding:7px">
    <input class="am-inp" id="ep-b" value="${isMe?S.bgm:(r.bgm||'')}" placeholder="主页 BGM" style="width:100%;margin-bottom:10px;padding:7px">
    <button class="sb-btn fast" style="width:100%;padding:8px" onclick="KA.svProf('${who}')">保存并写入回执</button></div>`;
  },
  svProf(who){
    if(who==="me"){S.userName=$("ep-n").value.trim()||S.userName;S.userId=$("ep-id").value.trim()||S.userId;S.userRegion=$("ep-rg").value.trim();S.status=$("ep-s").value.trim();S.bgm=$("ep-b").value.trim();log(`【个人主页资料同步】请AI永久保留 userName="${S.userName}",userId="${S.userId}",userRegion="${S.userRegion}",status="${S.status}",bgm="${S.bgm}"`)}
    else{const r=REG[who];r.name=$("ep-n").value.trim();customNames[who]=r.name;r.sig=$("ep-s").value.trim();r.bgm=$("ep-b").value.trim();peerMeta[who]=Object.assign(peerMeta[who]||{},{sig:r.sig,bgm:r.bgm});log(`【好友资料与备注永久同步】请AI在KKT_DATA.roles["${who}"]中永久保留：name="${r.name}",sig="${r.sig}",bgm="${r.bgm}"`)}
    saveS();$("mdl").classList.remove("open");if($("pf-overlay").classList.contains("open"))KA.openProfile(who);KA.openRoom(S.cur,1);KA.refreshHome();toast("✅ 已保存并写入回执");
  },

  openVidLib(tab){
    if(tab)vidTab=tab;const m=$("mdl");m.classList.add("open");
    const ls=vidTab==="char"?S.videoImgs:S.myVideoImgs;
    m.innerHTML=`<div class="rd-sheet" onclick="event.stopPropagation()">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><b style="font-size:13px">📹 FaceTalk 双人视频镜头图库</b><span style="cursor:pointer" onclick="document.getElementById('mdl').classList.remove('open')">✕</span></div>
      <div style="display:flex;gap:6px;margin-bottom:8px"><div class="vid-tab ${vidTab==='char'?'on':''}" onclick="KA.swV('char')">👤 对方镜头 (${S.videoImgs.length})</div><div class="vid-tab ${vidTab==='user'?'on':''}" onclick="KA.swV('user')">🦢 我的镜头 (${S.myVideoImgs.length})</div></div>
      <div style="font-size:10px;color:var(--lmeta);margin-bottom:8px">填写「适用场景」与「图片直链」：接通视频时自动按环境匹配或随机抽取，点右上角小窗可自由互换大小画面！</div>
      ${ls.map((v,i)=>`<div class="am-row"><input class="am-inp" style="flex:.55" id="vs-${i}" value="${v.scene||''}" placeholder="场景(睡前/工作室)"><input class="am-inp" id="vu-${i}" value="${v.url||''}" placeholder="图片直链 URL"><button class="kh-btn" onclick="KA.delV(${i})">✕</button></div>`).join("")}
      <div style="display:flex;gap:6px;margin-top:10px"><button class="kh-btn" style="flex:1;padding:7px" onclick="KA.addV()">＋ 添加镜头</button><button class="sb-btn fast" style="flex:1;padding:7px" onclick="KA.svV()">💾 保存并写入回执</button></div>
    </div>`;
  },
  syncV(){const k=vidTab==="char"?"videoImgs":"myVideoImgs";S[k]=(S[k]||[]).map((v,i)=>({scene:$("vs-"+i)?$("vs-"+i).value.trim():v.scene,url:$("vu-"+i)?$("vu-"+i).value.trim():v.url}))},
  swV(t){KA.syncV();KA.openVidLib(t)},addV(){KA.syncV();S[vidTab==="char"?"videoImgs":"myVideoImgs"].push({scene:"",url:""});KA.openVidLib()},delV(i){KA.syncV();S[vidTab==="char"?"videoImgs":"myVideoImgs"].splice(i,1);KA.openVidLib()},
  svV(){
    KA.syncV();S.videoImgs=S.videoImgs.filter(x=>x.url||x.scene);S.myVideoImgs=S.myVideoImgs.filter(x=>x.url||x.scene);
    saveS();$("mdl").classList.remove("open");
    log(`【双人视频镜头库永久同步】请AI在后续KKT_DATA中永久保留：videoImgs=${JSON.stringify(S.videoImgs)}；myVideoImgs=${JSON.stringify(S.myVideoImgs)}`);
    KA.refreshHome();
    if($("call-modal").classList.contains("open")){const r=REG[S.cur];curCV=pickV(S.videoImgs,AVAS[r.avaKey],$("env-l").textContent,r.msgs);curUV=pickV(S.myVideoImgs,AVAS.user_profile,$("env-r").textContent,r.msgs);KA.applyVid()}
    toast("✅ 镜头库已保存并写入回执");
  },

  startCall(md){
    clearTimeout(cDial);clearInterval(cInt);stopMM();vidSwapped=false;hideSub=false;
    const r=REG[S.cur],c=$("call-modal"),cc=Object.assign({desc:"镜头接通，对方正看着屏幕等你说话。",emo:"calm",spd:"0.87",tts:"",kr:"네, 듣고 있어여.",cn:"「嗯，我在听呢。」"},D.call||{}),isV=(md==="video");
    curCV=pickV(S.videoImgs,AVAS[r.avaKey],$("env-l").textContent,r.msgs);curUV=pickV(S.myVideoImgs,AVAS.user_profile,$("env-r").textContent,r.msgs);
    c.classList.add("open");beep();
    c.innerHTML=`${isV&&curCV.url?`<div class="cm-vbg blur" id="cm-vbg" style="background-image:url('${curCV.url}')"></div><div class="cm-vgrad"></div>`:''}
    <div class="cm-layer" style="margin-top:24px"><div class="cm-ring-w"><div class="cm-ring"></div><div class="cm-ring r2"></div><div class="k-ava xl" style="width:82px;height:82px;border-radius:30px;z-index:2">${avaH(r.avaKey,r.group)}</div></div>
    <div style="font-size:20px;font-weight:900;margin-top:8px">${dn(r)}</div><div style="font-size:12.5px;color:#FEE500;margin-top:6px" id="cm-st">${isV?'페이스톡':'보이스톡'} 연결 중... (正在等待对方接听)</div></div>
    <div class="cm-layer" style="font-size:12px;opacity:.55">嘟…… 嘟……</div>
    <div class="cm-layer"><button class="cm-cir hang" onclick="KA.endCall('${md}',0)">✕</button></div>`;

    cDial=setTimeout(()=>{
      beep();if($("cm-st"))$("cm-st").textContent="상대방이 수락했습니다... (对方已接听)";
      cDial=setTimeout(()=>{
        cSec=1;
        const vLine=NO_TTS?`<div><b>“${cc.kr}”</b><div style="font-size:10.5px;opacity:.75;margin-top:3px">${cc.cn||''}</div></div>`:`<div onclick="KA.playMM(this)" data-emo="${cc.emo}" data-speed="${cc.spd}" data-tts="${cc.tts||cc.kr}" style="cursor:pointer"><span class="play-dot" style="background:#FEE500;color:#191919;padding:1px 6px;border-radius:8px;font-size:9.5px;font-weight:900;margin-right:5px">▶ 听原声</span><b>“${cc.kr}”</b><div style="font-size:10.5px;opacity:.75;margin-top:3px">${cc.cn||''}</div></div>`;
        if(isV){
          c.innerHTML=`<div class="cm-vbg" id="cm-vbg"></div><div class="cm-vgrad"></div>
          <div class="cm-layer" style="display:flex;justify-content:space-between;align-items:flex-start"><div style="text-align:left;text-shadow:0 1px 4px rgba(0,0,0,.8)"><div style="font-size:17px;font-weight:900">${dn(r)}</div><div style="font-size:12px;color:#FEE500;font-family:monospace;margin-top:2px" id="cm-tm">00:01</div></div><div class="cm-pip" id="cm-pip" onclick="KA.swapVid()"></div></div>
          <div class="cm-layer" style="margin-top:auto"><div class="cm-box" id="cm-sbox"><div style="font-size:10.5px;color:#EAE3F5;margin-bottom:5px">${cc.desc}</div>${vLine}<div style="display:flex;gap:5px;margin-top:8px"><input class="am-inp" id="ci" style="background:rgba(0,0,0,.45);color:#FFF" placeholder="在 FaceTalk 里对他说..."><button class="sb-btn fast" onclick="KA.sayCall()">回应</button></div></div>
            <div style="display:flex;gap:24px;justify-content:center"><button class="cm-cir" onclick="KA.toast('已静音')">🔇</button><button class="cm-cir hang" onclick="KA.endCall('video',1)">✕</button><button class="cm-cir" onclick="KA.toast('已免提')">🔊</button></div>
            <div class="cm-mini"><span onclick="KA.openVidLib(KA.isVidSwapped()?'user':'char')">📷 镜头库</span><span>·</span><span id="cm-sub-t" onclick="KA.togSub()">👁️ 隐藏字幕</span><span>·</span><span id="cm-sc" onclick="KA.swapVid()"></span></div></div>`;
          KA.applyVid();
        }else{
          c.innerHTML=`<div class="cm-layer"><div style="font-size:11px;color:#FEE500;font-weight:800">📞 VOICETALK ∣ 语音通话中</div><div style="font-size:20px;font-weight:900;margin-top:6px">${dn(r)}</div><div style="font-size:12px;font-family:monospace;opacity:.8;margin-top:3px" id="cm-tm">00:01</div><div class="k-ava xl" style="width:80px;height:80px;border-radius:30px;margin:18px auto">${avaH(r.avaKey,r.group)}</div></div>
          <div class="cm-layer cm-box"><div style="font-size:10.5px;color:#EAE3F5;margin-bottom:5px">${cc.desc}</div>${vLine}<div style="display:flex;gap:5px;margin-top:8px"><input class="am-inp" id="ci" style="background:rgba(0,0,0,.45);color:#FFF" placeholder="在语音里说话..."><button class="sb-btn fast" onclick="KA.sayCall()">回应</button></div></div>
          <div class="cm-layer" style="display:flex;gap:24px;justify-content:center"><button class="cm-cir" onclick="KA.toast('已静音')">🔇</button><button class="cm-cir hang" onclick="KA.endCall('voice',1)">✕</button><button class="cm-cir" onclick="KA.toast('已免提')">🔊</button></div>`;
        }
        cInt=setInterval(()=>{cSec++;if($("cm-tm"))$("cm-tm").textContent=String(Math.floor(cSec/60)).padStart(2,"0")+":"+String(cSec%60).padStart(2,"0")},1000);
      },700);
    },1800);
  },
  applyVid(){const big=vidSwapped?curUV:curCV,sml=vidSwapped?curCV:curUV;if($("cm-vbg"))$("cm-vbg").style.backgroundImage=big.url?`url('${big.url}')`:"";if($("cm-pip"))$("cm-pip").innerHTML=(sml.url?`<img src="${sml.url}">`:`<div style="font-size:22px">🙂</div>`)+`<span class="cm-pip-tag">${vidSwapped?'点看对方':'点放大我'}</span>`;if($("cm-sc"))$("cm-sc").textContent=`${vidSwapped?'我的画面':'对方画面'}·${big.label}`},
  swapVid(){vidSwapped=!vidSwapped;KA.applyVid()},
  togSub(){hideSub=!hideSub;if($("cm-sbox"))$("cm-sbox").style.display=hideSub?"none":"block";if($("cm-sub-t"))$("cm-sub-t").textContent=hideSub?"👁️ 显示字幕":"👁️ 隐藏字幕"},
  endCall(md,ok){clearTimeout(cDial);clearInterval(cInt);stopMM();const d=$("cm-tm")?$("cm-tm").textContent:"00:00";$("call-modal").classList.remove("open");log(ok?`【通话结束】与「${dn(REG[S.cur])}」${md==='video'?'视频':'语音'}通话时长 ${d}`:`【取消呼叫】取消了向「${dn(REG[S.cur])}」的呼叫`);toast(ok?`通话结束 (${d})`:"已取消呼叫")},
  sayCall(){const v=$("ci").value.trim();if(!v)return;log(`【通话对话】我对「${dn(REG[S.cur])}」说：“${v}”`);$("ci").value="";toast("已记录通话发言")},

  refreshHome(){
    $("u-home-ava").innerHTML=uAvaH();$("u-nm-t").textContent=S.userName;$("u-st-txt").textContent=S.status;$("u-bgm-t").textContent=S.bgm;
    $("w-bal-txt").textContent="₩ "+S.wal.toLocaleString();$("g-tgt").textContent=dn(REG[S.cur]);
    if($("mm-key"))$("mm-key").value=MM_CFG.apiKey||"";if($("mm-vid"))$("mm-vid").value=MM_CFG.voiceId||"";updMMStat();
    $("vid-stat").textContent=`对方(${S.videoImgs.length}张) · 我方(${S.myVideoImgs.length}张)｜接通后点右上角小窗可自由互换放大`;
    $("fav-cnt").textContent=S.favs.length+" 条";
    $("fav-list").innerHTML=S.favs.length?S.favs.map((f,i)=>`<div style="padding:6px 8px;background:var(--inp);border-radius:8px;margin-bottom:5px;font-size:11px"><div style="display:flex;justify-content:space-between;color:var(--lmeta);font-size:9.5px"><span>${f.who} · ${f.time||''}</span><span style="color:#FF3B30;cursor:pointer" onclick="KA.delFav(${i})">删</span></div><div style="margin-top:2px">${f.text}</div></div>`).join(""):`<div style="font-size:10px;color:var(--lmeta)">点击聊天气泡选「⭐ 收藏」即可永久存入这里</div>`;
    $("box-bts").innerHTML=["rm","jin","suga","jhope","jimin","v","jk"].map(k=>{const r=REG[k],isLead=(k===S.cur);return`<div class="am-row"><span class="am-lbl">${isLead?'★':''}${k.toUpperCase()}</span><input class="am-inp" style="flex:.55" id="rr-${k}" value="${r.realName}" placeholder="本名"><input class="am-inp" style="flex:.55" id="rn-${k}" value="${r.name}" placeholder="备注"><input class="am-inp" id="ai-${k}" value="${AVAS[k]||''}" placeholder="直链"><button class="am-save" onclick="KA.saveRole('${k}',0)">保存</button></div>`}).join("");
    const fams=["user_profile:我的主页","bestie:闺蜜","mom:妈妈","dad:爸爸","brother:哥哥","sister:姐姐","assistant:助理"];
    $("box-fam").innerHTML=fams.map(s=>{const[k,l]=s.split(":");if(k==="user_profile")return`<div class="am-row"><span class="am-lbl">${l}</span><input class="am-inp" id="ai-${k}" value="${AVAS[k]||''}" placeholder="我的头像直链(同步气泡)..."><button class="am-save" onclick="KA.saveRole('${k}',0)">保存</button></div>`;const r=REG[k];return`<div class="am-row"><span class="am-lbl">${l}</span><input class="am-inp" style="flex:.55" id="rr-${k}" value="${r.realName}" placeholder="本名"><input class="am-inp" style="flex:.55" id="rn-${k}" value="${r.name}" placeholder="备注"><input class="am-inp" id="ai-${k}" value="${AVAS[k]||''}" placeholder="直链"><button class="am-save" onclick="KA.saveRole('${k}',0)">保存</button></div>`}).join("");
    $("box-cust").innerHTML=["custom_1","custom_2","custom_3"].map(k=>{const r=REG[k];return`<div class="am-row"><input class="am-inp" style="flex:.45" id="rr-${k}" value="${r.realName.includes('空槽')?'':r.realName}" placeholder="本名"><input class="am-inp" style="flex:.45" id="rn-${k}" value="${r.name}" placeholder="备注"><input class="am-inp" style="flex:.35" id="cr-${k}" value="${r.relation.includes('自定义')?'':r.relation}" placeholder="关系"><input class="am-inp" id="ai-${k}" value="${AVAS[k]||''}" placeholder="直链"><button class="am-save" onclick="KA.saveRole('${k}',1)">入驻</button></div>`}).join("");
  },
  saveRole(k,isC){
    const u=$("ai-"+k).value.trim();AVAS[k]=u;userAvas[k]=u;
    if(k==="user_profile"){log(`【我的头像更新】请AI在KKT_DATA顶层永久保留 userAva="${u}"`);toast("✅ 我的头像已保存并写入回执");KA.openRoom(S.cur,1)}
    else{const r=REG[k],ri=$("rr-"+k),ni=$("rn-"+k);if(ri&&ri.value.trim()){r.realName=ri.value.trim();customRealNames[k]=r.realName}if(ni){r.name=ni.value.trim();customNames[k]=r.name}if(isC){r.relation=$("cr-"+k).value.trim()||"好友";r.unlocked=true;manualUnlocks[k]=true}log(`【角色配置永久同步】请AI在KKT_DATA.roles["${k}"]中永久保留：realName="${r.realName}",name="${r.name}",relation="${r.relation}",ava="${u}"`);toast(`✅ 已保存「${dn(r)}」并写入回执`)}
    saveS();KA.refreshHome();KA.renderAll();
  },
  openAddNpc(){const m=$("mdl");m.classList.add("open");m.innerHTML=`<div class="rd-sheet" onclick="event.stopPropagation()"><b>＋ 新增任意联系人 / NPC</b><input class="am-inp" id="nn-r" placeholder="真实本名 (必填)" style="width:100%;margin:8px 0 6px;padding:7px"><input class="am-inp" id="nn-n" placeholder="专属备注 (选填)" style="width:100%;margin-bottom:6px;padding:7px"><input class="am-inp" id="nn-a" placeholder="头像直链 (选填)" style="width:100%;margin-bottom:10px;padding:7px"><button class="sb-btn fast" style="width:100%;padding:8px" onclick="KA.doAddNpc()">添加并开聊</button></div>`},
  doAddNpc(){const rn=$("nn-r").value.trim();if(!rn)return toast("请填本名");const id="npc_"+Date.now(),nm=$("nn-n").value.trim(),u=$("nn-a").value.trim();REG[id]=mkR(id,true,"好友",rn,0);REG[id].name=nm;if(u){AVAS[id]=u;userAvas[id]=u}log(`【新增联系人永久同步】槽位[${id}]本名"${rn}",备注"${nm}",头像直链"${u}"`);$("mdl").classList.remove("open");KA.openRoom(id)},
  topUp(){S.wal+=100000;saveS();log(`【钱包余额同步】零花钱充值 +₩100,000，当前余额 ₩${S.wal.toLocaleString()}`);KA.refreshHome();toast("💰 已充值 ₩100,000")},
  sendGift(nm,pr){if(S.wal<pr)return toast("⚠️ 钱包余额不足");S.wal-=pr;REG[S.cur].msgs.push({type:"my",text:`🎁 [선물하기] 赠送了《${nm}》(₩${pr.toLocaleString()})`,time:"방금"});log(`【赠送礼物】花费 ₩${pr.toLocaleString()} 在「${dn(REG[S.cur])}」会话中送出《${nm}》`);KA.refreshHome();KA.openRoom(S.cur)},
  toggleGate(id){REG[id].unlocked=!REG[id].unlocked;manualUnlocks[id]=REG[id].unlocked;saveS();log(`【会话开关同步】我${REG[id].unlocked?'解锁显示':'隐藏'}了「${dn(REG[id])}」的聊天会话`);KA.renderAll()},

  renderAll(){
    $("gate-grid").innerHTML=Object.values(REG).filter(c=>c.isPreset).map(c=>`<span class="gate-chip ${c.unlocked?'unlocked':''}" onclick="KA.toggleGate('${c.id}')">${c.unlocked?'✓ ':'+ '}${dn(c)}</span>`).join("");
    const ul=Object.values(REG).filter(c=>c.unlocked);let tot=0;
    $("chats-box").innerHTML=ul.map(c=>{
      tot+=(c.unread||0);const l=[...c.msgs].pop()||{};
      let pv=(l.kr||l.text||"暂无新消息").replace(/<[^>]+>/g,"");
      if(l.type==="st"||l.type==="my_st")pv=`[이모티콘: ${getSt(l.stickerId).name}]`;
      else if(l.type==="pay")pv=`[송금: ${l.amt}]`;else if(l.type==="music"||l.type==="my_music")pv=`[♫ ${l.name}]`;else if(l.type==="voice"||l.type==="my_voice")pv=`[음성메시지 ${l.dur}]`;
      return`<div class="c-item" onclick="KA.openRoom('${c.id}')"><div style="display:flex;align-items:center;gap:10px"><div class="k-ava">${avaH(c.avaKey,c.group)}</div><div><div class="fn-txt">${dn(c)}${c.group&&c.members?` <span style="font-size:11px;color:var(--lmeta)">(${c.members})</span>`:""} <span class="rel-tag">${c.relation}</span></div><div class="fs-txt">${pv}</div></div></div><div style="text-align:right"><div style="font-size:9px;color:var(--lmeta)">${c.time}</div>${c.unread?`<span class="u-badge">${c.unread}</span>`:''}</div></div>`;
    }).join("");
    $("u-tot").textContent=tot||"✓";
    $("top-chips").innerHTML=ul.map(c=>`<div class="st-pill ${c.id===S.cur?'on':''}" onclick="KA.openRoom('${c.id}')"><div class="st-ring" onclick="event.stopPropagation();KA.openProfile('${c.id}')">${avaH(c.avaKey,c.group)}</div><span>${dn(c)}</span></div>`).join("");
    const fds=ul.filter(c=>c.feed);
    $("feed-box").innerHTML=fds.length?fds.map(c=>`<div class="card-box"><div style="display:flex;align-items:center;gap:8px;margin-bottom:6px"><div class="k-ava sm" onclick="KA.openProfile('${c.id}')">${avaH(c.avaKey,0)}</div><div><div class="fn-txt">${dn(c)}</div><div style="font-size:9px;color:var(--lmeta)">${c.feed.time}</div></div></div><div style="padding:8px 10px;background:var(--inp);border-radius:8px;border-left:3px solid var(--acc);font-size:12px">${c.feed.kr}<div style="font-size:10px;color:var(--ps);margin-top:3px">${c.feed.cn||''}</div></div><button class="pf-lk-btn ${c.feed.liked?'on':''}" onclick="KA.likeFeed('${c.id}')">${c.feed.liked?'♥':'♡'} 点赞 (${c.feed.likes})</button></div>`).join(""):`<div class="card-box" style="text-align:center;color:var(--lmeta);font-size:11px">暂无最新动态</div>`;
  },

  openRoom(id,keep){
    if(!REG[id])id=Object.keys(REG).find(k=>REG[k].unlocked)||"rm";S.cur=id;const rm=REG[id];rm.unread=0;
    $("r-title").textContent=dn(rm);$("r-cnt-tag").textContent=(rm.group&&rm.members)?`(${rm.members})`:"";$("g-tgt").textContent=dn(rm);$("tr-btn").textContent=S.showAllTr?"🌐显":"🌐藏";
    const gn=$("grp-notice");if(rm.group&&rm.notice){gn.style.display="block";gn.textContent="📢 群公告："+rm.notice}else gn.style.display="none";
    const sb=$("stream-box"),pt=sb.scrollTop;sb.innerHTML="";
    if(!rm.msgs.length)sb.innerHTML=`<div class="d-line"><span>暂无聊天消息 · 可在下方输入框主动发消息</span></div>`;
    const ua=uAvaH();
    rm.msgs.forEach((m,i)=>{
      const trVal=m.cn||m.stt||"",trOn=!!trVal&&(m.showTr!==undefined?m.showTr:S.showAllTr);
      const pop=openPop===i?`<div class="pop-menu ${i<=1?'down':''}"><span onclick="KA.doQt(${i},event)">↩ 引用</span>${trVal?`<span onclick="KA.doTr(${i},event)">🌐 ${trOn?'藏译':'译文'}</span>`:''}<span onclick="KA.doFav(${i},event)">⭐ 收藏</span></div>`:"";
      const qtIn=m.quote?`<div class="qt-in"><b>${m.quote.sender||''}</b>${m.quote.sender?'：':''}${m.quote.text||m.quote}</div>`:"";
      const trH=trVal?`<div class="tr-out ${trOn?'':'hide'}">${trVal}</div>`:"";
      if(m.type==="date")sb.innerHTML+=`<div class="d-line"><span>${m.text}</span></div>`;
      else if(m.type==="sys")sb.innerHTML+=`<div class="sys-ban"><span>${m.text}</span></div>`;
      else if(m.type==="my")sb.innerHTML+=`<div class="m-row"><div class="m-meta r"><span class="rcpt-txt">읽음</span><span class="tm-txt">${m.time||"방금"}</span></div><div class="m-col">${pop}<div class="b-my" onclick="KA.tapBub(${i},event)">${qtIn}${m.text}</div></div><div class="k-ava sm" onclick="KA.openProfile('me')">${ua}</div></div>`;
      else if(m.type==="my_voice")sb.innerHTML+=`<div class="m-row"><div class="m-meta r"><span class="rcpt-txt">읽음</span><span class="tm-txt">방금</span></div><div class="m-col">${pop}<div class="voice-bubble my" onclick="this.classList.toggle('playing')"><div class="vb-top"><div class="vb-play">▶</div><div class="vb-waves"><i style="height:6px"></i><i style="height:13px"></i><i style="height:8px"></i><i style="height:12px"></i></div><b>${m.dur}</b></div></div><div class="tr-out">${m.stt}</div></div><div class="k-ava sm" onclick="KA.openProfile('me')">${ua}</div></div>`;
      else if(m.type==="my_st"){const s=getSt(m.stickerId);sb.innerHTML+=`<div class="m-row"><div class="m-meta r"><span class="rcpt-txt">읽음</span><span class="tm-txt">${m.time||"방금"}</span></div><div class="emo-b"><div class="emo-box"><img src="${s.url}"></div><div class="emo-cap">#${String(s.id).padStart(2,"0")} ${s.name}</div></div><div class="k-ava sm" onclick="KA.openProfile('me')">${ua}</div></div>`}
      else if(m.type==="my_music")sb.innerHTML+=`<div class="m-row"><div class="m-meta r"><span class="rcpt-txt">읽음</span><span class="tm-txt">${m.time||"방금"}</span></div><span style="font-size:12px;opacity:.5;cursor:pointer;align-self:center" onclick="KA.tapBub(${i},event)">⋯</span><div class="m-col">${pop}<div class="mus-c my" onclick="KA.playMusic(this,'${id}',${i})"><div class="mus-top"><div class="mus-disc">♫</div><div style="flex:1;min-width:0"><div style="font-size:12px;font-weight:800">${m.name}</div><div style="font-size:10px;opacity:.75">${m.artist} · ${m.dur||''}</div></div></div>${m.lyric?`<div style="font-size:10px;opacity:.8;margin-top:5px;padding-top:4px;border-top:.5px solid rgba(0,0,0,.1)">${m.lyric}</div>`:''}</div></div><div class="k-ava sm" onclick="KA.openProfile('me')">${ua}</div></div>`;
      else{
        const fk=m.from&&REG[m.from]?m.from:null,isMus=(m.type==="music"||m.type==="my_music");
        const sName=(!isMus&&m.name)||m.sender||(fk?dn(REG[fk]):dn(rm)),sRel=m.rel||(fk?REG[fk].relation:(rm.group?"":rm.relation));
        const sAva=m.ava?`<img src="${m.ava}">`:(fk?avaH(fk,0):((!isMus&&m.name)&&rm.group?SVG:avaH(rm.avaKey,0)));
        const drf=m.drf?`<div class="drf-box">⌫ 删改草稿：${m.drf}</div>`:"",atH=m.at?`<span class="at-tag">@提及你</span>`:"";
        if(m.type==="peer")sb.innerHTML+=`<div class="p-row"><div class="k-ava sm" onclick="KA.openProfile('${fk||id}')">${sAva}</div><div class="p-col">${pop}<div class="p-name" onclick="KA.openProfile('${fk||id}')"><span>${sName}</span>${sRel?`<span class="rel-tag">${sRel}</span>`:''}</div><div class="b-line"><div class="b-peer" onclick="KA.tapBub(${i},event)">${drf}${qtIn}${atH}${m.kr||m.text||""}</div><div class="m-meta"><span class="rcpt-txt">${rm.group?'':'읽음'}</span><span class="tm-txt">${m.time||""}</span></div></div>${trH}</div></div>`;
        else if(m.type==="music")sb.innerHTML+=`<div class="p-row"><div class="k-ava sm" onclick="KA.openProfile('${fk||id}')">${sAva}</div><div class="p-col">${pop}<div class="p-name" onclick="KA.openProfile('${fk||id}')"><span>${sName}</span>${sRel?`<span class="rel-tag">${sRel}</span>`:''}</div><div class="b-line"><div class="mus-c" onclick="KA.playMusic(this,'${id}',${i})"><div class="mus-top"><div class="mus-disc">♫</div><div style="flex:1;min-width:0"><div style="font-size:12px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${m.name}</div><div style="font-size:10px;color:var(--ps)">${m.artist} · ${m.dur||''}</div></div></div>${m.lyric?`<div style="font-size:10px;color:var(--ps);margin-top:5px;padding-top:4px;border-top:.5px solid var(--line)">${m.lyric}</div>`:''}</div><span style="font-size:12px;opacity:.5;cursor:pointer;align-self:center" onclick="KA.tapBub(${i},event)">⋯</span><div class="m-meta"><span class="rcpt-txt">읽음</span><span class="tm-txt">${m.time||""}</span></div></div></div></div>`;
        else if(m.type==="live")sb.innerHTML+=`<div class="p-row"><div class="k-ava sm" onclick="KA.openProfile('${fk||id}')">${sAva}</div><div class="p-col"><div class="p-name"><span>${sName}</span></div><div class="b-line"><div class="live-box">${m.text}</div><div class="m-meta"><span class="tm-txt">${m.time||""}</span></div></div></div></div>`;
        else if(m.type==="st"){const s=getSt(m.stickerId);sb.innerHTML+=`<div class="p-row"><div class="k-ava sm" onclick="KA.openProfile('${fk||id}')">${sAva}</div><div class="p-col"><div class="p-name"><span>${sName}</span></div><div class="b-line"><div class="emo-b"><div class="emo-box"><img src="${s.url}"></div><div class="emo-cap">#${String(s.id).padStart(2,"0")} ${s.name}</div></div><div class="m-meta"><span class="tm-txt">${m.time||""}</span></div></div></div></div>`}
        else if(m.type==="voice")sb.innerHTML+=`<div class="p-row"><div class="k-ava sm" onclick="KA.openProfile('${fk||id}')">${sAva}</div><div class="p-col">${pop}<div class="p-name"><span>${sName}</span></div><div class="b-line"><div class="voice-bubble peer" onclick="event.stopPropagation();KA.playMM(this)" data-emo="${m.emo||'calm'}" data-speed="${m.spd||'0.87'}" data-tts="${m.tts||''}"><div class="vb-top"><div class="vb-play">▶</div><div class="vb-waves"><i style="height:6px"></i><i style="height:13px"></i><i style="height:8px"></i><i style="height:12px"></i></div><b style="font-size:11px">${m.dur}${NO_TTS?'':' (真声)'}</b></div></div><span style="font-size:12px;opacity:.5;cursor:pointer" onclick="KA.tapBub(${i},event)">⋯</span></div>${trH}</div></div>`;
        else if(m.type==="pay")sb.innerHTML+=`<div class="p-row"><div class="k-ava sm" onclick="KA.openProfile('${fk||id}')">${sAva}</div><div class="p-col"><div class="p-name"><span>${sName}</span></div><div class="pay-c"><div class="pc-hd"><span>💬 pay 송금</span><span>${m.claimed?'✓ 수령완료':'송금봉투'}</span></div><div class="pc-bd"><b style="font-size:13.5px">${m.amt}</b><div>${m.kr||''}</div><div style="color:var(--ps)">${m.cn||''}</div><div class="pc-btn" onclick="KA.claimPay('${id}',${i})">${m.claimed?'✓✓ 已存入钱包':'송금 받기 (点击收款)'}</div></div></div></div></div>`;
      }
    });
    KA.renderAll();if(!keep){KA.switchView("view-room",2);sb.scrollTop=sb.scrollHeight}else sb.scrollTop=pt;
  },
  claimPay(id,i){const m=REG[id].msgs[i];if(m.claimed)return;m.claimed=true;S.wal+=(m.raw||150000);KA.refreshHome();log(`【收款回执】领取了「${dn(REG[id])}」的转账 ${m.amt}`);KA.openRoom(id,1);toast("💰 已收款 "+m.amt)},
  toggleVPanel(){$("st-studio").classList.remove("open");$("v-panel").classList.toggle("open")},
  sendVoice(){const txt=$("v-txt").value.trim();if(!txt)return;const dur="0:"+String(Math.min(59,Math.max(1,+$("v-sec").value||4))).padStart(2,"0");REG[S.cur].msgs.push({type:"my_voice",dur,stt:txt,time:"방금"});$("v-txt").value="";KA.toggleVPanel();log(`【发送语音条】我在「${dn(REG[S.cur])}」发送 ${dur} 语音：“${txt}”`);KA.openRoom(S.cur)},
  sendMsg(){const v=$("k-inp").value.trim();if(!v)return;REG[S.cur].msgs.push({type:"my",text:v,quote:curQt||undefined,time:"방금"});log(curQt?`【引用回复】我在「${dn(REG[S.cur])}」引用「${curQt.sender}：${curQt.text}」回复：“${v}”`:`【发送消息】我在「${dn(REG[S.cur])}」发送：“${v}”`);$("k-inp").value="";KA.clearQt();KA.openRoom(S.cur)},
  renderSt(cat){curCat=cat;const ls=cat==="all"?ST:ST.filter(s=>s.cat===cat);$("ss-grid").innerHTML=ls.map(s=>`<div class="ss-card ${selSt&&selSt.id===s.id?'selected':''}" onclick="KA.pkSt(${s.id})"><div class="ss-iw"><img src="${s.url}" loading="lazy"><span class="ss-id">#${String(s.id).padStart(2,"0")}</span></div><div style="font-size:8px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:100%;text-align:center">${s.name}</div></div>`).join("")},
  filtSt(cat,el){document.querySelectorAll(".ss-tab").forEach(x=>x.classList.remove("on"));el.classList.add("on");KA.renderSt(cat)},
  toggleSt(){$("v-panel").classList.remove("open");const p=$("st-studio");p.classList.toggle("open");if(p.classList.contains("open"))KA.renderSt(curCat)},
  pkSt(id){selSt=getSt(id);const im=$("sp-img");im.src=selSt.url;im.style.display="block";$("sp-tit").textContent=`已选 #${String(id).padStart(2,"0")}：${selSt.name}`;$("sp-btn").classList.add("ready");KA.renderSt(curCat)},
  confirmSt(){if(!selSt)return;REG[S.cur].msgs.push({type:"my_st",stickerId:selSt.id,time:"방금"});log(`【发送表情包】我在「${dn(REG[S.cur])}」发送了表情包（stickerId:${selSt.id}，［${selSt.name}］）`);selSt=null;$("st-studio").classList.remove("open");KA.openRoom(S.cur)},
  switchView(v,idx){document.querySelectorAll(".k-page").forEach(p=>p.classList.remove("show"));$(v).classList.add("show");document.querySelectorAll(".k-tab").forEach((t,i)=>t.classList.toggle("on",i===idx));if(v==="view-home")KA.refreshHome();else KA.renderAll()},
  openDrawer(){const m=$("mdl"),ch=D.chips||[];m.classList.add("open");m.innerHTML=`<div class="rd-sheet" onclick="event.stopPropagation()"><div style="display:flex;justify-content:space-between;font-weight:800;font-size:13px"><span>📝 KKT 剧情·语音·资料·镜头回执</span><span style="cursor:pointer" onclick="document.getElementById('mdl').classList.remove('open')">✕</span></div><div style="display:flex;flex-wrap:wrap;gap:4px;margin-top:7px">${ch.map((c,i)=>`<span class="gate-chip unlocked" onclick="KA.addChip(${i})">${c[0]}</span>`).join("")}</div><textarea id="rd-ta" class="am-inp" style="width:100%;height:96px;margin:8px 0;padding:7px">${getRcpt()}</textarea><div style="display:flex;gap:6px"><button class="sb-btn fast" style="flex:1;padding:8px" onclick="KA.cpDrawer()">📋 复制回执</button><button class="sb-btn edit" onclick="S.logs=[];$('r-cnt').textContent='0';$('rd-ta').value=getRcpt()">🗑️ 清空</button></div></div>`},
  addChip(i){const c=(D.chips||[])[i];if(!c)return;log(c[1]||c[0]);if($("rd-ta"))$("rd-ta").value=getRcpt();toast("✅ 已加入回执")},
  cpDrawer(){cpTxt($("rd-ta").value,null,"");$("mdl").classList.remove("open")},
  fastCopy(){cpTxt(getRcpt(),$("fast-b"),`⚡ 秒拷回执 (<span id="r-cnt">${S.logs.length}</span>)`)}
};
KA.setTheme(S.th);KA.refreshHome();KA.openRoom(S.cur);
})();
