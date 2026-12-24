(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(s){if(s.ep)return;s.ep=!0;const o=t(s);fetch(s.href,o)}})();function jo(n=0,e=0,t=0){return{x:n,y:e,z:t}}function vg(n=0,e=0,t=0,i=1){return{x:n,y:e,z:t,w:i}}function Hn(n,e,t,i){return n.x=e,n.y=t,n.z=i,n}function bn(n,e){return n.x=e.x,n.y=e.y,n.z=e.z,n}function _r(n,e,t){return n.x=e.x-t.x,n.y=e.y-t.y,n.z=e.z-t.z,n}function Ru(n,e,t,i){return n.x=e.x+t.x*i,n.y=e.y+t.y*i,n.z=e.z+t.z*i,n}function Ea(n){return Math.sqrt(n.x*n.x+n.y*n.y+n.z*n.z)}function Aa(n,e,t=0,i=0,s=1){const o=e.x*e.x+e.y*e.y+e.z*e.z;if(!Number.isFinite(o)||o<1e-10)return n.x=t,n.y=i,n.z=s,n;const a=1/Math.sqrt(o);return n.x=e.x*a,n.y=e.y*a,n.z=e.z*a,n}function Lu(n,e,t,i){const s=Fe(i,0,1);return n.x=e.x+(t.x-e.x)*s,n.y=e.y+(t.y-e.y)*s,n.z=e.z+(t.z-e.z)*s,n}function Wl(n,e){const t=n.x-e.x,i=n.y-e.y,s=n.z-e.z;return t*t+i*i+s*s}function Yo(n,e){return Math.sqrt(Wl(n,e))}function Fe(n,e,t){return!Number.isFinite(n)||n<e?e:n>t?t:n}function Ns(n,e,t){return n+(e-n)*Fe(t,0,1)}function bc(n){let e=n;for(;e>Math.PI;)e-=Math.PI*2;for(;e<-Math.PI;)e+=Math.PI*2;return e}function rp(n,e,t,i){const s=e*.5,o=Fe(t,-1.45,1.45)*.5,a=i*.5,r=Math.cos(s),c=Math.sin(s),l=Math.cos(o),u=Math.sin(o),p=Math.cos(a),f=Math.sin(a);n.x=r*u*p+c*l*f,n.y=c*l*p-r*u*f,n.z=r*l*f-c*u*p,n.w=r*l*p+c*u*f;const d=n.x*n.x+n.y*n.y+n.z*n.z+n.w*n.w;if(!Number.isFinite(d)||d<1e-10)return n.x=0,n.y=0,n.z=0,n.w=1,n;const v=1/Math.sqrt(d);return n.x*=v,n.y*=v,n.z*=v,n.w*=v,n}function _g(n,e,t,i){const s=Fe(i,0,1);let o=t.x,a=t.y,r=t.z,c=t.w,l=e.x*o+e.y*a+e.z*r+e.w*c;l<0&&(l=-l,o=-o,a=-a,r=-r,c=-c);let u,p;if(l>.9995)u=1-s,p=s;else{const v=Math.acos(Fe(l,-1,1)),_=Math.sin(v);Math.abs(_)<1e-6?(u=1-s,p=s):(u=Math.sin((1-s)*v)/_,p=Math.sin(s*v)/_)}n.x=e.x*u+o*p,n.y=e.y*u+a*p,n.z=e.z*u+r*p,n.w=e.w*u+c*p;const f=n.x*n.x+n.y*n.y+n.z*n.z+n.w*n.w;if(!Number.isFinite(f)||f<1e-10)return n.x=0,n.y=0,n.z=0,n.w=1,n;const d=1/Math.sqrt(f);return n.x*=d,n.y*=d,n.z*=d,n.w*=d,n}function xg(n){let e=n.seed|0;return e===0&&(e=1831565813),e^=e<<13,e^=e>>>17,e^=e<<5,n.seed=e,(e>>>0&268435455)/268435456}function Go(n,e,t){const i=t-e+1;return e+Math.floor(xg(n)*i)}const Pu={tireLateralGrip:1.18,pacejkaB:8.5,pacejkaC:1.55,pacejkaD:1,driftRearGripMult:.48,yawDampingTorque:6200,maxSteerRad:.56,engineForceN:26e3,nitroImpulseN:34e3,nitroDrainPerSec:28,rigMassKg:1950,suspStiffnessAsphalt:42e3,suspDampingAsphalt:5600,suspStiffnessCoral:28e3,suspDampingCoral:4200,rideHeightAsphaltM:.62,rideHeightCoralM:.96,hurricaneGripMult:.68,harpoonMaxRangeM:58,harpoonProjectileSpeedMps:145,harpoonSpringK:4800,harpoonDamperC:850,harpoonReelSpeedMps:16,harpoonReelForceN:22e3,armorPlateBreakForceN:26e3,thermiteBreakMult:.62,moveSpeedMps:7.4,sprintSpeedMps:11.2,meleeHitstopMs:65,meleeLightDamage:24,meleeHeavyDamage:52,dismemberThresholdRatio:.35,dodgeDurationMs:480,dodgeSpeedMps:12.5,dodgeIframeStartMs:50,dodgeIframeEndMs:300,parryWindowMs:220,inputBufferMs:150,coyoteTimeMs:120,signCooldownArcSnapSec:5.5,signCooldownSlagFlareSec:7,signCooldownKineticWardSec:10,signCooldownSirenHexSec:14,sirenHexDurationSec:8,toxicityPerDecoction:42,toxicityDecayPerSec:1.6,toxicityBerserkThreshold:75,toxicityBerserkDamageMult:1.55,toxicityBleedHpPerSec:2.2,heatEscalationMult:1,cloutWitnessMult:1.25,heatDecayPerSec:1.4};function Mg(){return{...Pu}}const Pc=[{key:"tireLateralGrip",label:"Tire Lateral Grip",group:"VEHICLE",min:.4,max:2.5,step:.02,unit:"mu"},{key:"pacejkaB",label:"Pacejka Stiffness B",group:"VEHICLE",min:3,max:18,step:.2,unit:""},{key:"pacejkaC",label:"Pacejka Shape C",group:"VEHICLE",min:1,max:2.4,step:.05,unit:""},{key:"pacejkaD",label:"Pacejka Peak D",group:"VEHICLE",min:.5,max:1.8,step:.05,unit:""},{key:"driftRearGripMult",label:"Drift Rear Grip Mult",group:"VEHICLE",min:.15,max:1,step:.02,unit:"x"},{key:"yawDampingTorque",label:"Yaw Damping Torque",group:"VEHICLE",min:1e3,max:15e3,step:250,unit:"Nm"},{key:"maxSteerRad",label:"Max Steer Angle",group:"VEHICLE",min:.25,max:.85,step:.01,unit:"rad"},{key:"engineForceN",label:"V8 Engine Force",group:"VEHICLE",min:1e4,max:5e4,step:500,unit:"N"},{key:"nitroImpulseN",label:"Nitro-Ichor Force",group:"VEHICLE",min:1e4,max:65e3,step:1e3,unit:"N"},{key:"nitroDrainPerSec",label:"Nitro Drain Rate",group:"VEHICLE",min:5,max:60,step:1,unit:"/s"},{key:"rigMassKg",label:"Fury-Rig Mass",group:"VEHICLE",min:1100,max:3500,step:50,unit:"kg"},{key:"suspStiffnessAsphalt",label:"Asphalt Susp Stiffness",group:"VEHICLE",min:18e3,max:7e4,step:1e3,unit:"N/m"},{key:"suspDampingAsphalt",label:"Asphalt Susp Damping",group:"VEHICLE",min:1500,max:12e3,step:250,unit:"Ns/m"},{key:"suspStiffnessCoral",label:"Coral Susp Stiffness",group:"VEHICLE",min:12e3,max:55e3,step:1e3,unit:"N/m"},{key:"suspDampingCoral",label:"Coral Susp Damping",group:"VEHICLE",min:1200,max:1e4,step:250,unit:"Ns/m"},{key:"rideHeightAsphaltM",label:"Ride Height Asphalt",group:"VEHICLE",min:.35,max:.9,step:.02,unit:"m"},{key:"rideHeightCoralM",label:"Ride Height Coral",group:"VEHICLE",min:.65,max:1.4,step:.02,unit:"m"},{key:"hurricaneGripMult",label:"Hurricane Grip Mult",group:"VEHICLE",min:.3,max:1,step:.02,unit:"x"},{key:"harpoonMaxRangeM",label:"Harpoon Max Range",group:"HARPOON",min:25,max:95,step:1,unit:"m"},{key:"harpoonProjectileSpeedMps",label:"Harpoon Speed",group:"HARPOON",min:60,max:240,step:5,unit:"m/s"},{key:"harpoonSpringK",label:"Winch Spring K",group:"HARPOON",min:1500,max:12e3,step:250,unit:"N/m"},{key:"harpoonDamperC",label:"Winch Damper C",group:"HARPOON",min:200,max:3e3,step:50,unit:"Ns/m"},{key:"harpoonReelSpeedMps",label:"Winch Reel Speed",group:"HARPOON",min:6,max:32,step:1,unit:"m/s"},{key:"harpoonReelForceN",label:"Winch Reel Force",group:"HARPOON",min:8e3,max:45e3,step:1e3,unit:"N"},{key:"armorPlateBreakForceN",label:"Plate Break Force",group:"HARPOON",min:1e4,max:6e4,step:1e3,unit:"N"},{key:"thermiteBreakMult",label:"Thermite Break Mult",group:"HARPOON",min:.3,max:1,step:.02,unit:"x"},{key:"moveSpeedMps",label:"Foot Move Speed",group:"COMBAT",min:4,max:12,step:.2,unit:"m/s"},{key:"sprintSpeedMps",label:"Sprint Speed",group:"COMBAT",min:7,max:18,step:.2,unit:"m/s"},{key:"meleeHitstopMs",label:"Melee Hitstop",group:"COMBAT",min:0,max:180,step:5,unit:"ms"},{key:"meleeLightDamage",label:"Light Attack Dmg",group:"COMBAT",min:8,max:60,step:1,unit:"hp"},{key:"meleeHeavyDamage",label:"Heavy Attack Dmg",group:"COMBAT",min:20,max:120,step:2,unit:"hp"},{key:"dismemberThresholdRatio",label:"Dismember Ratio",group:"COMBAT",min:.1,max:.65,step:.02,unit:""},{key:"dodgeDurationMs",label:"Dodge Duration",group:"COMBAT",min:260,max:800,step:10,unit:"ms"},{key:"dodgeSpeedMps",label:"Dodge Speed",group:"COMBAT",min:6,max:20,step:.5,unit:"m/s"},{key:"dodgeIframeStartMs",label:"I-Frame Start",group:"COMBAT",min:0,max:150,step:5,unit:"ms"},{key:"dodgeIframeEndMs",label:"I-Frame End",group:"COMBAT",min:150,max:500,step:5,unit:"ms"},{key:"parryWindowMs",label:"Parry Window",group:"COMBAT",min:80,max:450,step:10,unit:"ms"},{key:"inputBufferMs",label:"Input Buffer",group:"COMBAT",min:40,max:320,step:10,unit:"ms"},{key:"coyoteTimeMs",label:"Coyote Time",group:"COMBAT",min:40,max:260,step:10,unit:"ms"},{key:"signCooldownArcSnapSec",label:"Arc-Snap CD",group:"SIGNS",min:1.5,max:15,step:.5,unit:"s"},{key:"signCooldownSlagFlareSec",label:"Slag-Flare CD",group:"SIGNS",min:2,max:18,step:.5,unit:"s"},{key:"signCooldownKineticWardSec",label:"Kinetic-Ward CD",group:"SIGNS",min:3,max:22,step:.5,unit:"s"},{key:"signCooldownSirenHexSec",label:"Siren-Hex CD",group:"SIGNS",min:4,max:25,step:.5,unit:"s"},{key:"sirenHexDurationSec",label:"Siren-Hex Duration",group:"SIGNS",min:3,max:16,step:.5,unit:"s"},{key:"toxicityPerDecoction",label:"Toxicity / Decoction",group:"ALCHEMY_HEAT",min:15,max:85,step:1,unit:"%"},{key:"toxicityDecayPerSec",label:"Toxicity Decay",group:"ALCHEMY_HEAT",min:.2,max:8,step:.2,unit:"%/s"},{key:"toxicityBerserkThreshold",label:"Berserk Threshold",group:"ALCHEMY_HEAT",min:50,max:95,step:1,unit:"%"},{key:"toxicityBerserkDamageMult",label:"Berserk Dmg Mult",group:"ALCHEMY_HEAT",min:1.1,max:2.5,step:.05,unit:"x"},{key:"toxicityBleedHpPerSec",label:"Toxicity Bleed HP",group:"ALCHEMY_HEAT",min:0,max:10,step:.2,unit:"hp/s"},{key:"heatEscalationMult",label:"Heat Escalation Mult",group:"ALCHEMY_HEAT",min:.3,max:3,step:.1,unit:"x"},{key:"cloutWitnessMult",label:"Clout Witness Mult",group:"ALCHEMY_HEAT",min:.3,max:3,step:.1,unit:"x"},{key:"heatDecayPerSec",label:"Heat Decay Rate",group:"ALCHEMY_HEAT",min:.2,max:8,step:.2,unit:"/s"}],J0=60,xr=1/J0,Ld=1e3/J0,Un=4800,wc=1200,th=4400;function Sg(n=64){const e=[];for(let t=0;t<n;t++)e.push({type:"NONE",tick:0,value:0,entityIdx:-1,secondaryIdx:-1,code:""});return{capacity:n,events:e,head:0,count:0}}function rn(n,e,t,i=0,s=-1,o=-1,a=""){const r=n.events[n.head];r.type=e,r.tick=t,r.value=i,r.entityIdx=s,r.secondaryIdx=o,r.code=a,n.head=(n.head+1)%n.capacity,n.count<n.capacity&&n.count++}function yg(n){n.count=0,n.head=0}function Eg(){return{throttle:0,brake:0,steer:0,handbrake:!1,nitro:!1,rideHeightTogglePressed:!1,harpoonFirePressed:!1,harpoonReelHeld:!1,harpoonReleasePressed:!1,hotSwapPressed:!1,moveX:0,moveZ:0,sprint:!1,lightAttackPressed:!1,heavyAttackPressed:!1,dodgePressed:!1,parryPressed:!1,witchSightTogglePressed:!1,sign1Pressed:!1,sign2Pressed:!1,sign3Pressed:!1,sign4Pressed:!1,interactPressed:!1,cameraYawDelta:0,cameraPitchDelta:0,aimWorldPoint:{x:0,y:0,z:0}}}function Ag(n){n.rideHeightTogglePressed=!1,n.harpoonFirePressed=!1,n.harpoonReleasePressed=!1,n.hotSwapPressed=!1,n.lightAttackPressed=!1,n.heavyAttackPressed=!1,n.dodgePressed=!1,n.parryPressed=!1,n.witchSightTogglePressed=!1,n.sign1Pressed=!1,n.sign2Pressed=!1,n.sign3Pressed=!1,n.sign4Pressed=!1,n.interactPressed=!1,n.cameraYawDelta=0,n.cameraPitchDelta=0}function Tg(n,e,t,i,s){const o=Number.isFinite(t)&&t>1?t:48,a=Fe(i,0,.5),r=Number.isFinite(n)?n:0,c=Number.isFinite(e)?e:0,l=Math.sqrt(r*r+c*c);if(!Number.isFinite(l)||l<=1e-5){s.normX=0,s.normY=0,s.magnitude=0;return}const u=l/o;if(u<=a){s.normX=0,s.normY=0,s.magnitude=0;return}const p=Math.min(1,u),f=Fe((p-a)/Math.max(.05,1-a),0,1),d=1/l;s.normX=r*d*f,s.normY=c*d*f,s.magnitude=f}function Q0(n){n.harpoonFireQueued=!1,n.harpoonReleaseQueued=!1,n.rideModeToggleQueued=!1,n.hotSwapQueued=!1,n.lightAttackQueued=!1,n.heavyAttackQueued=!1,n.dodgeQueued=!1,n.parryQueued=!1,n.witchSightQueued=!1,n.interactQueued=!1,n.sign1Queued=!1,n.sign2Queued=!1,n.sign3Queued=!1,n.sign4Queued=!1,n.lookYawDelta=0,n.lookPitchDelta=0}function bg(){let n=null,e=null,t=null,i=null,s=null,o=null,a=null,r=!1,c=0,l=0;function u(){if(typeof window>"u")return null;if(n)return n;const d="AudioContext"in window?window.AudioContext:"webkitAudioContext"in window?window.webkitAudioContext:void 0;if(!d)return null;try{n=new d,e=n.createGain(),e.gain.value=r?0:.28,o=n.createBiquadFilter(),o.type="lowpass",o.frequency.value=18e3,o.connect(e),e.connect(n.destination),t=n.createOscillator(),t.type="sawtooth",t.frequency.value=48,s=n.createBiquadFilter(),s.type="lowpass",s.frequency.value=320,i=n.createGain(),i.gain.value=0,t.connect(s),s.connect(i),i.connect(o),t.start();const v=n.sampleRate*2,_=n.createBuffer(1,v,n.sampleRate),m=_.getChannelData(0);let h=0;for(let g=0;g<v;g++){const P=Math.random()*2-1;h=.94*h+P*.06,m[g]=h*2.4}const x=n.createBufferSource();x.buffer=_,x.loop=!0;const M=n.createBiquadFilter();return M.type="bandpass",M.frequency.value=420,a=n.createGain(),a.gain.value=0,x.connect(M),M.connect(a),a.connect(o),x.start(),n}catch(v){return console.warn("Web Audio init skipped:",v),null}}function p(d,v,_,m,h){if(!n||!o||r||n.state!=="running")return;const x=n.currentTime,M=n.createOscillator(),g=n.createGain();M.type=h,M.frequency.setValueAtTime(d,x),M.frequency.exponentialRampToValueAtTime(Math.max(25,v),x+_),g.gain.setValueAtTime(.001,x),g.gain.linearRampToValueAtTime(m,x+.015),g.gain.exponentialRampToValueAtTime(.001,x+_),M.connect(g),g.connect(o),M.start(x),M.stop(x+_+.02)}function f(d){if(!n||r||n.state!=="running")return;const v=d.events,_=(v.head-v.count+v.capacity)%v.capacity;for(let m=0;m<v.count;m++)switch(v.events[(_+m)%v.capacity].type){case"HARPOON_FIRED":p(280,90,.16,.25,"sawtooth");break;case"HARPOON_LATCHED":p(540,140,.11,.22,"triangle");break;case"ARMOR_PLATE_RIPPED":p(150,38,.34,.45,"sawtooth");break;case"MELEE_HIT":p(190,52,.14,.34,"square");break;case"PARRY_SUCCESS":p(980,620,.24,.28,"sine");break;case"PERFECT_DODGE":p(420,840,.12,.18,"sine");break;case"SIGN_CAST":p(320,740,.22,.22,"triangle");break;case"HOT_SWAP":p(300,600,.14,.16,"sine");break;case"BEAST_DISMEMBERED":case"BEAST_SLAIN":p(140,30,.48,.42,"sawtooth");break;case"TANKER_HIJACKED":p(440,660,.35,.26,"sawtooth");break}}return{resume(){const d=u();d&&d.state==="suspended"&&d.resume()},toggleMute(){return r=!r,e&&n&&e.gain.setTargetAtTime(r?0:.28,n.currentTime,.04),r},update(d,v){if(!n||!t||!i||!s||!a||!o||n.state!=="running")return;const _=n.currentTime,m=d.rig.speedMph,h=42+m*1.45+(d.rig.nitroActive?38:0);t.frequency.setTargetAtTime(h,_,.05),s.frequency.setTargetAtTime(d.rig.nitroActive?880:280+m*4,_,.08);const x=d.activeProtagonist==="LUX"?.18+Math.min(.14,m*.001):.06;i.gain.setTargetAtTime(x,_,.08);const M=.05+d.weather.stormIntensity*.22+(d.rig.drifting?.14:0);a.gain.setTargetAtTime(M,_,.12);const g=d.stalker.berserkActive?950-d.stalker.hudWarpIntensity*450:18e3;o.frequency.setTargetAtTime(g,_,.15),d.stalker.berserkActive&&(c-=v,c<=0&&(p(68,38,.12,.28,"sine"),c=.72)),d.weather.lightningFlash>.7&&l<=.7&&p(95,28,.55,.35,"sawtooth"),l=d.weather.lightningFlash,f(d)},dispose(){n&&(n.close(),n=null)}}}const lh=44,wg=.08,em=.88,hh=.18,uh=.28,Cg=.0055,Rg=.0045,Nl=12,cp=0,lp=1,Xr=2,dh=0,hp=1,ph=2,tm=[];for(let n=0;n<=300;n++)tm.push(n<10?(n/10).toFixed(1):String(Math.ceil(n/10)));const Iu=[];for(let n=0;n<=100;n++)Iu.push(`scaleY(${(n/100).toFixed(2)})`);function fh(n=Nl){typeof navigator<"u"&&typeof navigator.vibrate=="function"&&navigator.vibrate(n)}function Lg(){return{scheme:"AUTO",touchActive:!1,isCompactViewport:!1,isPortrait:!1,stick:{active:!1,pointerId:-1,originX:0,originY:0,currentX:0,currentY:0,normX:0,normY:0,magnitude:0},lookPointerId:-1,lastLookX:0,lastLookY:0,actions:{throttleHeld:!1,brakeHeld:!1,driftHeld:!1,nitroHeld:!1,harpoonReelHeld:!1,sprintHeld:!1,harpoonFireQueued:!1,harpoonReleaseQueued:!1,rideModeToggleQueued:!1,hotSwapQueued:!1,lightAttackQueued:!1,heavyAttackQueued:!1,dodgeQueued:!1,parryQueued:!1,witchSightQueued:!1,interactQueued:!1,sign1Queued:!1,sign2Queued:!1,sign3Queued:!1,sign4Queued:!1,lookYawDelta:0,lookPitchDelta:0}}}function Pg(n,e,t){const i=n.stick,s=n.actions,o=Number.isFinite(i.normX)?i.normX:0,a=Number.isFinite(i.normY)?i.normY:0,r=Number.isFinite(i.magnitude)?i.magnitude:0;if(t==="LUX"){const u=Number.isFinite(e.steer)?e.steer:0;e.steer=Fe(u+o,-1,1);let p=0;s.throttleHeld?p=1:a<-hh&&(p=Fe((-a-hh)/(1-hh),0,1)),p>e.throttle&&(e.throttle=p);let f=0;s.brakeHeld?f=1:a>uh&&(f=Fe((a-uh)/(1-uh),0,1)),f>e.brake&&(e.brake=f),e.handbrake=e.handbrake||s.driftHeld,e.nitro=e.nitro||s.nitroHeld,e.harpoonReelHeld=e.harpoonReelHeld||s.harpoonReelHeld,e.harpoonReleasePressed=e.harpoonReleasePressed||s.harpoonReleaseQueued,e.rideHeightTogglePressed=e.rideHeightTogglePressed||s.rideModeToggleQueued,e.hotSwapPressed=e.hotSwapPressed||s.hotSwapQueued,e.interactPressed=e.interactPressed||s.interactQueued}else{let u=(Number.isFinite(e.moveX)?e.moveX:0)+o,p=(Number.isFinite(e.moveZ)?e.moveZ:0)-a;const f=u*u+p*p;if(f>1){const d=1/Math.sqrt(f);u*=d,p*=d}e.moveX=u,e.moveZ=p,e.sprint=e.sprint||r>em||s.sprintHeld,e.hotSwapPressed=e.hotSwapPressed||s.hotSwapQueued,e.lightAttackPressed=e.lightAttackPressed||s.lightAttackQueued,e.heavyAttackPressed=e.heavyAttackPressed||s.heavyAttackQueued,e.dodgePressed=e.dodgePressed||s.dodgeQueued,e.parryPressed=e.parryPressed||s.parryQueued,e.witchSightTogglePressed=e.witchSightTogglePressed||s.witchSightQueued,e.interactPressed=e.interactPressed||s.interactQueued,e.sign1Pressed=e.sign1Pressed||s.sign1Queued,e.sign2Pressed=e.sign2Pressed||s.sign2Queued,e.sign3Pressed=e.sign3Pressed||s.sign3Queued,e.sign4Pressed=e.sign4Pressed||s.sign4Queued}const c=Number.isFinite(s.lookYawDelta)?s.lookYawDelta:0,l=Number.isFinite(s.lookPitchDelta)?s.lookPitchDelta:0;e.cameraYawDelta+=c,e.cameraPitchDelta+=l}function Zi(n,e,t,i){const s=document.createElement("button");s.type="button",s.id=n,s.className=i?`lh-touch-btn ${i}`:"lh-touch-btn";const o=document.createElement("span");o.className="lh-touch-btn-label",o.textContent=e,s.appendChild(o);const a=document.createElement("span");return a.className="lh-touch-btn-sub",a.textContent=t,t||(a.hidden=!0),s.appendChild(a),{btn:s,labelEl:o,subEl:a}}function Ic(n,e,t,i){const s=document.createElement("button");s.type="button",s.id=n,s.className=`lh-touch-btn lh-touch-btn-sign ${i}`;const o=document.createElement("span");o.className="lh-touch-cd-fill",s.appendChild(o);const a=document.createElement("span");a.className="lh-touch-cd-badge",a.hidden=!0,s.appendChild(a);const r=document.createElement("span");r.className="lh-touch-btn-sub",r.textContent=e,s.appendChild(r);const c=document.createElement("span");return c.className="lh-touch-btn-label",c.textContent=t,s.appendChild(c),{btn:s,fillEl:o,badgeEl:a,readyClass:i,lastTenths:-1}}function Ig(n,e){const t=Lg(),i=document.createElement("div");i.id="touch-controls-root";const s=document.createElement("div");s.id="touch-stick-zone",s.setAttribute("aria-label","Movement thumbstick");const o=document.createElement("div");o.id="touch-stick-base";const a=document.createElement("span");a.className="lh-stick-hint lh-stick-hint-n",a.textContent="FWD",o.appendChild(a);const r=document.createElement("span");r.className="lh-stick-hint lh-stick-hint-s",r.textContent="BRK",o.appendChild(r);const c=document.createElement("div");c.id="touch-stick-knob",o.appendChild(c),s.appendChild(o),i.appendChild(s);const l=document.createElement("div");l.id="touch-action-root";const u=document.createElement("div");u.id="touch-shared-row";const p=Zi("touch-btn-context","PREP","","");p.btn.hidden=!0,u.appendChild(p.btn);const f=Zi("touch-btn-swap","SWAP","VANE","");u.appendChild(f.btn),l.appendChild(u);const d=document.createElement("div");d.id="touch-cluster-lux",d.className="lh-touch-cluster";const v=document.createElement("div");v.className="lh-touch-row";const _=Zi("touch-btn-ride","RIDE","ASPH",""),m=Zi("touch-btn-nitro","NITRO","HOLD","lh-touch-accent-cyan");v.appendChild(_.btn),v.appendChild(m.btn),d.appendChild(v);const h=document.createElement("div");h.className="lh-touch-row";const x=Zi("touch-btn-cut","CUT","","lh-touch-accent-crimson");x.btn.hidden=!0;const M=Zi("touch-btn-harpoon","HARPOON","FIRE","lh-touch-accent-amber");h.appendChild(x.btn),h.appendChild(M.btn),d.appendChild(h);const g=document.createElement("div");g.className="lh-touch-row";const P=Zi("touch-btn-drift","DRIFT","HOLD",""),w=Zi("touch-btn-gas","GAS","HOLD","lh-touch-accent-amber");g.appendChild(P.btn),g.appendChild(w.btn),d.appendChild(g),l.appendChild(d);const A=document.createElement("div");A.id="touch-cluster-vane",A.className="lh-touch-cluster",A.hidden=!0;const C=document.createElement("div");C.className="lh-touch-row-signs";const y=Ic("touch-btn-sign1","[1]","ARC","is-ready-arc"),S=Ic("touch-btn-sign2","[2]","SLAG","is-ready-slag"),b=Ic("touch-btn-sign3","[3]","WARD","is-ready-ward"),D=Ic("touch-btn-sign4","[4]","HEX","is-ready-hex");C.appendChild(y.btn),C.appendChild(S.btn),C.appendChild(b.btn),C.appendChild(D.btn),A.appendChild(C);const I=document.createElement("div");I.className="lh-touch-row";const N=Zi("touch-btn-sight","SIGHT","SCAN","lh-touch-accent-cyan"),B=Zi("touch-btn-parry","PARRY","BLK",""),F=Zi("touch-btn-dodge","DODGE","ROLL","lh-touch-accent-cyan");I.appendChild(N.btn),I.appendChild(B.btn),I.appendChild(F.btn),A.appendChild(I);const G=document.createElement("div");G.className="lh-touch-row";const z=Zi("touch-btn-heavy","HEAVY","CLEAVE","lh-touch-accent-crimson"),W=Zi("touch-btn-strike","STRIKE","COMBO","lh-touch-accent-amber");G.appendChild(z.btn),G.appendChild(W.btn),A.appendChild(G),l.appendChild(A),i.appendChild(l),n.appendChild(i);let j="NONE",oe=-1,be="NONE",ze=!1,K=-1,te=!1,pe=!1,ue=!1,Re=cp,He=dh,Ve=-1;const at=[],ae=[];function se(Y,ve,J,Me){Y.addEventListener(ve,J,Me),ae.push(()=>Y.removeEventListener(ve,J,Me))}function O(){const Y=t.stick;Y.active=!1,Y.pointerId=-1,Y.originX=0,Y.originY=0,Y.currentX=0,Y.currentY=0,Y.normX=0,Y.normY=0,Y.magnitude=0,c.style.transform="translate3d(0px, 0px, 0px)",s.classList.remove("is-active"),s.classList.remove("is-sprint")}function ke(){Ve=-1,t.actions.harpoonReelHeld=!1,M.btn.classList.remove("is-pressed")}function le(){O(),t.lookPointerId=-1,t.lastLookX=0,t.lastLookY=0;for(let Y=0;Y<at.length;Y++){const ve=at[Y];ve.pointerId=-1,ve.el.classList.remove("is-pressed"),ve.setHeld(!1)}ke(),t.actions.sprintHeld=!1,t.actions.brakeHeld=!1,Q0(t.actions)}function Ie(Y,ve){const J={el:Y,pointerId:-1,setHeld:ve};at.push(J),se(Y,"pointerdown",Me=>{const _e=Me;t.touchActive&&(_e.preventDefault(),_e.stopPropagation(),e.onResumeAudio(),J.pointerId===-1&&(J.pointerId=_e.pointerId,Y.classList.add("is-pressed"),ve(!0),fh(Nl)))})}function ge(Y,ve){se(Y,"pointerdown",Me=>{const _e=Me;t.touchActive&&(_e.preventDefault(),_e.stopPropagation(),e.onResumeAudio(),Y.classList.add("is-pressed"),ve(),fh(Nl))});const J=()=>{Y.classList.remove("is-pressed")};se(Y,"pointerup",J),se(Y,"pointercancel",J),se(Y,"pointerleave",J)}function Ye(Y,ve){const J=t.stick;J.currentX=Y,J.currentY=ve;const Me=Y-J.originX,_e=ve-J.originY;Tg(Me,_e,lh,wg,J);const Ge=Math.sqrt(Me*Me+_e*_e);let Ee=Me,nt=_e;if(Ge>lh){const st=lh/Ge;Ee=Me*st,nt=_e*st}c.style.transform=`translate3d(${Ee.toFixed(1)}px, ${nt.toFixed(1)}px, 0px)`,s.classList.toggle("is-sprint",J.magnitude>em)}se(s,"pointerdown",Y=>{const ve=Y;if(!t.touchActive||(ve.preventDefault(),ve.stopPropagation(),e.onResumeAudio(),t.stick.active))return;const J=o.getBoundingClientRect();t.stick.active=!0,t.stick.pointerId=ve.pointerId,t.stick.originX=J.left+J.width*.5,t.stick.originY=J.top+J.height*.5,s.classList.add("is-active"),Ye(ve.clientX,ve.clientY)}),se(n,"pointerdown",Y=>{const ve=Y;if(!t.touchActive||t.lookPointerId!==-1||ve.pointerId===t.stick.pointerId||ve.pointerType==="mouse"&&ve.button!==0)return;const J=ve.target;J instanceof Element&&(J!==n&&J.tagName!=="CANVAS"||(e.onResumeAudio(),t.lookPointerId=ve.pointerId,t.lastLookX=ve.clientX,t.lastLookY=ve.clientY))}),se(window,"pointermove",Y=>{const ve=Y;if(t.touchActive){if(t.stick.active&&ve.pointerId===t.stick.pointerId){ve.preventDefault(),Ye(ve.clientX,ve.clientY);return}if(t.lookPointerId!==-1&&ve.pointerId===t.lookPointerId){const J=ve.clientX-t.lastLookX,Me=ve.clientY-t.lastLookY;t.lastLookX=ve.clientX,t.lastLookY=ve.clientY,t.actions.lookYawDelta+=J*Cg,t.actions.lookPitchDelta+=Me*Rg}}},{passive:!1});function De(Y){const J=Y.pointerId;t.stick.active&&J===t.stick.pointerId&&O(),J===t.lookPointerId&&(t.lookPointerId=-1),J===Ve&&ke();for(let Me=0;Me<at.length;Me++){const _e=at[Me];_e.pointerId===J&&(_e.pointerId=-1,_e.el.classList.remove("is-pressed"),_e.setHeld(!1))}}se(window,"pointerup",De),se(window,"pointercancel",De),se(window,"blur",le),se(document,"visibilitychange",()=>{document.hidden&&le()}),Ie(w.btn,Y=>{t.actions.throttleHeld=Y}),Ie(P.btn,Y=>{t.actions.driftHeld=Y}),Ie(m.btn,Y=>{t.actions.nitroHeld=Y}),ge(_.btn,()=>{t.actions.rideModeToggleQueued=!0}),ge(x.btn,()=>{t.actions.harpoonReleaseQueued=!0}),se(M.btn,"pointerdown",Y=>{const ve=Y;t.touchActive&&(ve.preventDefault(),ve.stopPropagation(),e.onResumeAudio(),M.btn.classList.add("is-pressed"),Re===Xr?Ve===-1&&(Ve=ve.pointerId,t.actions.harpoonReelHeld=!0):t.actions.harpoonFireQueued=!0,fh(Nl))}),se(M.btn,"pointerup",Y=>{Y.pointerId===Ve?ke():Re!==Xr&&M.btn.classList.remove("is-pressed")}),se(M.btn,"pointercancel",Y=>{Y.pointerId===Ve?ke():Re!==Xr&&M.btn.classList.remove("is-pressed")}),se(M.btn,"pointerleave",()=>{Ve===-1&&M.btn.classList.remove("is-pressed")}),ge(W.btn,()=>{t.actions.lightAttackQueued=!0}),ge(z.btn,()=>{t.actions.heavyAttackQueued=!0}),ge(F.btn,()=>{t.actions.dodgeQueued=!0}),ge(B.btn,()=>{t.actions.parryQueued=!0}),ge(N.btn,()=>{t.actions.witchSightQueued=!0}),ge(y.btn,()=>{t.actions.sign1Queued=!0}),ge(S.btn,()=>{t.actions.sign2Queued=!0}),ge(b.btn,()=>{t.actions.sign3Queued=!0}),ge(D.btn,()=>{t.actions.sign4Queued=!0}),ge(f.btn,()=>{e.onHotSwap()}),ge(p.btn,()=>{He===ph?t.actions.interactQueued=!0:He===hp&&e.onQuickPrep()});const R=typeof window.matchMedia=="function"?window.matchMedia("(pointer: coarse)"):null;function E(){const Y=R!==null&&R.matches,ve=typeof navigator<"u"&&navigator.maxTouchPoints>0,J=window.innerWidth<=900;return Y||ve||J}function X(){t.isCompactViewport=window.innerWidth<=900||window.innerHeight<=520,t.isPortrait=window.innerHeight>window.innerWidth;const Y=t.scheme==="AUTO"?E():t.scheme==="TOUCH",ve=Y!==t.touchActive;t.touchActive=Y,document.body.classList.toggle("lh-touch-active",Y),i.classList.toggle("is-touch-active",Y),i.classList.toggle("is-compact",t.isCompactViewport),i.classList.toggle("is-portrait",t.isPortrait),ve&&!Y&&le()}se(window,"resize",X),se(window,"orientationchange",X),R&&typeof R.addEventListener=="function"&&se(R,"change",X),X();function Q(Y,ve,J){const Me=Number.isFinite(ve)&&ve>0?ve:0,_e=Math.min(300,Math.ceil(Me*10));if(_e!==Y.lastTenths)if(Y.lastTenths=_e,_e<=0)Y.btn.classList.remove("is-cooldown"),Y.btn.classList.add(Y.readyClass),Y.badgeEl.hidden=!0,Y.fillEl.style.transform=Iu[0];else{Y.btn.classList.add("is-cooldown"),Y.btn.classList.remove(Y.readyClass),Y.badgeEl.hidden=!1,Y.badgeEl.textContent=tm[_e];const Ge=Number.isFinite(J)&&J>.1?J:1,Ee=Math.min(100,Math.max(0,Math.round(Me/Ge*100)));Y.fillEl.style.transform=Iu[Ee]}}function he(Y){const ve=Y.moralChoiceOpen||Y.reefBones.open;ve!==ue&&(ue=ve,i.classList.toggle("is-modal-open",ve),ve&&le());const J=Y.activeProtagonist;if(J!==j){t.actions.throttleHeld=!1,t.actions.driftHeld=!1,t.actions.nitroHeld=!1,ke();for(let Ge=0;Ge<at.length;Ge++){const Ee=at[Ge];Ee.pointerId=-1,Ee.el.classList.remove("is-pressed")}j=J;const _e=J==="LUX";d.hidden=!_e,A.hidden=_e,f.subEl.textContent=_e?"VANE":"LUX",a.textContent=_e?"GAS":"FWD",r.textContent=_e?"BRK":"BACK"}let Me=dh;if(Y.quest.beastSlain&&!Y.quest.tankerHijacked?Me=ph:Y.quest.phase==="ACT1_FORENSIC_PREP"&&(Me=hp),Me!==K&&(K=Me,He=Me,Me===dh?(p.btn.hidden=!0,p.btn.classList.remove("is-prep"),p.btn.classList.remove("is-hijack")):Me===ph?(p.btn.hidden=!1,p.labelEl.textContent="HIJACK",p.btn.classList.remove("is-prep"),p.btn.classList.add("is-hijack")):(p.btn.hidden=!1,p.labelEl.textContent="PREP",p.btn.classList.remove("is-hijack"),p.btn.classList.add("is-prep"))),J==="LUX"){const _e=Y.harpoon.status;let Ge=cp;_e==="LATCHED_PLATE"||_e==="LATCHED_BEAST"||_e==="LATCHED_PILLAR"?Ge=Xr:(_e==="FLYING"||_e==="RETRACTING")&&(Ge=lp),Ge!==oe&&(oe=Ge,Re=Ge,Ge===Xr?(M.labelEl.textContent="REEL",M.subEl.textContent="HOLD",M.btn.classList.remove("is-flying"),M.btn.classList.add("is-latched"),x.btn.hidden=!1):Ge===lp?(M.labelEl.textContent="CABLE",M.subEl.textContent="LIVE",M.btn.classList.remove("is-latched"),M.btn.classList.add("is-flying"),x.btn.hidden=!0,ke()):(M.labelEl.textContent="HARPOON",M.subEl.textContent="FIRE",M.btn.classList.remove("is-latched"),M.btn.classList.remove("is-flying"),x.btn.hidden=!0,ke()));const Ee=Y.rig.rideMode;if(Ee!==be){be=Ee;const nt=Ee==="CORAL_DUNE";_.subEl.textContent=nt?"CORAL":"ASPH",_.btn.classList.toggle("is-coral",nt)}}else{const _e=Y.stalker,Ge=Y.tuning;Q(y,_e.signCooldowns.ARC_SNAP,Ge.signCooldownArcSnapSec),Q(S,_e.signCooldowns.SLAG_FLARE,Ge.signCooldownSlagFlareSec),Q(b,_e.signCooldowns.KINETIC_WARD,Ge.signCooldownKineticWardSec),Q(D,_e.signCooldowns.SIREN_HEX,Ge.signCooldownSirenHexSec);const Ee=_e.kineticWardCharges>0;Ee!==te&&(te=Ee,b.btn.classList.toggle("is-ward-active",Ee)),_e.witchSightActive!==ze&&(ze=_e.witchSightActive,N.btn.classList.toggle("is-pressed",_e.witchSightActive)),_e.berserkActive!==pe&&(pe=_e.berserkActive,W.btn.classList.toggle("is-berserk",_e.berserkActive),z.btn.classList.toggle("is-berserk",_e.berserkActive))}}function ee(Y){t.scheme=Y?"TOUCH":"DESKTOP",X()}function We(){return ee(!t.touchActive),t.touchActive}function Oe(){le();for(let Y=0;Y<ae.length;Y++)ae[Y]();ae.length=0,document.body.classList.remove("lh-touch-active"),i.parentElement&&i.parentElement.removeChild(i)}return{state:t,update:he,toggleTouchMode:We,setTouchMode:ee,dispose:Oe}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Pd="170",Ng=0,up=1,Dg=2,nm=1,im=2,go=3,qo=0,Li=1,On=2,Ko=0,Ar=1,gn=2,dp=3,pp=4,Og=5,Ta=100,Ug=101,Fg=102,zg=103,Bg=104,Hg=200,kg=201,Gg=202,Vg=203,Nu=204,Du=205,Wg=206,Xg=207,Yg=208,Kg=209,qg=210,$g=211,Zg=212,jg=213,Jg=214,Ou=0,Uu=1,Fu=2,Rr=3,zu=4,Bu=5,Hu=6,ku=7,sm=0,Qg=1,ev=2,Js=0,tv=1,nv=2,iv=3,sv=4,ov=5,av=6,rv=7,om=300,Lr=301,Pr=302,Xl=303,Gu=304,nh=306,yn=1e3,is=1001,Vu=1002,Bi=1003,cv=1004,Nc=1005,mi=1006,mh=1007,Vo=1008,zs=1009,am=1010,rm=1011,yc=1012,Id=1013,$o=1014,Os=1015,Da=1016,Nd=1017,Dd=1018,Ir=1020,cm=35902,lm=1021,hm=1022,Ci=1023,um=1024,dm=1025,Ia=1026,Nr=1027,Od=1028,Ud=1029,pm=1030,Fd=1031,zd=1033,Dl=33776,Ol=33777,Ul=33778,Fl=33779,Wu=35840,Xu=35841,Yu=35842,Ku=35843,qu=36196,$u=37492,Zu=37496,ju=37808,Ju=37809,Qu=37810,ed=37811,td=37812,nd=37813,id=37814,sd=37815,od=37816,ad=37817,rd=37818,cd=37819,ld=37820,hd=37821,zl=36492,ud=36494,dd=36495,fm=36283,pd=36284,fd=36285,md=36286,lv=3200,hv=3201,mm=0,uv=1,vo="",ki="srgb",yo="srgb-linear",ih="linear",dn="srgb",Wa=7680,fp=519,dv=512,pv=513,fv=514,gm=515,mv=516,gv=517,vv=518,_v=519,gd=35044,mp="300 es",xo=2e3,Yl=2001;class Ur{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const o=s.indexOf(t);o!==-1&&s.splice(o,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let o=0,a=s.length;o<a;o++)s[o].call(this,e);e.target=null}}}const Si=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gh=Math.PI/180,vd=180/Math.PI;function Mo(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Si[n&255]+Si[n>>8&255]+Si[n>>16&255]+Si[n>>24&255]+"-"+Si[e&255]+Si[e>>8&255]+"-"+Si[e>>16&15|64]+Si[e>>24&255]+"-"+Si[t&63|128]+Si[t>>8&255]+"-"+Si[t>>16&255]+Si[t>>24&255]+Si[i&255]+Si[i>>8&255]+Si[i>>16&255]+Si[i>>24&255]).toLowerCase()}function ci(n,e,t){return Math.max(e,Math.min(t,n))}function xv(n,e){return(n%e+e)%e}function vh(n,e,t){return(1-t)*n+t*e}function js(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function pn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class xe{constructor(e=0,t=0){xe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ci(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),o=this.x-e.x,a=this.y-e.y;return this.x=o*i-a*s+e.x,this.y=o*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Nt{constructor(e,t,i,s,o,a,r,c,l){Nt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,o,a,r,c,l)}set(e,t,i,s,o,a,r,c,l){const u=this.elements;return u[0]=e,u[1]=s,u[2]=r,u[3]=t,u[4]=o,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,o=this.elements,a=i[0],r=i[3],c=i[6],l=i[1],u=i[4],p=i[7],f=i[2],d=i[5],v=i[8],_=s[0],m=s[3],h=s[6],x=s[1],M=s[4],g=s[7],P=s[2],w=s[5],A=s[8];return o[0]=a*_+r*x+c*P,o[3]=a*m+r*M+c*w,o[6]=a*h+r*g+c*A,o[1]=l*_+u*x+p*P,o[4]=l*m+u*M+p*w,o[7]=l*h+u*g+p*A,o[2]=f*_+d*x+v*P,o[5]=f*m+d*M+v*w,o[8]=f*h+d*g+v*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],a=e[4],r=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*r*l-i*o*u+i*r*c+s*o*l-s*a*c}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],a=e[4],r=e[5],c=e[6],l=e[7],u=e[8],p=u*a-r*l,f=r*c-u*o,d=l*o-a*c,v=t*p+i*f+s*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/v;return e[0]=p*_,e[1]=(s*l-u*i)*_,e[2]=(r*i-s*a)*_,e[3]=f*_,e[4]=(u*t-s*c)*_,e[5]=(s*o-r*t)*_,e[6]=d*_,e[7]=(i*c-l*t)*_,e[8]=(a*t-i*o)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,o,a,r){const c=Math.cos(o),l=Math.sin(o);return this.set(i*c,i*l,-i*(c*a+l*r)+a+e,-s*l,s*c,-s*(-l*a+c*r)+r+t,0,0,1),this}scale(e,t){return this.premultiply(_h.makeScale(e,t)),this}rotate(e){return this.premultiply(_h.makeRotation(-e)),this}translate(e,t){return this.premultiply(_h.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const _h=new Nt;function vm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Kl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Mv(){const n=Kl("canvas");return n.style.display="block",n}const gp={};function fc(n){n in gp||(gp[n]=!0,console.warn(n))}function Sv(n,e,t){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:i()}}setTimeout(o,t)})}function yv(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Ev(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Zt={enabled:!0,workingColorSpace:yo,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===dn&&(n.r=So(n.r),n.g=So(n.g),n.b=So(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===dn&&(n.r=Tr(n.r),n.g=Tr(n.g),n.b=Tr(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===vo?ih:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function So(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Tr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const vp=[.64,.33,.3,.6,.15,.06],_p=[.2126,.7152,.0722],xp=[.3127,.329],Mp=new Nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sp=new Nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Zt.define({[yo]:{primaries:vp,whitePoint:xp,transfer:ih,toXYZ:Mp,fromXYZ:Sp,luminanceCoefficients:_p,workingColorSpaceConfig:{unpackColorSpace:ki},outputColorSpaceConfig:{drawingBufferColorSpace:ki}},[ki]:{primaries:vp,whitePoint:xp,transfer:dn,toXYZ:Mp,fromXYZ:Sp,luminanceCoefficients:_p,outputColorSpaceConfig:{drawingBufferColorSpace:ki}}});let Xa;class Av{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Xa===void 0&&(Xa=Kl("canvas")),Xa.width=e.width,Xa.height=e.height;const i=Xa.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Xa}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Kl("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),o=s.data;for(let a=0;a<o.length;a++)o[a]=So(o[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(So(t[i]/255)*255):t[i]=So(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Tv=0;class _m{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Tv++}),this.uuid=Mo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let a=0,r=s.length;a<r;a++)s[a].isDataTexture?o.push(xh(s[a].image)):o.push(xh(s[a]))}else o=xh(s);i.url=o}return t||(e.images[this.uuid]=i),i}}function xh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Av.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let bv=0;class Pi extends Ur{constructor(e=Pi.DEFAULT_IMAGE,t=Pi.DEFAULT_MAPPING,i=is,s=is,o=mi,a=Vo,r=Ci,c=zs,l=Pi.DEFAULT_ANISOTROPY,u=vo){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bv++}),this.uuid=Mo(),this.name="",this.source=new _m(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=a,this.anisotropy=l,this.format=r,this.internalFormat=null,this.type=c,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==om)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yn:e.x=e.x-Math.floor(e.x);break;case is:e.x=e.x<0?0:1;break;case Vu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case yn:e.y=e.y-Math.floor(e.y);break;case is:e.y=e.y<0?0:1;break;case Vu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Pi.DEFAULT_IMAGE=null;Pi.DEFAULT_MAPPING=om;Pi.DEFAULT_ANISOTROPY=1;class fn{constructor(e=0,t=0,i=0,s=1){fn.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,o=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*o,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*o,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*o,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,o;const c=e.elements,l=c[0],u=c[4],p=c[8],f=c[1],d=c[5],v=c[9],_=c[2],m=c[6],h=c[10];if(Math.abs(u-f)<.01&&Math.abs(p-_)<.01&&Math.abs(v-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(p+_)<.1&&Math.abs(v+m)<.1&&Math.abs(l+d+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(l+1)/2,g=(d+1)/2,P=(h+1)/2,w=(u+f)/4,A=(p+_)/4,C=(v+m)/4;return M>g&&M>P?M<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(M),s=w/i,o=A/i):g>P?g<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(g),i=w/s,o=C/s):P<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(P),i=A/o,s=C/o),this.set(i,s,o,t),this}let x=Math.sqrt((m-v)*(m-v)+(p-_)*(p-_)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(m-v)/x,this.y=(p-_)/x,this.z=(f-u)/x,this.w=Math.acos((l+d+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class wv extends Ur{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new fn(0,0,e,t),this.scissorTest=!1,this.viewport=new fn(0,0,e,t);const s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const o=new Pi(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);o.flipY=!1,o.generateMipmaps=i.generateMipmaps,o.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let r=0;r<a;r++)this.textures[r]=o.clone(),this.textures[r].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new _m(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Eo extends wv{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class xm extends Pi{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Bi,this.minFilter=Bi,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Cv extends Pi{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Bi,this.minFilter=Bi,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Oa{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,o,a,r){let c=i[s+0],l=i[s+1],u=i[s+2],p=i[s+3];const f=o[a+0],d=o[a+1],v=o[a+2],_=o[a+3];if(r===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=p;return}if(r===1){e[t+0]=f,e[t+1]=d,e[t+2]=v,e[t+3]=_;return}if(p!==_||c!==f||l!==d||u!==v){let m=1-r;const h=c*f+l*d+u*v+p*_,x=h>=0?1:-1,M=1-h*h;if(M>Number.EPSILON){const P=Math.sqrt(M),w=Math.atan2(P,h*x);m=Math.sin(m*w)/P,r=Math.sin(r*w)/P}const g=r*x;if(c=c*m+f*g,l=l*m+d*g,u=u*m+v*g,p=p*m+_*g,m===1-r){const P=1/Math.sqrt(c*c+l*l+u*u+p*p);c*=P,l*=P,u*=P,p*=P}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,s,o,a){const r=i[s],c=i[s+1],l=i[s+2],u=i[s+3],p=o[a],f=o[a+1],d=o[a+2],v=o[a+3];return e[t]=r*v+u*p+c*d-l*f,e[t+1]=c*v+u*f+l*p-r*d,e[t+2]=l*v+u*d+r*f-c*p,e[t+3]=u*v-r*p-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,o=e._z,a=e._order,r=Math.cos,c=Math.sin,l=r(i/2),u=r(s/2),p=r(o/2),f=c(i/2),d=c(s/2),v=c(o/2);switch(a){case"XYZ":this._x=f*u*p+l*d*v,this._y=l*d*p-f*u*v,this._z=l*u*v+f*d*p,this._w=l*u*p-f*d*v;break;case"YXZ":this._x=f*u*p+l*d*v,this._y=l*d*p-f*u*v,this._z=l*u*v-f*d*p,this._w=l*u*p+f*d*v;break;case"ZXY":this._x=f*u*p-l*d*v,this._y=l*d*p+f*u*v,this._z=l*u*v+f*d*p,this._w=l*u*p-f*d*v;break;case"ZYX":this._x=f*u*p-l*d*v,this._y=l*d*p+f*u*v,this._z=l*u*v-f*d*p,this._w=l*u*p+f*d*v;break;case"YZX":this._x=f*u*p+l*d*v,this._y=l*d*p+f*u*v,this._z=l*u*v-f*d*p,this._w=l*u*p-f*d*v;break;case"XZY":this._x=f*u*p-l*d*v,this._y=l*d*p-f*u*v,this._z=l*u*v+f*d*p,this._w=l*u*p+f*d*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],o=t[8],a=t[1],r=t[5],c=t[9],l=t[2],u=t[6],p=t[10],f=i+r+p;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(o-l)*d,this._z=(a-s)*d}else if(i>r&&i>p){const d=2*Math.sqrt(1+i-r-p);this._w=(u-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(o+l)/d}else if(r>p){const d=2*Math.sqrt(1+r-i-p);this._w=(o-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+u)/d}else{const d=2*Math.sqrt(1+p-i-r);this._w=(a-s)/d,this._x=(o+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ci(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,o=e._z,a=e._w,r=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+a*r+s*l-o*c,this._y=s*u+a*c+o*r-i*l,this._z=o*u+a*l+i*c-s*r,this._w=a*u-i*r-s*c-o*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,o=this._z,a=this._w;let r=a*e._w+i*e._x+s*e._y+o*e._z;if(r<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,r=-r):this.copy(e),r>=1)return this._w=a,this._x=i,this._y=s,this._z=o,this;const c=1-r*r;if(c<=Number.EPSILON){const d=1-t;return this._w=d*a+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*o+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,r),p=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=a*p+this._w*f,this._x=i*p+this._x*f,this._y=s*p+this._y*f,this._z=o*p+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(e=0,t=0,i=0){U.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yp.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6]*s,this.y=o[1]*t+o[4]*i+o[7]*s,this.z=o[2]*t+o[5]*i+o[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,o=e.elements,a=1/(o[3]*t+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*t+o[4]*i+o[8]*s+o[12])*a,this.y=(o[1]*t+o[5]*i+o[9]*s+o[13])*a,this.z=(o[2]*t+o[6]*i+o[10]*s+o[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,o=e.x,a=e.y,r=e.z,c=e.w,l=2*(a*s-r*i),u=2*(r*t-o*s),p=2*(o*i-a*t);return this.x=t+c*l+a*p-r*u,this.y=i+c*u+r*l-o*p,this.z=s+c*p+o*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s,this.y=o[1]*t+o[5]*i+o[9]*s,this.z=o[2]*t+o[6]*i+o[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,o=e.z,a=t.x,r=t.y,c=t.z;return this.x=s*c-o*r,this.y=o*a-i*c,this.z=i*r-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Mh.copy(this).projectOnVector(e),this.sub(Mh)}reflect(e){return this.sub(Mh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ci(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Mh=new U,yp=new Oa;class Ua{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(bs.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(bs.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=bs.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const o=i.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let a=0,r=o.count;a<r;a++)e.isMesh===!0?e.getVertexPosition(a,bs):bs.fromBufferAttribute(o,a),bs.applyMatrix4(e.matrixWorld),this.expandByPoint(bs);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Dc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Dc.copy(i.boundingBox)),Dc.applyMatrix4(e.matrixWorld),this.union(Dc)}const s=e.children;for(let o=0,a=s.length;o<a;o++)this.expandByObject(s[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,bs),bs.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Yr),Oc.subVectors(this.max,Yr),Ya.subVectors(e.a,Yr),Ka.subVectors(e.b,Yr),qa.subVectors(e.c,Yr),Io.subVectors(Ka,Ya),No.subVectors(qa,Ka),ua.subVectors(Ya,qa);let t=[0,-Io.z,Io.y,0,-No.z,No.y,0,-ua.z,ua.y,Io.z,0,-Io.x,No.z,0,-No.x,ua.z,0,-ua.x,-Io.y,Io.x,0,-No.y,No.x,0,-ua.y,ua.x,0];return!Sh(t,Ya,Ka,qa,Oc)||(t=[1,0,0,0,1,0,0,0,1],!Sh(t,Ya,Ka,qa,Oc))?!1:(Uc.crossVectors(Io,No),t=[Uc.x,Uc.y,Uc.z],Sh(t,Ya,Ka,qa,Oc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bs).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bs).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ro[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ro[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ro[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ro[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ro[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ro[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ro[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ro[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ro),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ro=[new U,new U,new U,new U,new U,new U,new U,new U],bs=new U,Dc=new Ua,Ya=new U,Ka=new U,qa=new U,Io=new U,No=new U,ua=new U,Yr=new U,Oc=new U,Uc=new U,da=new U;function Sh(n,e,t,i,s){for(let o=0,a=n.length-3;o<=a;o+=3){da.fromArray(n,o);const r=s.x*Math.abs(da.x)+s.y*Math.abs(da.y)+s.z*Math.abs(da.z),c=e.dot(da),l=t.dot(da),u=i.dot(da);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>r)return!1}return!0}const Rv=new Ua,Kr=new U,yh=new U;class Fr{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Rv.setFromPoints(e).getCenter(i);let s=0;for(let o=0,a=e.length;o<a;o++)s=Math.max(s,i.distanceToSquared(e[o]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Kr.subVectors(e,this.center);const t=Kr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Kr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Kr.copy(e.center).add(yh)),this.expandByPoint(Kr.copy(e.center).sub(yh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const co=new U,Eh=new U,Fc=new U,Do=new U,Ah=new U,zc=new U,Th=new U;class Mm{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,co)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=co.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(co.copy(this.origin).addScaledVector(this.direction,t),co.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Eh.copy(e).add(t).multiplyScalar(.5),Fc.copy(t).sub(e).normalize(),Do.copy(this.origin).sub(Eh);const o=e.distanceTo(t)*.5,a=-this.direction.dot(Fc),r=Do.dot(this.direction),c=-Do.dot(Fc),l=Do.lengthSq(),u=Math.abs(1-a*a);let p,f,d,v;if(u>0)if(p=a*c-r,f=a*r-c,v=o*u,p>=0)if(f>=-v)if(f<=v){const _=1/u;p*=_,f*=_,d=p*(p+a*f+2*r)+f*(a*p+f+2*c)+l}else f=o,p=Math.max(0,-(a*f+r)),d=-p*p+f*(f+2*c)+l;else f=-o,p=Math.max(0,-(a*f+r)),d=-p*p+f*(f+2*c)+l;else f<=-v?(p=Math.max(0,-(-a*o+r)),f=p>0?-o:Math.min(Math.max(-o,-c),o),d=-p*p+f*(f+2*c)+l):f<=v?(p=0,f=Math.min(Math.max(-o,-c),o),d=f*(f+2*c)+l):(p=Math.max(0,-(a*o+r)),f=p>0?o:Math.min(Math.max(-o,-c),o),d=-p*p+f*(f+2*c)+l);else f=a>0?-o:o,p=Math.max(0,-(a*f+r)),d=-p*p+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Eh).addScaledVector(Fc,f),d}intersectSphere(e,t){co.subVectors(e.center,this.origin);const i=co.dot(this.direction),s=co.dot(co)-i*i,o=e.radius*e.radius;if(s>o)return null;const a=Math.sqrt(o-s),r=i-a,c=i+a;return c<0?null:r<0?this.at(c,t):this.at(r,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,o,a,r,c;const l=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(o=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(o=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),i>a||o>s||((o>i||isNaN(i))&&(i=o),(a<s||isNaN(s))&&(s=a),p>=0?(r=(e.min.z-f.z)*p,c=(e.max.z-f.z)*p):(r=(e.max.z-f.z)*p,c=(e.min.z-f.z)*p),i>c||r>s)||((r>i||i!==i)&&(i=r),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,co)!==null}intersectTriangle(e,t,i,s,o){Ah.subVectors(t,e),zc.subVectors(i,e),Th.crossVectors(Ah,zc);let a=this.direction.dot(Th),r;if(a>0){if(s)return null;r=1}else if(a<0)r=-1,a=-a;else return null;Do.subVectors(this.origin,e);const c=r*this.direction.dot(zc.crossVectors(Do,zc));if(c<0)return null;const l=r*this.direction.dot(Ah.cross(Do));if(l<0||c+l>a)return null;const u=-r*Do.dot(Th);return u<0?null:this.at(u/a,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class jt{constructor(e,t,i,s,o,a,r,c,l,u,p,f,d,v,_,m){jt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,o,a,r,c,l,u,p,f,d,v,_,m)}set(e,t,i,s,o,a,r,c,l,u,p,f,d,v,_,m){const h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=s,h[1]=o,h[5]=a,h[9]=r,h[13]=c,h[2]=l,h[6]=u,h[10]=p,h[14]=f,h[3]=d,h[7]=v,h[11]=_,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new jt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/$a.setFromMatrixColumn(e,0).length(),o=1/$a.setFromMatrixColumn(e,1).length(),a=1/$a.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*o,t[5]=i[5]*o,t[6]=i[6]*o,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,o=e.z,a=Math.cos(i),r=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(o),p=Math.sin(o);if(e.order==="XYZ"){const f=a*u,d=a*p,v=r*u,_=r*p;t[0]=c*u,t[4]=-c*p,t[8]=l,t[1]=d+v*l,t[5]=f-_*l,t[9]=-r*c,t[2]=_-f*l,t[6]=v+d*l,t[10]=a*c}else if(e.order==="YXZ"){const f=c*u,d=c*p,v=l*u,_=l*p;t[0]=f+_*r,t[4]=v*r-d,t[8]=a*l,t[1]=a*p,t[5]=a*u,t[9]=-r,t[2]=d*r-v,t[6]=_+f*r,t[10]=a*c}else if(e.order==="ZXY"){const f=c*u,d=c*p,v=l*u,_=l*p;t[0]=f-_*r,t[4]=-a*p,t[8]=v+d*r,t[1]=d+v*r,t[5]=a*u,t[9]=_-f*r,t[2]=-a*l,t[6]=r,t[10]=a*c}else if(e.order==="ZYX"){const f=a*u,d=a*p,v=r*u,_=r*p;t[0]=c*u,t[4]=v*l-d,t[8]=f*l+_,t[1]=c*p,t[5]=_*l+f,t[9]=d*l-v,t[2]=-l,t[6]=r*c,t[10]=a*c}else if(e.order==="YZX"){const f=a*c,d=a*l,v=r*c,_=r*l;t[0]=c*u,t[4]=_-f*p,t[8]=v*p+d,t[1]=p,t[5]=a*u,t[9]=-r*u,t[2]=-l*u,t[6]=d*p+v,t[10]=f-_*p}else if(e.order==="XZY"){const f=a*c,d=a*l,v=r*c,_=r*l;t[0]=c*u,t[4]=-p,t[8]=l*u,t[1]=f*p+_,t[5]=a*u,t[9]=d*p-v,t[2]=v*p-d,t[6]=r*u,t[10]=_*p+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Lv,e,Pv)}lookAt(e,t,i){const s=this.elements;return ji.subVectors(e,t),ji.lengthSq()===0&&(ji.z=1),ji.normalize(),Oo.crossVectors(i,ji),Oo.lengthSq()===0&&(Math.abs(i.z)===1?ji.x+=1e-4:ji.z+=1e-4,ji.normalize(),Oo.crossVectors(i,ji)),Oo.normalize(),Bc.crossVectors(ji,Oo),s[0]=Oo.x,s[4]=Bc.x,s[8]=ji.x,s[1]=Oo.y,s[5]=Bc.y,s[9]=ji.y,s[2]=Oo.z,s[6]=Bc.z,s[10]=ji.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,o=this.elements,a=i[0],r=i[4],c=i[8],l=i[12],u=i[1],p=i[5],f=i[9],d=i[13],v=i[2],_=i[6],m=i[10],h=i[14],x=i[3],M=i[7],g=i[11],P=i[15],w=s[0],A=s[4],C=s[8],y=s[12],S=s[1],b=s[5],D=s[9],I=s[13],N=s[2],B=s[6],F=s[10],G=s[14],z=s[3],W=s[7],j=s[11],oe=s[15];return o[0]=a*w+r*S+c*N+l*z,o[4]=a*A+r*b+c*B+l*W,o[8]=a*C+r*D+c*F+l*j,o[12]=a*y+r*I+c*G+l*oe,o[1]=u*w+p*S+f*N+d*z,o[5]=u*A+p*b+f*B+d*W,o[9]=u*C+p*D+f*F+d*j,o[13]=u*y+p*I+f*G+d*oe,o[2]=v*w+_*S+m*N+h*z,o[6]=v*A+_*b+m*B+h*W,o[10]=v*C+_*D+m*F+h*j,o[14]=v*y+_*I+m*G+h*oe,o[3]=x*w+M*S+g*N+P*z,o[7]=x*A+M*b+g*B+P*W,o[11]=x*C+M*D+g*F+P*j,o[15]=x*y+M*I+g*G+P*oe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],o=e[12],a=e[1],r=e[5],c=e[9],l=e[13],u=e[2],p=e[6],f=e[10],d=e[14],v=e[3],_=e[7],m=e[11],h=e[15];return v*(+o*c*p-s*l*p-o*r*f+i*l*f+s*r*d-i*c*d)+_*(+t*c*d-t*l*f+o*a*f-s*a*d+s*l*u-o*c*u)+m*(+t*l*p-t*r*d-o*a*p+i*a*d+o*r*u-i*l*u)+h*(-s*r*u-t*c*p+t*r*f+s*a*p-i*a*f+i*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],a=e[4],r=e[5],c=e[6],l=e[7],u=e[8],p=e[9],f=e[10],d=e[11],v=e[12],_=e[13],m=e[14],h=e[15],x=p*m*l-_*f*l+_*c*d-r*m*d-p*c*h+r*f*h,M=v*f*l-u*m*l-v*c*d+a*m*d+u*c*h-a*f*h,g=u*_*l-v*p*l+v*r*d-a*_*d-u*r*h+a*p*h,P=v*p*c-u*_*c-v*r*f+a*_*f+u*r*m-a*p*m,w=t*x+i*M+s*g+o*P;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/w;return e[0]=x*A,e[1]=(_*f*o-p*m*o-_*s*d+i*m*d+p*s*h-i*f*h)*A,e[2]=(r*m*o-_*c*o+_*s*l-i*m*l-r*s*h+i*c*h)*A,e[3]=(p*c*o-r*f*o-p*s*l+i*f*l+r*s*d-i*c*d)*A,e[4]=M*A,e[5]=(u*m*o-v*f*o+v*s*d-t*m*d-u*s*h+t*f*h)*A,e[6]=(v*c*o-a*m*o-v*s*l+t*m*l+a*s*h-t*c*h)*A,e[7]=(a*f*o-u*c*o+u*s*l-t*f*l-a*s*d+t*c*d)*A,e[8]=g*A,e[9]=(v*p*o-u*_*o-v*i*d+t*_*d+u*i*h-t*p*h)*A,e[10]=(a*_*o-v*r*o+v*i*l-t*_*l-a*i*h+t*r*h)*A,e[11]=(u*r*o-a*p*o-u*i*l+t*p*l+a*i*d-t*r*d)*A,e[12]=P*A,e[13]=(u*_*s-v*p*s+v*i*f-t*_*f-u*i*m+t*p*m)*A,e[14]=(v*r*s-a*_*s-v*i*c+t*_*c+a*i*m-t*r*m)*A,e[15]=(a*p*s-u*r*s+u*i*c-t*p*c-a*i*f+t*r*f)*A,this}scale(e){const t=this.elements,i=e.x,s=e.y,o=e.z;return t[0]*=i,t[4]*=s,t[8]*=o,t[1]*=i,t[5]*=s,t[9]*=o,t[2]*=i,t[6]*=s,t[10]*=o,t[3]*=i,t[7]*=s,t[11]*=o,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),o=1-i,a=e.x,r=e.y,c=e.z,l=o*a,u=o*r;return this.set(l*a+i,l*r-s*c,l*c+s*r,0,l*r+s*c,u*r+i,u*c-s*a,0,l*c-s*r,u*c+s*a,o*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,o,a){return this.set(1,i,o,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,o=t._x,a=t._y,r=t._z,c=t._w,l=o+o,u=a+a,p=r+r,f=o*l,d=o*u,v=o*p,_=a*u,m=a*p,h=r*p,x=c*l,M=c*u,g=c*p,P=i.x,w=i.y,A=i.z;return s[0]=(1-(_+h))*P,s[1]=(d+g)*P,s[2]=(v-M)*P,s[3]=0,s[4]=(d-g)*w,s[5]=(1-(f+h))*w,s[6]=(m+x)*w,s[7]=0,s[8]=(v+M)*A,s[9]=(m-x)*A,s[10]=(1-(f+_))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let o=$a.set(s[0],s[1],s[2]).length();const a=$a.set(s[4],s[5],s[6]).length(),r=$a.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),e.x=s[12],e.y=s[13],e.z=s[14],ws.copy(this);const l=1/o,u=1/a,p=1/r;return ws.elements[0]*=l,ws.elements[1]*=l,ws.elements[2]*=l,ws.elements[4]*=u,ws.elements[5]*=u,ws.elements[6]*=u,ws.elements[8]*=p,ws.elements[9]*=p,ws.elements[10]*=p,t.setFromRotationMatrix(ws),i.x=o,i.y=a,i.z=r,this}makePerspective(e,t,i,s,o,a,r=xo){const c=this.elements,l=2*o/(t-e),u=2*o/(i-s),p=(t+e)/(t-e),f=(i+s)/(i-s);let d,v;if(r===xo)d=-(a+o)/(a-o),v=-2*a*o/(a-o);else if(r===Yl)d=-a/(a-o),v=-a*o/(a-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return c[0]=l,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,o,a,r=xo){const c=this.elements,l=1/(t-e),u=1/(i-s),p=1/(a-o),f=(t+e)*l,d=(i+s)*u;let v,_;if(r===xo)v=(a+o)*p,_=-2*p;else if(r===Yl)v=o*p,_=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=_,c[14]=-v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const $a=new U,ws=new jt,Lv=new U(0,0,0),Pv=new U(1,1,1),Oo=new U,Bc=new U,ji=new U,Ep=new jt,Ap=new Oa;class Qs{constructor(e=0,t=0,i=0,s=Qs.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,o=s[0],a=s[4],r=s[8],c=s[1],l=s[5],u=s[9],p=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ci(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ci(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(r,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-p,o),this._z=0);break;case"ZXY":this._x=Math.asin(ci(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-ci(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ci(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-p,o)):(this._x=0,this._y=Math.atan2(r,d));break;case"XZY":this._z=Math.asin(-ci(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(r,o)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ep.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ep,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ap.setFromEuler(this),this.setFromQuaternion(Ap,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Qs.DEFAULT_ORDER="XYZ";class Sm{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Iv=0;const Tp=new U,Za=new Oa,lo=new jt,Hc=new U,qr=new U,Nv=new U,Dv=new Oa,bp=new U(1,0,0),wp=new U(0,1,0),Cp=new U(0,0,1),Rp={type:"added"},Ov={type:"removed"},ja={type:"childadded",child:null},bh={type:"childremoved",child:null};class Kn extends Ur{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Iv++}),this.uuid=Mo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Kn.DEFAULT_UP.clone();const e=new U,t=new Qs,i=new Oa,s=new U(1,1,1);function o(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(o),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new jt},normalMatrix:{value:new Nt}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=Kn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Kn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Za.setFromAxisAngle(e,t),this.quaternion.multiply(Za),this}rotateOnWorldAxis(e,t){return Za.setFromAxisAngle(e,t),this.quaternion.premultiply(Za),this}rotateX(e){return this.rotateOnAxis(bp,e)}rotateY(e){return this.rotateOnAxis(wp,e)}rotateZ(e){return this.rotateOnAxis(Cp,e)}translateOnAxis(e,t){return Tp.copy(e).applyQuaternion(this.quaternion),this.position.add(Tp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bp,e)}translateY(e){return this.translateOnAxis(wp,e)}translateZ(e){return this.translateOnAxis(Cp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(lo.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Hc.copy(e):Hc.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?lo.lookAt(qr,Hc,this.up):lo.lookAt(Hc,qr,this.up),this.quaternion.setFromRotationMatrix(lo),s&&(lo.extractRotation(s.matrixWorld),Za.setFromRotationMatrix(lo),this.quaternion.premultiply(Za.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rp),ja.child=e,this.dispatchEvent(ja),ja.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ov),bh.child=e,this.dispatchEvent(bh),bh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),lo.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),lo.multiply(e.parent.matrixWorld)),e.applyMatrix4(lo),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rp),ja.child=e,this.dispatchEvent(ja),ja.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,e,Nv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,Dv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(r,c){return r[c.uuid]===void 0&&(r[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(e.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const c=r.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const p=c[l];o(e.shapes,p)}else o(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let c=0,l=this.material.length;c<l;c++)r.push(o(e.materials,this.material[c]));s.material=r}else s.material=o(e.materials,this.material);if(this.children.length>0){s.children=[];for(let r=0;r<this.children.length;r++)s.children.push(this.children[r].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let r=0;r<this.animations.length;r++){const c=this.animations[r];s.animations.push(o(e.animations,c))}}if(t){const r=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),p=a(e.shapes),f=a(e.skeletons),d=a(e.animations),v=a(e.nodes);r.length>0&&(i.geometries=r),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),p.length>0&&(i.shapes=p),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),v.length>0&&(i.nodes=v)}return i.object=s,i;function a(r){const c=[];for(const l in r){const u=r[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}Kn.DEFAULT_UP=new U(0,1,0);Kn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Cs=new U,ho=new U,wh=new U,uo=new U,Ja=new U,Qa=new U,Lp=new U,Ch=new U,Rh=new U,Lh=new U,Ph=new fn,Ih=new fn,Nh=new fn;class fs{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Cs.subVectors(e,t),s.cross(Cs);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(e,t,i,s,o){Cs.subVectors(s,t),ho.subVectors(i,t),wh.subVectors(e,t);const a=Cs.dot(Cs),r=Cs.dot(ho),c=Cs.dot(wh),l=ho.dot(ho),u=ho.dot(wh),p=a*l-r*r;if(p===0)return o.set(0,0,0),null;const f=1/p,d=(l*c-r*u)*f,v=(a*u-r*c)*f;return o.set(1-d-v,v,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,uo)===null?!1:uo.x>=0&&uo.y>=0&&uo.x+uo.y<=1}static getInterpolation(e,t,i,s,o,a,r,c){return this.getBarycoord(e,t,i,s,uo)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,uo.x),c.addScaledVector(a,uo.y),c.addScaledVector(r,uo.z),c)}static getInterpolatedAttribute(e,t,i,s,o,a){return Ph.setScalar(0),Ih.setScalar(0),Nh.setScalar(0),Ph.fromBufferAttribute(e,t),Ih.fromBufferAttribute(e,i),Nh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ph,o.x),a.addScaledVector(Ih,o.y),a.addScaledVector(Nh,o.z),a}static isFrontFacing(e,t,i,s){return Cs.subVectors(i,t),ho.subVectors(e,t),Cs.cross(ho).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Cs.subVectors(this.c,this.b),ho.subVectors(this.a,this.b),Cs.cross(ho).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return fs.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return fs.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,o){return fs.getInterpolation(e,this.a,this.b,this.c,t,i,s,o)}containsPoint(e){return fs.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return fs.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,o=this.c;let a,r;Ja.subVectors(s,i),Qa.subVectors(o,i),Ch.subVectors(e,i);const c=Ja.dot(Ch),l=Qa.dot(Ch);if(c<=0&&l<=0)return t.copy(i);Rh.subVectors(e,s);const u=Ja.dot(Rh),p=Qa.dot(Rh);if(u>=0&&p<=u)return t.copy(s);const f=c*p-u*l;if(f<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(i).addScaledVector(Ja,a);Lh.subVectors(e,o);const d=Ja.dot(Lh),v=Qa.dot(Lh);if(v>=0&&d<=v)return t.copy(o);const _=d*l-c*v;if(_<=0&&l>=0&&v<=0)return r=l/(l-v),t.copy(i).addScaledVector(Qa,r);const m=u*v-d*p;if(m<=0&&p-u>=0&&d-v>=0)return Lp.subVectors(o,s),r=(p-u)/(p-u+(d-v)),t.copy(s).addScaledVector(Lp,r);const h=1/(m+_+f);return a=_*h,r=f*h,t.copy(i).addScaledVector(Ja,a).addScaledVector(Qa,r)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const ym={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Uo={h:0,s:0,l:0},kc={h:0,s:0,l:0};function Dh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class ce{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ki){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Zt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=Zt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Zt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=Zt.workingColorSpace){if(e=xv(e,1),t=ci(t,0,1),i=ci(i,0,1),t===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+t):i+t-i*t,a=2*i-o;this.r=Dh(a,o,e+1/3),this.g=Dh(a,o,e),this.b=Dh(a,o,e-1/3)}return Zt.toWorkingColorSpace(this,s),this}setStyle(e,t=ki){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let o;const a=s[1],r=s[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const o=s[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ki){const i=ym[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=So(e.r),this.g=So(e.g),this.b=So(e.b),this}copyLinearToSRGB(e){return this.r=Tr(e.r),this.g=Tr(e.g),this.b=Tr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ki){return Zt.fromWorkingColorSpace(yi.copy(this),e),Math.round(ci(yi.r*255,0,255))*65536+Math.round(ci(yi.g*255,0,255))*256+Math.round(ci(yi.b*255,0,255))}getHexString(e=ki){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Zt.workingColorSpace){Zt.fromWorkingColorSpace(yi.copy(this),t);const i=yi.r,s=yi.g,o=yi.b,a=Math.max(i,s,o),r=Math.min(i,s,o);let c,l;const u=(r+a)/2;if(r===a)c=0,l=0;else{const p=a-r;switch(l=u<=.5?p/(a+r):p/(2-a-r),a){case i:c=(s-o)/p+(s<o?6:0);break;case s:c=(o-i)/p+2;break;case o:c=(i-s)/p+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Zt.workingColorSpace){return Zt.fromWorkingColorSpace(yi.copy(this),t),e.r=yi.r,e.g=yi.g,e.b=yi.b,e}getStyle(e=ki){Zt.fromWorkingColorSpace(yi.copy(this),e);const t=yi.r,i=yi.g,s=yi.b;return e!==ki?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Uo),this.setHSL(Uo.h+e,Uo.s+t,Uo.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Uo),e.getHSL(kc);const i=vh(Uo.h,kc.h,t),s=vh(Uo.s,kc.s,t),o=vh(Uo.l,kc.l,t);return this.setHSL(i,s,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,o=e.elements;return this.r=o[0]*t+o[3]*i+o[6]*s,this.g=o[1]*t+o[4]*i+o[7]*s,this.b=o[2]*t+o[5]*i+o[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const yi=new ce;ce.NAMES=ym;let Uv=0;class Fa extends Ur{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Uv++}),this.uuid=Mo(),this.name="",this.blending=Ar,this.side=qo,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nu,this.blendDst=Du,this.blendEquation=Ta,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ce(0,0,0),this.blendAlpha=0,this.depthFunc=Rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wa,this.stencilZFail=Wa,this.stencilZPass=Wa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ar&&(i.blending=this.blending),this.side!==qo&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Nu&&(i.blendSrc=this.blendSrc),this.blendDst!==Du&&(i.blendDst=this.blendDst),this.blendEquation!==Ta&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Rr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fp&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wa&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Wa&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Wa&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){const a=[];for(const r in o){const c=o[r];delete c.metadata,a.push(c)}return a}if(t){const o=s(e.textures),a=s(e.images);o.length>0&&(i.textures=o),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=t[o].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class en extends Fa{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qs,this.combine=sm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const _o=Fv();function Fv(){const n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(i[c]=0,i[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,s[c]=24,s[c|256]=24):(i[c]=31744,i[c|256]=64512,s[c]=13,s[c|256]=13)}const o=new Uint32Array(2048),a=new Uint32Array(64),r=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,o[c]=l|u}for(let c=1024;c<2048;++c)o[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(r[c]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:o,exponentTable:a,offsetTable:r}}function zv(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=ci(n,-65504,65504),_o.floatView[0]=n;const e=_o.uint32View[0],t=e>>23&511;return _o.baseTable[t]+((e&8388607)>>_o.shiftTable[t])}function Bv(n){const e=n>>10;return _o.uint32View[0]=_o.mantissaTable[_o.offsetTable[e]+(n&1023)]+_o.exponentTable[e],_o.floatView[0]}const Gc={toHalfFloat:zv,fromHalfFloat:Bv},Qn=new U,Vc=new xe;class Ri{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=gd,this.updateRanges=[],this.gpuType=Os,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Vc.fromBufferAttribute(this,t),Vc.applyMatrix3(e),this.setXY(t,Vc.x,Vc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Qn.fromBufferAttribute(this,t),Qn.applyMatrix3(e),this.setXYZ(t,Qn.x,Qn.y,Qn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Qn.fromBufferAttribute(this,t),Qn.applyMatrix4(e),this.setXYZ(t,Qn.x,Qn.y,Qn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Qn.fromBufferAttribute(this,t),Qn.applyNormalMatrix(e),this.setXYZ(t,Qn.x,Qn.y,Qn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Qn.fromBufferAttribute(this,t),Qn.transformDirection(e),this.setXYZ(t,Qn.x,Qn.y,Qn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=js(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=pn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=js(t,this.array)),t}setX(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=js(t,this.array)),t}setY(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=js(t,this.array)),t}setZ(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=js(t,this.array)),t}setW(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=pn(t,this.array),i=pn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=pn(t,this.array),i=pn(i,this.array),s=pn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,o){return e*=this.itemSize,this.normalized&&(t=pn(t,this.array),i=pn(i,this.array),s=pn(s,this.array),o=pn(o,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==gd&&(e.usage=this.usage),e}}class Em extends Ri{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Am extends Ri{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Jt extends Ri{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Hv=0;const hs=new jt,Oh=new Kn,er=new U,Ji=new Ua,$r=new Ua,oi=new U;class kn extends Ur{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hv++}),this.uuid=Mo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vm(e)?Am:Em)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new Nt().getNormalMatrix(e);i.applyNormalMatrix(o),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return hs.makeRotationFromQuaternion(e),this.applyMatrix4(hs),this}rotateX(e){return hs.makeRotationX(e),this.applyMatrix4(hs),this}rotateY(e){return hs.makeRotationY(e),this.applyMatrix4(hs),this}rotateZ(e){return hs.makeRotationZ(e),this.applyMatrix4(hs),this}translate(e,t,i){return hs.makeTranslation(e,t,i),this.applyMatrix4(hs),this}scale(e,t,i){return hs.makeScale(e,t,i),this.applyMatrix4(hs),this}lookAt(e){return Oh.lookAt(e),Oh.updateMatrix(),this.applyMatrix4(Oh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(er).negate(),this.translate(er.x,er.y,er.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,o=e.length;s<o;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Jt(i,3))}else{for(let i=0,s=t.count;i<s;i++){const o=e[i];t.setXYZ(i,o.x,o.y,o.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ua);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const o=t[i];Ji.setFromBufferAttribute(o),this.morphTargetsRelative?(oi.addVectors(this.boundingBox.min,Ji.min),this.boundingBox.expandByPoint(oi),oi.addVectors(this.boundingBox.max,Ji.max),this.boundingBox.expandByPoint(oi)):(this.boundingBox.expandByPoint(Ji.min),this.boundingBox.expandByPoint(Ji.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){const i=this.boundingSphere.center;if(Ji.setFromBufferAttribute(e),t)for(let o=0,a=t.length;o<a;o++){const r=t[o];$r.setFromBufferAttribute(r),this.morphTargetsRelative?(oi.addVectors(Ji.min,$r.min),Ji.expandByPoint(oi),oi.addVectors(Ji.max,$r.max),Ji.expandByPoint(oi)):(Ji.expandByPoint($r.min),Ji.expandByPoint($r.max))}Ji.getCenter(i);let s=0;for(let o=0,a=e.count;o<a;o++)oi.fromBufferAttribute(e,o),s=Math.max(s,i.distanceToSquared(oi));if(t)for(let o=0,a=t.length;o<a;o++){const r=t[o],c=this.morphTargetsRelative;for(let l=0,u=r.count;l<u;l++)oi.fromBufferAttribute(r,l),c&&(er.fromBufferAttribute(e,l),oi.add(er)),s=Math.max(s,i.distanceToSquared(oi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ri(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),r=[],c=[];for(let C=0;C<i.count;C++)r[C]=new U,c[C]=new U;const l=new U,u=new U,p=new U,f=new xe,d=new xe,v=new xe,_=new U,m=new U;function h(C,y,S){l.fromBufferAttribute(i,C),u.fromBufferAttribute(i,y),p.fromBufferAttribute(i,S),f.fromBufferAttribute(o,C),d.fromBufferAttribute(o,y),v.fromBufferAttribute(o,S),u.sub(l),p.sub(l),d.sub(f),v.sub(f);const b=1/(d.x*v.y-v.x*d.y);isFinite(b)&&(_.copy(u).multiplyScalar(v.y).addScaledVector(p,-d.y).multiplyScalar(b),m.copy(p).multiplyScalar(d.x).addScaledVector(u,-v.x).multiplyScalar(b),r[C].add(_),r[y].add(_),r[S].add(_),c[C].add(m),c[y].add(m),c[S].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let C=0,y=x.length;C<y;++C){const S=x[C],b=S.start,D=S.count;for(let I=b,N=b+D;I<N;I+=3)h(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const M=new U,g=new U,P=new U,w=new U;function A(C){P.fromBufferAttribute(s,C),w.copy(P);const y=r[C];M.copy(y),M.sub(P.multiplyScalar(P.dot(y))).normalize(),g.crossVectors(w,y);const b=g.dot(c[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,b)}for(let C=0,y=x.length;C<y;++C){const S=x[C],b=S.start,D=S.count;for(let I=b,N=b+D;I<N;I+=3)A(e.getX(I+0)),A(e.getX(I+1)),A(e.getX(I+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ri(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const s=new U,o=new U,a=new U,r=new U,c=new U,l=new U,u=new U,p=new U;if(e)for(let f=0,d=e.count;f<d;f+=3){const v=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),u.subVectors(a,o),p.subVectors(s,o),u.cross(p),r.fromBufferAttribute(i,v),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),r.add(u),c.add(u),l.add(u),i.setXYZ(v,r.x,r.y,r.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),o.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,o),p.subVectors(s,o),u.cross(p),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)oi.fromBufferAttribute(e,t),oi.normalize(),e.setXYZ(t,oi.x,oi.y,oi.z)}toNonIndexed(){function e(r,c){const l=r.array,u=r.itemSize,p=r.normalized,f=new l.constructor(c.length*u);let d=0,v=0;for(let _=0,m=c.length;_<m;_++){r.isInterleavedBufferAttribute?d=c[_]*r.data.stride+r.offset:d=c[_]*u;for(let h=0;h<u;h++)f[v++]=l[d++]}return new Ri(f,u,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new kn,i=this.index.array,s=this.attributes;for(const r in s){const c=s[r],l=e(c,i);t.setAttribute(r,l)}const o=this.morphAttributes;for(const r in o){const c=[],l=o[r];for(let u=0,p=l.length;u<p;u++){const f=l[u],d=e(f,i);c.push(d)}t.morphAttributes[r]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let r=0,c=a.length;r<c;r++){const l=a[r];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let p=0,f=l.length;p<f;p++){const d=l[p];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,o=!0)}o&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const r=this.boundingSphere;return r!==null&&(e.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const s=e.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(t))}const o=e.morphAttributes;for(const l in o){const u=[],p=o[l];for(let f=0,d=p.length;f<d;f++)u.push(p[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,u=a.length;l<u;l++){const p=a[l];this.addGroup(p.start,p.count,p.materialIndex)}const r=e.boundingBox;r!==null&&(this.boundingBox=r.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Pp=new jt,pa=new Mm,Wc=new Fr,Ip=new U,Xc=new U,Yc=new U,Kc=new U,Uh=new U,qc=new U,Np=new U,$c=new U;class k extends Kn{constructor(e=new kn,t=new en){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){const r=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const r=this.morphTargetInfluences;if(o&&r){qc.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const u=r[c],p=o[c];u!==0&&(Uh.fromBufferAttribute(p,e),a?qc.addScaledVector(Uh,u):qc.addScaledVector(Uh.sub(t),u))}t.add(qc)}return t}raycast(e,t){const i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Wc.copy(i.boundingSphere),Wc.applyMatrix4(o),pa.copy(e.ray).recast(e.near),!(Wc.containsPoint(pa.origin)===!1&&(pa.intersectSphere(Wc,Ip)===null||pa.origin.distanceToSquared(Ip)>(e.far-e.near)**2))&&(Pp.copy(o).invert(),pa.copy(e.ray).applyMatrix4(Pp),!(i.boundingBox!==null&&pa.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,pa)))}_computeIntersections(e,t,i){let s;const o=this.geometry,a=this.material,r=o.index,c=o.attributes.position,l=o.attributes.uv,u=o.attributes.uv1,p=o.attributes.normal,f=o.groups,d=o.drawRange;if(r!==null)if(Array.isArray(a))for(let v=0,_=f.length;v<_;v++){const m=f[v],h=a[m.materialIndex],x=Math.max(m.start,d.start),M=Math.min(r.count,Math.min(m.start+m.count,d.start+d.count));for(let g=x,P=M;g<P;g+=3){const w=r.getX(g),A=r.getX(g+1),C=r.getX(g+2);s=Zc(this,h,e,i,l,u,p,w,A,C),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const v=Math.max(0,d.start),_=Math.min(r.count,d.start+d.count);for(let m=v,h=_;m<h;m+=3){const x=r.getX(m),M=r.getX(m+1),g=r.getX(m+2);s=Zc(this,a,e,i,l,u,p,x,M,g),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let v=0,_=f.length;v<_;v++){const m=f[v],h=a[m.materialIndex],x=Math.max(m.start,d.start),M=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let g=x,P=M;g<P;g+=3){const w=g,A=g+1,C=g+2;s=Zc(this,h,e,i,l,u,p,w,A,C),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const v=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let m=v,h=_;m<h;m+=3){const x=m,M=m+1,g=m+2;s=Zc(this,a,e,i,l,u,p,x,M,g),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function kv(n,e,t,i,s,o,a,r){let c;if(e.side===Li?c=i.intersectTriangle(a,o,s,!0,r):c=i.intersectTriangle(s,o,a,e.side===qo,r),c===null)return null;$c.copy(r),$c.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo($c);return l<t.near||l>t.far?null:{distance:l,point:$c.clone(),object:n}}function Zc(n,e,t,i,s,o,a,r,c,l){n.getVertexPosition(r,Xc),n.getVertexPosition(c,Yc),n.getVertexPosition(l,Kc);const u=kv(n,e,t,i,Xc,Yc,Kc,Np);if(u){const p=new U;fs.getBarycoord(Np,Xc,Yc,Kc,p),s&&(u.uv=fs.getInterpolatedAttribute(s,r,c,l,p,new xe)),o&&(u.uv1=fs.getInterpolatedAttribute(o,r,c,l,p,new xe)),a&&(u.normal=fs.getInterpolatedAttribute(a,r,c,l,p,new U),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a:r,b:c,c:l,normal:new U,materialIndex:0};fs.getNormal(Xc,Yc,Kc,f.normal),u.face=f,u.barycoord=p}return u}class Te extends kn{constructor(e=1,t=1,i=1,s=1,o=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:o,depthSegments:a};const r=this;s=Math.floor(s),o=Math.floor(o),a=Math.floor(a);const c=[],l=[],u=[],p=[];let f=0,d=0;v("z","y","x",-1,-1,i,t,e,a,o,0),v("z","y","x",1,-1,i,t,-e,a,o,1),v("x","z","y",1,1,e,i,t,s,a,2),v("x","z","y",1,-1,e,i,-t,s,a,3),v("x","y","z",1,-1,e,t,i,s,o,4),v("x","y","z",-1,-1,e,t,-i,s,o,5),this.setIndex(c),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(u,3)),this.setAttribute("uv",new Jt(p,2));function v(_,m,h,x,M,g,P,w,A,C,y){const S=g/A,b=P/C,D=g/2,I=P/2,N=w/2,B=A+1,F=C+1;let G=0,z=0;const W=new U;for(let j=0;j<F;j++){const oe=j*b-I;for(let be=0;be<B;be++){const ze=be*S-D;W[_]=ze*x,W[m]=oe*M,W[h]=N,l.push(W.x,W.y,W.z),W[_]=0,W[m]=0,W[h]=w>0?1:-1,u.push(W.x,W.y,W.z),p.push(be/A),p.push(1-j/C),G+=1}}for(let j=0;j<C;j++)for(let oe=0;oe<A;oe++){const be=f+oe+B*j,ze=f+oe+B*(j+1),K=f+(oe+1)+B*(j+1),te=f+(oe+1)+B*j;c.push(be,ze,te),c.push(ze,K,te),z+=6}r.addGroup(d,z,y),d+=z,f+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Te(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Dr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Fi(n){const e={};for(let t=0;t<n.length;t++){const i=Dr(n[t]);for(const s in i)e[s]=i[s]}return e}function Gv(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Tm(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Zt.workingColorSpace}const Vv={clone:Dr,merge:Fi};var Wv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ns extends Fa{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wv,this.fragmentShader=Xv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Dr(e.uniforms),this.uniformsGroups=Gv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class bm extends Kn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=xo}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Fo=new U,Dp=new xe,Op=new xe;class es extends bm{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=vd*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(gh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vd*2*Math.atan(Math.tan(gh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Fo.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fo.x,Fo.y).multiplyScalar(-e/Fo.z),Fo.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Fo.x,Fo.y).multiplyScalar(-e/Fo.z)}getViewSize(e,t){return this.getViewBounds(e,Dp,Op),t.subVectors(Op,Dp)}setViewOffset(e,t,i,s,o,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(gh*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,o=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;o+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}const r=this.filmOffset;r!==0&&(o+=e*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const tr=-90,nr=1;class Yv extends Kn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new es(tr,nr,e,t);s.layers=this.layers,this.add(s);const o=new es(tr,nr,e,t);o.layers=this.layers,this.add(o);const a=new es(tr,nr,e,t);a.layers=this.layers,this.add(a);const r=new es(tr,nr,e,t);r.layers=this.layers,this.add(r);const c=new es(tr,nr,e,t);c.layers=this.layers,this.add(c);const l=new es(tr,nr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,o,a,r,c]=t;for(const l of t)this.remove(l);if(e===xo)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Yl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[o,a,r,c,l,u]=this.children,p=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,o),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,r),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(p,f,d),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class wm extends Pi{constructor(e,t,i,s,o,a,r,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:Lr,super(e,t,i,s,o,a,r,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Kv extends Eo{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new wm(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:mi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Te(5,5,5),o=new ns({name:"CubemapFromEquirect",uniforms:Dr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Li,blending:Ko});o.uniforms.tEquirect.value=t;const a=new k(s,o),r=t.minFilter;return t.minFilter===Vo&&(t.minFilter=mi),new Yv(1,10,this).update(e,a),t.minFilter=r,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){const o=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(o)}}const Fh=new U,qv=new U,$v=new Nt;class Sa{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Fh.subVectors(i,t).cross(qv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Fh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||$v.getNormalMatrix(e),s=this.coplanarPoint(Fh).applyMatrix4(e),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const fa=new Fr,jc=new U;class Bd{constructor(e=new Sa,t=new Sa,i=new Sa,s=new Sa,o=new Sa,a=new Sa){this.planes=[e,t,i,s,o,a]}set(e,t,i,s,o,a){const r=this.planes;return r[0].copy(e),r[1].copy(t),r[2].copy(i),r[3].copy(s),r[4].copy(o),r[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=xo){const i=this.planes,s=e.elements,o=s[0],a=s[1],r=s[2],c=s[3],l=s[4],u=s[5],p=s[6],f=s[7],d=s[8],v=s[9],_=s[10],m=s[11],h=s[12],x=s[13],M=s[14],g=s[15];if(i[0].setComponents(c-o,f-l,m-d,g-h).normalize(),i[1].setComponents(c+o,f+l,m+d,g+h).normalize(),i[2].setComponents(c+a,f+u,m+v,g+x).normalize(),i[3].setComponents(c-a,f-u,m-v,g-x).normalize(),i[4].setComponents(c-r,f-p,m-_,g-M).normalize(),t===xo)i[5].setComponents(c+r,f+p,m+_,g+M).normalize();else if(t===Yl)i[5].setComponents(r,p,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fa.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fa.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fa)}intersectsSprite(e){return fa.center.set(0,0,0),fa.radius=.7071067811865476,fa.applyMatrix4(e.matrixWorld),this.intersectsSphere(fa)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(jc.x=s.normal.x>0?e.max.x:e.min.x,jc.y=s.normal.y>0?e.max.y:e.min.y,jc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(jc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Cm(){let n=null,e=!1,t=null,i=null;function s(o,a){t(o,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){n=o}}}function Zv(n){const e=new WeakMap;function t(r,c){const l=r.array,u=r.usage,p=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,u),r.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(l instanceof Uint16Array)r.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:r.version,size:p}}function i(r,c,l){const u=c.array,p=c.updateRanges;if(n.bindBuffer(l,r),p.length===0)n.bufferSubData(l,0,u);else{p.sort((d,v)=>d.start-v.start);let f=0;for(let d=1;d<p.length;d++){const v=p[f],_=p[d];_.start<=v.start+v.count+1?v.count=Math.max(v.count,_.start+_.count-v.start):(++f,p[f]=_)}p.length=f+1;for(let d=0,v=p.length;d<v;d++){const _=p[d];n.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(r){return r.isInterleavedBufferAttribute&&(r=r.data),e.get(r)}function o(r){r.isInterleavedBufferAttribute&&(r=r.data);const c=e.get(r);c&&(n.deleteBuffer(c.buffer),e.delete(r))}function a(r,c){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const u=e.get(r);(!u||u.version<r.version)&&e.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const l=e.get(r);if(l===void 0)e.set(r,t(r,c));else if(l.version<r.version){if(l.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,r,c),l.version=r.version}}return{get:s,remove:o,update:a}}class wi extends kn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const o=e/2,a=t/2,r=Math.floor(i),c=Math.floor(s),l=r+1,u=c+1,p=e/r,f=t/c,d=[],v=[],_=[],m=[];for(let h=0;h<u;h++){const x=h*f-a;for(let M=0;M<l;M++){const g=M*p-o;v.push(g,-x,0),_.push(0,0,1),m.push(M/r),m.push(1-h/c)}}for(let h=0;h<c;h++)for(let x=0;x<r;x++){const M=x+l*h,g=x+l*(h+1),P=x+1+l*(h+1),w=x+1+l*h;d.push(M,g,w),d.push(g,P,w)}this.setIndex(d),this.setAttribute("position",new Jt(v,3)),this.setAttribute("normal",new Jt(_,3)),this.setAttribute("uv",new Jt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wi(e.width,e.height,e.widthSegments,e.heightSegments)}}var jv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jv=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Qv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,e_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,t_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,n_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,i_=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,s_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,o_=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,a_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,r_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,c_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,l_=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,h_=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,u_=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,d_=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,p_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,f_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,m_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,g_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,v_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,__=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,x_=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,M_=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,S_=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,y_=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,E_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,A_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,T_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,b_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,w_="gl_FragColor = linearToOutputTexel( gl_FragColor );",C_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,R_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,L_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,P_=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,I_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,N_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,D_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,O_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,U_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,F_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,z_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,B_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,H_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,k_=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,G_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,V_=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,W_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,X_=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Y_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,K_=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,q_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,$_=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Z_=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,j_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,J_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Q_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ex=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ix=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ox=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,ax=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ux=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,px=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,mx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_x=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,xx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Mx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ex=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ax=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,bx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Px=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ix=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Nx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Dx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Ox=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ux=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,zx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Hx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Xx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,$x=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Zx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,iM=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,sM=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,oM=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,aM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cM=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,lM=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,hM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,uM=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dM=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,pM=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fM=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,mM=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gM=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,vM=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,_M=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xM=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,MM=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,SM=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yM=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,EM=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,AM=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,TM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,bM=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wM=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,CM=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,RM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ot={alphahash_fragment:jv,alphahash_pars_fragment:Jv,alphamap_fragment:Qv,alphamap_pars_fragment:e_,alphatest_fragment:t_,alphatest_pars_fragment:n_,aomap_fragment:i_,aomap_pars_fragment:s_,batching_pars_vertex:o_,batching_vertex:a_,begin_vertex:r_,beginnormal_vertex:c_,bsdfs:l_,iridescence_fragment:h_,bumpmap_pars_fragment:u_,clipping_planes_fragment:d_,clipping_planes_pars_fragment:p_,clipping_planes_pars_vertex:f_,clipping_planes_vertex:m_,color_fragment:g_,color_pars_fragment:v_,color_pars_vertex:__,color_vertex:x_,common:M_,cube_uv_reflection_fragment:S_,defaultnormal_vertex:y_,displacementmap_pars_vertex:E_,displacementmap_vertex:A_,emissivemap_fragment:T_,emissivemap_pars_fragment:b_,colorspace_fragment:w_,colorspace_pars_fragment:C_,envmap_fragment:R_,envmap_common_pars_fragment:L_,envmap_pars_fragment:P_,envmap_pars_vertex:I_,envmap_physical_pars_fragment:V_,envmap_vertex:N_,fog_vertex:D_,fog_pars_vertex:O_,fog_fragment:U_,fog_pars_fragment:F_,gradientmap_pars_fragment:z_,lightmap_pars_fragment:B_,lights_lambert_fragment:H_,lights_lambert_pars_fragment:k_,lights_pars_begin:G_,lights_toon_fragment:W_,lights_toon_pars_fragment:X_,lights_phong_fragment:Y_,lights_phong_pars_fragment:K_,lights_physical_fragment:q_,lights_physical_pars_fragment:$_,lights_fragment_begin:Z_,lights_fragment_maps:j_,lights_fragment_end:J_,logdepthbuf_fragment:Q_,logdepthbuf_pars_fragment:ex,logdepthbuf_pars_vertex:tx,logdepthbuf_vertex:nx,map_fragment:ix,map_pars_fragment:sx,map_particle_fragment:ox,map_particle_pars_fragment:ax,metalnessmap_fragment:rx,metalnessmap_pars_fragment:cx,morphinstance_vertex:lx,morphcolor_vertex:hx,morphnormal_vertex:ux,morphtarget_pars_vertex:dx,morphtarget_vertex:px,normal_fragment_begin:fx,normal_fragment_maps:mx,normal_pars_fragment:gx,normal_pars_vertex:vx,normal_vertex:_x,normalmap_pars_fragment:xx,clearcoat_normal_fragment_begin:Mx,clearcoat_normal_fragment_maps:Sx,clearcoat_pars_fragment:yx,iridescence_pars_fragment:Ex,opaque_fragment:Ax,packing:Tx,premultiplied_alpha_fragment:bx,project_vertex:wx,dithering_fragment:Cx,dithering_pars_fragment:Rx,roughnessmap_fragment:Lx,roughnessmap_pars_fragment:Px,shadowmap_pars_fragment:Ix,shadowmap_pars_vertex:Nx,shadowmap_vertex:Dx,shadowmask_pars_fragment:Ox,skinbase_vertex:Ux,skinning_pars_vertex:Fx,skinning_vertex:zx,skinnormal_vertex:Bx,specularmap_fragment:Hx,specularmap_pars_fragment:kx,tonemapping_fragment:Gx,tonemapping_pars_fragment:Vx,transmission_fragment:Wx,transmission_pars_fragment:Xx,uv_pars_fragment:Yx,uv_pars_vertex:Kx,uv_vertex:qx,worldpos_vertex:$x,background_vert:Zx,background_frag:jx,backgroundCube_vert:Jx,backgroundCube_frag:Qx,cube_vert:eM,cube_frag:tM,depth_vert:nM,depth_frag:iM,distanceRGBA_vert:sM,distanceRGBA_frag:oM,equirect_vert:aM,equirect_frag:rM,linedashed_vert:cM,linedashed_frag:lM,meshbasic_vert:hM,meshbasic_frag:uM,meshlambert_vert:dM,meshlambert_frag:pM,meshmatcap_vert:fM,meshmatcap_frag:mM,meshnormal_vert:gM,meshnormal_frag:vM,meshphong_vert:_M,meshphong_frag:xM,meshphysical_vert:MM,meshphysical_frag:SM,meshtoon_vert:yM,meshtoon_frag:EM,points_vert:AM,points_frag:TM,shadow_vert:bM,shadow_frag:wM,sprite_vert:CM,sprite_frag:RM},qe={common:{diffuse:{value:new ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Nt}},envmap:{envMap:{value:null},envMapRotation:{value:new Nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Nt},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0},uvTransform:{value:new Nt}},sprite:{diffuse:{value:new ce(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}}},Zs={basic:{uniforms:Fi([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:Ot.meshbasic_vert,fragmentShader:Ot.meshbasic_frag},lambert:{uniforms:Fi([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new ce(0)}}]),vertexShader:Ot.meshlambert_vert,fragmentShader:Ot.meshlambert_frag},phong:{uniforms:Fi([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30}}]),vertexShader:Ot.meshphong_vert,fragmentShader:Ot.meshphong_frag},standard:{uniforms:Fi([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag},toon:{uniforms:Fi([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new ce(0)}}]),vertexShader:Ot.meshtoon_vert,fragmentShader:Ot.meshtoon_frag},matcap:{uniforms:Fi([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:Ot.meshmatcap_vert,fragmentShader:Ot.meshmatcap_frag},points:{uniforms:Fi([qe.points,qe.fog]),vertexShader:Ot.points_vert,fragmentShader:Ot.points_frag},dashed:{uniforms:Fi([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ot.linedashed_vert,fragmentShader:Ot.linedashed_frag},depth:{uniforms:Fi([qe.common,qe.displacementmap]),vertexShader:Ot.depth_vert,fragmentShader:Ot.depth_frag},normal:{uniforms:Fi([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:Ot.meshnormal_vert,fragmentShader:Ot.meshnormal_frag},sprite:{uniforms:Fi([qe.sprite,qe.fog]),vertexShader:Ot.sprite_vert,fragmentShader:Ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ot.background_vert,fragmentShader:Ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Nt}},vertexShader:Ot.backgroundCube_vert,fragmentShader:Ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ot.cube_vert,fragmentShader:Ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ot.equirect_vert,fragmentShader:Ot.equirect_frag},distanceRGBA:{uniforms:Fi([qe.common,qe.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ot.distanceRGBA_vert,fragmentShader:Ot.distanceRGBA_frag},shadow:{uniforms:Fi([qe.lights,qe.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:Ot.shadow_vert,fragmentShader:Ot.shadow_frag}};Zs.physical={uniforms:Fi([Zs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Nt},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Nt},sheen:{value:0},sheenColor:{value:new ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Nt},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Nt},attenuationDistance:{value:0},attenuationColor:{value:new ce(0)},specularColor:{value:new ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Nt},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Nt}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag};const Jc={r:0,b:0,g:0},ma=new Qs,LM=new jt;function PM(n,e,t,i,s,o,a){const r=new ce(0);let c=o===!0?0:1,l,u,p=null,f=0,d=null;function v(x){let M=x.isScene===!0?x.background:null;return M&&M.isTexture&&(M=(x.backgroundBlurriness>0?t:e).get(M)),M}function _(x){let M=!1;const g=v(x);g===null?h(r,c):g&&g.isColor&&(h(g,1),M=!0);const P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(x,M){const g=v(M);g&&(g.isCubeTexture||g.mapping===nh)?(u===void 0&&(u=new k(new Te(1,1,1),new ns({name:"BackgroundCubeMaterial",uniforms:Dr(Zs.backgroundCube.uniforms),vertexShader:Zs.backgroundCube.vertexShader,fragmentShader:Zs.backgroundCube.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(P,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),ma.copy(M.backgroundRotation),ma.x*=-1,ma.y*=-1,ma.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(ma.y*=-1,ma.z*=-1),u.material.uniforms.envMap.value=g,u.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(LM.makeRotationFromEuler(ma)),u.material.toneMapped=Zt.getTransfer(g.colorSpace)!==dn,(p!==g||f!==g.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,p=g,f=g.version,d=n.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new k(new wi(2,2),new ns({name:"BackgroundMaterial",uniforms:Dr(Zs.background.uniforms),vertexShader:Zs.background.vertexShader,fragmentShader:Zs.background.fragmentShader,side:qo,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Zt.getTransfer(g.colorSpace)!==dn,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(p!==g||f!==g.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,p=g,f=g.version,d=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function h(x,M){x.getRGB(Jc,Tm(n)),i.buffers.color.setClear(Jc.r,Jc.g,Jc.b,M,a)}return{getClearColor:function(){return r},setClearColor:function(x,M=1){r.set(x),c=M,h(r,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,h(r,c)},render:_,addToRenderList:m}}function IM(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let o=s,a=!1;function r(S,b,D,I,N){let B=!1;const F=p(I,D,b);o!==F&&(o=F,l(o.object)),B=d(S,I,D,N),B&&v(S,I,D,N),N!==null&&e.update(N,n.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,g(S,b,D,I),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function c(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function u(S){return n.deleteVertexArray(S)}function p(S,b,D){const I=D.wireframe===!0;let N=i[S.id];N===void 0&&(N={},i[S.id]=N);let B=N[b.id];B===void 0&&(B={},N[b.id]=B);let F=B[I];return F===void 0&&(F=f(c()),B[I]=F),F}function f(S){const b=[],D=[],I=[];for(let N=0;N<t;N++)b[N]=0,D[N]=0,I[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:D,attributeDivisors:I,object:S,attributes:{},index:null}}function d(S,b,D,I){const N=o.attributes,B=b.attributes;let F=0;const G=D.getAttributes();for(const z in G)if(G[z].location>=0){const j=N[z];let oe=B[z];if(oe===void 0&&(z==="instanceMatrix"&&S.instanceMatrix&&(oe=S.instanceMatrix),z==="instanceColor"&&S.instanceColor&&(oe=S.instanceColor)),j===void 0||j.attribute!==oe||oe&&j.data!==oe.data)return!0;F++}return o.attributesNum!==F||o.index!==I}function v(S,b,D,I){const N={},B=b.attributes;let F=0;const G=D.getAttributes();for(const z in G)if(G[z].location>=0){let j=B[z];j===void 0&&(z==="instanceMatrix"&&S.instanceMatrix&&(j=S.instanceMatrix),z==="instanceColor"&&S.instanceColor&&(j=S.instanceColor));const oe={};oe.attribute=j,j&&j.data&&(oe.data=j.data),N[z]=oe,F++}o.attributes=N,o.attributesNum=F,o.index=I}function _(){const S=o.newAttributes;for(let b=0,D=S.length;b<D;b++)S[b]=0}function m(S){h(S,0)}function h(S,b){const D=o.newAttributes,I=o.enabledAttributes,N=o.attributeDivisors;D[S]=1,I[S]===0&&(n.enableVertexAttribArray(S),I[S]=1),N[S]!==b&&(n.vertexAttribDivisor(S,b),N[S]=b)}function x(){const S=o.newAttributes,b=o.enabledAttributes;for(let D=0,I=b.length;D<I;D++)b[D]!==S[D]&&(n.disableVertexAttribArray(D),b[D]=0)}function M(S,b,D,I,N,B,F){F===!0?n.vertexAttribIPointer(S,b,D,N,B):n.vertexAttribPointer(S,b,D,I,N,B)}function g(S,b,D,I){_();const N=I.attributes,B=D.getAttributes(),F=b.defaultAttributeValues;for(const G in B){const z=B[G];if(z.location>=0){let W=N[G];if(W===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(W=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(W=S.instanceColor)),W!==void 0){const j=W.normalized,oe=W.itemSize,be=e.get(W);if(be===void 0)continue;const ze=be.buffer,K=be.type,te=be.bytesPerElement,pe=K===n.INT||K===n.UNSIGNED_INT||W.gpuType===Id;if(W.isInterleavedBufferAttribute){const ue=W.data,Re=ue.stride,He=W.offset;if(ue.isInstancedInterleavedBuffer){for(let Ve=0;Ve<z.locationSize;Ve++)h(z.location+Ve,ue.meshPerAttribute);S.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Ve=0;Ve<z.locationSize;Ve++)m(z.location+Ve);n.bindBuffer(n.ARRAY_BUFFER,ze);for(let Ve=0;Ve<z.locationSize;Ve++)M(z.location+Ve,oe/z.locationSize,K,j,Re*te,(He+oe/z.locationSize*Ve)*te,pe)}else{if(W.isInstancedBufferAttribute){for(let ue=0;ue<z.locationSize;ue++)h(z.location+ue,W.meshPerAttribute);S.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let ue=0;ue<z.locationSize;ue++)m(z.location+ue);n.bindBuffer(n.ARRAY_BUFFER,ze);for(let ue=0;ue<z.locationSize;ue++)M(z.location+ue,oe/z.locationSize,K,j,oe*te,oe/z.locationSize*ue*te,pe)}}else if(F!==void 0){const j=F[G];if(j!==void 0)switch(j.length){case 2:n.vertexAttrib2fv(z.location,j);break;case 3:n.vertexAttrib3fv(z.location,j);break;case 4:n.vertexAttrib4fv(z.location,j);break;default:n.vertexAttrib1fv(z.location,j)}}}}x()}function P(){C();for(const S in i){const b=i[S];for(const D in b){const I=b[D];for(const N in I)u(I[N].object),delete I[N];delete b[D]}delete i[S]}}function w(S){if(i[S.id]===void 0)return;const b=i[S.id];for(const D in b){const I=b[D];for(const N in I)u(I[N].object),delete I[N];delete b[D]}delete i[S.id]}function A(S){for(const b in i){const D=i[b];if(D[S.id]===void 0)continue;const I=D[S.id];for(const N in I)u(I[N].object),delete I[N];delete D[S.id]}}function C(){y(),a=!0,o!==s&&(o=s,l(o.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:r,reset:C,resetDefaultState:y,dispose:P,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function NM(n,e,t){let i;function s(l){i=l}function o(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function a(l,u,p){p!==0&&(n.drawArraysInstanced(i,l,u,p),t.update(u,i,p))}function r(l,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,p);let d=0;for(let v=0;v<p;v++)d+=u[v];t.update(d,i,1)}function c(l,u,p,f){if(p===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let v=0;v<l.length;v++)a(l[v],u[v],f[v]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,u,0,f,0,p);let v=0;for(let _=0;_<p;_++)v+=u[_]*f[_];t.update(v,i,1)}}this.setMode=s,this.render=o,this.renderInstances=a,this.renderMultiDraw=r,this.renderMultiDrawInstances=c}function DM(n,e,t,i){let s;function o(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==Ci&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(A){const C=A===Da&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==zs&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Os&&!C)}function c(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const p=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),g=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=v>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:r,precision:l,logarithmicDepthBuffer:p,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:g,vertexTextures:P,maxSamples:w}}function OM(n){const e=this;let t=null,i=0,s=!1,o=!1;const a=new Sa,r=new Nt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){const d=p.length!==0||f||i!==0||s;return s=f,i=p.length,d},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(p,f){t=u(p,f,0)},this.setState=function(p,f,d){const v=p.clippingPlanes,_=p.clipIntersection,m=p.clipShadows,h=n.get(p);if(!s||v===null||v.length===0||o&&!m)o?u(null):l();else{const x=o?0:i,M=x*4;let g=h.clippingState||null;c.value=g,g=u(v,f,M,d);for(let P=0;P!==M;++P)g[P]=t[P];h.clippingState=g,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(p,f,d,v){const _=p!==null?p.length:0;let m=null;if(_!==0){if(m=c.value,v!==!0||m===null){const h=d+_*4,x=f.matrixWorldInverse;r.getNormalMatrix(x),(m===null||m.length<h)&&(m=new Float32Array(h));for(let M=0,g=d;M!==_;++M,g+=4)a.copy(p[M]).applyMatrix4(x,r),a.normal.toArray(m,g),m[g+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function UM(n){let e=new WeakMap;function t(a,r){return r===Xl?a.mapping=Lr:r===Gu&&(a.mapping=Pr),a}function i(a){if(a&&a.isTexture){const r=a.mapping;if(r===Xl||r===Gu)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new Kv(c.height);return l.fromEquirectangularTexture(n,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){const r=a.target;r.removeEventListener("dispose",s);const c=e.get(r);c!==void 0&&(e.delete(r),c.dispose())}function o(){e=new WeakMap}return{get:i,dispose:o}}class Hd extends bm{constructor(e=-1,t=1,i=1,s=-1,o=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=o,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,o,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=i-e,a=i+e,r=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,a=o+l*this.view.width,r-=u*this.view.offsetY,c=r-u*this.view.height}this.projectionMatrix.makeOrthographic(o,a,r,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const yr=4,Up=[.125,.215,.35,.446,.526,.582],ba=20,zh=new Hd,Fp=new ce;let Bh=null,Hh=0,kh=0,Gh=!1;const ya=(1+Math.sqrt(5))/2,ir=1/ya,zp=[new U(-ya,ir,0),new U(ya,ir,0),new U(-ir,0,ya),new U(ir,0,ya),new U(0,ya,-ir),new U(0,ya,ir),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)];class _d{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Bh=this._renderer.getRenderTarget(),Hh=this._renderer.getActiveCubeFace(),kh=this._renderer.getActiveMipmapLevel(),Gh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,i,s,o),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Bh,Hh,kh),this._renderer.xr.enabled=Gh,e.scissorTest=!1,Qc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Lr||e.mapping===Pr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Bh=this._renderer.getRenderTarget(),Hh=this._renderer.getActiveCubeFace(),kh=this._renderer.getActiveMipmapLevel(),Gh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:mi,minFilter:mi,generateMipmaps:!1,type:Da,format:Ci,colorSpace:yo,depthBuffer:!1},s=Bp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bp(e,t,i);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=FM(o)),this._blurMaterial=zM(o,e,t)}return s}_compileMaterial(e){const t=new k(this._lodPlanes[0],e);this._renderer.compile(t,zh)}_sceneToCubeUV(e,t,i,s){const r=new es(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,f=u.toneMapping;u.getClearColor(Fp),u.toneMapping=Js,u.autoClear=!1;const d=new en({name:"PMREM.Background",side:Li,depthWrite:!1,depthTest:!1}),v=new k(new Te,d);let _=!1;const m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,_=!0):(d.color.copy(Fp),_=!0);for(let h=0;h<6;h++){const x=h%3;x===0?(r.up.set(0,c[h],0),r.lookAt(l[h],0,0)):x===1?(r.up.set(0,0,c[h]),r.lookAt(0,l[h],0)):(r.up.set(0,c[h],0),r.lookAt(0,0,l[h]));const M=this._cubeSize;Qc(s,x*M,h>2?M:0,M,M),u.setRenderTarget(s),_&&u.render(v,r),u.render(e,r)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=f,u.autoClear=p,e.background=m}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===Lr||e.mapping===Pr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=kp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hp());const o=s?this._cubemapMaterial:this._equirectMaterial,a=new k(this._lodPlanes[0],o),r=o.uniforms;r.envMap.value=e;const c=this._cubeSize;Qc(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,zh)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const a=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),r=zp[(s-o-1)%zp.length];this._blur(e,o-1,o,a,r)}t.autoClear=i}_blur(e,t,i,s,o){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",o),this._halfBlur(a,e,i,i,s,"longitudinal",o)}_halfBlur(e,t,i,s,o,a,r){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,p=new k(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[i]-1,v=isFinite(o)?Math.PI/(2*d):2*Math.PI/(2*ba-1),_=o/v,m=isFinite(o)?1+Math.floor(u*_):ba;m>ba&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ba}`);const h=[];let x=0;for(let A=0;A<ba;++A){const C=A/_,y=Math.exp(-C*C/2);h.push(y),A===0?x+=y:A<m&&(x+=2*y)}for(let A=0;A<h.length;A++)h[A]=h[A]/x;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=h,f.latitudinal.value=a==="latitudinal",r&&(f.poleAxis.value=r);const{_lodMax:M}=this;f.dTheta.value=v,f.mipInt.value=M-i;const g=this._sizeLods[s],P=3*g*(s>M-yr?s-M+yr:0),w=4*(this._cubeSize-g);Qc(t,P,w,3*g,2*g),c.setRenderTarget(t),c.render(p,zh)}}function FM(n){const e=[],t=[],i=[];let s=n;const o=n-yr+1+Up.length;for(let a=0;a<o;a++){const r=Math.pow(2,s);t.push(r);let c=1/r;a>n-yr?c=Up[a-n+yr-1]:a===0&&(c=0),i.push(c);const l=1/(r-2),u=-l,p=1+l,f=[u,u,p,u,p,p,u,u,p,p,u,p],d=6,v=6,_=3,m=2,h=1,x=new Float32Array(_*v*d),M=new Float32Array(m*v*d),g=new Float32Array(h*v*d);for(let w=0;w<d;w++){const A=w%3*2/3-1,C=w>2?0:-1,y=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];x.set(y,_*v*w),M.set(f,m*v*w);const S=[w,w,w,w,w,w];g.set(S,h*v*w)}const P=new kn;P.setAttribute("position",new Ri(x,_)),P.setAttribute("uv",new Ri(M,m)),P.setAttribute("faceIndex",new Ri(g,h)),e.push(P),s>yr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Bp(n,e,t){const i=new Eo(n,e,t);return i.texture.mapping=nh,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Qc(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function zM(n,e,t){const i=new Float32Array(ba),s=new U(0,1,0);return new ns({name:"SphericalGaussianBlur",defines:{n:ba,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:kd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ko,depthTest:!1,depthWrite:!1})}function Hp(){return new ns({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:kd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ko,depthTest:!1,depthWrite:!1})}function kp(){return new ns({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:kd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ko,depthTest:!1,depthWrite:!1})}function kd(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function BM(n){let e=new WeakMap,t=null;function i(r){if(r&&r.isTexture){const c=r.mapping,l=c===Xl||c===Gu,u=c===Lr||c===Pr;if(l||u){let p=e.get(r);const f=p!==void 0?p.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==f)return t===null&&(t=new _d(n)),p=l?t.fromEquirectangular(r,p):t.fromCubemap(r,p),p.texture.pmremVersion=r.pmremVersion,e.set(r,p),p.texture;if(p!==void 0)return p.texture;{const d=r.image;return l&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new _d(n)),p=l?t.fromEquirectangular(r):t.fromCubemap(r),p.texture.pmremVersion=r.pmremVersion,e.set(r,p),r.addEventListener("dispose",o),p.texture):null}}}return r}function s(r){let c=0;const l=6;for(let u=0;u<l;u++)r[u]!==void 0&&c++;return c===l}function o(r){const c=r.target;c.removeEventListener("dispose",o);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function HM(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&fc("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function kM(n,e,t,i){const s={},o=new WeakMap;function a(p){const f=p.target;f.index!==null&&e.remove(f.index);for(const v in f.attributes)e.remove(f.attributes[v]);for(const v in f.morphAttributes){const _=f.morphAttributes[v];for(let m=0,h=_.length;m<h;m++)e.remove(_[m])}f.removeEventListener("dispose",a),delete s[f.id];const d=o.get(f);d&&(e.remove(d),o.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function r(p,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function c(p){const f=p.attributes;for(const v in f)e.update(f[v],n.ARRAY_BUFFER);const d=p.morphAttributes;for(const v in d){const _=d[v];for(let m=0,h=_.length;m<h;m++)e.update(_[m],n.ARRAY_BUFFER)}}function l(p){const f=[],d=p.index,v=p.attributes.position;let _=0;if(d!==null){const x=d.array;_=d.version;for(let M=0,g=x.length;M<g;M+=3){const P=x[M+0],w=x[M+1],A=x[M+2];f.push(P,w,w,A,A,P)}}else if(v!==void 0){const x=v.array;_=v.version;for(let M=0,g=x.length/3-1;M<g;M+=3){const P=M+0,w=M+1,A=M+2;f.push(P,w,w,A,A,P)}}else return;const m=new(vm(f)?Am:Em)(f,1);m.version=_;const h=o.get(p);h&&e.remove(h),o.set(p,m)}function u(p){const f=o.get(p);if(f){const d=p.index;d!==null&&f.version<d.version&&l(p)}else l(p);return o.get(p)}return{get:r,update:c,getWireframeAttribute:u}}function GM(n,e,t){let i;function s(f){i=f}let o,a;function r(f){o=f.type,a=f.bytesPerElement}function c(f,d){n.drawElements(i,d,o,f*a),t.update(d,i,1)}function l(f,d,v){v!==0&&(n.drawElementsInstanced(i,d,o,f*a,v),t.update(d,i,v))}function u(f,d,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,o,f,0,v);let m=0;for(let h=0;h<v;h++)m+=d[h];t.update(m,i,1)}function p(f,d,v,_){if(v===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<f.length;h++)l(f[h]/a,d[h],_[h]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,o,f,0,_,0,v);let h=0;for(let x=0;x<v;x++)h+=d[x]*_[x];t.update(h,i,1)}}this.setMode=s,this.setIndex=r,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=p}function VM(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,a,r){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=r*(o/3);break;case n.LINES:t.lines+=r*(o/2);break;case n.LINE_STRIP:t.lines+=r*(o-1);break;case n.LINE_LOOP:t.lines+=r*o;break;case n.POINTS:t.points+=r*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function WM(n,e,t){const i=new WeakMap,s=new fn;function o(a,r,c){const l=a.morphTargetInfluences,u=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,p=u!==void 0?u.length:0;let f=i.get(r);if(f===void 0||f.count!==p){let S=function(){C.dispose(),i.delete(r),r.removeEventListener("dispose",S)};var d=S;f!==void 0&&f.texture.dispose();const v=r.morphAttributes.position!==void 0,_=r.morphAttributes.normal!==void 0,m=r.morphAttributes.color!==void 0,h=r.morphAttributes.position||[],x=r.morphAttributes.normal||[],M=r.morphAttributes.color||[];let g=0;v===!0&&(g=1),_===!0&&(g=2),m===!0&&(g=3);let P=r.attributes.position.count*g,w=1;P>e.maxTextureSize&&(w=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);const A=new Float32Array(P*w*4*p),C=new xm(A,P,w,p);C.type=Os,C.needsUpdate=!0;const y=g*4;for(let b=0;b<p;b++){const D=h[b],I=x[b],N=M[b],B=P*w*4*b;for(let F=0;F<D.count;F++){const G=F*y;v===!0&&(s.fromBufferAttribute(D,F),A[B+G+0]=s.x,A[B+G+1]=s.y,A[B+G+2]=s.z,A[B+G+3]=0),_===!0&&(s.fromBufferAttribute(I,F),A[B+G+4]=s.x,A[B+G+5]=s.y,A[B+G+6]=s.z,A[B+G+7]=0),m===!0&&(s.fromBufferAttribute(N,F),A[B+G+8]=s.x,A[B+G+9]=s.y,A[B+G+10]=s.z,A[B+G+11]=N.itemSize===4?s.w:1)}}f={count:p,texture:C,size:new xe(P,w)},i.set(r,f),r.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let v=0;for(let m=0;m<l.length;m++)v+=l[m];const _=r.morphTargetsRelative?1:1-v;c.getUniforms().setValue(n,"morphTargetBaseInfluence",_),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:o}}function XM(n,e,t,i){let s=new WeakMap;function o(c){const l=i.render.frame,u=c.geometry,p=e.get(c,u);if(s.get(p)!==l&&(e.update(p),s.set(p,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",r)===!1&&c.addEventListener("dispose",r),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return p}function a(){s=new WeakMap}function r(c){const l=c.target;l.removeEventListener("dispose",r),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:o,dispose:a}}class Gd extends Pi{constructor(e,t,i,s,o,a,r,c,l,u=Ia){if(u!==Ia&&u!==Nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Ia&&(i=$o),i===void 0&&u===Nr&&(i=Ir),super(null,s,o,a,r,c,u,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=r!==void 0?r:Bi,this.minFilter=c!==void 0?c:Bi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Rm=new Pi,Gp=new Gd(1,1),Lm=new xm,Pm=new Cv,Im=new wm,Vp=[],Wp=[],Xp=new Float32Array(16),Yp=new Float32Array(9),Kp=new Float32Array(4);function zr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let o=Vp[s];if(o===void 0&&(o=new Float32Array(s),Vp[s]=o),e!==0){i.toArray(o,0);for(let a=1,r=0;a!==e;++a)r+=t,n[a].toArray(o,r)}return o}function ti(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function ni(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function sh(n,e){let t=Wp[e];t===void 0&&(t=new Int32Array(e),Wp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function YM(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function KM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ti(t,e))return;n.uniform2fv(this.addr,e),ni(t,e)}}function qM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ti(t,e))return;n.uniform3fv(this.addr,e),ni(t,e)}}function $M(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ti(t,e))return;n.uniform4fv(this.addr,e),ni(t,e)}}function ZM(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(ti(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),ni(t,e)}else{if(ti(t,i))return;Kp.set(i),n.uniformMatrix2fv(this.addr,!1,Kp),ni(t,i)}}function jM(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(ti(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),ni(t,e)}else{if(ti(t,i))return;Yp.set(i),n.uniformMatrix3fv(this.addr,!1,Yp),ni(t,i)}}function JM(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(ti(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),ni(t,e)}else{if(ti(t,i))return;Xp.set(i),n.uniformMatrix4fv(this.addr,!1,Xp),ni(t,i)}}function QM(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function eS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ti(t,e))return;n.uniform2iv(this.addr,e),ni(t,e)}}function tS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ti(t,e))return;n.uniform3iv(this.addr,e),ni(t,e)}}function nS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ti(t,e))return;n.uniform4iv(this.addr,e),ni(t,e)}}function iS(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function sS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ti(t,e))return;n.uniform2uiv(this.addr,e),ni(t,e)}}function oS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ti(t,e))return;n.uniform3uiv(this.addr,e),ni(t,e)}}function aS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ti(t,e))return;n.uniform4uiv(this.addr,e),ni(t,e)}}function rS(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(Gp.compareFunction=gm,o=Gp):o=Rm,t.setTexture2D(e||o,s)}function cS(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Pm,s)}function lS(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Im,s)}function hS(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Lm,s)}function uS(n){switch(n){case 5126:return YM;case 35664:return KM;case 35665:return qM;case 35666:return $M;case 35674:return ZM;case 35675:return jM;case 35676:return JM;case 5124:case 35670:return QM;case 35667:case 35671:return eS;case 35668:case 35672:return tS;case 35669:case 35673:return nS;case 5125:return iS;case 36294:return sS;case 36295:return oS;case 36296:return aS;case 35678:case 36198:case 36298:case 36306:case 35682:return rS;case 35679:case 36299:case 36307:return cS;case 35680:case 36300:case 36308:case 36293:return lS;case 36289:case 36303:case 36311:case 36292:return hS}}function dS(n,e){n.uniform1fv(this.addr,e)}function pS(n,e){const t=zr(e,this.size,2);n.uniform2fv(this.addr,t)}function fS(n,e){const t=zr(e,this.size,3);n.uniform3fv(this.addr,t)}function mS(n,e){const t=zr(e,this.size,4);n.uniform4fv(this.addr,t)}function gS(n,e){const t=zr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function vS(n,e){const t=zr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function _S(n,e){const t=zr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function xS(n,e){n.uniform1iv(this.addr,e)}function MS(n,e){n.uniform2iv(this.addr,e)}function SS(n,e){n.uniform3iv(this.addr,e)}function yS(n,e){n.uniform4iv(this.addr,e)}function ES(n,e){n.uniform1uiv(this.addr,e)}function AS(n,e){n.uniform2uiv(this.addr,e)}function TS(n,e){n.uniform3uiv(this.addr,e)}function bS(n,e){n.uniform4uiv(this.addr,e)}function wS(n,e,t){const i=this.cache,s=e.length,o=sh(t,s);ti(i,o)||(n.uniform1iv(this.addr,o),ni(i,o));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Rm,o[a])}function CS(n,e,t){const i=this.cache,s=e.length,o=sh(t,s);ti(i,o)||(n.uniform1iv(this.addr,o),ni(i,o));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Pm,o[a])}function RS(n,e,t){const i=this.cache,s=e.length,o=sh(t,s);ti(i,o)||(n.uniform1iv(this.addr,o),ni(i,o));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Im,o[a])}function LS(n,e,t){const i=this.cache,s=e.length,o=sh(t,s);ti(i,o)||(n.uniform1iv(this.addr,o),ni(i,o));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Lm,o[a])}function PS(n){switch(n){case 5126:return dS;case 35664:return pS;case 35665:return fS;case 35666:return mS;case 35674:return gS;case 35675:return vS;case 35676:return _S;case 5124:case 35670:return xS;case 35667:case 35671:return MS;case 35668:case 35672:return SS;case 35669:case 35673:return yS;case 5125:return ES;case 36294:return AS;case 36295:return TS;case 36296:return bS;case 35678:case 36198:case 36298:case 36306:case 35682:return wS;case 35679:case 36299:case 36307:return CS;case 35680:case 36300:case 36308:case 36293:return RS;case 36289:case 36303:case 36311:case 36292:return LS}}class IS{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=uS(t.type)}}class NS{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=PS(t.type)}}class DS{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let o=0,a=s.length;o!==a;++o){const r=s[o];r.setValue(e,t[r.id],i)}}}const Vh=/(\w+)(\])?(\[|\.)?/g;function qp(n,e){n.seq.push(e),n.map[e.id]=e}function OS(n,e,t){const i=n.name,s=i.length;for(Vh.lastIndex=0;;){const o=Vh.exec(i),a=Vh.lastIndex;let r=o[1];const c=o[2]==="]",l=o[3];if(c&&(r=r|0),l===void 0||l==="["&&a+2===s){qp(t,l===void 0?new IS(r,n,e):new NS(r,n,e));break}else{let p=t.map[r];p===void 0&&(p=new DS(r),qp(t,p)),t=p}}}class Bl{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const o=e.getActiveUniform(t,s),a=e.getUniformLocation(t,o.name);OS(o,a,this)}}setValue(e,t,i,s){const o=this.map[t];o!==void 0&&o.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let o=0,a=t.length;o!==a;++o){const r=t[o],c=i[r.id];c.needsUpdate!==!1&&r.setValue(e,c.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,o=e.length;s!==o;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function $p(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const US=37297;let FS=0;function zS(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let a=s;a<o;a++){const r=a+1;i.push(`${r===e?">":" "} ${r}: ${t[a]}`)}return i.join(`
`)}const Zp=new Nt;function BS(n){Zt._getMatrix(Zp,Zt.workingColorSpace,n);const e=`mat3( ${Zp.elements.map(t=>t.toFixed(4))} )`;switch(Zt.getTransfer(n)){case ih:return[e,"LinearTransferOETF"];case dn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function jp(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+zS(n.getShaderSource(e),a)}else return s}function HS(n,e){const t=BS(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function kS(n,e){let t;switch(e){case tv:t="Linear";break;case nv:t="Reinhard";break;case iv:t="Cineon";break;case sv:t="ACESFilmic";break;case av:t="AgX";break;case rv:t="Neutral";break;case ov:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const el=new U;function GS(){Zt.getLuminanceCoefficients(el);const n=el.x.toFixed(4),e=el.y.toFixed(4),t=el.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function VS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mc).join(`
`)}function WS(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function XS(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const o=n.getActiveAttrib(e,s),a=o.name;let r=1;o.type===n.FLOAT_MAT2&&(r=2),o.type===n.FLOAT_MAT3&&(r=3),o.type===n.FLOAT_MAT4&&(r=4),t[a]={type:o.type,location:n.getAttribLocation(e,a),locationSize:r}}return t}function mc(n){return n!==""}function Jp(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Qp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const YS=/^[ \t]*#include +<([\w\d./]+)>/gm;function xd(n){return n.replace(YS,qS)}const KS=new Map;function qS(n,e){let t=Ot[e];if(t===void 0){const i=KS.get(e);if(i!==void 0)t=Ot[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return xd(t)}const $S=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ef(n){return n.replace($S,ZS)}function ZS(n,e,t,i){let s="";for(let o=parseInt(e);o<parseInt(t);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function tf(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function jS(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===nm?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===im?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===go&&(e="SHADOWMAP_TYPE_VSM"),e}function JS(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Lr:case Pr:e="ENVMAP_TYPE_CUBE";break;case nh:e="ENVMAP_TYPE_CUBE_UV";break}return e}function QS(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Pr:e="ENVMAP_MODE_REFRACTION";break}return e}function e1(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case sm:e="ENVMAP_BLENDING_MULTIPLY";break;case Qg:e="ENVMAP_BLENDING_MIX";break;case ev:e="ENVMAP_BLENDING_ADD";break}return e}function t1(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function n1(n,e,t,i){const s=n.getContext(),o=t.defines;let a=t.vertexShader,r=t.fragmentShader;const c=jS(t),l=JS(t),u=QS(t),p=e1(t),f=t1(t),d=VS(t),v=WS(o),_=s.createProgram();let m,h,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(mc).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(mc).join(`
`),h.length>0&&(h+=`
`)):(m=[tf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mc).join(`
`),h=[tf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+p:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Js?"#define TONE_MAPPING":"",t.toneMapping!==Js?Ot.tonemapping_pars_fragment:"",t.toneMapping!==Js?kS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ot.colorspace_pars_fragment,HS("linearToOutputTexel",t.outputColorSpace),GS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(mc).join(`
`)),a=xd(a),a=Jp(a,t),a=Qp(a,t),r=xd(r),r=Jp(r,t),r=Qp(r,t),a=ef(a),r=ef(r),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",t.glslVersion===mp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===mp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const M=x+m+a,g=x+h+r,P=$p(s,s.VERTEX_SHADER,M),w=$p(s,s.FRAGMENT_SHADER,g);s.attachShader(_,P),s.attachShader(_,w),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(b){if(n.debug.checkShaderErrors){const D=s.getProgramInfoLog(_).trim(),I=s.getShaderInfoLog(P).trim(),N=s.getShaderInfoLog(w).trim();let B=!0,F=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,P,w);else{const G=jp(s,P,"vertex"),z=jp(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+D+`
`+G+`
`+z)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(I===""||N==="")&&(F=!1);F&&(b.diagnostics={runnable:B,programLog:D,vertexShader:{log:I,prefix:m},fragmentShader:{log:N,prefix:h}})}s.deleteShader(P),s.deleteShader(w),C=new Bl(s,_),y=XS(s,_)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let y;this.getAttributes=function(){return y===void 0&&A(this),y};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,US)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=FS++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=P,this.fragmentShader=w,this}let i1=0;class s1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),o=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(o)===!1&&(a.add(o),o.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new o1(e),t.set(e,i)),i}}class o1{constructor(e){this.id=i1++,this.code=e,this.usedTimes=0}}function a1(n,e,t,i,s,o,a){const r=new Sm,c=new s1,l=new Set,u=[],p=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,S,b,D,I){const N=D.fog,B=I.geometry,F=y.isMeshStandardMaterial?D.environment:null,G=(y.isMeshStandardMaterial?t:e).get(y.envMap||F),z=G&&G.mapping===nh?G.image.height:null,W=v[y.type];y.precision!==null&&(d=s.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));const j=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,oe=j!==void 0?j.length:0;let be=0;B.morphAttributes.position!==void 0&&(be=1),B.morphAttributes.normal!==void 0&&(be=2),B.morphAttributes.color!==void 0&&(be=3);let ze,K,te,pe;if(W){const ct=Zs[W];ze=ct.vertexShader,K=ct.fragmentShader}else ze=y.vertexShader,K=y.fragmentShader,c.update(y),te=c.getVertexShaderID(y),pe=c.getFragmentShaderID(y);const ue=n.getRenderTarget(),Re=n.state.buffers.depth.getReversed(),He=I.isInstancedMesh===!0,Ve=I.isBatchedMesh===!0,at=!!y.map,ae=!!y.matcap,se=!!G,O=!!y.aoMap,ke=!!y.lightMap,le=!!y.bumpMap,Ie=!!y.normalMap,ge=!!y.displacementMap,Ye=!!y.emissiveMap,De=!!y.metalnessMap,R=!!y.roughnessMap,E=y.anisotropy>0,X=y.clearcoat>0,Q=y.dispersion>0,he=y.iridescence>0,ee=y.sheen>0,We=y.transmission>0,Oe=E&&!!y.anisotropyMap,Y=X&&!!y.clearcoatMap,ve=X&&!!y.clearcoatNormalMap,J=X&&!!y.clearcoatRoughnessMap,Me=he&&!!y.iridescenceMap,_e=he&&!!y.iridescenceThicknessMap,Ge=ee&&!!y.sheenColorMap,Ee=ee&&!!y.sheenRoughnessMap,nt=!!y.specularMap,st=!!y.specularColorMap,vt=!!y.specularIntensityMap,L=We&&!!y.transmissionMap,we=We&&!!y.thicknessMap,Z=!!y.gradientMap,ie=!!y.alphaMap,me=y.alphaTest>0,fe=!!y.alphaHash,Be=!!y.extensions;let rt=Js;y.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(rt=n.toneMapping);const Et={shaderID:W,shaderType:y.type,shaderName:y.name,vertexShader:ze,fragmentShader:K,defines:y.defines,customVertexShaderID:te,customFragmentShaderID:pe,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:Ve,batchingColor:Ve&&I._colorsTexture!==null,instancing:He,instancingColor:He&&I.instanceColor!==null,instancingMorph:He&&I.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ue===null?n.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:yo,alphaToCoverage:!!y.alphaToCoverage,map:at,matcap:ae,envMap:se,envMapMode:se&&G.mapping,envMapCubeUVHeight:z,aoMap:O,lightMap:ke,bumpMap:le,normalMap:Ie,displacementMap:f&&ge,emissiveMap:Ye,normalMapObjectSpace:Ie&&y.normalMapType===uv,normalMapTangentSpace:Ie&&y.normalMapType===mm,metalnessMap:De,roughnessMap:R,anisotropy:E,anisotropyMap:Oe,clearcoat:X,clearcoatMap:Y,clearcoatNormalMap:ve,clearcoatRoughnessMap:J,dispersion:Q,iridescence:he,iridescenceMap:Me,iridescenceThicknessMap:_e,sheen:ee,sheenColorMap:Ge,sheenRoughnessMap:Ee,specularMap:nt,specularColorMap:st,specularIntensityMap:vt,transmission:We,transmissionMap:L,thicknessMap:we,gradientMap:Z,opaque:y.transparent===!1&&y.blending===Ar&&y.alphaToCoverage===!1,alphaMap:ie,alphaTest:me,alphaHash:fe,combine:y.combine,mapUv:at&&_(y.map.channel),aoMapUv:O&&_(y.aoMap.channel),lightMapUv:ke&&_(y.lightMap.channel),bumpMapUv:le&&_(y.bumpMap.channel),normalMapUv:Ie&&_(y.normalMap.channel),displacementMapUv:ge&&_(y.displacementMap.channel),emissiveMapUv:Ye&&_(y.emissiveMap.channel),metalnessMapUv:De&&_(y.metalnessMap.channel),roughnessMapUv:R&&_(y.roughnessMap.channel),anisotropyMapUv:Oe&&_(y.anisotropyMap.channel),clearcoatMapUv:Y&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:ve&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ge&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&_(y.sheenRoughnessMap.channel),specularMapUv:nt&&_(y.specularMap.channel),specularColorMapUv:st&&_(y.specularColorMap.channel),specularIntensityMapUv:vt&&_(y.specularIntensityMap.channel),transmissionMapUv:L&&_(y.transmissionMap.channel),thicknessMapUv:we&&_(y.thicknessMap.channel),alphaMapUv:ie&&_(y.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Ie||E),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!B.attributes.uv&&(at||ie),fog:!!N,useFog:y.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:Re,skinning:I.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:be,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&b.length>0,shadowMapType:n.shadowMap.type,toneMapping:rt,decodeVideoTexture:at&&y.map.isVideoTexture===!0&&Zt.getTransfer(y.map.colorSpace)===dn,decodeVideoTextureEmissive:Ye&&y.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(y.emissiveMap.colorSpace)===dn,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===On,flipSided:y.side===Li,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Be&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&y.extensions.multiDraw===!0||Ve)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Et.vertexUv1s=l.has(1),Et.vertexUv2s=l.has(2),Et.vertexUv3s=l.has(3),l.clear(),Et}function h(y){const S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(const b in y.defines)S.push(b),S.push(y.defines[b]);return y.isRawShaderMaterial===!1&&(x(S,y),M(S,y),S.push(n.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function x(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function M(y,S){r.disableAll(),S.supportsVertexTextures&&r.enable(0),S.instancing&&r.enable(1),S.instancingColor&&r.enable(2),S.instancingMorph&&r.enable(3),S.matcap&&r.enable(4),S.envMap&&r.enable(5),S.normalMapObjectSpace&&r.enable(6),S.normalMapTangentSpace&&r.enable(7),S.clearcoat&&r.enable(8),S.iridescence&&r.enable(9),S.alphaTest&&r.enable(10),S.vertexColors&&r.enable(11),S.vertexAlphas&&r.enable(12),S.vertexUv1s&&r.enable(13),S.vertexUv2s&&r.enable(14),S.vertexUv3s&&r.enable(15),S.vertexTangents&&r.enable(16),S.anisotropy&&r.enable(17),S.alphaHash&&r.enable(18),S.batching&&r.enable(19),S.dispersion&&r.enable(20),S.batchingColor&&r.enable(21),y.push(r.mask),r.disableAll(),S.fog&&r.enable(0),S.useFog&&r.enable(1),S.flatShading&&r.enable(2),S.logarithmicDepthBuffer&&r.enable(3),S.reverseDepthBuffer&&r.enable(4),S.skinning&&r.enable(5),S.morphTargets&&r.enable(6),S.morphNormals&&r.enable(7),S.morphColors&&r.enable(8),S.premultipliedAlpha&&r.enable(9),S.shadowMapEnabled&&r.enable(10),S.doubleSided&&r.enable(11),S.flipSided&&r.enable(12),S.useDepthPacking&&r.enable(13),S.dithering&&r.enable(14),S.transmission&&r.enable(15),S.sheen&&r.enable(16),S.opaque&&r.enable(17),S.pointsUvs&&r.enable(18),S.decodeVideoTexture&&r.enable(19),S.decodeVideoTextureEmissive&&r.enable(20),S.alphaToCoverage&&r.enable(21),y.push(r.mask)}function g(y){const S=v[y.type];let b;if(S){const D=Zs[S];b=Vv.clone(D.uniforms)}else b=y.uniforms;return b}function P(y,S){let b;for(let D=0,I=u.length;D<I;D++){const N=u[D];if(N.cacheKey===S){b=N,++b.usedTimes;break}}return b===void 0&&(b=new n1(n,S,y,o),u.push(b)),b}function w(y){if(--y.usedTimes===0){const S=u.indexOf(y);u[S]=u[u.length-1],u.pop(),y.destroy()}}function A(y){c.remove(y)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:g,acquireProgram:P,releaseProgram:w,releaseShaderCache:A,programs:u,dispose:C}}function r1(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let r=n.get(a);return r===void 0&&(r={},n.set(a,r)),r}function i(a){n.delete(a)}function s(a,r,c){n.get(a)[r]=c}function o(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:o}}function c1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function nf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function sf(){const n=[];let e=0;const t=[],i=[],s=[];function o(){e=0,t.length=0,i.length=0,s.length=0}function a(p,f,d,v,_,m){let h=n[e];return h===void 0?(h={id:p.id,object:p,geometry:f,material:d,groupOrder:v,renderOrder:p.renderOrder,z:_,group:m},n[e]=h):(h.id=p.id,h.object=p,h.geometry=f,h.material=d,h.groupOrder=v,h.renderOrder=p.renderOrder,h.z=_,h.group=m),e++,h}function r(p,f,d,v,_,m){const h=a(p,f,d,v,_,m);d.transmission>0?i.push(h):d.transparent===!0?s.push(h):t.push(h)}function c(p,f,d,v,_,m){const h=a(p,f,d,v,_,m);d.transmission>0?i.unshift(h):d.transparent===!0?s.unshift(h):t.unshift(h)}function l(p,f){t.length>1&&t.sort(p||c1),i.length>1&&i.sort(f||nf),s.length>1&&s.sort(f||nf)}function u(){for(let p=e,f=n.length;p<f;p++){const d=n[p];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:o,push:r,unshift:c,finish:u,sort:l}}function l1(){let n=new WeakMap;function e(i,s){const o=n.get(i);let a;return o===void 0?(a=new sf,n.set(i,[a])):s>=o.length?(a=new sf,o.push(a)):a=o[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function h1(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new ce};break;case"SpotLight":t={position:new U,direction:new U,color:new ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new ce,groundColor:new ce};break;case"RectAreaLight":t={color:new ce,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function u1(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let d1=0;function p1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function f1(n){const e=new h1,t=u1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new U);const s=new U,o=new jt,a=new jt;function r(l){let u=0,p=0,f=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let d=0,v=0,_=0,m=0,h=0,x=0,M=0,g=0,P=0,w=0,A=0;l.sort(p1);for(let y=0,S=l.length;y<S;y++){const b=l[y],D=b.color,I=b.intensity,N=b.distance,B=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)u+=D.r*I,p+=D.g*I,f+=D.b*I;else if(b.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(b.sh.coefficients[F],I);A++}else if(b.isDirectionalLight){const F=e.get(b);if(F.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const G=b.shadow,z=t.get(b);z.shadowIntensity=G.intensity,z.shadowBias=G.bias,z.shadowNormalBias=G.normalBias,z.shadowRadius=G.radius,z.shadowMapSize=G.mapSize,i.directionalShadow[d]=z,i.directionalShadowMap[d]=B,i.directionalShadowMatrix[d]=b.shadow.matrix,x++}i.directional[d]=F,d++}else if(b.isSpotLight){const F=e.get(b);F.position.setFromMatrixPosition(b.matrixWorld),F.color.copy(D).multiplyScalar(I),F.distance=N,F.coneCos=Math.cos(b.angle),F.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),F.decay=b.decay,i.spot[_]=F;const G=b.shadow;if(b.map&&(i.spotLightMap[P]=b.map,P++,G.updateMatrices(b),b.castShadow&&w++),i.spotLightMatrix[_]=G.matrix,b.castShadow){const z=t.get(b);z.shadowIntensity=G.intensity,z.shadowBias=G.bias,z.shadowNormalBias=G.normalBias,z.shadowRadius=G.radius,z.shadowMapSize=G.mapSize,i.spotShadow[_]=z,i.spotShadowMap[_]=B,g++}_++}else if(b.isRectAreaLight){const F=e.get(b);F.color.copy(D).multiplyScalar(I),F.halfWidth.set(b.width*.5,0,0),F.halfHeight.set(0,b.height*.5,0),i.rectArea[m]=F,m++}else if(b.isPointLight){const F=e.get(b);if(F.color.copy(b.color).multiplyScalar(b.intensity),F.distance=b.distance,F.decay=b.decay,b.castShadow){const G=b.shadow,z=t.get(b);z.shadowIntensity=G.intensity,z.shadowBias=G.bias,z.shadowNormalBias=G.normalBias,z.shadowRadius=G.radius,z.shadowMapSize=G.mapSize,z.shadowCameraNear=G.camera.near,z.shadowCameraFar=G.camera.far,i.pointShadow[v]=z,i.pointShadowMap[v]=B,i.pointShadowMatrix[v]=b.shadow.matrix,M++}i.point[v]=F,v++}else if(b.isHemisphereLight){const F=e.get(b);F.skyColor.copy(b.color).multiplyScalar(I),F.groundColor.copy(b.groundColor).multiplyScalar(I),i.hemi[h]=F,h++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=qe.LTC_FLOAT_1,i.rectAreaLTC2=qe.LTC_FLOAT_2):(i.rectAreaLTC1=qe.LTC_HALF_1,i.rectAreaLTC2=qe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=p,i.ambient[2]=f;const C=i.hash;(C.directionalLength!==d||C.pointLength!==v||C.spotLength!==_||C.rectAreaLength!==m||C.hemiLength!==h||C.numDirectionalShadows!==x||C.numPointShadows!==M||C.numSpotShadows!==g||C.numSpotMaps!==P||C.numLightProbes!==A)&&(i.directional.length=d,i.spot.length=_,i.rectArea.length=m,i.point.length=v,i.hemi.length=h,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=g,i.spotShadowMap.length=g,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=g+P-w,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=A,C.directionalLength=d,C.pointLength=v,C.spotLength=_,C.rectAreaLength=m,C.hemiLength=h,C.numDirectionalShadows=x,C.numPointShadows=M,C.numSpotShadows=g,C.numSpotMaps=P,C.numLightProbes=A,i.version=d1++)}function c(l,u){let p=0,f=0,d=0,v=0,_=0;const m=u.matrixWorldInverse;for(let h=0,x=l.length;h<x;h++){const M=l[h];if(M.isDirectionalLight){const g=i.directional[p];g.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(m),p++}else if(M.isSpotLight){const g=i.spot[d];g.position.setFromMatrixPosition(M.matrixWorld),g.position.applyMatrix4(m),g.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(m),d++}else if(M.isRectAreaLight){const g=i.rectArea[v];g.position.setFromMatrixPosition(M.matrixWorld),g.position.applyMatrix4(m),a.identity(),o.copy(M.matrixWorld),o.premultiply(m),a.extractRotation(o),g.halfWidth.set(M.width*.5,0,0),g.halfHeight.set(0,M.height*.5,0),g.halfWidth.applyMatrix4(a),g.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){const g=i.point[f];g.position.setFromMatrixPosition(M.matrixWorld),g.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){const g=i.hemi[_];g.direction.setFromMatrixPosition(M.matrixWorld),g.direction.transformDirection(m),_++}}}return{setup:r,setupView:c,state:i}}function of(n){const e=new f1(n),t=[],i=[];function s(u){l.camera=u,t.length=0,i.length=0}function o(u){t.push(u)}function a(u){i.push(u)}function r(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:r,setupLightsView:c,pushLight:o,pushShadow:a}}function m1(n){let e=new WeakMap;function t(s,o=0){const a=e.get(s);let r;return a===void 0?(r=new of(n),e.set(s,[r])):o>=a.length?(r=new of(n),a.push(r)):r=a[o],r}function i(){e=new WeakMap}return{get:t,dispose:i}}class g1 extends Fa{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=lv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class v1 extends Fa{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const _1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,x1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function M1(n,e,t){let i=new Bd;const s=new xe,o=new xe,a=new fn,r=new g1({depthPacking:hv}),c=new v1,l={},u=t.maxTextureSize,p={[qo]:Li,[Li]:qo,[On]:On},f=new ns({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:_1,fragmentShader:x1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const v=new kn;v.setAttribute("position",new Ri(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new k(v,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nm;let h=this.type;this.render=function(w,A,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const y=n.getRenderTarget(),S=n.getActiveCubeFace(),b=n.getActiveMipmapLevel(),D=n.state;D.setBlending(Ko),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const I=h!==go&&this.type===go,N=h===go&&this.type!==go;for(let B=0,F=w.length;B<F;B++){const G=w[B],z=G.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const W=z.getFrameExtents();if(s.multiply(W),o.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(o.x=Math.floor(u/W.x),s.x=o.x*W.x,z.mapSize.x=o.x),s.y>u&&(o.y=Math.floor(u/W.y),s.y=o.y*W.y,z.mapSize.y=o.y)),z.map===null||I===!0||N===!0){const oe=this.type!==go?{minFilter:Bi,magFilter:Bi}:{};z.map!==null&&z.map.dispose(),z.map=new Eo(s.x,s.y,oe),z.map.texture.name=G.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();const j=z.getViewportCount();for(let oe=0;oe<j;oe++){const be=z.getViewport(oe);a.set(o.x*be.x,o.y*be.y,o.x*be.z,o.y*be.w),D.viewport(a),z.updateMatrices(G,oe),i=z.getFrustum(),g(A,C,z.camera,G,this.type)}z.isPointLightShadow!==!0&&this.type===go&&x(z,C),z.needsUpdate=!1}h=this.type,m.needsUpdate=!1,n.setRenderTarget(y,S,b)};function x(w,A){const C=e.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Eo(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(A,null,C,f,_,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(A,null,C,d,_,null)}function M(w,A,C,y){let S=null;const b=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(b!==void 0)S=b;else if(S=C.isPointLight===!0?c:r,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const D=S.uuid,I=A.uuid;let N=l[D];N===void 0&&(N={},l[D]=N);let B=N[I];B===void 0&&(B=S.clone(),N[I]=B,A.addEventListener("dispose",P)),S=B}if(S.visible=A.visible,S.wireframe=A.wireframe,y===go?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:p[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const D=n.properties.get(S);D.light=C}return S}function g(w,A,C,y,S){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===go)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);const I=e.update(w),N=w.material;if(Array.isArray(N)){const B=I.groups;for(let F=0,G=B.length;F<G;F++){const z=B[F],W=N[z.materialIndex];if(W&&W.visible){const j=M(w,W,y,S);w.onBeforeShadow(n,w,A,C,I,j,z),n.renderBufferDirect(C,null,I,j,w,z),w.onAfterShadow(n,w,A,C,I,j,z)}}}else if(N.visible){const B=M(w,N,y,S);w.onBeforeShadow(n,w,A,C,I,B,null),n.renderBufferDirect(C,null,I,B,w,null),w.onAfterShadow(n,w,A,C,I,B,null)}}const D=w.children;for(let I=0,N=D.length;I<N;I++)g(D[I],A,C,y,S)}function P(w){w.target.removeEventListener("dispose",P);for(const C in l){const y=l[C],S=w.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}const S1={[Ou]:Uu,[Fu]:Hu,[zu]:ku,[Rr]:Bu,[Uu]:Ou,[Hu]:Fu,[ku]:zu,[Bu]:Rr};function y1(n,e){function t(){let L=!1;const we=new fn;let Z=null;const ie=new fn(0,0,0,0);return{setMask:function(me){Z!==me&&!L&&(n.colorMask(me,me,me,me),Z=me)},setLocked:function(me){L=me},setClear:function(me,fe,Be,rt,Et){Et===!0&&(me*=rt,fe*=rt,Be*=rt),we.set(me,fe,Be,rt),ie.equals(we)===!1&&(n.clearColor(me,fe,Be,rt),ie.copy(we))},reset:function(){L=!1,Z=null,ie.set(-1,0,0,0)}}}function i(){let L=!1,we=!1,Z=null,ie=null,me=null;return{setReversed:function(fe){if(we!==fe){const Be=e.get("EXT_clip_control");we?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT);const rt=me;me=null,this.setClear(rt)}we=fe},getReversed:function(){return we},setTest:function(fe){fe?ue(n.DEPTH_TEST):Re(n.DEPTH_TEST)},setMask:function(fe){Z!==fe&&!L&&(n.depthMask(fe),Z=fe)},setFunc:function(fe){if(we&&(fe=S1[fe]),ie!==fe){switch(fe){case Ou:n.depthFunc(n.NEVER);break;case Uu:n.depthFunc(n.ALWAYS);break;case Fu:n.depthFunc(n.LESS);break;case Rr:n.depthFunc(n.LEQUAL);break;case zu:n.depthFunc(n.EQUAL);break;case Bu:n.depthFunc(n.GEQUAL);break;case Hu:n.depthFunc(n.GREATER);break;case ku:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ie=fe}},setLocked:function(fe){L=fe},setClear:function(fe){me!==fe&&(we&&(fe=1-fe),n.clearDepth(fe),me=fe)},reset:function(){L=!1,Z=null,ie=null,me=null,we=!1}}}function s(){let L=!1,we=null,Z=null,ie=null,me=null,fe=null,Be=null,rt=null,Et=null;return{setTest:function(ct){L||(ct?ue(n.STENCIL_TEST):Re(n.STENCIL_TEST))},setMask:function(ct){we!==ct&&!L&&(n.stencilMask(ct),we=ct)},setFunc:function(ct,Xt,bt){(Z!==ct||ie!==Xt||me!==bt)&&(n.stencilFunc(ct,Xt,bt),Z=ct,ie=Xt,me=bt)},setOp:function(ct,Xt,bt){(fe!==ct||Be!==Xt||rt!==bt)&&(n.stencilOp(ct,Xt,bt),fe=ct,Be=Xt,rt=bt)},setLocked:function(ct){L=ct},setClear:function(ct){Et!==ct&&(n.clearStencil(ct),Et=ct)},reset:function(){L=!1,we=null,Z=null,ie=null,me=null,fe=null,Be=null,rt=null,Et=null}}}const o=new t,a=new i,r=new s,c=new WeakMap,l=new WeakMap;let u={},p={},f=new WeakMap,d=[],v=null,_=!1,m=null,h=null,x=null,M=null,g=null,P=null,w=null,A=new ce(0,0,0),C=0,y=!1,S=null,b=null,D=null,I=null,N=null;const B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,G=0;const z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(z)[1]),F=G>=1):z.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),F=G>=2);let W=null,j={};const oe=n.getParameter(n.SCISSOR_BOX),be=n.getParameter(n.VIEWPORT),ze=new fn().fromArray(oe),K=new fn().fromArray(be);function te(L,we,Z,ie){const me=new Uint8Array(4),fe=n.createTexture();n.bindTexture(L,fe),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Be=0;Be<Z;Be++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(we,0,n.RGBA,1,1,ie,0,n.RGBA,n.UNSIGNED_BYTE,me):n.texImage2D(we+Be,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,me);return fe}const pe={};pe[n.TEXTURE_2D]=te(n.TEXTURE_2D,n.TEXTURE_2D,1),pe[n.TEXTURE_CUBE_MAP]=te(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[n.TEXTURE_2D_ARRAY]=te(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),pe[n.TEXTURE_3D]=te(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),r.setClear(0),ue(n.DEPTH_TEST),a.setFunc(Rr),le(!1),Ie(up),ue(n.CULL_FACE),O(Ko);function ue(L){u[L]!==!0&&(n.enable(L),u[L]=!0)}function Re(L){u[L]!==!1&&(n.disable(L),u[L]=!1)}function He(L,we){return p[L]!==we?(n.bindFramebuffer(L,we),p[L]=we,L===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=we),L===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=we),!0):!1}function Ve(L,we){let Z=d,ie=!1;if(L){Z=f.get(we),Z===void 0&&(Z=[],f.set(we,Z));const me=L.textures;if(Z.length!==me.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let fe=0,Be=me.length;fe<Be;fe++)Z[fe]=n.COLOR_ATTACHMENT0+fe;Z.length=me.length,ie=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,ie=!0);ie&&n.drawBuffers(Z)}function at(L){return v!==L?(n.useProgram(L),v=L,!0):!1}const ae={[Ta]:n.FUNC_ADD,[Ug]:n.FUNC_SUBTRACT,[Fg]:n.FUNC_REVERSE_SUBTRACT};ae[zg]=n.MIN,ae[Bg]=n.MAX;const se={[Hg]:n.ZERO,[kg]:n.ONE,[Gg]:n.SRC_COLOR,[Nu]:n.SRC_ALPHA,[qg]:n.SRC_ALPHA_SATURATE,[Yg]:n.DST_COLOR,[Wg]:n.DST_ALPHA,[Vg]:n.ONE_MINUS_SRC_COLOR,[Du]:n.ONE_MINUS_SRC_ALPHA,[Kg]:n.ONE_MINUS_DST_COLOR,[Xg]:n.ONE_MINUS_DST_ALPHA,[$g]:n.CONSTANT_COLOR,[Zg]:n.ONE_MINUS_CONSTANT_COLOR,[jg]:n.CONSTANT_ALPHA,[Jg]:n.ONE_MINUS_CONSTANT_ALPHA};function O(L,we,Z,ie,me,fe,Be,rt,Et,ct){if(L===Ko){_===!0&&(Re(n.BLEND),_=!1);return}if(_===!1&&(ue(n.BLEND),_=!0),L!==Og){if(L!==m||ct!==y){if((h!==Ta||g!==Ta)&&(n.blendEquation(n.FUNC_ADD),h=Ta,g=Ta),ct)switch(L){case Ar:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gn:n.blendFunc(n.ONE,n.ONE);break;case dp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case pp:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Ar:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gn:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case dp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case pp:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}x=null,M=null,P=null,w=null,A.set(0,0,0),C=0,m=L,y=ct}return}me=me||we,fe=fe||Z,Be=Be||ie,(we!==h||me!==g)&&(n.blendEquationSeparate(ae[we],ae[me]),h=we,g=me),(Z!==x||ie!==M||fe!==P||Be!==w)&&(n.blendFuncSeparate(se[Z],se[ie],se[fe],se[Be]),x=Z,M=ie,P=fe,w=Be),(rt.equals(A)===!1||Et!==C)&&(n.blendColor(rt.r,rt.g,rt.b,Et),A.copy(rt),C=Et),m=L,y=!1}function ke(L,we){L.side===On?Re(n.CULL_FACE):ue(n.CULL_FACE);let Z=L.side===Li;we&&(Z=!Z),le(Z),L.blending===Ar&&L.transparent===!1?O(Ko):O(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),o.setMask(L.colorWrite);const ie=L.stencilWrite;r.setTest(ie),ie&&(r.setMask(L.stencilWriteMask),r.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),r.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Ye(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ue(n.SAMPLE_ALPHA_TO_COVERAGE):Re(n.SAMPLE_ALPHA_TO_COVERAGE)}function le(L){S!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),S=L)}function Ie(L){L!==Ng?(ue(n.CULL_FACE),L!==b&&(L===up?n.cullFace(n.BACK):L===Dg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Re(n.CULL_FACE),b=L}function ge(L){L!==D&&(F&&n.lineWidth(L),D=L)}function Ye(L,we,Z){L?(ue(n.POLYGON_OFFSET_FILL),(I!==we||N!==Z)&&(n.polygonOffset(we,Z),I=we,N=Z)):Re(n.POLYGON_OFFSET_FILL)}function De(L){L?ue(n.SCISSOR_TEST):Re(n.SCISSOR_TEST)}function R(L){L===void 0&&(L=n.TEXTURE0+B-1),W!==L&&(n.activeTexture(L),W=L)}function E(L,we,Z){Z===void 0&&(W===null?Z=n.TEXTURE0+B-1:Z=W);let ie=j[Z];ie===void 0&&(ie={type:void 0,texture:void 0},j[Z]=ie),(ie.type!==L||ie.texture!==we)&&(W!==Z&&(n.activeTexture(Z),W=Z),n.bindTexture(L,we||pe[L]),ie.type=L,ie.texture=we)}function X(){const L=j[W];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Q(){try{n.compressedTexImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function he(){try{n.compressedTexImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ee(){try{n.texSubImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function We(){try{n.texSubImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Oe(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Y(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ve(){try{n.texStorage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function J(){try{n.texStorage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Me(){try{n.texImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function _e(){try{n.texImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ge(L){ze.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),ze.copy(L))}function Ee(L){K.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),K.copy(L))}function nt(L,we){let Z=l.get(we);Z===void 0&&(Z=new WeakMap,l.set(we,Z));let ie=Z.get(L);ie===void 0&&(ie=n.getUniformBlockIndex(we,L.name),Z.set(L,ie))}function st(L,we){const ie=l.get(we).get(L);c.get(we)!==ie&&(n.uniformBlockBinding(we,ie,L.__bindingPointIndex),c.set(we,ie))}function vt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},W=null,j={},p={},f=new WeakMap,d=[],v=null,_=!1,m=null,h=null,x=null,M=null,g=null,P=null,w=null,A=new ce(0,0,0),C=0,y=!1,S=null,b=null,D=null,I=null,N=null,ze.set(0,0,n.canvas.width,n.canvas.height),K.set(0,0,n.canvas.width,n.canvas.height),o.reset(),a.reset(),r.reset()}return{buffers:{color:o,depth:a,stencil:r},enable:ue,disable:Re,bindFramebuffer:He,drawBuffers:Ve,useProgram:at,setBlending:O,setMaterial:ke,setFlipSided:le,setCullFace:Ie,setLineWidth:ge,setPolygonOffset:Ye,setScissorTest:De,activeTexture:R,bindTexture:E,unbindTexture:X,compressedTexImage2D:Q,compressedTexImage3D:he,texImage2D:Me,texImage3D:_e,updateUBOMapping:nt,uniformBlockBinding:st,texStorage2D:ve,texStorage3D:J,texSubImage2D:ee,texSubImage3D:We,compressedTexSubImage2D:Oe,compressedTexSubImage3D:Y,scissor:Ge,viewport:Ee,reset:vt}}function af(n,e,t,i){const s=E1(i);switch(t){case lm:return n*e;case um:return n*e;case dm:return n*e*2;case Od:return n*e/s.components*s.byteLength;case Ud:return n*e/s.components*s.byteLength;case pm:return n*e*2/s.components*s.byteLength;case Fd:return n*e*2/s.components*s.byteLength;case hm:return n*e*3/s.components*s.byteLength;case Ci:return n*e*4/s.components*s.byteLength;case zd:return n*e*4/s.components*s.byteLength;case Dl:case Ol:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ul:case Fl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xu:case Ku:return Math.max(n,16)*Math.max(e,8)/4;case Wu:case Yu:return Math.max(n,8)*Math.max(e,8)/2;case qu:case $u:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Zu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ju:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ju:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Qu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ed:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case td:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case nd:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case id:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case sd:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case od:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ad:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case rd:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case cd:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ld:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case hd:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case zl:case ud:case dd:return Math.ceil(n/4)*Math.ceil(e/4)*16;case fm:case pd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case fd:case md:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function E1(n){switch(n){case zs:case am:return{byteLength:1,components:1};case yc:case rm:case Da:return{byteLength:2,components:1};case Nd:case Dd:return{byteLength:2,components:4};case $o:case Id:case Os:return{byteLength:4,components:1};case cm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function A1(n,e,t,i,s,o,a){const r=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new xe,u=new WeakMap;let p;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(R,E){return d?new OffscreenCanvas(R,E):Kl("canvas")}function _(R,E,X){let Q=1;const he=De(R);if((he.width>X||he.height>X)&&(Q=X/Math.max(he.width,he.height)),Q<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const ee=Math.floor(Q*he.width),We=Math.floor(Q*he.height);p===void 0&&(p=v(ee,We));const Oe=E?v(ee,We):p;return Oe.width=ee,Oe.height=We,Oe.getContext("2d").drawImage(R,0,0,ee,We),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+ee+"x"+We+")."),Oe}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),R;return R}function m(R){return R.generateMipmaps}function h(R){n.generateMipmap(R)}function x(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(R,E,X,Q,he=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ee=E;if(E===n.RED&&(X===n.FLOAT&&(ee=n.R32F),X===n.HALF_FLOAT&&(ee=n.R16F),X===n.UNSIGNED_BYTE&&(ee=n.R8)),E===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(ee=n.R8UI),X===n.UNSIGNED_SHORT&&(ee=n.R16UI),X===n.UNSIGNED_INT&&(ee=n.R32UI),X===n.BYTE&&(ee=n.R8I),X===n.SHORT&&(ee=n.R16I),X===n.INT&&(ee=n.R32I)),E===n.RG&&(X===n.FLOAT&&(ee=n.RG32F),X===n.HALF_FLOAT&&(ee=n.RG16F),X===n.UNSIGNED_BYTE&&(ee=n.RG8)),E===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(ee=n.RG8UI),X===n.UNSIGNED_SHORT&&(ee=n.RG16UI),X===n.UNSIGNED_INT&&(ee=n.RG32UI),X===n.BYTE&&(ee=n.RG8I),X===n.SHORT&&(ee=n.RG16I),X===n.INT&&(ee=n.RG32I)),E===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(ee=n.RGB8UI),X===n.UNSIGNED_SHORT&&(ee=n.RGB16UI),X===n.UNSIGNED_INT&&(ee=n.RGB32UI),X===n.BYTE&&(ee=n.RGB8I),X===n.SHORT&&(ee=n.RGB16I),X===n.INT&&(ee=n.RGB32I)),E===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(ee=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(ee=n.RGBA16UI),X===n.UNSIGNED_INT&&(ee=n.RGBA32UI),X===n.BYTE&&(ee=n.RGBA8I),X===n.SHORT&&(ee=n.RGBA16I),X===n.INT&&(ee=n.RGBA32I)),E===n.RGB&&X===n.UNSIGNED_INT_5_9_9_9_REV&&(ee=n.RGB9_E5),E===n.RGBA){const We=he?ih:Zt.getTransfer(Q);X===n.FLOAT&&(ee=n.RGBA32F),X===n.HALF_FLOAT&&(ee=n.RGBA16F),X===n.UNSIGNED_BYTE&&(ee=We===dn?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function g(R,E){let X;return R?E===null||E===$o||E===Ir?X=n.DEPTH24_STENCIL8:E===Os?X=n.DEPTH32F_STENCIL8:E===yc&&(X=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===$o||E===Ir?X=n.DEPTH_COMPONENT24:E===Os?X=n.DEPTH_COMPONENT32F:E===yc&&(X=n.DEPTH_COMPONENT16),X}function P(R,E){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==Bi&&R.minFilter!==mi?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function w(R){const E=R.target;E.removeEventListener("dispose",w),C(E),E.isVideoTexture&&u.delete(E)}function A(R){const E=R.target;E.removeEventListener("dispose",A),S(E)}function C(R){const E=i.get(R);if(E.__webglInit===void 0)return;const X=R.source,Q=f.get(X);if(Q){const he=Q[E.__cacheKey];he.usedTimes--,he.usedTimes===0&&y(R),Object.keys(Q).length===0&&f.delete(X)}i.remove(R)}function y(R){const E=i.get(R);n.deleteTexture(E.__webglTexture);const X=R.source,Q=f.get(X);delete Q[E.__cacheKey],a.memory.textures--}function S(R){const E=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(E.__webglFramebuffer[Q]))for(let he=0;he<E.__webglFramebuffer[Q].length;he++)n.deleteFramebuffer(E.__webglFramebuffer[Q][he]);else n.deleteFramebuffer(E.__webglFramebuffer[Q]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[Q])}else{if(Array.isArray(E.__webglFramebuffer))for(let Q=0;Q<E.__webglFramebuffer.length;Q++)n.deleteFramebuffer(E.__webglFramebuffer[Q]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Q=0;Q<E.__webglColorRenderbuffer.length;Q++)E.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[Q]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const X=R.textures;for(let Q=0,he=X.length;Q<he;Q++){const ee=i.get(X[Q]);ee.__webglTexture&&(n.deleteTexture(ee.__webglTexture),a.memory.textures--),i.remove(X[Q])}i.remove(R)}let b=0;function D(){b=0}function I(){const R=b;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),b+=1,R}function N(R){const E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function B(R,E){const X=i.get(R);if(R.isVideoTexture&&ge(R),R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){const Q=R.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(X,R,E);return}}t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+E)}function F(R,E){const X=i.get(R);if(R.version>0&&X.__version!==R.version){K(X,R,E);return}t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+E)}function G(R,E){const X=i.get(R);if(R.version>0&&X.__version!==R.version){K(X,R,E);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+E)}function z(R,E){const X=i.get(R);if(R.version>0&&X.__version!==R.version){te(X,R,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+E)}const W={[yn]:n.REPEAT,[is]:n.CLAMP_TO_EDGE,[Vu]:n.MIRRORED_REPEAT},j={[Bi]:n.NEAREST,[cv]:n.NEAREST_MIPMAP_NEAREST,[Nc]:n.NEAREST_MIPMAP_LINEAR,[mi]:n.LINEAR,[mh]:n.LINEAR_MIPMAP_NEAREST,[Vo]:n.LINEAR_MIPMAP_LINEAR},oe={[dv]:n.NEVER,[_v]:n.ALWAYS,[pv]:n.LESS,[gm]:n.LEQUAL,[fv]:n.EQUAL,[vv]:n.GEQUAL,[mv]:n.GREATER,[gv]:n.NOTEQUAL};function be(R,E){if(E.type===Os&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===mi||E.magFilter===mh||E.magFilter===Nc||E.magFilter===Vo||E.minFilter===mi||E.minFilter===mh||E.minFilter===Nc||E.minFilter===Vo)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,W[E.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,W[E.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,W[E.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,j[E.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,j[E.minFilter]),E.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,oe[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Bi||E.minFilter!==Nc&&E.minFilter!==Vo||E.type===Os&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const X=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function ze(R,E){let X=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",w));const Q=E.source;let he=f.get(Q);he===void 0&&(he={},f.set(Q,he));const ee=N(E);if(ee!==R.__cacheKey){he[ee]===void 0&&(he[ee]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,X=!0),he[ee].usedTimes++;const We=he[R.__cacheKey];We!==void 0&&(he[R.__cacheKey].usedTimes--,We.usedTimes===0&&y(E)),R.__cacheKey=ee,R.__webglTexture=he[ee].texture}return X}function K(R,E,X){let Q=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Q=n.TEXTURE_3D);const he=ze(R,E),ee=E.source;t.bindTexture(Q,R.__webglTexture,n.TEXTURE0+X);const We=i.get(ee);if(ee.version!==We.__version||he===!0){t.activeTexture(n.TEXTURE0+X);const Oe=Zt.getPrimaries(Zt.workingColorSpace),Y=E.colorSpace===vo?null:Zt.getPrimaries(E.colorSpace),ve=E.colorSpace===vo||Oe===Y?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let J=_(E.image,!1,s.maxTextureSize);J=Ye(E,J);const Me=o.convert(E.format,E.colorSpace),_e=o.convert(E.type);let Ge=M(E.internalFormat,Me,_e,E.colorSpace,E.isVideoTexture);be(Q,E);let Ee;const nt=E.mipmaps,st=E.isVideoTexture!==!0,vt=We.__version===void 0||he===!0,L=ee.dataReady,we=P(E,J);if(E.isDepthTexture)Ge=g(E.format===Nr,E.type),vt&&(st?t.texStorage2D(n.TEXTURE_2D,1,Ge,J.width,J.height):t.texImage2D(n.TEXTURE_2D,0,Ge,J.width,J.height,0,Me,_e,null));else if(E.isDataTexture)if(nt.length>0){st&&vt&&t.texStorage2D(n.TEXTURE_2D,we,Ge,nt[0].width,nt[0].height);for(let Z=0,ie=nt.length;Z<ie;Z++)Ee=nt[Z],st?L&&t.texSubImage2D(n.TEXTURE_2D,Z,0,0,Ee.width,Ee.height,Me,_e,Ee.data):t.texImage2D(n.TEXTURE_2D,Z,Ge,Ee.width,Ee.height,0,Me,_e,Ee.data);E.generateMipmaps=!1}else st?(vt&&t.texStorage2D(n.TEXTURE_2D,we,Ge,J.width,J.height),L&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,J.width,J.height,Me,_e,J.data)):t.texImage2D(n.TEXTURE_2D,0,Ge,J.width,J.height,0,Me,_e,J.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){st&&vt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,we,Ge,nt[0].width,nt[0].height,J.depth);for(let Z=0,ie=nt.length;Z<ie;Z++)if(Ee=nt[Z],E.format!==Ci)if(Me!==null)if(st){if(L)if(E.layerUpdates.size>0){const me=af(Ee.width,Ee.height,E.format,E.type);for(const fe of E.layerUpdates){const Be=Ee.data.subarray(fe*me/Ee.data.BYTES_PER_ELEMENT,(fe+1)*me/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,fe,Ee.width,Ee.height,1,Me,Be)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,Ee.width,Ee.height,J.depth,Me,Ee.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Z,Ge,Ee.width,Ee.height,J.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?L&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,Ee.width,Ee.height,J.depth,Me,_e,Ee.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Z,Ge,Ee.width,Ee.height,J.depth,0,Me,_e,Ee.data)}else{st&&vt&&t.texStorage2D(n.TEXTURE_2D,we,Ge,nt[0].width,nt[0].height);for(let Z=0,ie=nt.length;Z<ie;Z++)Ee=nt[Z],E.format!==Ci?Me!==null?st?L&&t.compressedTexSubImage2D(n.TEXTURE_2D,Z,0,0,Ee.width,Ee.height,Me,Ee.data):t.compressedTexImage2D(n.TEXTURE_2D,Z,Ge,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?L&&t.texSubImage2D(n.TEXTURE_2D,Z,0,0,Ee.width,Ee.height,Me,_e,Ee.data):t.texImage2D(n.TEXTURE_2D,Z,Ge,Ee.width,Ee.height,0,Me,_e,Ee.data)}else if(E.isDataArrayTexture)if(st){if(vt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,we,Ge,J.width,J.height,J.depth),L)if(E.layerUpdates.size>0){const Z=af(J.width,J.height,E.format,E.type);for(const ie of E.layerUpdates){const me=J.data.subarray(ie*Z/J.data.BYTES_PER_ELEMENT,(ie+1)*Z/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ie,J.width,J.height,1,Me,_e,me)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,Me,_e,J.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ge,J.width,J.height,J.depth,0,Me,_e,J.data);else if(E.isData3DTexture)st?(vt&&t.texStorage3D(n.TEXTURE_3D,we,Ge,J.width,J.height,J.depth),L&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,Me,_e,J.data)):t.texImage3D(n.TEXTURE_3D,0,Ge,J.width,J.height,J.depth,0,Me,_e,J.data);else if(E.isFramebufferTexture){if(vt)if(st)t.texStorage2D(n.TEXTURE_2D,we,Ge,J.width,J.height);else{let Z=J.width,ie=J.height;for(let me=0;me<we;me++)t.texImage2D(n.TEXTURE_2D,me,Ge,Z,ie,0,Me,_e,null),Z>>=1,ie>>=1}}else if(nt.length>0){if(st&&vt){const Z=De(nt[0]);t.texStorage2D(n.TEXTURE_2D,we,Ge,Z.width,Z.height)}for(let Z=0,ie=nt.length;Z<ie;Z++)Ee=nt[Z],st?L&&t.texSubImage2D(n.TEXTURE_2D,Z,0,0,Me,_e,Ee):t.texImage2D(n.TEXTURE_2D,Z,Ge,Me,_e,Ee);E.generateMipmaps=!1}else if(st){if(vt){const Z=De(J);t.texStorage2D(n.TEXTURE_2D,we,Ge,Z.width,Z.height)}L&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Me,_e,J)}else t.texImage2D(n.TEXTURE_2D,0,Ge,Me,_e,J);m(E)&&h(Q),We.__version=ee.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function te(R,E,X){if(E.image.length!==6)return;const Q=ze(R,E),he=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+X);const ee=i.get(he);if(he.version!==ee.__version||Q===!0){t.activeTexture(n.TEXTURE0+X);const We=Zt.getPrimaries(Zt.workingColorSpace),Oe=E.colorSpace===vo?null:Zt.getPrimaries(E.colorSpace),Y=E.colorSpace===vo||We===Oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);const ve=E.isCompressedTexture||E.image[0].isCompressedTexture,J=E.image[0]&&E.image[0].isDataTexture,Me=[];for(let ie=0;ie<6;ie++)!ve&&!J?Me[ie]=_(E.image[ie],!0,s.maxCubemapSize):Me[ie]=J?E.image[ie].image:E.image[ie],Me[ie]=Ye(E,Me[ie]);const _e=Me[0],Ge=o.convert(E.format,E.colorSpace),Ee=o.convert(E.type),nt=M(E.internalFormat,Ge,Ee,E.colorSpace),st=E.isVideoTexture!==!0,vt=ee.__version===void 0||Q===!0,L=he.dataReady;let we=P(E,_e);be(n.TEXTURE_CUBE_MAP,E);let Z;if(ve){st&&vt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,we,nt,_e.width,_e.height);for(let ie=0;ie<6;ie++){Z=Me[ie].mipmaps;for(let me=0;me<Z.length;me++){const fe=Z[me];E.format!==Ci?Ge!==null?st?L&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,me,0,0,fe.width,fe.height,Ge,fe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,me,nt,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):st?L&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,me,0,0,fe.width,fe.height,Ge,Ee,fe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,me,nt,fe.width,fe.height,0,Ge,Ee,fe.data)}}}else{if(Z=E.mipmaps,st&&vt){Z.length>0&&we++;const ie=De(Me[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,we,nt,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(J){st?L&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Me[ie].width,Me[ie].height,Ge,Ee,Me[ie].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,nt,Me[ie].width,Me[ie].height,0,Ge,Ee,Me[ie].data);for(let me=0;me<Z.length;me++){const Be=Z[me].image[ie].image;st?L&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,me+1,0,0,Be.width,Be.height,Ge,Ee,Be.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,me+1,nt,Be.width,Be.height,0,Ge,Ee,Be.data)}}else{st?L&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Ge,Ee,Me[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,nt,Ge,Ee,Me[ie]);for(let me=0;me<Z.length;me++){const fe=Z[me];st?L&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,me+1,0,0,Ge,Ee,fe.image[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,me+1,nt,Ge,Ee,fe.image[ie])}}}m(E)&&h(n.TEXTURE_CUBE_MAP),ee.__version=he.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function pe(R,E,X,Q,he,ee){const We=o.convert(X.format,X.colorSpace),Oe=o.convert(X.type),Y=M(X.internalFormat,We,Oe,X.colorSpace),ve=i.get(E),J=i.get(X);if(J.__renderTarget=E,!ve.__hasExternalTextures){const Me=Math.max(1,E.width>>ee),_e=Math.max(1,E.height>>ee);he===n.TEXTURE_3D||he===n.TEXTURE_2D_ARRAY?t.texImage3D(he,ee,Y,Me,_e,E.depth,0,We,Oe,null):t.texImage2D(he,ee,Y,Me,_e,0,We,Oe,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),Ie(E)?r.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,he,J.__webglTexture,0,le(E)):(he===n.TEXTURE_2D||he>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,he,J.__webglTexture,ee),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ue(R,E,X){if(n.bindRenderbuffer(n.RENDERBUFFER,R),E.depthBuffer){const Q=E.depthTexture,he=Q&&Q.isDepthTexture?Q.type:null,ee=g(E.stencilBuffer,he),We=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Oe=le(E);Ie(E)?r.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Oe,ee,E.width,E.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,Oe,ee,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,ee,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,We,n.RENDERBUFFER,R)}else{const Q=E.textures;for(let he=0;he<Q.length;he++){const ee=Q[he],We=o.convert(ee.format,ee.colorSpace),Oe=o.convert(ee.type),Y=M(ee.internalFormat,We,Oe,ee.colorSpace),ve=le(E);X&&Ie(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ve,Y,E.width,E.height):Ie(E)?r.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ve,Y,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Y,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Re(R,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=i.get(E.depthTexture);Q.__renderTarget=E,(!Q.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),B(E.depthTexture,0);const he=Q.__webglTexture,ee=le(E);if(E.depthTexture.format===Ia)Ie(E)?r.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,he,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,he,0);else if(E.depthTexture.format===Nr)Ie(E)?r.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,he,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,he,0);else throw new Error("Unknown depthTexture format")}function He(R){const E=i.get(R),X=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){const Q=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Q){const he=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Q.removeEventListener("dispose",he)};Q.addEventListener("dispose",he),E.__depthDisposeCallback=he}E.__boundDepthTexture=Q}if(R.depthTexture&&!E.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");Re(E.__webglFramebuffer,R)}else if(X){E.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[Q]),E.__webglDepthbuffer[Q]===void 0)E.__webglDepthbuffer[Q]=n.createRenderbuffer(),ue(E.__webglDepthbuffer[Q],R,!1);else{const he=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=E.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,ee)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),ue(E.__webglDepthbuffer,R,!1);else{const Q=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,he)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ve(R,E,X){const Q=i.get(R);E!==void 0&&pe(Q.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&He(R)}function at(R){const E=R.texture,X=i.get(R),Q=i.get(E);R.addEventListener("dispose",A);const he=R.textures,ee=R.isWebGLCubeRenderTarget===!0,We=he.length>1;if(We||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=E.version,a.memory.textures++),ee){X.__webglFramebuffer=[];for(let Oe=0;Oe<6;Oe++)if(E.mipmaps&&E.mipmaps.length>0){X.__webglFramebuffer[Oe]=[];for(let Y=0;Y<E.mipmaps.length;Y++)X.__webglFramebuffer[Oe][Y]=n.createFramebuffer()}else X.__webglFramebuffer[Oe]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){X.__webglFramebuffer=[];for(let Oe=0;Oe<E.mipmaps.length;Oe++)X.__webglFramebuffer[Oe]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(We)for(let Oe=0,Y=he.length;Oe<Y;Oe++){const ve=i.get(he[Oe]);ve.__webglTexture===void 0&&(ve.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&Ie(R)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Oe=0;Oe<he.length;Oe++){const Y=he[Oe];X.__webglColorRenderbuffer[Oe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[Oe]);const ve=o.convert(Y.format,Y.colorSpace),J=o.convert(Y.type),Me=M(Y.internalFormat,ve,J,Y.colorSpace,R.isXRRenderTarget===!0),_e=le(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,_e,Me,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.RENDERBUFFER,X.__webglColorRenderbuffer[Oe])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),ue(X.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ee){t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),be(n.TEXTURE_CUBE_MAP,E);for(let Oe=0;Oe<6;Oe++)if(E.mipmaps&&E.mipmaps.length>0)for(let Y=0;Y<E.mipmaps.length;Y++)pe(X.__webglFramebuffer[Oe][Y],R,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Y);else pe(X.__webglFramebuffer[Oe],R,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0);m(E)&&h(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(We){for(let Oe=0,Y=he.length;Oe<Y;Oe++){const ve=he[Oe],J=i.get(ve);t.bindTexture(n.TEXTURE_2D,J.__webglTexture),be(n.TEXTURE_2D,ve),pe(X.__webglFramebuffer,R,ve,n.COLOR_ATTACHMENT0+Oe,n.TEXTURE_2D,0),m(ve)&&h(n.TEXTURE_2D)}t.unbindTexture()}else{let Oe=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Oe=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Oe,Q.__webglTexture),be(Oe,E),E.mipmaps&&E.mipmaps.length>0)for(let Y=0;Y<E.mipmaps.length;Y++)pe(X.__webglFramebuffer[Y],R,E,n.COLOR_ATTACHMENT0,Oe,Y);else pe(X.__webglFramebuffer,R,E,n.COLOR_ATTACHMENT0,Oe,0);m(E)&&h(Oe),t.unbindTexture()}R.depthBuffer&&He(R)}function ae(R){const E=R.textures;for(let X=0,Q=E.length;X<Q;X++){const he=E[X];if(m(he)){const ee=x(R),We=i.get(he).__webglTexture;t.bindTexture(ee,We),h(ee),t.unbindTexture()}}}const se=[],O=[];function ke(R){if(R.samples>0){if(Ie(R)===!1){const E=R.textures,X=R.width,Q=R.height;let he=n.COLOR_BUFFER_BIT;const ee=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,We=i.get(R),Oe=E.length>1;if(Oe)for(let Y=0;Y<E.length;Y++)t.bindFramebuffer(n.FRAMEBUFFER,We.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Y,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,We.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Y,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,We.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,We.__webglFramebuffer);for(let Y=0;Y<E.length;Y++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(he|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(he|=n.STENCIL_BUFFER_BIT)),Oe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,We.__webglColorRenderbuffer[Y]);const ve=i.get(E[Y]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ve,0)}n.blitFramebuffer(0,0,X,Q,0,0,X,Q,he,n.NEAREST),c===!0&&(se.length=0,O.length=0,se.push(n.COLOR_ATTACHMENT0+Y),R.depthBuffer&&R.resolveDepthBuffer===!1&&(se.push(ee),O.push(ee),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,O)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,se))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Oe)for(let Y=0;Y<E.length;Y++){t.bindFramebuffer(n.FRAMEBUFFER,We.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Y,n.RENDERBUFFER,We.__webglColorRenderbuffer[Y]);const ve=i.get(E[Y]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,We.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Y,n.TEXTURE_2D,ve,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,We.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){const E=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function le(R){return Math.min(s.maxSamples,R.samples)}function Ie(R){const E=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ge(R){const E=a.render.frame;u.get(R)!==E&&(u.set(R,E),R.update())}function Ye(R,E){const X=R.colorSpace,Q=R.format,he=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||X!==yo&&X!==vo&&(Zt.getTransfer(X)===dn?(Q!==Ci||he!==zs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),E}function De(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=I,this.resetTextureUnits=D,this.setTexture2D=B,this.setTexture2DArray=F,this.setTexture3D=G,this.setTextureCube=z,this.rebindTextures=Ve,this.setupRenderTarget=at,this.updateRenderTargetMipmap=ae,this.updateMultisampleRenderTarget=ke,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=Ie}function T1(n,e){function t(i,s=vo){let o;const a=Zt.getTransfer(s);if(i===zs)return n.UNSIGNED_BYTE;if(i===Nd)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Dd)return n.UNSIGNED_SHORT_5_5_5_1;if(i===cm)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===am)return n.BYTE;if(i===rm)return n.SHORT;if(i===yc)return n.UNSIGNED_SHORT;if(i===Id)return n.INT;if(i===$o)return n.UNSIGNED_INT;if(i===Os)return n.FLOAT;if(i===Da)return n.HALF_FLOAT;if(i===lm)return n.ALPHA;if(i===hm)return n.RGB;if(i===Ci)return n.RGBA;if(i===um)return n.LUMINANCE;if(i===dm)return n.LUMINANCE_ALPHA;if(i===Ia)return n.DEPTH_COMPONENT;if(i===Nr)return n.DEPTH_STENCIL;if(i===Od)return n.RED;if(i===Ud)return n.RED_INTEGER;if(i===pm)return n.RG;if(i===Fd)return n.RG_INTEGER;if(i===zd)return n.RGBA_INTEGER;if(i===Dl||i===Ol||i===Ul||i===Fl)if(a===dn)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Dl)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ol)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ul)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Fl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Dl)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ol)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ul)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Fl)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Wu||i===Xu||i===Yu||i===Ku)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Wu)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Xu)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Yu)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ku)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===qu||i===$u||i===Zu)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(i===qu||i===$u)return a===dn?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Zu)return a===dn?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ju||i===Ju||i===Qu||i===ed||i===td||i===nd||i===id||i===sd||i===od||i===ad||i===rd||i===cd||i===ld||i===hd)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(i===ju)return a===dn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ju)return a===dn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Qu)return a===dn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ed)return a===dn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===td)return a===dn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===nd)return a===dn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===id)return a===dn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===sd)return a===dn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===od)return a===dn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ad)return a===dn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===rd)return a===dn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===cd)return a===dn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ld)return a===dn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===hd)return a===dn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===zl||i===ud||i===dd)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(i===zl)return a===dn?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ud)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===dd)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===fm||i===pd||i===fd||i===md)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(i===zl)return o.COMPRESSED_RED_RGTC1_EXT;if(i===pd)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===fd)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===md)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ir?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class b1 extends es{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class It extends Kn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const w1={type:"move"};class Wh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new It,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new It,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new It,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,o=null,a=null;const r=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,i),h=this._getHandJoint(l,_);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}const u=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],f=u.position.distanceTo(p.position),d=.02,v=.005;l.inputState.pinching&&f>d+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,i),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));r!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(r.matrix.fromArray(s.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,s.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(s.linearVelocity)):r.hasLinearVelocity=!1,s.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(s.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(w1)))}return r!==null&&(r.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new It;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const C1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,R1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class L1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const s=new Pi,o=e.properties.get(s);o.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new ns({vertexShader:C1,fragmentShader:R1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new k(new wi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class P1 extends Ur{constructor(e,t){super();const i=this;let s=null,o=1,a=null,r="local-floor",c=1,l=null,u=null,p=null,f=null,d=null,v=null;const _=new L1,m=t.getContextAttributes();let h=null,x=null;const M=[],g=[],P=new xe;let w=null;const A=new es;A.viewport=new fn;const C=new es;C.viewport=new fn;const y=[A,C],S=new b1;let b=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let te=M[K];return te===void 0&&(te=new Wh,M[K]=te),te.getTargetRaySpace()},this.getControllerGrip=function(K){let te=M[K];return te===void 0&&(te=new Wh,M[K]=te),te.getGripSpace()},this.getHand=function(K){let te=M[K];return te===void 0&&(te=new Wh,M[K]=te),te.getHandSpace()};function I(K){const te=g.indexOf(K.inputSource);if(te===-1)return;const pe=M[te];pe!==void 0&&(pe.update(K.inputSource,K.frame,l||a),pe.dispatchEvent({type:K.type,data:K.inputSource}))}function N(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",B);for(let K=0;K<M.length;K++){const te=g[K];te!==null&&(g[K]=null,M[K].disconnect(te))}b=null,D=null,_.reset(),e.setRenderTarget(h),d=null,f=null,p=null,s=null,x=null,ze.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){o=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return p},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(h=e.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",N),s.addEventListener("inputsourceschange",B),m.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(P),s.renderState.layers===void 0){const te={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};d=new XRWebGLLayer(s,t,te),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Eo(d.framebufferWidth,d.framebufferHeight,{format:Ci,type:zs,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let te=null,pe=null,ue=null;m.depth&&(ue=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=m.stencil?Nr:Ia,pe=m.stencil?Ir:$o);const Re={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:o};p=new XRWebGLBinding(s,t),f=p.createProjectionLayer(Re),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new Eo(f.textureWidth,f.textureHeight,{format:Ci,type:zs,depthTexture:new Gd(f.textureWidth,f.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(r),ze.setContext(s),ze.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function B(K){for(let te=0;te<K.removed.length;te++){const pe=K.removed[te],ue=g.indexOf(pe);ue>=0&&(g[ue]=null,M[ue].disconnect(pe))}for(let te=0;te<K.added.length;te++){const pe=K.added[te];let ue=g.indexOf(pe);if(ue===-1){for(let He=0;He<M.length;He++)if(He>=g.length){g.push(pe),ue=He;break}else if(g[He]===null){g[He]=pe,ue=He;break}if(ue===-1)break}const Re=M[ue];Re&&Re.connect(pe)}}const F=new U,G=new U;function z(K,te,pe){F.setFromMatrixPosition(te.matrixWorld),G.setFromMatrixPosition(pe.matrixWorld);const ue=F.distanceTo(G),Re=te.projectionMatrix.elements,He=pe.projectionMatrix.elements,Ve=Re[14]/(Re[10]-1),at=Re[14]/(Re[10]+1),ae=(Re[9]+1)/Re[5],se=(Re[9]-1)/Re[5],O=(Re[8]-1)/Re[0],ke=(He[8]+1)/He[0],le=Ve*O,Ie=Ve*ke,ge=ue/(-O+ke),Ye=ge*-O;if(te.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Ye),K.translateZ(ge),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Re[10]===-1)K.projectionMatrix.copy(te.projectionMatrix),K.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{const De=Ve+ge,R=at+ge,E=le-Ye,X=Ie+(ue-Ye),Q=ae*at/R*De,he=se*at/R*De;K.projectionMatrix.makePerspective(E,X,Q,he,De,R),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function W(K,te){te===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(te.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let te=K.near,pe=K.far;_.texture!==null&&(_.depthNear>0&&(te=_.depthNear),_.depthFar>0&&(pe=_.depthFar)),S.near=C.near=A.near=te,S.far=C.far=A.far=pe,(b!==S.near||D!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),b=S.near,D=S.far),A.layers.mask=K.layers.mask|2,C.layers.mask=K.layers.mask|4,S.layers.mask=A.layers.mask|C.layers.mask;const ue=K.parent,Re=S.cameras;W(S,ue);for(let He=0;He<Re.length;He++)W(Re[He],ue);Re.length===2?z(S,A,C):S.projectionMatrix.copy(A.projectionMatrix),j(K,S,ue)};function j(K,te,pe){pe===null?K.matrix.copy(te.matrixWorld):(K.matrix.copy(pe.matrixWorld),K.matrix.invert(),K.matrix.multiply(te.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(te.projectionMatrix),K.projectionMatrixInverse.copy(te.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=vd*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(K){c=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(S)};let oe=null;function be(K,te){if(u=te.getViewerPose(l||a),v=te,u!==null){const pe=u.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let ue=!1;pe.length!==S.cameras.length&&(S.cameras.length=0,ue=!0);for(let He=0;He<pe.length;He++){const Ve=pe[He];let at=null;if(d!==null)at=d.getViewport(Ve);else{const se=p.getViewSubImage(f,Ve);at=se.viewport,He===0&&(e.setRenderTargetTextures(x,se.colorTexture,f.ignoreDepthValues?void 0:se.depthStencilTexture),e.setRenderTarget(x))}let ae=y[He];ae===void 0&&(ae=new es,ae.layers.enable(He),ae.viewport=new fn,y[He]=ae),ae.matrix.fromArray(Ve.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(Ve.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(at.x,at.y,at.width,at.height),He===0&&(S.matrix.copy(ae.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),ue===!0&&S.cameras.push(ae)}const Re=s.enabledFeatures;if(Re&&Re.includes("depth-sensing")){const He=p.getDepthInformation(pe[0]);He&&He.isValid&&He.texture&&_.init(e,He,s.renderState)}}for(let pe=0;pe<M.length;pe++){const ue=g[pe],Re=M[pe];ue!==null&&Re!==void 0&&Re.update(ue,te,l||a)}oe&&oe(K,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),v=null}const ze=new Cm;ze.setAnimationLoop(be),this.setAnimationLoop=function(K){oe=K},this.dispose=function(){}}}const ga=new Qs,I1=new jt;function N1(n,e){function t(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function i(m,h){h.color.getRGB(m.fogColor.value,Tm(n)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function s(m,h,x,M,g){h.isMeshBasicMaterial||h.isMeshLambertMaterial?o(m,h):h.isMeshToonMaterial?(o(m,h),p(m,h)):h.isMeshPhongMaterial?(o(m,h),u(m,h)):h.isMeshStandardMaterial?(o(m,h),f(m,h),h.isMeshPhysicalMaterial&&d(m,h,g)):h.isMeshMatcapMaterial?(o(m,h),v(m,h)):h.isMeshDepthMaterial?o(m,h):h.isMeshDistanceMaterial?(o(m,h),_(m,h)):h.isMeshNormalMaterial?o(m,h):h.isLineBasicMaterial?(a(m,h),h.isLineDashedMaterial&&r(m,h)):h.isPointsMaterial?c(m,h,x,M):h.isSpriteMaterial?l(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function o(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,t(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===Li&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,t(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===Li&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,t(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,t(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);const x=e.get(h),M=x.envMap,g=x.envMapRotation;M&&(m.envMap.value=M,ga.copy(g),ga.x*=-1,ga.y*=-1,ga.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ga.y*=-1,ga.z*=-1),m.envMapRotation.value.setFromMatrix4(I1.makeRotationFromEuler(ga)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,m.aoMapTransform))}function a(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform))}function r(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function c(m,h,x,M){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*x,m.scale.value=M*.5,h.map&&(m.map.value=h.map,t(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function l(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function u(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function p(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function f(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function d(m,h,x){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Li&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,h){h.matcap&&(m.matcap.value=h.matcap)}function _(m,h){const x=e.get(h).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function D1(n,e,t,i){let s={},o={},a=[];const r=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,M){const g=M.program;i.uniformBlockBinding(x,g)}function l(x,M){let g=s[x.id];g===void 0&&(v(x),g=u(x),s[x.id]=g,x.addEventListener("dispose",m));const P=M.program;i.updateUBOMapping(x,P);const w=e.render.frame;o[x.id]!==w&&(f(x),o[x.id]=w)}function u(x){const M=p();x.__bindingPointIndex=M;const g=n.createBuffer(),P=x.__size,w=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,g),n.bufferData(n.UNIFORM_BUFFER,P,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,g),g}function p(){for(let x=0;x<r;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){const M=s[x.id],g=x.uniforms,P=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let w=0,A=g.length;w<A;w++){const C=Array.isArray(g[w])?g[w]:[g[w]];for(let y=0,S=C.length;y<S;y++){const b=C[y];if(d(b,w,y,P)===!0){const D=b.__offset,I=Array.isArray(b.value)?b.value:[b.value];let N=0;for(let B=0;B<I.length;B++){const F=I[B],G=_(F);typeof F=="number"||typeof F=="boolean"?(b.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,D+N,b.__data)):F.isMatrix3?(b.__data[0]=F.elements[0],b.__data[1]=F.elements[1],b.__data[2]=F.elements[2],b.__data[3]=0,b.__data[4]=F.elements[3],b.__data[5]=F.elements[4],b.__data[6]=F.elements[5],b.__data[7]=0,b.__data[8]=F.elements[6],b.__data[9]=F.elements[7],b.__data[10]=F.elements[8],b.__data[11]=0):(F.toArray(b.__data,N),N+=G.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,D,b.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(x,M,g,P){const w=x.value,A=M+"_"+g;if(P[A]===void 0)return typeof w=="number"||typeof w=="boolean"?P[A]=w:P[A]=w.clone(),!0;{const C=P[A];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return P[A]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function v(x){const M=x.uniforms;let g=0;const P=16;for(let A=0,C=M.length;A<C;A++){const y=Array.isArray(M[A])?M[A]:[M[A]];for(let S=0,b=y.length;S<b;S++){const D=y[S],I=Array.isArray(D.value)?D.value:[D.value];for(let N=0,B=I.length;N<B;N++){const F=I[N],G=_(F),z=g%P,W=z%G.boundary,j=z+W;g+=W,j!==0&&P-j<G.storage&&(g+=P-j),D.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=g,g+=G.storage}}}const w=g%P;return w>0&&(g+=P-w),x.__size=g,x.__cache={},this}function _(x){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),M}function m(x){const M=x.target;M.removeEventListener("dispose",m);const g=a.indexOf(M.__bindingPointIndex);a.splice(g,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete o[M.id]}function h(){for(const x in s)n.deleteBuffer(s[x]);a=[],s={},o={}}return{bind:c,update:l,dispose:h}}class O1{constructor(e={}){const{canvas:t=Mv(),context:i=null,depth:s=!0,stencil:o=!1,alpha:a=!1,antialias:r=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;const v=new Uint32Array(4),_=new Int32Array(4);let m=null,h=null;const x=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ki,this.toneMapping=Js,this.toneMappingExposure=1;const g=this;let P=!1,w=0,A=0,C=null,y=-1,S=null;const b=new fn,D=new fn;let I=null;const N=new ce(0);let B=0,F=t.width,G=t.height,z=1,W=null,j=null;const oe=new fn(0,0,F,G),be=new fn(0,0,F,G);let ze=!1;const K=new Bd;let te=!1,pe=!1;const ue=new jt,Re=new jt,He=new U,Ve=new fn,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ae=!1;function se(){return C===null?z:1}let O=i;function ke(T,H){return t.getContext(T,H)}try{const T={alpha:!0,depth:s,stencil:o,antialias:r,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Pd}`),t.addEventListener("webglcontextlost",ie,!1),t.addEventListener("webglcontextrestored",me,!1),t.addEventListener("webglcontextcreationerror",fe,!1),O===null){const H="webgl2";if(O=ke(H,T),O===null)throw ke(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let le,Ie,ge,Ye,De,R,E,X,Q,he,ee,We,Oe,Y,ve,J,Me,_e,Ge,Ee,nt,st,vt,L;function we(){le=new HM(O),le.init(),st=new T1(O,le),Ie=new DM(O,le,e,st),ge=new y1(O,le),Ie.reverseDepthBuffer&&f&&ge.buffers.depth.setReversed(!0),Ye=new VM(O),De=new r1,R=new A1(O,le,ge,De,Ie,st,Ye),E=new UM(g),X=new BM(g),Q=new Zv(O),vt=new IM(O,Q),he=new kM(O,Q,Ye,vt),ee=new XM(O,he,Q,Ye),Ge=new WM(O,Ie,R),J=new OM(De),We=new a1(g,E,X,le,Ie,vt,J),Oe=new N1(g,De),Y=new l1,ve=new m1(le),_e=new PM(g,E,X,ge,ee,d,c),Me=new M1(g,ee,Ie),L=new D1(O,Ye,Ie,ge),Ee=new NM(O,le,Ye),nt=new GM(O,le,Ye),Ye.programs=We.programs,g.capabilities=Ie,g.extensions=le,g.properties=De,g.renderLists=Y,g.shadowMap=Me,g.state=ge,g.info=Ye}we();const Z=new P1(g,O);this.xr=Z,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const T=le.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=le.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(T){T!==void 0&&(z=T,this.setSize(F,G,!1))},this.getSize=function(T){return T.set(F,G)},this.setSize=function(T,H,$=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=T,G=H,t.width=Math.floor(T*z),t.height=Math.floor(H*z),$===!0&&(t.style.width=T+"px",t.style.height=H+"px"),this.setViewport(0,0,T,H)},this.getDrawingBufferSize=function(T){return T.set(F*z,G*z).floor()},this.setDrawingBufferSize=function(T,H,$){F=T,G=H,z=$,t.width=Math.floor(T*$),t.height=Math.floor(H*$),this.setViewport(0,0,T,H)},this.getCurrentViewport=function(T){return T.copy(b)},this.getViewport=function(T){return T.copy(oe)},this.setViewport=function(T,H,$,q){T.isVector4?oe.set(T.x,T.y,T.z,T.w):oe.set(T,H,$,q),ge.viewport(b.copy(oe).multiplyScalar(z).round())},this.getScissor=function(T){return T.copy(be)},this.setScissor=function(T,H,$,q){T.isVector4?be.set(T.x,T.y,T.z,T.w):be.set(T,H,$,q),ge.scissor(D.copy(be).multiplyScalar(z).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(T){ge.setScissorTest(ze=T)},this.setOpaqueSort=function(T){W=T},this.setTransparentSort=function(T){j=T},this.getClearColor=function(T){return T.copy(_e.getClearColor())},this.setClearColor=function(){_e.setClearColor.apply(_e,arguments)},this.getClearAlpha=function(){return _e.getClearAlpha()},this.setClearAlpha=function(){_e.setClearAlpha.apply(_e,arguments)},this.clear=function(T=!0,H=!0,$=!0){let q=0;if(T){let V=!1;if(C!==null){const Se=C.texture.format;V=Se===zd||Se===Fd||Se===Ud}if(V){const Se=C.texture.type,Ne=Se===zs||Se===$o||Se===yc||Se===Ir||Se===Nd||Se===Dd,Ke=_e.getClearColor(),Qe=_e.getClearAlpha(),ut=Ke.r,dt=Ke.g,et=Ke.b;Ne?(v[0]=ut,v[1]=dt,v[2]=et,v[3]=Qe,O.clearBufferuiv(O.COLOR,0,v)):(_[0]=ut,_[1]=dt,_[2]=et,_[3]=Qe,O.clearBufferiv(O.COLOR,0,_))}else q|=O.COLOR_BUFFER_BIT}H&&(q|=O.DEPTH_BUFFER_BIT),$&&(q|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",me,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),Y.dispose(),ve.dispose(),De.dispose(),E.dispose(),X.dispose(),ee.dispose(),vt.dispose(),L.dispose(),We.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",sn),Z.removeEventListener("sessionend",qt),wn.stop()};function ie(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function me(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const T=Ye.autoReset,H=Me.enabled,$=Me.autoUpdate,q=Me.needsUpdate,V=Me.type;we(),Ye.autoReset=T,Me.enabled=H,Me.autoUpdate=$,Me.needsUpdate=q,Me.type=V}function fe(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Be(T){const H=T.target;H.removeEventListener("dispose",Be),rt(H)}function rt(T){Et(T),De.remove(T)}function Et(T){const H=De.get(T).programs;H!==void 0&&(H.forEach(function($){We.releaseProgram($)}),T.isShaderMaterial&&We.releaseShaderCache(T))}this.renderBufferDirect=function(T,H,$,q,V,Se){H===null&&(H=at);const Ne=V.isMesh&&V.matrixWorld.determinant()<0,Ke=Wt(T,H,$,q,V);ge.setMaterial(q,Ne);let Qe=$.index,ut=1;if(q.wireframe===!0){if(Qe=he.getWireframeAttribute($),Qe===void 0)return;ut=2}const dt=$.drawRange,et=$.attributes.position;let Ut=dt.start*ut,Ft=(dt.start+dt.count)*ut;Se!==null&&(Ut=Math.max(Ut,Se.start*ut),Ft=Math.min(Ft,(Se.start+Se.count)*ut)),Qe!==null?(Ut=Math.max(Ut,0),Ft=Math.min(Ft,Qe.count)):et!=null&&(Ut=Math.max(Ut,0),Ft=Math.min(Ft,et.count));const kt=Ft-Ut;if(kt<0||kt===1/0)return;vt.setup(V,q,Ke,$,Qe);let En,Tt=Ee;if(Qe!==null&&(En=Q.get(Qe),Tt=nt,Tt.setIndex(En)),V.isMesh)q.wireframe===!0?(ge.setLineWidth(q.wireframeLinewidth*se()),Tt.setMode(O.LINES)):Tt.setMode(O.TRIANGLES);else if(V.isLine){let it=q.linewidth;it===void 0&&(it=1),ge.setLineWidth(it*se()),V.isLineSegments?Tt.setMode(O.LINES):V.isLineLoop?Tt.setMode(O.LINE_LOOP):Tt.setMode(O.LINE_STRIP)}else V.isPoints?Tt.setMode(O.POINTS):V.isSprite&&Tt.setMode(O.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Tt.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(le.get("WEBGL_multi_draw"))Tt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const it=V._multiDrawStarts,nn=V._multiDrawCounts,yt=V._multiDrawCount,Cn=Qe?Q.get(Qe).bytesPerElement:1,An=De.get(q).currentProgram.getUniforms();for(let Vn=0;Vn<yt;Vn++)An.setValue(O,"_gl_DrawID",Vn),Tt.render(it[Vn]/Cn,nn[Vn])}else if(V.isInstancedMesh)Tt.renderInstances(Ut,kt,V.count);else if($.isInstancedBufferGeometry){const it=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,nn=Math.min($.instanceCount,it);Tt.renderInstances(Ut,kt,nn)}else Tt.render(Ut,kt)};function ct(T,H,$){T.transparent===!0&&T.side===On&&T.forceSinglePass===!1?(T.side=Li,T.needsUpdate=!0,mt(T,H,$),T.side=qo,T.needsUpdate=!0,mt(T,H,$),T.side=On):mt(T,H,$)}this.compile=function(T,H,$=null){$===null&&($=T),h=ve.get($),h.init(H),M.push(h),$.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(h.pushLight(V),V.castShadow&&h.pushShadow(V))}),T!==$&&T.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(h.pushLight(V),V.castShadow&&h.pushShadow(V))}),h.setupLights();const q=new Set;return T.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const Se=V.material;if(Se)if(Array.isArray(Se))for(let Ne=0;Ne<Se.length;Ne++){const Ke=Se[Ne];ct(Ke,$,V),q.add(Ke)}else ct(Se,$,V),q.add(Se)}),M.pop(),h=null,q},this.compileAsync=function(T,H,$=null){const q=this.compile(T,H,$);return new Promise(V=>{function Se(){if(q.forEach(function(Ne){De.get(Ne).currentProgram.isReady()&&q.delete(Ne)}),q.size===0){V(T);return}setTimeout(Se,10)}le.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let Xt=null;function bt(T){Xt&&Xt(T)}function sn(){wn.stop()}function qt(){wn.start()}const wn=new Cm;wn.setAnimationLoop(bt),typeof self<"u"&&wn.setContext(self),this.setAnimationLoop=function(T){Xt=T,Z.setAnimationLoop(T),T===null?wn.stop():wn.start()},Z.addEventListener("sessionstart",sn),Z.addEventListener("sessionend",qt),this.render=function(T,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(H),H=Z.getCamera()),T.isScene===!0&&T.onBeforeRender(g,T,H,C),h=ve.get(T,M.length),h.init(H),M.push(h),Re.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),K.setFromProjectionMatrix(Re),pe=this.localClippingEnabled,te=J.init(this.clippingPlanes,pe),m=Y.get(T,x.length),m.init(),x.push(m),Z.enabled===!0&&Z.isPresenting===!0){const Se=g.xr.getDepthSensingMesh();Se!==null&&zn(Se,H,-1/0,g.sortObjects)}zn(T,H,0,g.sortObjects),m.finish(),g.sortObjects===!0&&m.sort(W,j),ae=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,ae&&_e.addToRenderList(m,T),this.info.render.frame++,te===!0&&J.beginShadows();const $=h.state.shadowsArray;Me.render($,T,H),te===!0&&J.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=m.opaque,V=m.transmissive;if(h.setupLights(),H.isArrayCamera){const Se=H.cameras;if(V.length>0)for(let Ne=0,Ke=Se.length;Ne<Ke;Ne++){const Qe=Se[Ne];Gn(q,V,T,Qe)}ae&&_e.render(T);for(let Ne=0,Ke=Se.length;Ne<Ke;Ne++){const Qe=Se[Ne];gi(m,T,Qe,Qe.viewport)}}else V.length>0&&Gn(q,V,T,H),ae&&_e.render(T),gi(m,T,H);C!==null&&(R.updateMultisampleRenderTarget(C),R.updateRenderTargetMipmap(C)),T.isScene===!0&&T.onAfterRender(g,T,H),vt.resetDefaultState(),y=-1,S=null,M.pop(),M.length>0?(h=M[M.length-1],te===!0&&J.setGlobalState(g.clippingPlanes,h.state.camera)):h=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function zn(T,H,$,q){if(T.visible===!1)return;if(T.layers.test(H.layers)){if(T.isGroup)$=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(H);else if(T.isLight)h.pushLight(T),T.castShadow&&h.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||K.intersectsSprite(T)){q&&Ve.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Re);const Ne=ee.update(T),Ke=T.material;Ke.visible&&m.push(T,Ne,Ke,$,Ve.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||K.intersectsObject(T))){const Ne=ee.update(T),Ke=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ve.copy(T.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),Ve.copy(Ne.boundingSphere.center)),Ve.applyMatrix4(T.matrixWorld).applyMatrix4(Re)),Array.isArray(Ke)){const Qe=Ne.groups;for(let ut=0,dt=Qe.length;ut<dt;ut++){const et=Qe[ut],Ut=Ke[et.materialIndex];Ut&&Ut.visible&&m.push(T,Ne,Ut,$,Ve.z,et)}}else Ke.visible&&m.push(T,Ne,Ke,$,Ve.z,null)}}const Se=T.children;for(let Ne=0,Ke=Se.length;Ne<Ke;Ne++)zn(Se[Ne],H,$,q)}function gi(T,H,$,q){const V=T.opaque,Se=T.transmissive,Ne=T.transparent;h.setupLightsView($),te===!0&&J.setGlobalState(g.clippingPlanes,$),q&&ge.viewport(b.copy(q)),V.length>0&&lt(V,H,$),Se.length>0&&lt(Se,H,$),Ne.length>0&&lt(Ne,H,$),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function Gn(T,H,$,q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[q.id]===void 0&&(h.state.transmissionRenderTarget[q.id]=new Eo(1,1,{generateMipmaps:!0,type:le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float")?Da:zs,minFilter:Vo,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Zt.workingColorSpace}));const Se=h.state.transmissionRenderTarget[q.id],Ne=q.viewport||b;Se.setSize(Ne.z,Ne.w);const Ke=g.getRenderTarget();g.setRenderTarget(Se),g.getClearColor(N),B=g.getClearAlpha(),B<1&&g.setClearColor(16777215,.5),g.clear(),ae&&_e.render($);const Qe=g.toneMapping;g.toneMapping=Js;const ut=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),h.setupLightsView(q),te===!0&&J.setGlobalState(g.clippingPlanes,q),lt(T,$,q),R.updateMultisampleRenderTarget(Se),R.updateRenderTargetMipmap(Se),le.has("WEBGL_multisampled_render_to_texture")===!1){let dt=!1;for(let et=0,Ut=H.length;et<Ut;et++){const Ft=H[et],kt=Ft.object,En=Ft.geometry,Tt=Ft.material,it=Ft.group;if(Tt.side===On&&kt.layers.test(q.layers)){const nn=Tt.side;Tt.side=Li,Tt.needsUpdate=!0,Bt(kt,$,q,En,Tt,it),Tt.side=nn,Tt.needsUpdate=!0,dt=!0}}dt===!0&&(R.updateMultisampleRenderTarget(Se),R.updateRenderTargetMipmap(Se))}g.setRenderTarget(Ke),g.setClearColor(N,B),ut!==void 0&&(q.viewport=ut),g.toneMapping=Qe}function lt(T,H,$){const q=H.isScene===!0?H.overrideMaterial:null;for(let V=0,Se=T.length;V<Se;V++){const Ne=T[V],Ke=Ne.object,Qe=Ne.geometry,ut=q===null?Ne.material:q,dt=Ne.group;Ke.layers.test($.layers)&&Bt(Ke,H,$,Qe,ut,dt)}}function Bt(T,H,$,q,V,Se){T.onBeforeRender(g,H,$,q,V,Se),T.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),V.onBeforeRender(g,H,$,q,T,Se),V.transparent===!0&&V.side===On&&V.forceSinglePass===!1?(V.side=Li,V.needsUpdate=!0,g.renderBufferDirect($,H,q,V,T,Se),V.side=qo,V.needsUpdate=!0,g.renderBufferDirect($,H,q,V,T,Se),V.side=On):g.renderBufferDirect($,H,q,V,T,Se),T.onAfterRender(g,H,$,q,V,Se)}function mt(T,H,$){H.isScene!==!0&&(H=at);const q=De.get(T),V=h.state.lights,Se=h.state.shadowsArray,Ne=V.state.version,Ke=We.getParameters(T,V.state,Se,H,$),Qe=We.getProgramCacheKey(Ke);let ut=q.programs;q.environment=T.isMeshStandardMaterial?H.environment:null,q.fog=H.fog,q.envMap=(T.isMeshStandardMaterial?X:E).get(T.envMap||q.environment),q.envMapRotation=q.environment!==null&&T.envMap===null?H.environmentRotation:T.envMapRotation,ut===void 0&&(T.addEventListener("dispose",Be),ut=new Map,q.programs=ut);let dt=ut.get(Qe);if(dt!==void 0){if(q.currentProgram===dt&&q.lightsStateVersion===Ne)return tn(T,Ke),dt}else Ke.uniforms=We.getUniforms(T),T.onBeforeCompile(Ke,g),dt=We.acquireProgram(Ke,Qe),ut.set(Qe,dt),q.uniforms=Ke.uniforms;const et=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(et.clippingPlanes=J.uniform),tn(T,Ke),q.needsLights=qn(T),q.lightsStateVersion=Ne,q.needsLights&&(et.ambientLightColor.value=V.state.ambient,et.lightProbe.value=V.state.probe,et.directionalLights.value=V.state.directional,et.directionalLightShadows.value=V.state.directionalShadow,et.spotLights.value=V.state.spot,et.spotLightShadows.value=V.state.spotShadow,et.rectAreaLights.value=V.state.rectArea,et.ltc_1.value=V.state.rectAreaLTC1,et.ltc_2.value=V.state.rectAreaLTC2,et.pointLights.value=V.state.point,et.pointLightShadows.value=V.state.pointShadow,et.hemisphereLights.value=V.state.hemi,et.directionalShadowMap.value=V.state.directionalShadowMap,et.directionalShadowMatrix.value=V.state.directionalShadowMatrix,et.spotShadowMap.value=V.state.spotShadowMap,et.spotLightMatrix.value=V.state.spotLightMatrix,et.spotLightMap.value=V.state.spotLightMap,et.pointShadowMap.value=V.state.pointShadowMap,et.pointShadowMatrix.value=V.state.pointShadowMatrix),q.currentProgram=dt,q.uniformsList=null,dt}function gt(T){if(T.uniformsList===null){const H=T.currentProgram.getUniforms();T.uniformsList=Bl.seqWithValue(H.seq,T.uniforms)}return T.uniformsList}function tn(T,H){const $=De.get(T);$.outputColorSpace=H.outputColorSpace,$.batching=H.batching,$.batchingColor=H.batchingColor,$.instancing=H.instancing,$.instancingColor=H.instancingColor,$.instancingMorph=H.instancingMorph,$.skinning=H.skinning,$.morphTargets=H.morphTargets,$.morphNormals=H.morphNormals,$.morphColors=H.morphColors,$.morphTargetsCount=H.morphTargetsCount,$.numClippingPlanes=H.numClippingPlanes,$.numIntersection=H.numClipIntersection,$.vertexAlphas=H.vertexAlphas,$.vertexTangents=H.vertexTangents,$.toneMapping=H.toneMapping}function Wt(T,H,$,q,V){H.isScene!==!0&&(H=at),R.resetTextureUnits();const Se=H.fog,Ne=q.isMeshStandardMaterial?H.environment:null,Ke=C===null?g.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:yo,Qe=(q.isMeshStandardMaterial?X:E).get(q.envMap||Ne),ut=q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,dt=!!$.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),et=!!$.morphAttributes.position,Ut=!!$.morphAttributes.normal,Ft=!!$.morphAttributes.color;let kt=Js;q.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(kt=g.toneMapping);const En=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Tt=En!==void 0?En.length:0,it=De.get(q),nn=h.state.lights;if(te===!0&&(pe===!0||T!==S)){const Ln=T===S&&q.id===y;J.setState(q,T,Ln)}let yt=!1;q.version===it.__version?(it.needsLights&&it.lightsStateVersion!==nn.state.version||it.outputColorSpace!==Ke||V.isBatchedMesh&&it.batching===!1||!V.isBatchedMesh&&it.batching===!0||V.isBatchedMesh&&it.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&it.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&it.instancing===!1||!V.isInstancedMesh&&it.instancing===!0||V.isSkinnedMesh&&it.skinning===!1||!V.isSkinnedMesh&&it.skinning===!0||V.isInstancedMesh&&it.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&it.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&it.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&it.instancingMorph===!1&&V.morphTexture!==null||it.envMap!==Qe||q.fog===!0&&it.fog!==Se||it.numClippingPlanes!==void 0&&(it.numClippingPlanes!==J.numPlanes||it.numIntersection!==J.numIntersection)||it.vertexAlphas!==ut||it.vertexTangents!==dt||it.morphTargets!==et||it.morphNormals!==Ut||it.morphColors!==Ft||it.toneMapping!==kt||it.morphTargetsCount!==Tt)&&(yt=!0):(yt=!0,it.__version=q.version);let Cn=it.currentProgram;yt===!0&&(Cn=mt(q,H,V));let An=!1,Vn=!1,Rn=!1;const Yt=Cn.getUniforms(),vn=it.uniforms;if(ge.useProgram(Cn.program)&&(An=!0,Vn=!0,Rn=!0),q.id!==y&&(y=q.id,Vn=!0),An||S!==T){ge.buffers.depth.getReversed()?(ue.copy(T.projectionMatrix),yv(ue),Ev(ue),Yt.setValue(O,"projectionMatrix",ue)):Yt.setValue(O,"projectionMatrix",T.projectionMatrix),Yt.setValue(O,"viewMatrix",T.matrixWorldInverse);const _n=Yt.map.cameraPosition;_n!==void 0&&_n.setValue(O,He.setFromMatrixPosition(T.matrixWorld)),Ie.logarithmicDepthBuffer&&Yt.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Yt.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),S!==T&&(S=T,Vn=!0,Rn=!0)}if(V.isSkinnedMesh){Yt.setOptional(O,V,"bindMatrix"),Yt.setOptional(O,V,"bindMatrixInverse");const Ln=V.skeleton;Ln&&(Ln.boneTexture===null&&Ln.computeBoneTexture(),Yt.setValue(O,"boneTexture",Ln.boneTexture,R))}V.isBatchedMesh&&(Yt.setOptional(O,V,"batchingTexture"),Yt.setValue(O,"batchingTexture",V._matricesTexture,R),Yt.setOptional(O,V,"batchingIdTexture"),Yt.setValue(O,"batchingIdTexture",V._indirectTexture,R),Yt.setOptional(O,V,"batchingColorTexture"),V._colorsTexture!==null&&Yt.setValue(O,"batchingColorTexture",V._colorsTexture,R));const Xi=$.morphAttributes;if((Xi.position!==void 0||Xi.normal!==void 0||Xi.color!==void 0)&&Ge.update(V,$,Cn),(Vn||it.receiveShadow!==V.receiveShadow)&&(it.receiveShadow=V.receiveShadow,Yt.setValue(O,"receiveShadow",V.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(vn.envMap.value=Qe,vn.flipEnvMap.value=Qe.isCubeTexture&&Qe.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&H.environment!==null&&(vn.envMapIntensity.value=H.environmentIntensity),Vn&&(Yt.setValue(O,"toneMappingExposure",g.toneMappingExposure),it.needsLights&&$t(vn,Rn),Se&&q.fog===!0&&Oe.refreshFogUniforms(vn,Se),Oe.refreshMaterialUniforms(vn,q,z,G,h.state.transmissionRenderTarget[T.id]),Bl.upload(O,gt(it),vn,R)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Bl.upload(O,gt(it),vn,R),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Yt.setValue(O,"center",V.center),Yt.setValue(O,"modelViewMatrix",V.modelViewMatrix),Yt.setValue(O,"normalMatrix",V.normalMatrix),Yt.setValue(O,"modelMatrix",V.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const Ln=q.uniformsGroups;for(let _n=0,Pn=Ln.length;_n<Pn;_n++){const li=Ln[_n];L.update(li,Cn),L.bind(li,Cn)}}return Cn}function $t(T,H){T.ambientLightColor.needsUpdate=H,T.lightProbe.needsUpdate=H,T.directionalLights.needsUpdate=H,T.directionalLightShadows.needsUpdate=H,T.pointLights.needsUpdate=H,T.pointLightShadows.needsUpdate=H,T.spotLights.needsUpdate=H,T.spotLightShadows.needsUpdate=H,T.rectAreaLights.needsUpdate=H,T.hemisphereLights.needsUpdate=H}function qn(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(T,H,$){De.get(T.texture).__webglTexture=H,De.get(T.depthTexture).__webglTexture=$;const q=De.get(T);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=$===void 0,q.__autoAllocateDepthBuffer||le.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,H){const $=De.get(T);$.__webglFramebuffer=H,$.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(T,H=0,$=0){C=T,w=H,A=$;let q=!0,V=null,Se=!1,Ne=!1;if(T){const Qe=De.get(T);if(Qe.__useDefaultFramebuffer!==void 0)ge.bindFramebuffer(O.FRAMEBUFFER,null),q=!1;else if(Qe.__webglFramebuffer===void 0)R.setupRenderTarget(T);else if(Qe.__hasExternalTextures)R.rebindTextures(T,De.get(T.texture).__webglTexture,De.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const et=T.depthTexture;if(Qe.__boundDepthTexture!==et){if(et!==null&&De.has(et)&&(T.width!==et.image.width||T.height!==et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(T)}}const ut=T.texture;(ut.isData3DTexture||ut.isDataArrayTexture||ut.isCompressedArrayTexture)&&(Ne=!0);const dt=De.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(dt[H])?V=dt[H][$]:V=dt[H],Se=!0):T.samples>0&&R.useMultisampledRTT(T)===!1?V=De.get(T).__webglMultisampledFramebuffer:Array.isArray(dt)?V=dt[$]:V=dt,b.copy(T.viewport),D.copy(T.scissor),I=T.scissorTest}else b.copy(oe).multiplyScalar(z).floor(),D.copy(be).multiplyScalar(z).floor(),I=ze;if(ge.bindFramebuffer(O.FRAMEBUFFER,V)&&q&&ge.drawBuffers(T,V),ge.viewport(b),ge.scissor(D),ge.setScissorTest(I),Se){const Qe=De.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+H,Qe.__webglTexture,$)}else if(Ne){const Qe=De.get(T.texture),ut=H||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Qe.__webglTexture,$||0,ut)}y=-1},this.readRenderTargetPixels=function(T,H,$,q,V,Se,Ne){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ke=De.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ke=Ke[Ne]),Ke){ge.bindFramebuffer(O.FRAMEBUFFER,Ke);try{const Qe=T.texture,ut=Qe.format,dt=Qe.type;if(!Ie.textureFormatReadable(ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ie.textureTypeReadable(dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=T.width-q&&$>=0&&$<=T.height-V&&O.readPixels(H,$,q,V,st.convert(ut),st.convert(dt),Se)}finally{const Qe=C!==null?De.get(C).__webglFramebuffer:null;ge.bindFramebuffer(O.FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(T,H,$,q,V,Se,Ne){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ke=De.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ke=Ke[Ne]),Ke){const Qe=T.texture,ut=Qe.format,dt=Qe.type;if(!Ie.textureFormatReadable(ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ie.textureTypeReadable(dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=T.width-q&&$>=0&&$<=T.height-V){ge.bindFramebuffer(O.FRAMEBUFFER,Ke);const et=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,et),O.bufferData(O.PIXEL_PACK_BUFFER,Se.byteLength,O.STREAM_READ),O.readPixels(H,$,q,V,st.convert(ut),st.convert(dt),0);const Ut=C!==null?De.get(C).__webglFramebuffer:null;ge.bindFramebuffer(O.FRAMEBUFFER,Ut);const Ft=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Sv(O,Ft,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,et),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Se),O.deleteBuffer(et),O.deleteSync(Ft),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,H=null,$=0){T.isTexture!==!0&&(fc("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,T=arguments[1]);const q=Math.pow(2,-$),V=Math.floor(T.image.width*q),Se=Math.floor(T.image.height*q),Ne=H!==null?H.x:0,Ke=H!==null?H.y:0;R.setTexture2D(T,0),O.copyTexSubImage2D(O.TEXTURE_2D,$,0,0,Ne,Ke,V,Se),ge.unbindTexture()},this.copyTextureToTexture=function(T,H,$=null,q=null,V=0){T.isTexture!==!0&&(fc("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,T=arguments[1],H=arguments[2],V=arguments[3]||0,$=null);let Se,Ne,Ke,Qe,ut,dt,et,Ut,Ft;const kt=T.isCompressedTexture?T.mipmaps[V]:T.image;$!==null?(Se=$.max.x-$.min.x,Ne=$.max.y-$.min.y,Ke=$.isBox3?$.max.z-$.min.z:1,Qe=$.min.x,ut=$.min.y,dt=$.isBox3?$.min.z:0):(Se=kt.width,Ne=kt.height,Ke=kt.depth||1,Qe=0,ut=0,dt=0),q!==null?(et=q.x,Ut=q.y,Ft=q.z):(et=0,Ut=0,Ft=0);const En=st.convert(H.format),Tt=st.convert(H.type);let it;H.isData3DTexture?(R.setTexture3D(H,0),it=O.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(R.setTexture2DArray(H,0),it=O.TEXTURE_2D_ARRAY):(R.setTexture2D(H,0),it=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,H.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,H.unpackAlignment);const nn=O.getParameter(O.UNPACK_ROW_LENGTH),yt=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Cn=O.getParameter(O.UNPACK_SKIP_PIXELS),An=O.getParameter(O.UNPACK_SKIP_ROWS),Vn=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,kt.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,kt.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Qe),O.pixelStorei(O.UNPACK_SKIP_ROWS,ut),O.pixelStorei(O.UNPACK_SKIP_IMAGES,dt);const Rn=T.isDataArrayTexture||T.isData3DTexture,Yt=H.isDataArrayTexture||H.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){const vn=De.get(T),Xi=De.get(H),Ln=De.get(vn.__renderTarget),_n=De.get(Xi.__renderTarget);ge.bindFramebuffer(O.READ_FRAMEBUFFER,Ln.__webglFramebuffer),ge.bindFramebuffer(O.DRAW_FRAMEBUFFER,_n.__webglFramebuffer);for(let Pn=0;Pn<Ke;Pn++)Rn&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,De.get(T).__webglTexture,V,dt+Pn),T.isDepthTexture?(Yt&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,De.get(H).__webglTexture,V,Ft+Pn),O.blitFramebuffer(Qe,ut,Se,Ne,et,Ut,Se,Ne,O.DEPTH_BUFFER_BIT,O.NEAREST)):Yt?O.copyTexSubImage3D(it,V,et,Ut,Ft+Pn,Qe,ut,Se,Ne):O.copyTexSubImage2D(it,V,et,Ut,Ft+Pn,Qe,ut,Se,Ne);ge.bindFramebuffer(O.READ_FRAMEBUFFER,null),ge.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Yt?T.isDataTexture||T.isData3DTexture?O.texSubImage3D(it,V,et,Ut,Ft,Se,Ne,Ke,En,Tt,kt.data):H.isCompressedArrayTexture?O.compressedTexSubImage3D(it,V,et,Ut,Ft,Se,Ne,Ke,En,kt.data):O.texSubImage3D(it,V,et,Ut,Ft,Se,Ne,Ke,En,Tt,kt):T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,V,et,Ut,Se,Ne,En,Tt,kt.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,V,et,Ut,kt.width,kt.height,En,kt.data):O.texSubImage2D(O.TEXTURE_2D,V,et,Ut,Se,Ne,En,Tt,kt);O.pixelStorei(O.UNPACK_ROW_LENGTH,nn),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,yt),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Cn),O.pixelStorei(O.UNPACK_SKIP_ROWS,An),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Vn),V===0&&H.generateMipmaps&&O.generateMipmap(it),ge.unbindTexture()},this.copyTextureToTexture3D=function(T,H,$=null,q=null,V=0){return T.isTexture!==!0&&(fc("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,q=arguments[1]||null,T=arguments[2],H=arguments[3],V=arguments[4]||0),fc('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,H,$,q,V)},this.initRenderTarget=function(T){De.get(T).__webglFramebuffer===void 0&&R.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?R.setTextureCube(T,0):T.isData3DTexture?R.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?R.setTexture2DArray(T,0):R.setTexture2D(T,0),ge.unbindTexture()},this.resetState=function(){w=0,A=0,C=null,ge.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xo}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Zt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Zt._getUnpackColorSpace()}}class Vd{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ce(e),this.density=t}clone(){return new Vd(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Nm extends Kn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qs,this.environmentIntensity=1,this.environmentRotation=new Qs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class U1{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=gd,this.updateRanges=[],this.version=0,this.uuid=Mo()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,o=this.stride;s<o;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mo()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mo()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ui=new U;class ql{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Ui.fromBufferAttribute(this,t),Ui.applyMatrix4(e),this.setXYZ(t,Ui.x,Ui.y,Ui.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ui.fromBufferAttribute(this,t),Ui.applyNormalMatrix(e),this.setXYZ(t,Ui.x,Ui.y,Ui.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ui.fromBufferAttribute(this,t),Ui.transformDirection(e),this.setXYZ(t,Ui.x,Ui.y,Ui.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=js(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=pn(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=pn(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=pn(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=pn(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=pn(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=js(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=js(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=js(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=js(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=pn(t,this.array),i=pn(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=pn(t,this.array),i=pn(i,this.array),s=pn(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=pn(t,this.array),i=pn(i,this.array),s=pn(s,this.array),o=pn(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=o,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return new Ri(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ql(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Mr extends Fa{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new ce(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let sr;const Zr=new U,or=new U,ar=new U,rr=new xe,jr=new xe,Dm=new jt,tl=new U,Jr=new U,nl=new U,rf=new xe,Xh=new xe,cf=new xe;class Qr extends Kn{constructor(e=new Mr){if(super(),this.isSprite=!0,this.type="Sprite",sr===void 0){sr=new kn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new U1(t,5);sr.setIndex([0,1,2,0,2,3]),sr.setAttribute("position",new ql(i,3,0,!1)),sr.setAttribute("uv",new ql(i,2,3,!1))}this.geometry=sr,this.material=e,this.center=new xe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),or.setFromMatrixScale(this.matrixWorld),Dm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ar.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&or.multiplyScalar(-ar.z);const i=this.material.rotation;let s,o;i!==0&&(o=Math.cos(i),s=Math.sin(i));const a=this.center;il(tl.set(-.5,-.5,0),ar,a,or,s,o),il(Jr.set(.5,-.5,0),ar,a,or,s,o),il(nl.set(.5,.5,0),ar,a,or,s,o),rf.set(0,0),Xh.set(1,0),cf.set(1,1);let r=e.ray.intersectTriangle(tl,Jr,nl,!1,Zr);if(r===null&&(il(Jr.set(-.5,.5,0),ar,a,or,s,o),Xh.set(0,1),r=e.ray.intersectTriangle(tl,nl,Jr,!1,Zr),r===null))return;const c=e.ray.origin.distanceTo(Zr);c<e.near||c>e.far||t.push({distance:c,point:Zr.clone(),uv:fs.getInterpolation(Zr,tl,Jr,nl,rf,Xh,cf,new xe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function il(n,e,t,i,s,o){rr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(jr.x=o*rr.x-s*rr.y,jr.y=s*rr.x+o*rr.y):jr.copy(rr),n.copy(e),n.x+=jr.x,n.y+=jr.y,n.applyMatrix4(Dm)}class Hl extends Pi{constructor(e=null,t=1,i=1,s,o,a,r,c,l=Bi,u=Bi,p,f){super(null,a,r,c,l,u,s,o,p,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class lf extends Ri{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const cr=new jt,hf=new jt,sl=[],uf=new Ua,F1=new jt,ec=new k,tc=new Fr;class Qt extends k{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new lf(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,F1)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ua),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,cr),uf.copy(e.boundingBox).applyMatrix4(cr),this.boundingBox.union(uf)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,cr),tc.copy(e.boundingSphere).applyMatrix4(cr),this.boundingSphere.union(tc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,o=i.length+1,a=e*o+1;for(let r=0;r<i.length;r++)i[r]=s[a+r]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(ec.geometry=this.geometry,ec.material=this.material,ec.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tc.copy(this.boundingSphere),tc.applyMatrix4(i),e.ray.intersectsSphere(tc)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,cr),hf.multiplyMatrices(i,cr),ec.matrixWorld=hf,ec.raycast(e,sl);for(let a=0,r=sl.length;a<r;a++){const c=sl[a];c.instanceId=o,c.object=this,t.push(c)}sl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new lf(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Hl(new Float32Array(s*this.count),s,this.count,Od,Os));const o=this.morphTexture.source.data.data;let a=0;for(let l=0;l<i.length;l++)a+=i[l];const r=this.geometry.morphTargetsRelative?1:1-a,c=s*e;o[c]=r,o.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class gc extends Fa{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const $l=new U,Zl=new U,df=new jt,nc=new Mm,ol=new Fr,Yh=new U,pf=new U;class kl extends Kn{constructor(e=new kn,t=new gc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,o=t.count;s<o;s++)$l.fromBufferAttribute(t,s-1),Zl.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=$l.distanceTo(Zl);e.setAttribute("lineDistance",new Jt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,o=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ol.copy(i.boundingSphere),ol.applyMatrix4(s),ol.radius+=o,e.ray.intersectsSphere(ol)===!1)return;df.copy(s).invert(),nc.copy(e.ray).applyMatrix4(df);const r=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=r*r,l=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){const d=Math.max(0,a.start),v=Math.min(u.count,a.start+a.count);for(let _=d,m=v-1;_<m;_+=l){const h=u.getX(_),x=u.getX(_+1),M=al(this,e,nc,c,h,x);M&&t.push(M)}if(this.isLineLoop){const _=u.getX(v-1),m=u.getX(d),h=al(this,e,nc,c,_,m);h&&t.push(h)}}else{const d=Math.max(0,a.start),v=Math.min(f.count,a.start+a.count);for(let _=d,m=v-1;_<m;_+=l){const h=al(this,e,nc,c,_,_+1);h&&t.push(h)}if(this.isLineLoop){const _=al(this,e,nc,c,v-1,d);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){const r=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}}function al(n,e,t,i,s,o){const a=n.geometry.attributes.position;if($l.fromBufferAttribute(a,s),Zl.fromBufferAttribute(a,o),t.distanceSqToSegment($l,Zl,Yh,pf)>i)return;Yh.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Yh);if(!(c<e.near||c>e.far))return{distance:c,point:pf.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}const ff=new U,mf=new U;class z1 extends kl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,o=t.count;s<o;s+=2)ff.fromBufferAttribute(t,s),mf.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+ff.distanceTo(mf);e.setAttribute("lineDistance",new Jt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class B1 extends Pi{constructor(e,t,i,s,o,a,r,c,l){super(e,t,i,s,o,a,r,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class eo{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),o=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),o+=i.distanceTo(s),t.push(o),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const i=this.getLengths();let s=0;const o=i.length;let a;t?a=t:a=e*i[o-1];let r=0,c=o-1,l;for(;r<=c;)if(s=Math.floor(r+(c-r)/2),l=i[s]-a,l<0)r=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(o-1);const u=i[s],f=i[s+1]-u,d=(a-u)/f;return(s+d)/(o-1)}getTangent(e,t){let s=e-1e-4,o=e+1e-4;s<0&&(s=0),o>1&&(o=1);const a=this.getPoint(s),r=this.getPoint(o),c=t||(a.isVector2?new xe:new U);return c.copy(r).sub(a).normalize(),c}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){const i=new U,s=[],o=[],a=[],r=new U,c=new jt;for(let d=0;d<=e;d++){const v=d/e;s[d]=this.getTangentAt(v,new U)}o[0]=new U,a[0]=new U;let l=Number.MAX_VALUE;const u=Math.abs(s[0].x),p=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),p<=l&&(l=p,i.set(0,1,0)),f<=l&&i.set(0,0,1),r.crossVectors(s[0],i).normalize(),o[0].crossVectors(s[0],r),a[0].crossVectors(s[0],o[0]);for(let d=1;d<=e;d++){if(o[d]=o[d-1].clone(),a[d]=a[d-1].clone(),r.crossVectors(s[d-1],s[d]),r.length()>Number.EPSILON){r.normalize();const v=Math.acos(ci(s[d-1].dot(s[d]),-1,1));o[d].applyMatrix4(c.makeRotationAxis(r,v))}a[d].crossVectors(s[d],o[d])}if(t===!0){let d=Math.acos(ci(o[0].dot(o[e]),-1,1));d/=e,s[0].dot(r.crossVectors(o[0],o[e]))>0&&(d=-d);for(let v=1;v<=e;v++)o[v].applyMatrix4(c.makeRotationAxis(s[v],d*v)),a[v].crossVectors(s[v],o[v])}return{tangents:s,normals:o,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Wd extends eo{constructor(e=0,t=0,i=1,s=1,o=0,a=Math.PI*2,r=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=a,this.aClockwise=r,this.aRotation=c}getPoint(e,t=new xe){const i=t,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const a=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(a?o=0:o=s),this.aClockwise===!0&&!a&&(o===s?o=-s:o=o-s);const r=this.aStartAngle+e*o;let c=this.aX+this.xRadius*Math.cos(r),l=this.aY+this.yRadius*Math.sin(r);if(this.aRotation!==0){const u=Math.cos(this.aRotation),p=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*p+this.aX,l=f*p+d*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class H1 extends Wd{constructor(e,t,i,s,o,a){super(e,t,i,i,s,o,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Xd(){let n=0,e=0,t=0,i=0;function s(o,a,r,c){n=o,e=r,t=-3*o+3*a-2*r-c,i=2*o-2*a+r+c}return{initCatmullRom:function(o,a,r,c,l){s(a,r,l*(r-o),l*(c-a))},initNonuniformCatmullRom:function(o,a,r,c,l,u,p){let f=(a-o)/l-(r-o)/(l+u)+(r-a)/u,d=(r-a)/u-(c-a)/(u+p)+(c-r)/p;f*=u,d*=u,s(a,r,f,d)},calc:function(o){const a=o*o,r=a*o;return n+e*o+t*a+i*r}}}const rl=new U,Kh=new Xd,qh=new Xd,$h=new Xd;class k1 extends eo{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new U){const i=t,s=this.points,o=s.length,a=(o-(this.closed?0:1))*e;let r=Math.floor(a),c=a-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/o)+1)*o:c===0&&r===o-1&&(r=o-2,c=1);let l,u;this.closed||r>0?l=s[(r-1)%o]:(rl.subVectors(s[0],s[1]).add(s[0]),l=rl);const p=s[r%o],f=s[(r+1)%o];if(this.closed||r+2<o?u=s[(r+2)%o]:(rl.subVectors(s[o-1],s[o-2]).add(s[o-1]),u=rl),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let v=Math.pow(l.distanceToSquared(p),d),_=Math.pow(p.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);_<1e-4&&(_=1),v<1e-4&&(v=_),m<1e-4&&(m=_),Kh.initNonuniformCatmullRom(l.x,p.x,f.x,u.x,v,_,m),qh.initNonuniformCatmullRom(l.y,p.y,f.y,u.y,v,_,m),$h.initNonuniformCatmullRom(l.z,p.z,f.z,u.z,v,_,m)}else this.curveType==="catmullrom"&&(Kh.initCatmullRom(l.x,p.x,f.x,u.x,this.tension),qh.initCatmullRom(l.y,p.y,f.y,u.y,this.tension),$h.initCatmullRom(l.z,p.z,f.z,u.z,this.tension));return i.set(Kh.calc(c),qh.calc(c),$h.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function gf(n,e,t,i,s){const o=(i-e)*.5,a=(s-t)*.5,r=n*n,c=n*r;return(2*t-2*i+o+a)*c+(-3*t+3*i-2*o-a)*r+o*n+t}function G1(n,e){const t=1-n;return t*t*e}function V1(n,e){return 2*(1-n)*n*e}function W1(n,e){return n*n*e}function xc(n,e,t,i){return G1(n,e)+V1(n,t)+W1(n,i)}function X1(n,e){const t=1-n;return t*t*t*e}function Y1(n,e){const t=1-n;return 3*t*t*n*e}function K1(n,e){return 3*(1-n)*n*n*e}function q1(n,e){return n*n*n*e}function Mc(n,e,t,i,s){return X1(n,e)+Y1(n,t)+K1(n,i)+q1(n,s)}class Om extends eo{constructor(e=new xe,t=new xe,i=new xe,s=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new xe){const i=t,s=this.v0,o=this.v1,a=this.v2,r=this.v3;return i.set(Mc(e,s.x,o.x,a.x,r.x),Mc(e,s.y,o.y,a.y,r.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class $1 extends eo{constructor(e=new U,t=new U,i=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new U){const i=t,s=this.v0,o=this.v1,a=this.v2,r=this.v3;return i.set(Mc(e,s.x,o.x,a.x,r.x),Mc(e,s.y,o.y,a.y,r.y),Mc(e,s.z,o.z,a.z,r.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Um extends eo{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Z1 extends eo{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Fm extends eo{constructor(e=new xe,t=new xe,i=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new xe){const i=t,s=this.v0,o=this.v1,a=this.v2;return i.set(xc(e,s.x,o.x,a.x),xc(e,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class j1 extends eo{constructor(e=new U,t=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new U){const i=t,s=this.v0,o=this.v1,a=this.v2;return i.set(xc(e,s.x,o.x,a.x),xc(e,s.y,o.y,a.y),xc(e,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class zm extends eo{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){const i=t,s=this.points,o=(s.length-1)*e,a=Math.floor(o),r=o-a,c=s[a===0?a:a-1],l=s[a],u=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return i.set(gf(r,c.x,l.x,u.x,p.x),gf(r,c.y,l.y,u.y,p.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new xe().fromArray(s))}return this}}var Md=Object.freeze({__proto__:null,ArcCurve:H1,CatmullRomCurve3:k1,CubicBezierCurve:Om,CubicBezierCurve3:$1,EllipseCurve:Wd,LineCurve:Um,LineCurve3:Z1,QuadraticBezierCurve:Fm,QuadraticBezierCurve3:j1,SplineCurve:zm});class J1 extends eo{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Md[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=i){const a=s[o]-i,r=this.curves[o],c=r.getLength(),l=c===0?0:1-a/c;return r.getPointAt(l,t)}o++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let s=0,o=this.curves;s<o.length;s++){const a=o[s],r=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(r);for(let l=0;l<c.length;l++){const u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(new Md[s.type]().fromJSON(s))}return this}}class vf extends J1{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Um(this.currentPoint.clone(),new xe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){const o=new Fm(this.currentPoint.clone(),new xe(e,t),new xe(i,s));return this.curves.push(o),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,o,a){const r=new Om(this.currentPoint.clone(),new xe(e,t),new xe(i,s),new xe(o,a));return this.curves.push(r),this.currentPoint.set(o,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new zm(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,o,a){const r=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+r,t+c,i,s,o,a),this}absarc(e,t,i,s,o,a){return this.absellipse(e,t,i,i,s,o,a),this}ellipse(e,t,i,s,o,a,r,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,s,o,a,r,c),this}absellipse(e,t,i,s,o,a,r,c){const l=new Wd(e,t,i,s,o,a,r,c);if(this.curves.length>0){const p=l.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Yd extends kn{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const o=[],a=[],r=[],c=[],l=new U,u=new xe;a.push(0,0,0),r.push(0,0,1),c.push(.5,.5);for(let p=0,f=3;p<=t;p++,f+=3){const d=i+p/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),r.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,c.push(u.x,u.y)}for(let p=1;p<=t;p++)o.push(p,p+1,0);this.setIndex(o),this.setAttribute("position",new Jt(a,3)),this.setAttribute("normal",new Jt(r,3)),this.setAttribute("uv",new Jt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yd(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Kt extends kn{constructor(e=1,t=1,i=1,s=32,o=1,a=!1,r=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:o,openEnded:a,thetaStart:r,thetaLength:c};const l=this;s=Math.floor(s),o=Math.floor(o);const u=[],p=[],f=[],d=[];let v=0;const _=[],m=i/2;let h=0;x(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Jt(p,3)),this.setAttribute("normal",new Jt(f,3)),this.setAttribute("uv",new Jt(d,2));function x(){const g=new U,P=new U;let w=0;const A=(t-e)/i;for(let C=0;C<=o;C++){const y=[],S=C/o,b=S*(t-e)+e;for(let D=0;D<=s;D++){const I=D/s,N=I*c+r,B=Math.sin(N),F=Math.cos(N);P.x=b*B,P.y=-S*i+m,P.z=b*F,p.push(P.x,P.y,P.z),g.set(B,A,F).normalize(),f.push(g.x,g.y,g.z),d.push(I,1-S),y.push(v++)}_.push(y)}for(let C=0;C<s;C++)for(let y=0;y<o;y++){const S=_[y][C],b=_[y+1][C],D=_[y+1][C+1],I=_[y][C+1];(e>0||y!==0)&&(u.push(S,b,I),w+=3),(t>0||y!==o-1)&&(u.push(b,D,I),w+=3)}l.addGroup(h,w,0),h+=w}function M(g){const P=v,w=new xe,A=new U;let C=0;const y=g===!0?e:t,S=g===!0?1:-1;for(let D=1;D<=s;D++)p.push(0,m*S,0),f.push(0,S,0),d.push(.5,.5),v++;const b=v;for(let D=0;D<=s;D++){const N=D/s*c+r,B=Math.cos(N),F=Math.sin(N);A.x=y*F,A.y=m*S,A.z=y*B,p.push(A.x,A.y,A.z),f.push(0,S,0),w.x=B*.5+.5,w.y=F*.5*S+.5,d.push(w.x,w.y),v++}for(let D=0;D<s;D++){const I=P+D,N=b+D;g===!0?u.push(N,N+1,I):u.push(N+1,N,I),C+=3}l.addGroup(h,C,g===!0?1:2),h+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class zi extends Kt{constructor(e=1,t=1,i=32,s=1,o=!1,a=0,r=Math.PI*2){super(0,e,t,i,s,o,a,r),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:r}}static fromJSON(e){return new zi(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Cc extends kn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const o=[],a=[];r(s),l(i),u(),this.setAttribute("position",new Jt(o,3)),this.setAttribute("normal",new Jt(o.slice(),3)),this.setAttribute("uv",new Jt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function r(x){const M=new U,g=new U,P=new U;for(let w=0;w<t.length;w+=3)d(t[w+0],M),d(t[w+1],g),d(t[w+2],P),c(M,g,P,x)}function c(x,M,g,P){const w=P+1,A=[];for(let C=0;C<=w;C++){A[C]=[];const y=x.clone().lerp(g,C/w),S=M.clone().lerp(g,C/w),b=w-C;for(let D=0;D<=b;D++)D===0&&C===w?A[C][D]=y:A[C][D]=y.clone().lerp(S,D/b)}for(let C=0;C<w;C++)for(let y=0;y<2*(w-C)-1;y++){const S=Math.floor(y/2);y%2===0?(f(A[C][S+1]),f(A[C+1][S]),f(A[C][S])):(f(A[C][S+1]),f(A[C+1][S+1]),f(A[C+1][S]))}}function l(x){const M=new U;for(let g=0;g<o.length;g+=3)M.x=o[g+0],M.y=o[g+1],M.z=o[g+2],M.normalize().multiplyScalar(x),o[g+0]=M.x,o[g+1]=M.y,o[g+2]=M.z}function u(){const x=new U;for(let M=0;M<o.length;M+=3){x.x=o[M+0],x.y=o[M+1],x.z=o[M+2];const g=m(x)/2/Math.PI+.5,P=h(x)/Math.PI+.5;a.push(g,1-P)}v(),p()}function p(){for(let x=0;x<a.length;x+=6){const M=a[x+0],g=a[x+2],P=a[x+4],w=Math.max(M,g,P),A=Math.min(M,g,P);w>.9&&A<.1&&(M<.2&&(a[x+0]+=1),g<.2&&(a[x+2]+=1),P<.2&&(a[x+4]+=1))}}function f(x){o.push(x.x,x.y,x.z)}function d(x,M){const g=x*3;M.x=e[g+0],M.y=e[g+1],M.z=e[g+2]}function v(){const x=new U,M=new U,g=new U,P=new U,w=new xe,A=new xe,C=new xe;for(let y=0,S=0;y<o.length;y+=9,S+=6){x.set(o[y+0],o[y+1],o[y+2]),M.set(o[y+3],o[y+4],o[y+5]),g.set(o[y+6],o[y+7],o[y+8]),w.set(a[S+0],a[S+1]),A.set(a[S+2],a[S+3]),C.set(a[S+4],a[S+5]),P.copy(x).add(M).add(g).divideScalar(3);const b=m(P);_(w,S+0,x,b),_(A,S+2,M,b),_(C,S+4,g,b)}}function _(x,M,g,P){P<0&&x.x===1&&(a[M]=x.x-1),g.x===0&&g.z===0&&(a[M]=P/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function h(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cc(e.vertices,e.indices,e.radius,e.details)}}class br extends Cc{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=1/i,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new br(e.radius,e.detail)}}class Kd extends vf{constructor(e){super(e),this.uuid=Mo(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(new vf().fromJSON(s))}return this}}const Q1={triangulate:function(n,e,t=2){const i=e&&e.length,s=i?e[0]*t:n.length;let o=Bm(n,0,s,t,!0);const a=[];if(!o||o.next===o.prev)return a;let r,c,l,u,p,f,d;if(i&&(o=sy(n,e,o,t)),n.length>80*t){r=l=n[0],c=u=n[1];for(let v=t;v<s;v+=t)p=n[v],f=n[v+1],p<r&&(r=p),f<c&&(c=f),p>l&&(l=p),f>u&&(u=f);d=Math.max(l-r,u-c),d=d!==0?32767/d:0}return Ec(o,a,t,r,c,d,0),a}};function Bm(n,e,t,i,s){let o,a;if(s===my(n,e,t,i)>0)for(o=e;o<t;o+=i)a=_f(o,n[o],n[o+1],a);else for(o=t-i;o>=e;o-=i)a=_f(o,n[o],n[o+1],a);return a&&oh(a,a.next)&&(Tc(a),a=a.next),a}function Na(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(oh(t,t.next)||Fn(t.prev,t,t.next)===0)){if(Tc(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ec(n,e,t,i,s,o,a){if(!n)return;!a&&o&&ly(n,i,s,o);let r=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,o?ty(n,i,s,o):ey(n)){e.push(c.i/t|0),e.push(n.i/t|0),e.push(l.i/t|0),Tc(n),n=l.next,r=l.next;continue}if(n=l,n===r){a?a===1?(n=ny(Na(n),e,t),Ec(n,e,t,i,s,o,2)):a===2&&iy(n,e,t,i,s,o):Ec(Na(n),e,t,i,s,o,1);break}}}function ey(n){const e=n.prev,t=n,i=n.next;if(Fn(e,t,i)>=0)return!1;const s=e.x,o=t.x,a=i.x,r=e.y,c=t.y,l=i.y,u=s<o?s<a?s:a:o<a?o:a,p=r<c?r<l?r:l:c<l?c:l,f=s>o?s>a?s:a:o>a?o:a,d=r>c?r>l?r:l:c>l?c:l;let v=i.next;for(;v!==e;){if(v.x>=u&&v.x<=f&&v.y>=p&&v.y<=d&&Er(s,r,o,c,a,l,v.x,v.y)&&Fn(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function ty(n,e,t,i){const s=n.prev,o=n,a=n.next;if(Fn(s,o,a)>=0)return!1;const r=s.x,c=o.x,l=a.x,u=s.y,p=o.y,f=a.y,d=r<c?r<l?r:l:c<l?c:l,v=u<p?u<f?u:f:p<f?p:f,_=r>c?r>l?r:l:c>l?c:l,m=u>p?u>f?u:f:p>f?p:f,h=Sd(d,v,e,t,i),x=Sd(_,m,e,t,i);let M=n.prevZ,g=n.nextZ;for(;M&&M.z>=h&&g&&g.z<=x;){if(M.x>=d&&M.x<=_&&M.y>=v&&M.y<=m&&M!==s&&M!==a&&Er(r,u,c,p,l,f,M.x,M.y)&&Fn(M.prev,M,M.next)>=0||(M=M.prevZ,g.x>=d&&g.x<=_&&g.y>=v&&g.y<=m&&g!==s&&g!==a&&Er(r,u,c,p,l,f,g.x,g.y)&&Fn(g.prev,g,g.next)>=0))return!1;g=g.nextZ}for(;M&&M.z>=h;){if(M.x>=d&&M.x<=_&&M.y>=v&&M.y<=m&&M!==s&&M!==a&&Er(r,u,c,p,l,f,M.x,M.y)&&Fn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;g&&g.z<=x;){if(g.x>=d&&g.x<=_&&g.y>=v&&g.y<=m&&g!==s&&g!==a&&Er(r,u,c,p,l,f,g.x,g.y)&&Fn(g.prev,g,g.next)>=0)return!1;g=g.nextZ}return!0}function ny(n,e,t){let i=n;do{const s=i.prev,o=i.next.next;!oh(s,o)&&Hm(s,i,i.next,o)&&Ac(s,o)&&Ac(o,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(o.i/t|0),Tc(i),Tc(i.next),i=n=o),i=i.next}while(i!==n);return Na(i)}function iy(n,e,t,i,s,o){let a=n;do{let r=a.next.next;for(;r!==a.prev;){if(a.i!==r.i&&dy(a,r)){let c=km(a,r);a=Na(a,a.next),c=Na(c,c.next),Ec(a,e,t,i,s,o,0),Ec(c,e,t,i,s,o,0);return}r=r.next}a=a.next}while(a!==n)}function sy(n,e,t,i){const s=[];let o,a,r,c,l;for(o=0,a=e.length;o<a;o++)r=e[o]*i,c=o<a-1?e[o+1]*i:n.length,l=Bm(n,r,c,i,!1),l===l.next&&(l.steiner=!0),s.push(uy(l));for(s.sort(oy),o=0;o<s.length;o++)t=ay(s[o],t);return t}function oy(n,e){return n.x-e.x}function ay(n,e){const t=ry(n,e);if(!t)return e;const i=km(t,n);return Na(i,i.next),Na(t,t.next)}function ry(n,e){let t=e,i=-1/0,s;const o=n.x,a=n.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){const f=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=o&&f>i&&(i=f,s=t.x<t.next.x?t:t.next,f===o))return s}t=t.next}while(t!==e);if(!s)return null;const r=s,c=s.x,l=s.y;let u=1/0,p;t=s;do o>=t.x&&t.x>=c&&o!==t.x&&Er(a<l?o:i,a,c,l,a<l?i:o,a,t.x,t.y)&&(p=Math.abs(a-t.y)/(o-t.x),Ac(t,n)&&(p<u||p===u&&(t.x>s.x||t.x===s.x&&cy(s,t)))&&(s=t,u=p)),t=t.next;while(t!==r);return s}function cy(n,e){return Fn(n.prev,n,e.prev)<0&&Fn(e.next,n,n.next)<0}function ly(n,e,t,i){let s=n;do s.z===0&&(s.z=Sd(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,hy(s)}function hy(n){let e,t,i,s,o,a,r,c,l=1;do{for(t=n,n=null,o=null,a=0;t;){for(a++,i=t,r=0,e=0;e<l&&(r++,i=i.nextZ,!!i);e++);for(c=l;r>0||c>0&&i;)r!==0&&(c===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,r--):(s=i,i=i.nextZ,c--),o?o.nextZ=s:n=s,s.prevZ=o,o=s;t=i}o.nextZ=null,l*=2}while(a>1);return n}function Sd(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function uy(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Er(n,e,t,i,s,o,a,r){return(s-a)*(e-r)>=(n-a)*(o-r)&&(n-a)*(i-r)>=(t-a)*(e-r)&&(t-a)*(o-r)>=(s-a)*(i-r)}function dy(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!py(n,e)&&(Ac(n,e)&&Ac(e,n)&&fy(n,e)&&(Fn(n.prev,n,e.prev)||Fn(n,e.prev,e))||oh(n,e)&&Fn(n.prev,n,n.next)>0&&Fn(e.prev,e,e.next)>0)}function Fn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function oh(n,e){return n.x===e.x&&n.y===e.y}function Hm(n,e,t,i){const s=ll(Fn(n,e,t)),o=ll(Fn(n,e,i)),a=ll(Fn(t,i,n)),r=ll(Fn(t,i,e));return!!(s!==o&&a!==r||s===0&&cl(n,t,e)||o===0&&cl(n,i,e)||a===0&&cl(t,n,i)||r===0&&cl(t,e,i))}function cl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function ll(n){return n>0?1:n<0?-1:0}function py(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Hm(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ac(n,e){return Fn(n.prev,n,n.next)<0?Fn(n,e,n.next)>=0&&Fn(n,n.prev,e)>=0:Fn(n,e,n.prev)<0||Fn(n,n.next,e)<0}function fy(n,e){let t=n,i=!1;const s=(n.x+e.x)/2,o=(n.y+e.y)/2;do t.y>o!=t.next.y>o&&t.next.y!==t.y&&s<(t.next.x-t.x)*(o-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function km(n,e){const t=new yd(n.i,n.x,n.y),i=new yd(e.i,e.x,e.y),s=n.next,o=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,o.next=i,i.prev=o,i}function _f(n,e,t,i){const s=new yd(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Tc(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function yd(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function my(n,e,t,i){let s=0;for(let o=e,a=t-i;o<t;o+=i)s+=(n[a]-n[o])*(n[o+1]+n[a+1]),a=o;return s}class Sc{static area(e){const t=e.length;let i=0;for(let s=t-1,o=0;o<t;s=o++)i+=e[s].x*e[o].y-e[o].x*e[s].y;return i*.5}static isClockWise(e){return Sc.area(e)<0}static triangulateShape(e,t){const i=[],s=[],o=[];xf(e),Mf(i,e);let a=e.length;t.forEach(xf);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Mf(i,t[c]);const r=Q1.triangulate(i,s);for(let c=0;c<r.length;c+=3)o.push(r.slice(c,c+3));return o}}function xf(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Mf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class jl extends kn{constructor(e=new Kd([new xe(.5,.5),new xe(-.5,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,s=[],o=[];for(let r=0,c=e.length;r<c;r++){const l=e[r];a(l)}this.setAttribute("position",new Jt(s,3)),this.setAttribute("uv",new Jt(o,2)),this.computeVertexNormals();function a(r){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,v=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const h=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:gy;let M,g=!1,P,w,A,C;h&&(M=h.getSpacedPoints(u),g=!0,f=!1,P=h.computeFrenetFrames(u,!1),w=new U,A=new U,C=new U),f||(m=0,d=0,v=0,_=0);const y=r.extractPoints(l);let S=y.shape;const b=y.holes;if(!Sc.isClockWise(S)){S=S.reverse();for(let ae=0,se=b.length;ae<se;ae++){const O=b[ae];Sc.isClockWise(O)&&(b[ae]=O.reverse())}}const I=Sc.triangulateShape(S,b),N=S;for(let ae=0,se=b.length;ae<se;ae++){const O=b[ae];S=S.concat(O)}function B(ae,se,O){return se||console.error("THREE.ExtrudeGeometry: vec does not exist"),ae.clone().addScaledVector(se,O)}const F=S.length,G=I.length;function z(ae,se,O){let ke,le,Ie;const ge=ae.x-se.x,Ye=ae.y-se.y,De=O.x-ae.x,R=O.y-ae.y,E=ge*ge+Ye*Ye,X=ge*R-Ye*De;if(Math.abs(X)>Number.EPSILON){const Q=Math.sqrt(E),he=Math.sqrt(De*De+R*R),ee=se.x-Ye/Q,We=se.y+ge/Q,Oe=O.x-R/he,Y=O.y+De/he,ve=((Oe-ee)*R-(Y-We)*De)/(ge*R-Ye*De);ke=ee+ge*ve-ae.x,le=We+Ye*ve-ae.y;const J=ke*ke+le*le;if(J<=2)return new xe(ke,le);Ie=Math.sqrt(J/2)}else{let Q=!1;ge>Number.EPSILON?De>Number.EPSILON&&(Q=!0):ge<-Number.EPSILON?De<-Number.EPSILON&&(Q=!0):Math.sign(Ye)===Math.sign(R)&&(Q=!0),Q?(ke=-Ye,le=ge,Ie=Math.sqrt(E)):(ke=ge,le=Ye,Ie=Math.sqrt(E/2))}return new xe(ke/Ie,le/Ie)}const W=[];for(let ae=0,se=N.length,O=se-1,ke=ae+1;ae<se;ae++,O++,ke++)O===se&&(O=0),ke===se&&(ke=0),W[ae]=z(N[ae],N[O],N[ke]);const j=[];let oe,be=W.concat();for(let ae=0,se=b.length;ae<se;ae++){const O=b[ae];oe=[];for(let ke=0,le=O.length,Ie=le-1,ge=ke+1;ke<le;ke++,Ie++,ge++)Ie===le&&(Ie=0),ge===le&&(ge=0),oe[ke]=z(O[ke],O[Ie],O[ge]);j.push(oe),be=be.concat(oe)}for(let ae=0;ae<m;ae++){const se=ae/m,O=d*Math.cos(se*Math.PI/2),ke=v*Math.sin(se*Math.PI/2)+_;for(let le=0,Ie=N.length;le<Ie;le++){const ge=B(N[le],W[le],ke);ue(ge.x,ge.y,-O)}for(let le=0,Ie=b.length;le<Ie;le++){const ge=b[le];oe=j[le];for(let Ye=0,De=ge.length;Ye<De;Ye++){const R=B(ge[Ye],oe[Ye],ke);ue(R.x,R.y,-O)}}}const ze=v+_;for(let ae=0;ae<F;ae++){const se=f?B(S[ae],be[ae],ze):S[ae];g?(A.copy(P.normals[0]).multiplyScalar(se.x),w.copy(P.binormals[0]).multiplyScalar(se.y),C.copy(M[0]).add(A).add(w),ue(C.x,C.y,C.z)):ue(se.x,se.y,0)}for(let ae=1;ae<=u;ae++)for(let se=0;se<F;se++){const O=f?B(S[se],be[se],ze):S[se];g?(A.copy(P.normals[ae]).multiplyScalar(O.x),w.copy(P.binormals[ae]).multiplyScalar(O.y),C.copy(M[ae]).add(A).add(w),ue(C.x,C.y,C.z)):ue(O.x,O.y,p/u*ae)}for(let ae=m-1;ae>=0;ae--){const se=ae/m,O=d*Math.cos(se*Math.PI/2),ke=v*Math.sin(se*Math.PI/2)+_;for(let le=0,Ie=N.length;le<Ie;le++){const ge=B(N[le],W[le],ke);ue(ge.x,ge.y,p+O)}for(let le=0,Ie=b.length;le<Ie;le++){const ge=b[le];oe=j[le];for(let Ye=0,De=ge.length;Ye<De;Ye++){const R=B(ge[Ye],oe[Ye],ke);g?ue(R.x,R.y+M[u-1].y,M[u-1].x+O):ue(R.x,R.y,p+O)}}}K(),te();function K(){const ae=s.length/3;if(f){let se=0,O=F*se;for(let ke=0;ke<G;ke++){const le=I[ke];Re(le[2]+O,le[1]+O,le[0]+O)}se=u+m*2,O=F*se;for(let ke=0;ke<G;ke++){const le=I[ke];Re(le[0]+O,le[1]+O,le[2]+O)}}else{for(let se=0;se<G;se++){const O=I[se];Re(O[2],O[1],O[0])}for(let se=0;se<G;se++){const O=I[se];Re(O[0]+F*u,O[1]+F*u,O[2]+F*u)}}i.addGroup(ae,s.length/3-ae,0)}function te(){const ae=s.length/3;let se=0;pe(N,se),se+=N.length;for(let O=0,ke=b.length;O<ke;O++){const le=b[O];pe(le,se),se+=le.length}i.addGroup(ae,s.length/3-ae,1)}function pe(ae,se){let O=ae.length;for(;--O>=0;){const ke=O;let le=O-1;le<0&&(le=ae.length-1);for(let Ie=0,ge=u+m*2;Ie<ge;Ie++){const Ye=F*Ie,De=F*(Ie+1),R=se+ke+Ye,E=se+le+Ye,X=se+le+De,Q=se+ke+De;He(R,E,X,Q)}}}function ue(ae,se,O){c.push(ae),c.push(se),c.push(O)}function Re(ae,se,O){Ve(ae),Ve(se),Ve(O);const ke=s.length/3,le=x.generateTopUV(i,s,ke-3,ke-2,ke-1);at(le[0]),at(le[1]),at(le[2])}function He(ae,se,O,ke){Ve(ae),Ve(se),Ve(ke),Ve(se),Ve(O),Ve(ke);const le=s.length/3,Ie=x.generateSideWallUV(i,s,le-6,le-3,le-2,le-1);at(Ie[0]),at(Ie[1]),at(Ie[3]),at(Ie[1]),at(Ie[2]),at(Ie[3])}function Ve(ae){s.push(c[ae*3+0]),s.push(c[ae*3+1]),s.push(c[ae*3+2])}function at(ae){o.push(ae.x),o.push(ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return vy(t,i,e)}static fromJSON(e,t){const i=[];for(let o=0,a=e.shapes.length;o<a;o++){const r=t[e.shapes[o]];i.push(r)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Md[s.type]().fromJSON(s)),new jl(i,e.options)}}const gy={generateTopUV:function(n,e,t,i,s){const o=e[t*3],a=e[t*3+1],r=e[i*3],c=e[i*3+1],l=e[s*3],u=e[s*3+1];return[new xe(o,a),new xe(r,c),new xe(l,u)]},generateSideWallUV:function(n,e,t,i,s,o){const a=e[t*3],r=e[t*3+1],c=e[t*3+2],l=e[i*3],u=e[i*3+1],p=e[i*3+2],f=e[s*3],d=e[s*3+1],v=e[s*3+2],_=e[o*3],m=e[o*3+1],h=e[o*3+2];return Math.abs(r-u)<Math.abs(a-l)?[new xe(a,1-c),new xe(l,1-p),new xe(f,1-v),new xe(_,1-h)]:[new xe(r,1-c),new xe(u,1-p),new xe(d,1-v),new xe(m,1-h)]}};function vy(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const o=n[i];t.shapes.push(o.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class ah extends Cc{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ah(e.radius,e.detail)}}class qd extends Cc{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new qd(e.radius,e.detail)}}class wa extends kn{constructor(e=.5,t=1,i=32,s=1,o=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:o,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const r=[],c=[],l=[],u=[];let p=e;const f=(t-e)/s,d=new U,v=new xe;for(let _=0;_<=s;_++){for(let m=0;m<=i;m++){const h=o+m/i*a;d.x=p*Math.cos(h),d.y=p*Math.sin(h),c.push(d.x,d.y,d.z),l.push(0,0,1),v.x=(d.x/t+1)/2,v.y=(d.y/t+1)/2,u.push(v.x,v.y)}p+=f}for(let _=0;_<s;_++){const m=_*(i+1);for(let h=0;h<i;h++){const x=h+m,M=x,g=x+i+1,P=x+i+2,w=x+1;r.push(M,g,w),r.push(g,P,w)}}this.setIndex(r),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(l,3)),this.setAttribute("uv",new Jt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wa(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Is extends kn{constructor(e=1,t=32,i=16,s=0,o=Math.PI*2,a=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:o,thetaStart:a,thetaLength:r},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(a+r,Math.PI);let l=0;const u=[],p=new U,f=new U,d=[],v=[],_=[],m=[];for(let h=0;h<=i;h++){const x=[],M=h/i;let g=0;h===0&&a===0?g=.5/t:h===i&&c===Math.PI&&(g=-.5/t);for(let P=0;P<=t;P++){const w=P/t;p.x=-e*Math.cos(s+w*o)*Math.sin(a+M*r),p.y=e*Math.cos(a+M*r),p.z=e*Math.sin(s+w*o)*Math.sin(a+M*r),v.push(p.x,p.y,p.z),f.copy(p).normalize(),_.push(f.x,f.y,f.z),m.push(w+g,1-M),x.push(l++)}u.push(x)}for(let h=0;h<i;h++)for(let x=0;x<t;x++){const M=u[h][x+1],g=u[h][x],P=u[h+1][x],w=u[h+1][x+1];(h!==0||a>0)&&d.push(M,g,w),(h!==i-1||c<Math.PI)&&d.push(g,P,w)}this.setIndex(d),this.setAttribute("position",new Jt(v,3)),this.setAttribute("normal",new Jt(_,3)),this.setAttribute("uv",new Jt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Is(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ca extends kn{constructor(e=1,t=.4,i=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:o},i=Math.floor(i),s=Math.floor(s);const a=[],r=[],c=[],l=[],u=new U,p=new U,f=new U;for(let d=0;d<=i;d++)for(let v=0;v<=s;v++){const _=v/s*o,m=d/i*Math.PI*2;p.x=(e+t*Math.cos(m))*Math.cos(_),p.y=(e+t*Math.cos(m))*Math.sin(_),p.z=t*Math.sin(m),r.push(p.x,p.y,p.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),f.subVectors(p,u).normalize(),c.push(f.x,f.y,f.z),l.push(v/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let v=1;v<=s;v++){const _=(s+1)*d+v-1,m=(s+1)*(d-1)+v-1,h=(s+1)*(d-1)+v,x=(s+1)*d+v;a.push(_,m,x),a.push(m,h,x)}this.setIndex(a),this.setAttribute("position",new Jt(r,3)),this.setAttribute("normal",new Jt(c,3)),this.setAttribute("uv",new Jt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ca(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class At extends Fa{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mm,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ei extends At{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new xe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ci(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class $d extends Kn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ce(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class _y extends $d{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Kn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Zh=new jt,Sf=new U,yf=new U;class Gm{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bd,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new fn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Sf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Sf),yf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(yf),t.updateMatrixWorld(),Zh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zh),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Zh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ef=new jt,ic=new U,jh=new U;class xy extends Gm{constructor(){super(new es(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new xe(4,2),this._viewportCount=6,this._viewports=[new fn(2,1,1,1),new fn(0,1,1,1),new fn(3,1,1,1),new fn(1,1,1,1),new fn(3,0,1,1),new fn(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,s=this.matrix,o=e.distance||i.far;o!==i.far&&(i.far=o,i.updateProjectionMatrix()),ic.setFromMatrixPosition(e.matrixWorld),i.position.copy(ic),jh.copy(i.position),jh.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(jh),i.updateMatrixWorld(),s.makeTranslation(-ic.x,-ic.y,-ic.z),Ef.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ef)}}class Af extends $d{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new xy}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class My extends Gm{constructor(){super(new Hd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Tf extends $d{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kn.DEFAULT_UP),this.updateMatrix(),this.target=new Kn,this.shadow=new My}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Pd}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Pd);const Ed=Math.PI*2,Vm=620,Wm=900,Xm=85,Zd=20,Ra=1024,Ym=1/Ra,Sy=120,bf=4,yy=4,Ey=.5,wf=37.5,Cf=14400,La=new Float64Array(Ra+1);function Ay(n){const e=Vm*Math.cos(n)+Xm*2*Math.cos(n*2),t=-Wm*Math.sin(n);return Math.sqrt(e*e+t*t)}const jd=(()=>{const e=Ed/(Ra*4);let t=0;La[0]=0;for(let s=0;s<Ra;s++){const o=s*(Ed*Ym);for(let a=0;a<4;a++){const r=o+(a+.5)*e;t+=Ay(r)*e}La[s+1]=t}const i=Un/t;for(let s=1;s<=Ra;s++)La[s]*=i;return La[Ra]=Un,i})(),Rf=Vm*jd,Lf=Wm*jd,Pf=Xm*jd,Wo={s:0,pos:{x:0,y:0,z:0},tangent:{x:0,y:0,z:1},right:{x:1,y:0,z:0},yaw:0,roadHalfWidthM:Zd};function rh(){return{s:0,pos:{x:0,y:0,z:0},tangent:{x:0,y:0,z:1},right:{x:1,y:0,z:0},yaw:0,roadHalfWidthM:Zd}}function Us(n){if(!Number.isFinite(n))return 0;let e=n%Un;return e<0&&(e+=Un),e>=Un&&(e-=Un),e}function Jh(n,e){let t=(e-n)%Un;return t>Un*.5?t-=Un:t<-Un*.5&&(t+=Un),t}function Ty(n){let e=0,t=Ra;for(;e+1<t;){const r=e+t>>>1;La[r]<=n?e=r:t=r}const i=La[e],o=La[t]-i,a=o>1e-9?(n-i)/o:0;return(e+a)*(Ed*Ym)}function ln(n,e){const t=Us(n),i=Ty(t),s=Math.sin(i),o=Math.cos(i),a=Math.sin(i*2),r=Math.cos(i*2),c=Rf*s+Pf*a,l=Lf*o,u=Rf*o+Pf*2*r,p=-Lf*s,f=u*u+p*p,d=f>1e-10?1/Math.sqrt(f):1,v=f>1e-10?u*d:0,_=f>1e-10?p*d:1,m=Math.atan2(v,_);return e.s=t,Hn(e.pos,c,0,l),Hn(e.tangent,v,0,_),e.yaw=m,Hn(e.right,Math.cos(m),0,-Math.sin(m)),e.roadHalfWidthM=Zd,e}function Jl(n,e){const t=n.x-e.pos.x,i=n.z-e.pos.z;return t*t+i*i}function Qh(n,e,t,i){let s=Us(e);ln(s,Wo);let o=Jl(n,Wo);for(let a=-t;a<=t;a+=i){const r=Us(e+a);ln(r,Wo);const c=Jl(n,Wo);c<o&&(o=c,s=r)}return s}function by(n,e){if(!Number.isFinite(n.x)||!Number.isFinite(n.z))return Us(e);const t=Us(e);let i=Qh(n,t,Sy,bf);ln(i,Wo);let s=Jl(n,Wo);if(s>Cf){let o=i,a=s;for(let r=0;r<Un;r+=wf){ln(r,Wo);const c=Jl(n,Wo);c<a&&(a=c,o=r)}if(a>Cf)return t;i=Qh(n,o,wf,bf)}return Qh(n,i,yy,Ey)}const lr=rh(),Km=900,wy=1e3,Cy=700,Ry=850,Ly=160,Py=200,hl=900,Iy=.1;function Ny(){ln(1150,lr);const n=6;return{species:"VOLTAIC_KRAKEN_HOUND",state:"DORMANT_SPOOR",stateTimerMs:0,strikeAppliedInWindow:!1,pos:{x:lr.pos.x+lr.right.x*n,y:0,z:lr.pos.z+lr.right.z*n},vel:{x:0,y:0,z:0},roofLocalPos:{x:0,y:0,z:3.5},onTankerRoof:!1,yaw:bc(lr.yaw+Math.PI),hp:320,maxHp:320,glandSevered:!1,armorMultiplier:1,armorMeltTimerSec:0,frenziedTimerSec:0,anchoredTimerSec:0,telegraphKind:"NONE",attackCycleIdx:0}}function If(n,e,t){const i=-e.deckHalfWidthM+.5,s=e.deckHalfWidthM-.5,o=-e.deckHalfLengthM+.8,a=e.deckHalfLengthM-.8;if(n.roofLocalPos.x=Fe(n.roofLocalPos.x,i,s),n.roofLocalPos.z=Fe(n.roofLocalPos.z,o,a),n.roofLocalPos.y=0,n.pos.x=e.pos.x+e.right.x*n.roofLocalPos.x+e.forward.x*n.roofLocalPos.z,n.pos.y=e.pos.y+e.deckHeightM+Iy+n.roofLocalPos.y,n.pos.z=e.pos.z+e.right.z*n.roofLocalPos.x+e.forward.z*n.roofLocalPos.z,n.vel.x=e.vel.x,n.vel.y=e.vel.y,n.vel.z=e.vel.z,t.stalker.posture==="BOARDED_ROOF"){const r=t.stalker.roofLocalPos.x-n.roofLocalPos.x,c=t.stalker.roofLocalPos.z-n.roofLocalPos.z;if(r*r+c*c>1e-4){const l=e.right.x*r+e.forward.x*c,u=e.right.z*r+e.forward.z*c;n.yaw=Math.atan2(l,u);return}}n.yaw=bc(e.yaw+Math.PI)}function Nf(n){n.state="ROOF_LATCHED",n.stateTimerMs=Km,n.onTankerRoof=!0,n.roofLocalPos.x=0,n.roofLocalPos.y=0,n.roofLocalPos.z=3.8,n.telegraphKind="NONE",n.strikeAppliedInWindow=!1}function Dy(n,e){const t=n.beast,i=n.convoy.length>0?n.convoy[0]:void 0,s=e.dt,o=e.dtMs;if(t.hp<=0||t.state==="SLAIN_HARVESTABLE"){t.hp=0,t.state="SLAIN_HARVESTABLE",t.telegraphKind="NONE",t.onTankerRoof&&i&&If(t,i,n);return}switch(t.anchoredTimerSec>0&&(t.anchoredTimerSec=Math.max(0,t.anchoredTimerSec-s)),t.armorMeltTimerSec>0&&(t.armorMeltTimerSec=Math.max(0,t.armorMeltTimerSec-s),t.armorMeltTimerSec<=0&&(t.armorMultiplier=1)),t.frenziedTimerSec>0&&(t.frenziedTimerSec=Math.max(0,t.frenziedTimerSec-s)),n.harpoon.status==="LATCHED_BEAST"&&(t.anchoredTimerSec=Math.max(t.anchoredTimerSec,2.5)),n.quest.phase!=="ACT1_FORENSIC_PREP"&&t.state==="DORMANT_SPOOR"&&(n.quest.phase==="ACT2_ROOF_DUEL"?Nf(t):(t.state="STALKING_CONVOY",t.stateTimerMs=wy,t.telegraphKind="NONE")),t.state){case"DORMANT_SPOOR":{t.onTankerRoof=!1,t.vel.x=0,t.vel.y=0,t.vel.z=0,t.telegraphKind="NONE";break}case"STALKING_CONVOY":{if(t.onTankerRoof=!1,t.telegraphKind="NONE",t.stateTimerMs-=o,i){const a=i.pos.x+i.right.x*11-i.forward.x*14,r=i.pos.z+i.right.z*11-i.forward.z*14,c=1-Math.exp(-3*s);t.pos.x=Ns(t.pos.x,a,c),t.pos.y=0,t.pos.z=Ns(t.pos.z,r,c),t.vel.x=i.vel.x,t.vel.y=0,t.vel.z=i.vel.z,t.yaw=i.yaw}(t.stateTimerMs<=0||n.quest.phase==="ACT2_ROOF_DUEL")&&Nf(t);break}case"ROOF_LATCHED":{t.onTankerRoof=!0,t.telegraphKind="NONE",t.stateTimerMs-=o,t.stateTimerMs<=0&&((t.attackCycleIdx&1)===0?(t.state="TELEGRAPH_SLAM",t.stateTimerMs=Cy,t.telegraphKind="SLAM"):(t.state="TELEGRAPH_VOLTAIC_ARC",t.stateTimerMs=Ry,t.telegraphKind="VOLTAIC_ARC"),t.attackCycleIdx++,t.strikeAppliedInWindow=!1);break}case"TELEGRAPH_SLAM":{t.onTankerRoof=!0,t.telegraphKind="SLAM",t.stateTimerMs-=o,t.stateTimerMs<=0&&(t.state="STRIKE_SLAM",t.stateTimerMs=Ly,t.strikeAppliedInWindow=!1,rn(n.events,"BEAST_STRIKE_STALKER",e.tick,26,0,-1,"PHYSICAL"),t.strikeAppliedInWindow=!0);break}case"TELEGRAPH_VOLTAIC_ARC":{t.onTankerRoof=!0,t.telegraphKind="VOLTAIC_ARC",t.stateTimerMs-=o,t.stateTimerMs<=0&&(t.state="STRIKE_VOLTAIC_ARC",t.stateTimerMs=Py,t.strikeAppliedInWindow=!1,rn(n.events,"BEAST_STRIKE_STALKER",e.tick,34,0,-1,"VOLTAIC"),t.strikeAppliedInWindow=!0);break}case"STRIKE_SLAM":{t.onTankerRoof=!0,t.telegraphKind="SLAM",t.strikeAppliedInWindow||(t.strikeAppliedInWindow=!0,rn(n.events,"BEAST_STRIKE_STALKER",e.tick,26,0,-1,"PHYSICAL")),t.stateTimerMs-=o,t.stateTimerMs<=0&&(t.state="RECOVER_VULNERABLE",t.stateTimerMs=hl,t.telegraphKind="NONE");break}case"STRIKE_VOLTAIC_ARC":{t.onTankerRoof=!0,t.telegraphKind="VOLTAIC_ARC",t.strikeAppliedInWindow||(t.strikeAppliedInWindow=!0,rn(n.events,"BEAST_STRIKE_STALKER",e.tick,34,0,-1,"VOLTAIC")),t.stateTimerMs-=o,t.stateTimerMs<=0&&(t.state="RECOVER_VULNERABLE",t.stateTimerMs=hl,t.telegraphKind="NONE");break}case"RECOVER_VULNERABLE":{t.onTankerRoof=!0,t.telegraphKind="NONE",t.stateTimerMs-=o,t.stateTimerMs<=0&&(t.state="ROOF_LATCHED",t.stateTimerMs=Km,t.strikeAppliedInWindow=!1);break}case"STAGGERED":{t.telegraphKind="NONE",t.stateTimerMs-=o,t.stateTimerMs<=0&&(t.state="RECOVER_VULNERABLE",t.stateTimerMs=hl);break}case"HARPOON_ANCHORED":{t.telegraphKind="NONE",t.stateTimerMs-=o,t.anchoredTimerSec<=0&&t.stateTimerMs<=0&&(t.state="RECOVER_VULNERABLE",t.stateTimerMs=hl);break}}t.onTankerRoof&&i&&If(t,i,n)}const Df=rh(),ri=rh(),sc=rh(),Ql=.55,Oy=18,Of=.25,Uy=1600,Fy=1024,zy=3025;function Jd(n,e){ln(n.splineS,ri);const t=Fe(e,-Ql,Ql),i=bc(ri.yaw+t);n.pos.x=ri.pos.x+ri.right.x*n.lateralOffsetM,n.pos.y=0,n.pos.z=ri.pos.z+ri.right.z*n.lateralOffsetM,n.yaw=i,n.forward.x=Math.sin(i),n.forward.y=0,n.forward.z=Math.cos(i),n.right.x=Math.cos(i),n.right.y=0,n.right.z=-Math.sin(i),n.vel.x=ri.tangent.x*n.speedMps,n.vel.y=0,n.vel.z=ri.tangent.z*n.speedMps}function Gl(n){const e=n.plates;for(let t=0;t<e.length;t++){const i=e[t];i.detached||(i.worldPos.x=n.pos.x+n.right.x*i.localOffset.x+n.forward.x*i.localOffset.z,i.worldPos.y=n.pos.y+i.localOffset.y,i.worldPos.z=n.pos.z+n.right.z*i.localOffset.x+n.forward.z*i.localOffset.z,i.worldVel.x=n.vel.x,i.worldVel.y=n.vel.y,i.worldVel.z=n.vel.z)}}function eu(n,e){const t=n.plates,i=Math.exp(-.55*e),s=Math.exp(-3.5*e);for(let o=0;o<t.length;o++){const a=t[o];a.detached&&(a.worldVel.y-=Oy*e,a.worldPos.x+=a.worldVel.x*e,a.worldPos.y+=a.worldVel.y*e,a.worldPos.z+=a.worldVel.z*e,a.worldVel.x*=i,a.worldVel.z*=i,a.worldPos.y<=Of&&(a.worldPos.y=Of,a.worldVel.y<-1.5?(a.worldVel.y=-a.worldVel.y*.32,a.worldVel.x*=.72,a.worldVel.z*=.72):(a.worldVel.y=0,a.worldVel.x*=s,a.worldVel.z*=s)))}}function ul(n,e,t,i,s,o){return{id:n,slot:e,localOffset:{x:t,y:i,z:s},worldPos:{x:0,y:i,z:0},worldVel:{x:0,y:0,z:0},breakForceN:o,armorIntegrity:1,detached:!1}}function By(){const o=[{id:0,role:"ICHOR_TANKER",splineS:1265,lateralOffsetM:0,targetSpeedMps:42,speedMps:38,pos:{x:0,y:0,z:0},vel:{x:0,y:0,z:0},forward:{x:0,y:0,z:1},right:{x:1,y:0,z:0},yaw:0,angularVelY:0,hp:600,maxHp:600,deckHalfWidthM:3.1,deckHalfLengthM:9.2,deckHeightM:3.5,frenziedTimerSec:0,disabled:!1,hijacked:!1,fireCooldownSec:0,plates:[ul(0,"LEFT_VALVE",-3.2,2,2.2,26e3),ul(1,"RIGHT_VALVE",3.2,2,2.2,26e3),ul(2,"CAB_SHIELD",0,2,9.4,3e4),ul(3,"REAR_COUPLING",0,2,-9.4,26e3)]},{id:1,role:"CARTEL_ESCORT",splineS:1295,lateralOffsetM:-8.5,targetSpeedMps:43,speedMps:38,pos:{x:0,y:0,z:0},vel:{x:0,y:0,z:0},forward:{x:0,y:0,z:1},right:{x:1,y:0,z:0},yaw:0,angularVelY:0,hp:180,maxHp:180,deckHalfWidthM:1.3,deckHalfLengthM:2.6,deckHeightM:1.9,frenziedTimerSec:0,disabled:!1,hijacked:!1,fireCooldownSec:1.2,plates:[]},{id:2,role:"CARTEL_ESCORT",splineS:1230,lateralOffsetM:9,targetSpeedMps:43,speedMps:38,pos:{x:0,y:0,z:0},vel:{x:0,y:0,z:0},forward:{x:0,y:0,z:1},right:{x:1,y:0,z:0},yaw:0,angularVelY:0,hp:180,maxHp:180,deckHalfWidthM:1.3,deckHalfLengthM:2.6,deckHeightM:1.9,frenziedTimerSec:0,disabled:!1,hijacked:!1,fireCooldownSec:2,plates:[]},{id:3,role:"HEAT_INTERCEPTOR",splineS:1185,lateralOffsetM:-10.5,targetSpeedMps:48,speedMps:0,pos:{x:0,y:0,z:0},vel:{x:0,y:0,z:0},forward:{x:0,y:0,z:1},right:{x:1,y:0,z:0},yaw:0,angularVelY:0,hp:150,maxHp:150,deckHalfWidthM:1.2,deckHalfLengthM:2.4,deckHeightM:1.6,frenziedTimerSec:0,disabled:!0,hijacked:!1,fireCooldownSec:1.5,plates:[]},{id:4,role:"HEAT_INTERCEPTOR",splineS:1170,lateralOffsetM:10.5,targetSpeedMps:50,speedMps:0,pos:{x:0,y:0,z:0},vel:{x:0,y:0,z:0},forward:{x:0,y:0,z:1},right:{x:1,y:0,z:0},yaw:0,angularVelY:0,hp:150,maxHp:150,deckHalfWidthM:1.2,deckHalfLengthM:2.4,deckHeightM:1.6,frenziedTimerSec:0,disabled:!0,hijacked:!1,fireCooldownSec:2.2,plates:[]}];for(let a=0;a<o.length;a++)Jd(o[a],0),Gl(o[a]);return o}function Hy(){const n=[];for(let e=0;e<16;e++){const t=1200+e*200,s=(e%2===0?-1:1)*21.5;ln(t,ri),n.push({id:e,pos:{x:ri.pos.x+ri.right.x*s,y:0,z:ri.pos.z+ri.right.z*s},radiusM:1.8,heightM:14})}return n}function ky(){const n=[{id:0,s:1120,lateralOffset:-5.5,clueType:"ELECTRO_MUCUS",diagnosisLabel:"Voltaic Kraken-Hound spoor: ionized brine mucus"},{id:1,s:1132,lateralOffset:4.5,clueType:"CARAPACE_GOUGE",diagnosisLabel:"4-claw trench gouge: vulnerable to Thermite Oil"},{id:2,s:1142,lateralOffset:-3,clueType:"ICHOR_MANIFEST",diagnosisLabel:"Convoy route manifest: Tanker entering Rift-Hurricane"}],e=[];for(let t=0;t<n.length;t++){const i=n[t];ln(i.s,ri),e.push({id:i.id,clueType:i.clueType,pos:{x:ri.pos.x+ri.right.x*i.lateralOffset,y:0,z:ri.pos.z+ri.right.z*i.lateralOffset},inspected:!1,diagnosisLabel:i.diagnosisLabel})}return e}function Gy(){return{biome:"SEA_WALL_GATE",inHurricane:!1,stormIntensity:.15,windVec:{x:2,y:0,z:-.5},lateralGripMult:1,visibilityM:600,lightningFlash:0,lightningTimerSec:2.5}}function Vy(n,e){const t=n.weather,i=e.dt,s=Us(n.activeProtagonist==="LUX"?n.rig.splineS:n.convoy.length>0?n.convoy[0].splineS:n.rig.splineS),o=s>=1060&&s<1260;s>=wc&&s<th?(t.inHurricane=!0,t.biome=o?"SEA_WALL_GATE":"SALT_TRENCH",t.stormIntensity=Ns(t.stormIntensity,1,1-Math.exp(-1.1*i)),t.lateralGripMult=Ns(1,n.tuning.hurricaneGripMult,t.stormIntensity)):(t.inHurricane=!1,t.biome=o?"SEA_WALL_GATE":"ISLA_VICE",t.stormIntensity=Ns(t.stormIntensity,.08,1-Math.exp(-1.2*i)),t.lateralGripMult=Ns(t.lateralGripMult,1,1-Math.exp(-2*i))),t.visibilityM=Ns(600,165,t.stormIntensity),ln(s,sc);const c=24*((.65+.35*Math.sin(e.elapsedSec*1.15)+.2*Math.sin(e.elapsedSec*2.9))*t.stormIntensity),l=6*t.stormIntensity;if(t.windVec.x=sc.right.x*c-sc.tangent.x*l,t.windVec.y=0,t.windVec.z=sc.right.z*c-sc.tangent.z*l,t.lightningFlash=Math.max(0,t.lightningFlash-i*4.5),t.inHurricane){if(t.lightningTimerSec-=i,t.lightningTimerSec<=0){t.lightningFlash=1;const u=.5+.5*Math.sin(e.elapsedSec*7.13+e.tick*.37);t.lightningTimerSec=2.8+2.4*u}}else t.lightningTimerSec<2&&(t.lightningTimerSec=2)}function Ad(n,e,t,i,s,o){const a=n-i,r=e-s,c=t-o;return a*a+r*r+c*c}function dl(n,e,t){ln(n.splineS,Df);let i=bc(n.yaw-Df.yaw);n.splineS=Us(n.splineS+n.speedMps*e),n.angularVelY*=Math.exp(-3.5*e),i=Fe(i+n.angularVelY*e,-Ql,Ql),i*=Math.exp(-t*e),Jd(n,i)}function Uf(n,e){const t=e.beast,i=e.convoy[0];t.hp>0&&t.state!=="SLAIN_HARVESTABLE"&&t.state!=="DORMANT_SPOOR"&&Ad(n.pos.x,n.pos.y,n.pos.z,t.pos.x,t.pos.y,t.pos.z)<=zy?t.hp=Math.max(1,t.hp-6):i&&n.id!==0&&!i.disabled&&(i.hp=Math.max(0,i.hp-6)),n.fireCooldownSec=2}function Wy(n,e){const t=n.convoy;if(t.length===0)return;const i=e.dt,s=t[0],o=n.rig.mountedTrophy==="KRAKEN_HOUND_HEAD"?.5:1;s.hp<=0&&(s.hp=0,s.disabled=!0),s.frenziedTimerSec>0&&(s.frenziedTimerSec=Math.max(0,s.frenziedTimerSec-i)),s.fireCooldownSec>0&&(s.fireCooldownSec=Math.max(0,s.fireCooldownSec-i*o));let a;if(s.disabled)a=0;else if(s.hijacked)a=Fe(n.rig.speedMps,0,32);else if(s.splineS>=wc&&s.splineS<th){const r=Jh(n.rig.splineS,s.splineS);a=n.quest.phase==="ACT2_HURRICANE_INTERCEPT"&&r>85?36:53.6}else a=42;s.frenziedTimerSec>0&&(a*=.85),s.targetSpeedMps=a,s.speedMps=Ns(s.speedMps,s.targetSpeedMps,1-Math.exp(-1.4*i)),s.lateralOffsetM*=Math.exp(-.45*i),dl(s,i,1.4),Gl(s),eu(s,i);for(let r=1;r<t.length;r++){const c=t[r];if(c.role==="CARTEL_ESCORT"){if(c.hp<=0&&(c.hp=0,c.disabled=!0),c.disabled){c.targetSpeedMps=0,c.speedMps*=Math.exp(-2.5*i),dl(c,i,2.2),Gl(c),eu(c,i);continue}const l=c.id===1?30:-35,u=Us(s.splineS+l),p=Jh(c.splineS,u);c.targetSpeedMps=Fe(s.speedMps+p*.45,0,62),c.speedMps=Ns(c.speedMps,c.targetSpeedMps,1-Math.exp(-2*i)),dl(c,i,2.2),c.fireCooldownSec=Math.max(0,c.fireCooldownSec-i*o),c.frenziedTimerSec>0?(c.frenziedTimerSec=Math.max(0,c.frenziedTimerSec-i),c.fireCooldownSec<=0&&Uf(c,n)):c.fireCooldownSec<=0&&Ad(c.pos.x,c.pos.y,c.pos.z,n.rig.pos.x,n.rig.pos.y,n.rig.pos.z)<=Uy&&(n.rig.chassisHp=Math.max(0,n.rig.chassisHp-4),c.fireCooldownSec=3.2)}else if(c.role==="HEAT_INTERCEPTOR"){const l=c.id===3?2:4;if(!(c.hp>0&&n.heat.stars>=l)){c.disabled=!0,c.speedMps=0;continue}if(c.disabled){c.disabled=!1;const v=c.id===3?48:65;c.splineS=Us(n.rig.splineS-v),c.lateralOffsetM=c.id===3?-10.5:10.5,c.speedMps=Fe(n.rig.speedMps*.9,24,52),c.angularVelY=0,Jd(c,0)}const p=c.id===3?-16:-24,f=Us(n.rig.splineS+p),d=Jh(c.splineS,f);c.targetSpeedMps=Fe(n.rig.speedMps+d*.65,18,64),c.speedMps=Ns(c.speedMps,c.targetSpeedMps,1-Math.exp(-2.4*i)),dl(c,i,2.6),c.fireCooldownSec=Math.max(0,c.fireCooldownSec-i*o),c.frenziedTimerSec>0?(c.frenziedTimerSec=Math.max(0,c.frenziedTimerSec-i),c.fireCooldownSec<=0&&Uf(c,n)):c.fireCooldownSec<=0&&Ad(c.pos.x,c.pos.y,c.pos.z,n.rig.pos.x,n.rig.pos.y,n.rig.pos.z)<=Fy&&(n.rig.chassisHp=Math.max(0,n.rig.chassisHp-3),c.fireCooldownSec=2.8)}Gl(c),eu(c,i)}for(let r=0;r<t.length;r++){const c=t[r].splineS;(c<0||c>=Un)&&(t[r].splineS=Us(c))}}const Ff=.4,zf=.6,Xy=.25;function Yy(n,e){const t=n.stalker;if(t.posture!=="BOARDED_ROOF")return;const i=t.boardedVehicleIdx;if(i<0||i>=n.convoy.length)return;const s=n.convoy[i],o=e.dt;Number.isFinite(t.roofLocalPos.x)||(t.roofLocalPos.x=0),Number.isFinite(t.roofLocalPos.z)||(t.roofLocalPos.z=0),t.roofLocalPos.x+=s.angularVelY*Xy*o;const a=-s.deckHalfWidthM+Ff,r=s.deckHalfWidthM-Ff,c=-s.deckHalfLengthM+zf,l=s.deckHalfLengthM-zf;t.roofLocalPos.x=Fe(t.roofLocalPos.x,a,r),t.roofLocalPos.z=Fe(t.roofLocalPos.z,c,l),t.roofLocalPos.y=0,t.pos.x=s.pos.x+s.right.x*t.roofLocalPos.x+s.forward.x*t.roofLocalPos.z,t.pos.y=s.pos.y+s.deckHeightM+t.roofLocalPos.y,t.pos.z=s.pos.z+s.right.z*t.roofLocalPos.x+s.forward.z*t.roofLocalPos.z,t.vel.x=s.vel.x,t.vel.y=s.vel.y,t.vel.z=s.vel.z}function Ky(n,e){n.rig.splineS=by(n.rig.pos,n.rig.splineS),Vy(n,e),Wy(n,e),Dy(n,e),Yy(n,e)}const pl=16,fl=new U,va=new U,Bf=new Oa,ml=new ce,oc=new ce("#22d3ee"),zo=new ce("#38f9ff"),tu=new ce("#14b8a6"),ac=new ce("#f59e0b"),nu=new ce("#fb923c"),Hf=new ce("#ef4444"),qy=new ce("#cbd5e1"),$y=new ce("#7dd3fc"),Zy=new ce("#0891b2"),jy=new ce("#84cc16"),kf=new ce("#bef264"),Jy=new ce("#7f1d1d"),Qy=new ce("#ff2b2b"),eE=new ce("#b45309"),tE=new ce("#ff3b1f"),nE=new ce("#f59e0b"),iE=new ce("#ff4500"),sE=new ce("#22d3ee"),oE=new ce("#ff3333"),Gf=new ce("#1e293b"),Vf=new ce("#ff2222"),Wf=new ce("#3b0a0a"),Xf=new ce("#22f3ff"),Yf=new ce("#0a2e38"),Kf=new ce("#fbbf24"),qf=new ce("#78350f"),$f=new ce("#64748b");function Ei(n,e,t){return n<e?e:n>t?t:n}function aE(){const n=new Kd;return n.moveTo(-2.42,.24),n.lineTo(-2.34,.88),n.lineTo(-1.82,.96),n.lineTo(-.92,1.32),n.lineTo(.28,1.32),n.lineTo(.95,.9),n.lineTo(2.12,.78),n.lineTo(2.48,.56),n.lineTo(2.42,.22),n.closePath(),n}function rE(){const n=new Kd;return n.moveTo(-2.1,.5),n.lineTo(-2.1,3.15),n.lineTo(.85,3.15),n.lineTo(1.55,2.15),n.lineTo(2.45,1.95),n.lineTo(2.55,.55),n.closePath(),n}function cE(n,e,t){const{contactShadowMap:i,glowSpriteMap:s,metalMap:o,metalNormalMap:a,metalRoughnessMap:r,organicMap:c,organicNormalMap:l,organicRoughnessMap:u,concreteNormalMap:p,concreteRoughnessMap:f}=t,d=[],v=[],_=[],m=[];function h(ne){return d.push(ne),ne}function x(ne){return v.push(ne),ne}function M(ne){return n.add(ne),_.push(ne),ne}function g(ne,Pe=!0,Ce=!0){return ne.castShadow=Pe,ne.receiveShadow=Ce,ne}function P(ne,Pe,Ce){const Ct=h(new wi(ne,Pe));Ct.rotateX(-Math.PI/2);const _t=x(new en({map:i,color:"#020617",transparent:!0,opacity:Ce,depthWrite:!1})),Mn=new k(Ct,_t);return Mn.renderOrder=1,Mn.castShadow=!1,Mn.receiveShadow=!1,{mesh:M(Mn),mat:_t}}function w(ne,Pe,Ce){const Ct=new It,_t=x(new en({map:s,color:new ce(Pe).multiplyScalar(1.8),transparent:!0,opacity:Ce,blending:gn,depthWrite:!1,side:On,toneMapped:!1})),Mn=h(new wi(ne,ne)),Wn=new k(Mn,_t),Xn=new k(Mn,_t);Xn.rotation.y=Math.PI*.5;const hi=new k(Mn,_t);return hi.rotation.x=Math.PI*.5,Wn.castShadow=!1,Xn.castShadow=!1,hi.castShadow=!1,Ct.add(Wn,Xn,hi),Ct}const A=h(new Kt(.44,.44,.4,18));A.rotateZ(Math.PI/2);const C=h(new Kt(.28,.28,.42,12));C.rotateZ(Math.PI/2);const y=h(new Kt(.11,.11,.47,8));y.rotateZ(Math.PI/2);const S=h(new Te(.44,.055,.48)),b=h(new Te(.16,.24,.18)),D=x(new At({color:"#141923",normalMap:l,roughnessMap:u,roughness:.88,metalness:.05,envMapIntensity:.85})),I=x(new At({color:"#cbd5e1",map:o,normalMap:a,roughnessMap:r,roughness:.22,metalness:.92,envMapIntensity:1.45})),N=x(new At({color:"#243042",map:o,normalMap:a,roughnessMap:r,roughness:.42,metalness:.78,envMapIntensity:1.25})),B=x(new At({color:"#3b4a5e",map:o,normalMap:a,roughnessMap:r,roughness:.34,metalness:.8,envMapIntensity:1.35})),F=x(new ei({color:"#e2e8f0",normalMap:a,normalScale:new xe(.28,.28),roughnessMap:r,roughness:.08,metalness:.98,envMapIntensity:1.9,clearcoat:.45,clearcoatRoughness:.05})),G=x(new ei({color:"#0c2233",emissive:"#082f49",emissiveIntensity:.35,roughness:.05,metalness:.1,ior:1.52,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.8})),z=x(new At({color:"#f59e0b",emissive:"#d97706",emissiveIntensity:1.45,roughness:.24,metalness:.35,envMapIntensity:1.2})),W=M(new It),j=P(3.6,6.4,.72),oe=j.mesh,be=j.mat,ze=h(new jl(aE(),{depth:1.98,bevelEnabled:!0,bevelThickness:.08,bevelSize:.06,bevelSegments:2}));ze.translate(0,0,-.99),ze.rotateY(-Math.PI*.5);const K=x(new ei({color:"#344459",map:o,normalMap:a,roughnessMap:r,metalness:.78,roughness:.28,clearcoat:1,clearcoatRoughness:.1,envMapIntensity:1.55})),te=g(new k(ze,K));W.add(te);const pe=g(new k(h(new Te(1.74,.08,1.32)),K));pe.position.set(0,.87,1.46),pe.rotation.x=.09,W.add(pe);const ue=g(new k(h(new Te(2.12,.18,4.75)),N));ue.position.set(0,.2,.02),W.add(ue);const Re=h(new Te(.42,.46,1.32)),He=[[-1.08,.56,1.54],[1.08,.56,1.54],[-1.12,.6,-1.52],[1.12,.6,-1.52]];for(let ne=0;ne<He.length;ne++){const Pe=He[ne],Ce=g(new k(Re,K));Ce.position.set(Pe[0],Pe[1],Pe[2]),W.add(Ce)}const Ve=h(new Te(2.58,.42,.62)),at=g(new k(Ve,F));at.position.set(0,.36,2.58),at.rotation.x=.28,W.add(at);const ae=h(new zi(.11,.42,4));ae.rotateX(Math.PI*.5);for(let ne=0;ne<5;ne++){const Pe=g(new k(ae,F));Pe.position.set(-.96+ne*.48,.32,2.94),W.add(Pe)}const se=g(new k(h(new Te(1.78,.42,.82)),G),!1,!0);se.position.set(0,1.07,.56),se.rotation.x=-.62,W.add(se);const O=g(new k(h(new Te(1.74,.38,1.05)),G),!1,!0);O.position.set(0,1.08,-1.32),O.rotation.x=.38,W.add(O);const ke=h(new Te(1.86,.045,.06));for(let ne=0;ne<3;ne++){const Pe=g(new k(ke,N));Pe.position.set(0,.98+ne*.12,.72-ne*.16),W.add(Pe);const Ce=g(new k(ke,N));Ce.position.set(0,1.18-ne*.1,-1.04-ne*.26),W.add(Ce)}const le=h(new Te(.08,.09,4.42)),Ie=h(new Te(.18,.2,1.88)),ge=h(new Kt(.065,.065,1.55,8));ge.rotateX(Math.PI*.5);for(let ne=-1;ne<=1;ne+=2){const Pe=g(new k(le,z));Pe.position.set(ne*1.12,.74,.04),W.add(Pe);const Ce=g(new k(Ie,N));Ce.position.set(ne*1.18,.28,.02),W.add(Ce);const Ct=g(new k(ge,F));Ct.position.set(ne*1.24,.34,-.15),W.add(Ct)}const Ye=g(new k(h(new Te(2.14,.34,.28)),N));Ye.position.set(0,.26,-2.42),W.add(Ye);for(let ne=-2;ne<=2;ne++){const Pe=g(new k(h(new Te(.06,.28,.42)),B));Pe.position.set(ne*.42,.24,-2.48),W.add(Pe)}const De=g(new k(h(new Te(2.38,.09,.52)),K));De.position.set(0,1.24,-2.3),De.rotation.x=.16,W.add(De);const R=g(new k(h(new Te(2.4,.04,.06)),z));R.position.set(0,1.28,-2.54),W.add(R);for(let ne=-1;ne<=1;ne+=2){const Pe=g(new k(h(new Te(.1,.38,.3)),N));Pe.position.set(ne*.86,1.04,-2.26),W.add(Pe)}const E=x(new At({color:"#ef4444",emissive:"#7f1d1d",emissiveIntensity:.7,roughness:.22,metalness:.2})),X=g(new k(h(new Te(.86,.14,.1)),E),!1,!0);X.position.set(-.62,.74,-2.42);const Q=g(new k(h(new Te(.86,.14,.1)),E),!1,!0);Q.position.set(.62,.74,-2.42);const he=x(new en({map:s,color:new ce("#ff2b2b").multiplyScalar(1.5),transparent:!0,opacity:.26,blending:gn,depthWrite:!1,side:On,toneMapped:!1})),ee=h(new wi(1.4,.65)),We=new k(ee,he);We.position.set(-.62,.74,-2.52);const Oe=new k(ee,he);Oe.position.set(.62,.74,-2.52),W.add(X,Q,We,Oe);const Y=x(new At({color:"#fef9c3",emissive:"#fef08a",emissiveIntensity:2.8,roughness:.1,metalness:.1})),ve=x(new en({color:"#fef08a",transparent:!0,opacity:.14,blending:gn,depthWrite:!1,side:On})),J=h(new zi(1.65,13.5,12,1,!0));J.rotateX(-Math.PI*.5);for(let ne=-1;ne<=1;ne+=2){const Pe=new k(h(new Te(.46,.16,.08)),Y);Pe.position.set(ne*.78,.62,2.5),W.add(Pe);const Ce=new k(J,ve);Ce.position.set(ne*.78,.56,9.2),W.add(Ce)}const Me=h(new wi(4.8,12));Me.rotateX(-Math.PI*.5);const _e=x(new en({map:s,color:"#fef08a",transparent:!0,opacity:.18,blending:gn,depthWrite:!1})),Ge=M(new k(Me,_e));Ge.renderOrder=2;const Ee=new Af("#fef08a",26,22,2);Ee.position.set(0,1.35,6.2),Ee.castShadow=!1,W.add(Ee),m.push(Ee);const nt=new Af("#22d3ee",0,22,2);nt.position.set(0,.85,-3.2),nt.castShadow=!1,nt.visible=!1,W.add(nt),m.push(nt);const st=new It;st.position.set(0,.9,1.38);const vt=g(new k(h(new Te(.84,.34,.98)),F)),L=g(new k(h(new Te(.76,.22,.88)),F));L.position.set(0,.26,.08),st.add(vt,L);const we=x(new At({color:"#ef4444",emissive:"#dc2626",emissiveIntensity:1.5,roughness:.25,metalness:.4}));for(let ne=-1;ne<=1;ne++){const Pe=g(new k(h(new Kt(.085,.085,.08,10)),we));Pe.rotation.x=Math.PI*.5,Pe.position.set(ne*.21,.26,.54),st.add(Pe)}const Z=h(new Kt(.16,.16,.1,10));Z.rotateX(Math.PI*.5);const ie=new It;ie.position.set(0,.12,.54);const me=g(new k(Z,z)),fe=g(new k(h(new Te(.28,.055,.13)),N));ie.add(me,fe),st.add(ie);const Be=new It;Be.position.set(0,-.14,.54);const rt=g(new k(h(new Kt(.12,.12,.1,8)).rotateX(Math.PI*.5),F)),Et=g(new k(h(new Te(.21,.045,.13)),N));Be.add(rt,Et),st.add(Be);const ct=x(new At({color:"#111827",normalMap:l,roughnessMap:u,roughness:.9,metalness:.05}));for(let ne=-1;ne<=1;ne+=2){const Pe=g(new k(h(new Te(.045,.3,.09)),ct));Pe.position.set(ne*.14,-.01,.54),st.add(Pe)}W.add(st);const Xt=[];for(let ne=0;ne<4;ne++){const Pe=new It,Ce=new It,Ct=g(new k(A,D)),_t=g(new k(C,B)),Mn=g(new k(y,F));Ce.add(Ct,_t,Mn);for(let qi=0;qi<3;qi++){const Co=g(new k(S,I));Co.rotation.x=qi*Math.PI/3,Ce.add(Co)}const Wn=x(new At({color:"#f59e0b",emissive:"#b45309",emissiveIntensity:.85,roughness:.28,metalness:.65,envMapIntensity:1.3})),Xn=g(new k(b,Wn)),hi=ne%2===0?-1:1;Xn.position.set(hi*.18,.12,-.22),Pe.add(Ce,Xn),W.add(Pe),Xt.push({pivot:Pe,spinGroup:Ce,caliperMat:Wn})}const bt=new It;bt.position.set(0,1.4,-.45);const sn=g(new k(h(new Kt(.42,.48,.16,12)),N)),qt=new It;qt.position.set(0,.2,0);const wn=g(new k(h(new Te(.56,.3,.68)),B)),zn=g(new k(h(new Kt(.18,.18,.62,10)).rotateZ(Math.PI*.5),z));zn.position.set(0,.02,-.14);const gi=g(new k(h(new Te(.08,.1,1.45)),F));gi.position.set(-.14,.04,.66);const Gn=g(new k(h(new Te(.08,.1,1.45)),F));Gn.position.set(.14,.04,.66);const lt=g(new k(h(new zi(.11,.62,6)).rotateX(Math.PI*.5),z));lt.position.set(0,.04,1.48);const Bt=new Kn;Bt.position.set(0,.04,1.4);const mt=w(1.85,"#ffd06b",.95);mt.position.set(0,.04,1.42),mt.visible=!1,qt.add(wn,zn,gi,Gn,lt,Bt,mt),bt.add(sn,qt),W.add(bt);const gt=x(new en({color:new ce("#22d3ee").multiplyScalar(2.2),transparent:!0,opacity:.72,blending:gn,depthWrite:!1,toneMapped:!1})),tn=x(new en({color:new ce("#e0f2fe").multiplyScalar(2.8),transparent:!0,opacity:.92,blending:gn,depthWrite:!1,toneMapped:!1})),Wt=h(new zi(.3,2.2,10));Wt.rotateX(-Math.PI*.5),Wt.translate(0,0,-1.1);const $t=h(new zi(.15,1.45,8));$t.rotateX(-Math.PI*.5),$t.translate(0,0,-.72);const qn=new It;qn.position.set(-.62,.42,-2.52),qn.add(new k(Wt,gt),new k($t,tn));const T=new It;T.position.set(.62,.42,-2.52),T.add(new k(Wt,gt),new k($t,tn)),qn.visible=!1,T.visible=!1,W.add(qn,T);const H=new It;H.position.set(0,.8,2.66);const $=x(new At({color:"#e2e8f0",map:c,normalMap:l,roughnessMap:u,roughness:.42,metalness:.15,envMapIntensity:1.1})),q=x(new At({color:"#38f9ff",emissive:"#22d3ee",emissiveIntensity:2.2,roughness:.15,metalness:.1})),V=x(new At({color:"#e2e8f0",map:c,normalMap:l,roughnessMap:u,emissive:"#0891b2",emissiveIntensity:.55,roughness:.34,metalness:.15,envMapIntensity:1.1})),Se=g(new k(h(new br(.46,0)),$));Se.scale.set(1,.78,1.38);const Ne=g(new k(h(new Te(.42,.2,.62)),$));Ne.position.set(0,-.18,.48);const Ke=h(new zi(.11,.92,6));for(let ne=-1;ne<=1;ne+=2){const Pe=g(new k(Ke,$));Pe.position.set(ne*.42,.38,-.22),Pe.rotation.set(-.85,0,-ne*.52),H.add(Pe);const Ce=g(new k(h(new Is(.085,8,8)),q));Ce.position.set(ne*.22,.1,.38),H.add(Ce);const Ct=g(new k(h(new zi(.045,.28,5)),V));Ct.rotation.x=Math.PI,Ct.position.set(ne*.14,-.32,.68),H.add(Ct)}H.add(Se,Ne),H.visible=!1,W.add(H);const Qe=h(new Kt(.68,.68,.54,16));Qe.rotateZ(Math.PI*.5);const ut=h(new Kt(.4,.4,.58,10));ut.rotateZ(Math.PI*.5);const dt=h(new Te(.62,.1,.72)),et=h(new Kt(.4,.4,.34,12));et.rotateZ(Math.PI*.5);const Ut=h(new Te(.38,.08,.48)),Ft=[];for(let ne=0;ne<e.convoy.length;ne++){const Pe=e.convoy[ne],Ce=M(new It),Ct=[],_t=[],Mn=[];let Wn=null,Xn=null,hi=null,qi=null,Co=null,Ts=null,Ro,Lo,cs=.66,ui=.4;if(Pe.role==="ICHOR_TANKER"){ui=.68,cs=.78;const pt=P(Pe.deckHalfWidthM*2.55,Pe.deckHalfLengthM*2.25,cs);Ro=pt.mesh,Lo=pt.mat;const oo=g(new k(h(new Te(Pe.deckHalfWidthM*1.68,.85,Pe.deckHalfLengthM*1.94)),N));oo.position.set(0,1.05,0),Ce.add(oo);const Dt=h(new jl(rE(),{depth:5.5,bevelEnabled:!0,bevelThickness:.1,bevelSize:.08,bevelSegments:2}));Dt.translate(0,0,-2.75),Dt.rotateY(-Math.PI*.5);const Po=x(new ei({color:"#3b4a5e",map:o,normalMap:a,roughnessMap:r,metalness:.76,roughness:.3,clearcoat:.65,clearcoatRoughness:.18,envMapIntensity:1.45})),xt=g(new k(Dt,Po));xt.position.set(0,.3,Pe.deckHalfLengthM-2.3),Ce.add(xt);const Mt=g(new k(h(new Te(4.9,.68,.25)),G),!1,!0);Mt.position.set(0,2.58,Pe.deckHalfLengthM-1.15),Mt.rotation.x=-.35,Ce.add(Mt);const Xe=g(new k(h(new Te(5.8,.32,.85)),N));Xe.position.set(0,3.08,Pe.deckHalfLengthM-1.1),Ce.add(Xe);const Sn=g(new k(h(new Te(6.3,1.05,.75)),F));Sn.position.set(0,.92,Pe.deckHalfLengthM+.15),Ce.add(Sn);const si=x(new At({color:"#fef9c3",emissive:"#fef08a",emissiveIntensity:2.6,roughness:.12}));for(let on=-1;on<=1;on+=2){const Dn=new k(h(new Te(.95,.36,.12)),si);Dn.position.set(on*2.1,1.55,Pe.deckHalfLengthM+.26),Ce.add(Dn)}const $n=h(new Kt(.24,.28,3.9,10)),Mi=h(new Kt(.3,.3,.24,10));for(let on=-1;on<=1;on+=2){const Dn=g(new k($n,F));Dn.position.set(on*2.98,2.95,Pe.deckHalfLengthM-4.4);const Oi=g(new k(Mi,z));Oi.position.set(on*2.98,4.45,Pe.deckHalfLengthM-4.4),Ce.add(Dn,Oi)}Wn=x(new At({color:"#06b6d4",emissive:"#22d3ee",emissiveIntensity:2.5,normalMap:l,roughness:.2,metalness:.15,envMapIntensity:1.2}));const ft=h(new Kt(1.58,1.58,9.6,16));ft.rotateX(Math.PI*.5);const Tn=g(new k(ft,Wn));Tn.position.set(0,2.12,-1.55),Ce.add(Tn);const Zn=x(new ei({color:"#cffafe",roughness:.06,metalness:.05,clearcoat:1,clearcoatRoughness:.04,ior:1.5,transparent:!0,opacity:.36,envMapIntensity:1.9,depthWrite:!1})),ls=g(new k(h(new Kt(1.78,1.78,9.8,18)).rotateX(Math.PI*.5),Zn),!1,!0);ls.position.set(0,2.12,-1.55),Ce.add(ls);const $i=h(new Ca(1.92,.16,8,16));for(let on=0;on<6;on++){const Dn=g(new k($i,N));Dn.position.set(0,2.12,-5.85+on*1.72),Ce.add(Dn)}const jn=x(new At({color:"#475569",normalMap:p,roughnessMap:f,roughness:.64,metalness:.35,envMapIntensity:1.15})),St=g(new k(h(new Te(Pe.deckHalfWidthM*2.02,.28,Pe.deckHalfLengthM*2)),jn));St.position.set(0,Pe.deckHeightM-.14,0),Ce.add(St);const Gt=h(new Te(Pe.deckHalfWidthM*1.62,.04,1.4));for(let on=-3;on<=3;on++){const Dn=g(new k(Gt,on%2===0?N:B));Dn.position.set(0,Pe.deckHeightM+.01,on*2.3),Ce.add(Dn)}Xn=x(new At({color:"#22d3ee",emissive:"#06b6d4",emissiveIntensity:1.85,roughness:.22,metalness:.3,envMapIntensity:1.3}));const Jn=h(new Te(.18,.22,Pe.deckHalfLengthM*2.02)),ao=h(new Te(.16,.44,.16));for(let on=-1;on<=1;on+=2){const Dn=g(new k(Jn,Xn));Dn.position.set(on*Pe.deckHalfWidthM,Pe.deckHeightM+.24,0),Ce.add(Dn);for(let Oi=-4;Oi<=4;Oi++){const Va=g(new k(ao,N));Va.position.set(on*Pe.deckHalfWidthM,Pe.deckHeightM+.18,Oi*2.15),Ce.add(Va)}}const kr=h(new Te(Pe.deckHalfWidthM*2.02,.2,.18)),Gr=g(new k(kr,Xn));Gr.position.set(0,Pe.deckHeightM+.24,-Pe.deckHalfLengthM),Ce.add(Gr);const op=g(new k(kr,z));op.position.set(0,Pe.deckHeightM+.24,Pe.deckHalfLengthM),Ce.add(op);const ap=[7.2,3.3,1.75,-5.85,-7.45];for(let on=0;on<ap.length;on++)for(let Dn=-1;Dn<=1;Dn+=2){const Oi=new It;Oi.position.set(Dn*2.86,ui,ap[on]);const Va=g(new k(Qe,D)),Vr=g(new k(ut,B)),Lc=g(new k(dt,F)),Wr=g(new k(dt,F));Wr.rotation.x=Math.PI*.5,Oi.add(Va,Vr,Lc,Wr),Ce.add(Oi),Ct.push(Oi)}for(let on=0;on<Pe.plates.length;on++){const Dn=on<2,Oi=Dn?.48:4.1,Va=1.92,Vr=Dn?3.65:.48,Lc=x(new ei({color:"#f59e0b",emissive:"#78350f",emissiveIntensity:.65,map:o,normalMap:a,roughnessMap:r,metalness:.78,roughness:.28,clearcoat:.65,clearcoatRoughness:.16,envMapIntensity:1.45})),Wr=g(M(new k(h(new Te(Oi,Va,Vr)),Lc))),gg=g(new k(h(new Te(Dn?Oi+.08:Oi*.92,.22,Dn?Vr*.92:Vr+.08)),N));Wr.add(gg),_t.push(Wr),Mn.push(Lc)}}else{const pt=Pe.role==="HEAT_INTERCEPTOR";cs=.66;const oo=P(3.1,5.7,cs);Ro=oo.mesh,Lo=oo.mat;const Dt=x(new ei({color:pt?"#1e293b":"#991b1b",map:o,normalMap:a,roughnessMap:r,metalness:.78,roughness:.26,clearcoat:1,clearcoatRoughness:.1,envMapIntensity:1.55})),Po=x(new ei({color:pt?"#dc2626":"#3b4a5e",map:o,normalMap:a,roughnessMap:r,metalness:.68,roughness:.3,clearcoat:.9,clearcoatRoughness:.14,envMapIntensity:1.45})),xt=g(new k(h(new Te(2.28,.72,4.78)),Dt));xt.position.set(0,.58,0);const Mt=g(new k(h(new Te(1.88,.5,2.35)),Po));Mt.position.set(0,1.12,-.35);const Xe=g(new k(h(new Te(2.14,.3,1.48)),Po));Xe.position.set(0,.88,1.38),Xe.rotation.x=.16;const Sn=g(new k(h(new Te(1.74,.36,.68)),G),!1,!0);Sn.position.set(0,1.12,.72),Sn.rotation.x=-.55;const si=g(new k(h(new Te(2.42,.36,.34)),N));si.position.set(0,.44,2.48);const $n=g(new k(h(new Te(2.3,.1,.42)),Dt));$n.position.set(0,1.18,-2.26);const Mi=x(new At({color:"#ef4444",emissive:"#dc2626",emissiveIntensity:2.2,roughness:.2,metalness:.1})),ft=g(new k(h(new Te(1.96,.14,.08)),Mi),!1,!0);ft.position.set(0,.72,-2.42);const Tn=x(new At({color:pt?"#e0f2fe":"#fef08a",emissive:pt?"#bae6fd":"#fef08a",emissiveIntensity:2.6,roughness:.12})),Zn=new k(h(new Te(.42,.14,.08)),Tn);Zn.position.set(-.74,.64,2.42);const ls=new k(h(new Te(.42,.14,.08)),Tn);if(ls.position.set(.74,.64,2.42),Ce.add(xt,Mt,Xe,Sn,si,$n,ft,Zn,ls),pt){hi=x(new At({color:"#ef4444",emissive:"#ff2222",emissiveIntensity:3.6,roughness:.15,metalness:.1})),qi=x(new At({color:"#22d3ee",emissive:"#22f3ff",emissiveIntensity:3.6,roughness:.15,metalness:.1}));const jn=g(new k(h(new Te(1.52,.14,.34)),N));jn.position.set(0,1.44,.05);const St=new k(h(new Te(.62,.18,.36)),hi);St.position.set(-.42,1.5,.05);const Gt=new k(h(new Te(.62,.18,.36)),qi);Gt.position.set(.42,1.5,.05);const Jn=h(new wi(1.6,1.2));Co=new k(Jn,x(new en({map:s,color:new ce("#ef4444").multiplyScalar(1.8),transparent:!0,opacity:.62,blending:gn,depthWrite:!1,side:On,toneMapped:!1}))),Co.position.set(-.42,1.66,.05),Ts=new k(Jn,x(new en({map:s,color:new ce("#22d3ee").multiplyScalar(1.8),transparent:!0,opacity:.62,blending:gn,depthWrite:!1,side:On,toneMapped:!1}))),Ts.position.set(.42,1.66,.05),Ce.add(jn,St,Gt,Co,Ts)}else{const jn=g(new k(h(new Te(1.22,.22,.44)),N));jn.position.set(0,1.48,-.25);const St=h(new Kt(.055,.055,1.25,6)).rotateX(Math.PI*.5),Gt=g(new k(St,F));Gt.position.set(-.26,1.56,.32);const Jn=g(new k(St,F));Jn.position.set(.26,1.56,.32),hi=x(new At({color:"#f59e0b",emissive:"#fbbf24",emissiveIntensity:3.6,roughness:.15,metalness:.1}));const ao=new k(h(new Te(.32,.16,.28)),hi);ao.position.set(0,1.64,-.25),Ce.add(jn,Gt,Jn,ao)}const $i=[[-1.12,1.48],[1.12,1.48],[-1.12,-1.48],[1.12,-1.48]];for(let jn=0;jn<4;jn++){const St=new It;St.position.set($i[jn][0],ui,$i[jn][1]);const Gt=g(new k(et,D)),Jn=g(new k(Ut,I));St.add(Gt,Jn),Ce.add(St),Ct.push(St)}}Ft.push({group:Ce,shadow:Ro,shadowMat:Lo,shadowBaseOpacity:cs,role:Pe.role,wheels:Ct,wheelRadius:ui,wheelAngle:0,vatCoreMat:Wn,deckRailMat:Xn,flasherLeftMat:hi,flasherRightMat:qi,flasherGlowLeft:Co,flasherGlowRight:Ts,plates:_t,plateMats:Mn,plateRotX:new Float32Array(pl),plateRotY:new Float32Array(pl),plateRotZ:new Float32Array(pl),plateInitialized:new Uint8Array(pl)})}const kt=M(new It),En=P(1.55,1.55,.65),Tt=En.mesh,it=En.mat,nn=new It;nn.position.set(0,.96,0),kt.add(nn);const yt=x(new ei({color:"#1b2434",map:c,normalMap:l,roughnessMap:u,roughness:.76,metalness:.12,sheen:.85,sheenRoughness:.5,sheenColor:"#94a3b8",envMapIntensity:1.15})),Cn=x(new ei({color:"#cbd5e1",map:o,normalMap:a,roughnessMap:r,roughness:.28,metalness:.82,clearcoat:.5,clearcoatRoughness:.18,envMapIntensity:1.5})),An=x(new At({color:"#3b495e",map:o,normalMap:a,roughnessMap:r,roughness:.38,metalness:.72,envMapIntensity:1.3})),Vn=g(new k(h(new Te(.56,.62,.32)),Cn));Vn.position.set(0,.24,0);const Rn=g(new k(h(new Kt(.24,.28,.16,8)),yt));Rn.position.set(0,.56,-.02);const Yt=g(new k(h(new Te(.52,.12,.34)),N));Yt.position.set(0,-.06,0),nn.add(Vn,Rn,Yt);const vn=new It;vn.position.set(0,.48,-.16);const Xi=g(new k(h(new Te(.64,.96,.08)),yt));Xi.position.set(0,-.48,-.08);const Ln=g(new k(h(new Te(.28,.88,.07)),yt));Ln.position.set(-.34,-.45,-.02),Ln.rotation.y=.35;const _n=g(new k(h(new Te(.28,.88,.07)),yt));_n.position.set(.34,-.45,-.02),_n.rotation.y=-.35,vn.add(Xi,Ln,_n),nn.add(vn);const Pn=g(new k(h(new Te(.3,.32,.34)),An));Pn.position.set(0,.78,.02);const li=g(new k(h(new Te(.34,.1,.4)),yt));li.position.set(0,.94,0);const ii=x(new At({color:"#7dd3fc",emissive:"#38f9ff",emissiveIntensity:1.8,roughness:.12,metalness:.15})),vi=g(new k(h(new Te(.26,.065,.06)),ii),!1,!0);vi.position.set(0,.79,.19),nn.add(Pn,li,vi);const ss=new It;ss.position.set(0,.28,-.22);const Ao=g(new k(h(new Te(.42,.26,.08)),N));ss.add(Ao);const Hs=[],ks=[],ea=h(new Kt(.048,.048,.32,10)),Gs=h(new Kt(.036,.036,.28,10)),ta=x(new ei({color:"#cbd5e1",roughness:.06,metalness:.05,clearcoat:1,clearcoatRoughness:.05,ior:1.5,transparent:!0,opacity:.38,envMapIntensity:1.85,depthWrite:!1}));for(let ne=0;ne<3;ne++){const Pe=(ne-1)*.13,Ce=g(new k(ea,ta),!1,!0);Ce.position.set(Pe,.04,-.06),Ce.rotation.z=(ne-1)*.1;const Ct=x(new At({color:"#0891b2",emissive:"#0891b2",emissiveIntensity:2.3,roughness:.16,metalness:.1})),_t=g(new k(Gs,Ct));_t.position.set(Pe,.04,-.06),_t.rotation.z=(ne-1)*.1,ss.add(Ce,_t),Hs.push(Ct),ks.push(_t)}nn.add(ss);const Vs=h(new Te(.18,.56,.2)),to=h(new Te(.2,.34,.28)),os=new It;os.position.set(-.16,-.1,0);const na=g(new k(Vs,An));na.position.set(0,-.28,0);const ia=g(new k(to,N));ia.position.set(0,-.7,.04),os.add(na,ia);const gs=new It;gs.position.set(.16,-.1,0);const no=g(new k(Vs,An));no.position.set(0,-.28,0);const To=g(new k(to,N));To.position.set(0,-.7,.04),gs.add(no,To),nn.add(os,gs);const vs=h(new Te(.24,.18,.24)),_s=h(new Te(.15,.58,.16)),_i=new It;_i.position.set(-.38,.44,0),_i.add(g(new k(vs,Cn)));const io=g(new k(_s,yt));io.position.set(0,-.28,.04),_i.add(io);const Bn=new It;Bn.position.set(.38,.44,0),Bn.add(g(new k(vs,Cn)));const Ws=g(new k(_s,yt));Ws.position.set(0,-.28,.04),Bn.add(Ws);const bo=new It;bo.position.set(.02,-.52,.12);const xs=g(new k(h(new Te(.08,.08,.34)),N)),sa=g(new k(h(new Te(.32,.08,.08)),F));sa.position.set(0,0,.18);const Ii=x(new ei({color:"#e2e8f0",map:o,normalMap:a,roughnessMap:r,emissive:"#334155",emissiveIntensity:.45,metalness:.9,roughness:.16,clearcoat:.65,clearcoatRoughness:.12,envMapIntensity:1.65})),cn=x(new At({color:"#e2e8f0",emissive:"#64748b",emissiveIntensity:.65,roughness:.16,metalness:.35})),wo=g(new k(h(new Te(.06,.16,1.56)),Ii));wo.position.set(0,0,.96);const oa=g(new k(h(new Te(.025,.21,1.48)),cn),!1,!0);oa.position.set(0,.02,.98),bo.add(xs,sa,wo,oa),Bn.add(bo),nn.add(_i,Bn);const de=h(new wa(.95,2.15,20,1,-1.15,2.3));de.rotateX(-Math.PI*.5),de.rotateY(-Math.PI*.5);const Ze=x(new en({color:new ce("#22d3ee").multiplyScalar(2.1),side:On,transparent:!0,opacity:0,blending:gn,depthWrite:!1,toneMapped:!1})),Ae=new k(de,Ze);Ae.position.set(0,1.05,.18),Ae.visible=!1,kt.add(Ae);const ot=x(new en({color:"#14b8a6",transparent:!0,opacity:.3,wireframe:!0,depthWrite:!1})),$e=new k(h(new ah(1.36,1)),ot);$e.position.set(0,1.02,0),$e.visible=!1,kt.add($e);const je=x(new en({color:new ce("#22d3ee").multiplyScalar(1.9),side:On,transparent:!0,opacity:.85,blending:gn,depthWrite:!1,toneMapped:!1})),ht=h(new wa(1.35,2.05,28));ht.rotateX(-Math.PI*.5);const Je=M(new k(ht,je));Je.visible=!1;const Rt=x(new en({color:new ce("#38f9ff").multiplyScalar(1.75),side:On,transparent:!0,opacity:.55,blending:gn,depthWrite:!1,toneMapped:!1})),In=h(new wa(1.85,2.35,36));In.rotateX(-Math.PI*.5);const xi=M(new k(In,Rt));xi.visible=!1;const Ni=M(new It),re=P(5.2,5.8,.72),Ue=re.mesh,tt=re.mat,ye=new It;ye.position.set(0,1.32,0),Ni.add(ye);const Lt=x(new ei({color:"#1b2638",map:c,normalMap:l,roughnessMap:u,emissive:"#083344",emissiveIntensity:.65,roughness:.34,metalness:.38,iridescence:.88,iridescenceIOR:1.38,clearcoat:.85,clearcoatRoughness:.16,envMapIntensity:1.5})),Ht=x(new ei({color:"#293a52",map:c,normalMap:l,roughnessMap:u,emissive:"#06b6d4",emissiveIntensity:.42,roughness:.3,metalness:.45,iridescence:.88,iridescenceIOR:1.38,clearcoat:.85,clearcoatRoughness:.16,envMapIntensity:1.5})),zt=x(new At({color:"#22d3ee",emissive:"#22d3ee",emissiveIntensity:3.2,roughness:.12,metalness:.1})),Di=g(new k(h(new br(1.18,0)),Lt));Di.scale.set(1.22,.92,1.15),Di.position.set(0,.22,.62);const Ms=g(new k(h(new br(.95,0)),Lt));Ms.scale.set(1.02,.72,1.48),Ms.position.set(0,-.05,-.78),ye.add(Di,Ms);const as=h(new Te(1.58,.32,.46));for(let ne=0;ne<4;ne++){const Pe=1.05-ne*.14,Ce=g(new k(as,Ht));Ce.scale.set(Pe,Pe,1),Ce.position.set(0,.8-ne*.16,.88-ne*.64),Ce.rotation.x=-.18,ye.add(Ce);const Ct=g(new k(h(new zi(.16,.85,5)),Ht));Ct.position.set(0,1.16-ne*.16,.78-ne*.64),Ct.rotation.x=-.62,ye.add(Ct)}const Yi=new It;Yi.position.set(0,.14,1.88);const so=g(new k(h(new zi(.82,1.52,6)),Lt));so.rotation.x=Math.PI*.5,so.scale.set(1.08,1,.78),Yi.add(so);for(let ne=-1;ne<=1;ne+=2){const Pe=g(new k(h(new zi(.12,.78,5)),$));Pe.position.set(ne*.44,-.18,.56),Pe.rotation.set(Math.PI*.46,0,-ne*.25),Yi.add(Pe);const Ce=g(new k(h(new Is(.1,8,8)),zt),!1,!0);Ce.position.set(ne*.34,.22,.32);const Ct=g(new k(h(new Is(.065,6,6)),zt),!1,!0);Ct.position.set(ne*.48,.12,.1),Yi.add(Ce,Ct)}ye.add(Yi);const Ss=new It;Ss.position.set(0,.96,.22);const rs=x(new At({color:"#22d3ee",normalMap:l,roughnessMap:u,emissive:"#06b6d4",emissiveIntensity:3,roughness:.18,metalness:.12,envMapIntensity:1.2})),aa=g(new k(h(new Is(.62,12,12)),rs));aa.scale.set(1.08,.85,1.25);const za=g(new k(h(new Is(.36,10,10)),rs));za.position.set(-.48,-.05,.06);const xn=g(new k(h(new Is(.36,10,10)),rs));xn.position.set(.48,-.05,.06);const ra=w(2.5,"#38f9ff",.6);Ss.add(aa,za,xn,ra),ye.add(Ss);const Ba=[],Br=[[-1.12,.88,!0],[1.12,.88,!0],[-1.02,-.96,!1],[1.02,-.96,!1]],Hr=h(new Te(.38,1.15,.42)),Ha=h(new Te(.28,1.28,.3)),ka=h(new zi(.085,.52,5));ka.rotateX(Math.PI*.5);for(let ne=0;ne<4;ne++){const Pe=Br[ne],Ce=Pe[0]<0?-1:1,Ct=Pe[2],_t=new It;_t.position.set(Pe[0],-.02,Pe[1]);const Mn=g(new k(Hr,Ht));Mn.position.set(Ce*.28,-.35,.1),Mn.rotation.z=Ce*.52;const Wn=new It;Wn.position.set(Ce*.56,-.68,.18);const Xn=g(new k(Ha,Lt));Xn.position.set(Ce*.08,-.56,.12),Xn.rotation.z=-Ce*.14;for(let hi=-1;hi<=1;hi++){const qi=g(new k(ka,$));qi.position.set(Ce*.1+hi*.12,-1.16,.36),qi.rotation.x=.28,Wn.add(qi)}Wn.add(Xn),_t.add(Mn,Wn),ye.add(_t),Ba.push({hip:_t,knee:Wn,side:Ce,isFront:Ct})}const ca=[],sp=[[-.92,.38,-.25,-.95],[.92,.38,-.25,.95],[-.58,.15,-1.62,-2.55],[.58,.15,-1.62,2.55]],la=h(new Kt(.14,.19,.85,7));la.rotateX(Math.PI*.5),la.translate(0,0,.42);for(let ne=0;ne<4;ne++){const Pe=sp[ne],Ce=[];let Ct=ye;for(let _t=0;_t<4;_t++){const Mn=new It;_t===0?(Mn.position.set(Pe[0],Pe[1],Pe[2]),Mn.rotation.y=Pe[3]):Mn.position.set(0,0,.78);const Wn=1-_t*.18,Xn=g(new k(la,_t===3?rs:Ht));Xn.scale.set(Wn,Wn,1),Mn.add(Xn),Ct.add(Mn),Ce.push(Mn),Ct=Mn}ca.push({segments:Ce,baseYaw:Pe[3],phaseOffset:ne*1.55})}const ys=x(new en({color:new ce("#ef4444").multiplyScalar(1.9),side:On,transparent:!0,opacity:.82,blending:gn,depthWrite:!1,toneMapped:!1})),Xs=h(new wa(2.35,3.35,32));Xs.rotateX(-Math.PI*.5);const Es=M(new k(Xs,ys));Es.visible=!1;let Ga=0,Nn=0,hn=new U(0,1.8,0),As=!1;function Ki(ne,Pe,Ce){const Ct=Ei(Pe,0,.1),_t=ne.rig;W.position.set(_t.pos.x,_t.pos.y,_t.pos.z),W.rotation.set(_t.pitch,_t.yaw,_t.roll,"YXZ");const Wn=1/(1+Math.max(0,_t.pos.y-.52)*.45),Xn=.85+.15*Wn;oe.position.set(_t.pos.x,.03,_t.pos.z),oe.rotation.y=_t.yaw,oe.scale.set(Xn,1,Xn),be.opacity=.72*Wn;const hi=Math.sin(_t.yaw),qi=Math.cos(_t.yaw);Ge.position.set(_t.pos.x+hi*8.4,.04,_t.pos.z+qi*8.4),Ge.rotation.y=_t.yaw,Ee.intensity=24+ne.weather.stormIntensity*12,Ga+=(3.2+Math.abs(_t.speedMph)*.55)*Ct,ie.rotation.z=Ga,Be.rotation.z=Ga*1.25;const Ts=ne.input.brake>.05||ne.input.handbrake?1:_t.drifting?.55:0;E.emissive.copy(Jy).lerp(Qy,Ts),E.emissiveIntensity=.65+Ts*2.75,he.opacity=.18+Ts*.64;const Ro=1+Ts*.45;We.scale.set(Ro,Ro,1),Oe.scale.set(Ro,Ro,1);for(let xt=0;xt<4;xt++){const Mt=_t.wheels[xt],Xe=Xt[xt],Sn=Ei(.44-_t.currentRideHeightM+Mt.compression*.16,-.62,.2);Xe.pivot.position.set(Mt.localOffset.x,Sn,Mt.localOffset.z),Xe.pivot.rotation.y=xt<2?_t.steerAngleRad:0,Xe.spinGroup.rotation.x=Mt.spinAngleRad,Xe.caliperMat.emissive.copy(eE).lerp(tE,Ts),Xe.caliperMat.emissiveIntensity=.7+Ts*2.7}const Lo=_t.nitroActive;if(qn.visible=Lo,T.visible=Lo,nt.visible=Lo,Lo){const xt=.85+Math.sin(Ce*52)*.24+Math.cos(Ce*37)*.12;qn.scale.set(1+(xt-1)*.3,1+(xt-1)*.3,1.15*xt),T.scale.set(1+(xt-1)*.3,1+(xt-1)*.3,1.15*xt),nt.intensity=16+xt*6}else nt.intensity=0;H.visible=_t.mountedTrophy==="KRAKEN_HOUND_HEAD",H.visible&&(q.color.copy(zo).lerp(tu,.35+.35*Math.sin(Ce*4.5)),q.emissive.copy(q.color)),W.updateMatrixWorld(!0);const cs=ne.harpoon;if(lt.visible=cs.status==="STOWED",(cs.status==="RETRACTING"||ne.input.harpoonReelHeld)&&(zn.rotation.x+=Ct*18),cs.status!=="STOWED"){bt.getWorldPosition(fl),Bf.copy(W.quaternion).invert(),va.set(cs.tipPos.x-fl.x,cs.tipPos.y-fl.y,cs.tipPos.z-fl.z),va.applyQuaternion(Bf);const xt=Math.atan2(va.x,va.z),Mt=Math.hypot(va.x,va.z),Xe=Ei(-Math.atan2(va.y,Math.max(.05,Mt)),-.95,.38),Sn=Ei(Ct*14,0,1);let si=xt-bt.rotation.y;for(;si>Math.PI;)si-=Math.PI*2;for(;si<-Math.PI;)si+=Math.PI*2;bt.rotation.y+=si*Sn,qt.rotation.x+=(Xe-qt.rotation.x)*Sn}else{const xt=Ei(Ct*6,0,1);let Mt=-bt.rotation.y;for(;Mt>Math.PI;)Mt-=Math.PI*2;for(;Mt<-Math.PI;)Mt+=Math.PI*2;bt.rotation.y+=Mt*xt,qt.rotation.x+=(-.05-qt.rotation.x)*xt}if(mt.visible=_t.overwatchFlashTimerSec>0,mt.visible){const xt=.78+Math.sin(Ce*70)*.32;mt.scale.set(xt,xt,xt),mt.rotation.z=Ce*14}W.updateMatrixWorld(!0),Bt.getWorldPosition(hn),As=!0;let ui=null;for(let xt=0;xt<ne.convoy.length&&xt<Ft.length;xt++){const Mt=ne.convoy[xt],Xe=Ft[xt];Mt.role==="ICHOR_TANKER"&&(ui=Mt);const Sn=Mt.disabled&&Mt.role==="HEAT_INTERCEPTOR";if(Xe.group.visible=!Sn,Xe.shadow.visible=!Sn,Sn)continue;Xe.group.position.set(Mt.pos.x,Mt.pos.y,Mt.pos.z),Xe.group.rotation.y=Mt.yaw;const $n=1/(1+Math.max(0,Mt.pos.y)*.42),Mi=.85+.15*$n;Xe.shadow.position.set(Mt.pos.x,.03,Mt.pos.z),Xe.shadow.rotation.y=Mt.yaw,Xe.shadow.scale.set(Mi,1,Mi),Xe.shadowMat.opacity=Xe.shadowBaseOpacity*$n,Xe.wheelAngle+=Mt.speedMps/Xe.wheelRadius*Ct,(Xe.wheelAngle>Math.PI*2||Xe.wheelAngle<-Math.PI*2)&&(Xe.wheelAngle%=Math.PI*2);for(let ft=0;ft<Xe.wheels.length;ft++)Xe.wheels[ft].rotation.x=Xe.wheelAngle;if(Xe.role==="ICHOR_TANKER"){Xe.vatCoreMat&&(Xe.vatCoreMat.emissiveIntensity=2.3+.45*Math.sin(Ce*4)),Xe.deckRailMat&&(Mt.hijacked?Xe.deckRailMat.color.copy(tu).lerp(zo,.5+.5*Math.sin(Ce*6)):Xe.deckRailMat.color.copy(oc),Xe.deckRailMat.emissive.copy(Xe.deckRailMat.color));for(let ft=0;ft<Mt.plates.length&&ft<Xe.plates.length;ft++){const Tn=Mt.plates[ft],Zn=Xe.plates[ft],ls=Xe.plateMats[ft];Zn.position.set(Tn.worldPos.x,Tn.worldPos.y,Tn.worldPos.z);const $i=Ei(1-Tn.armorIntegrity,0,1);if(ls.color.copy(nE).lerp(iE,$i),ls.emissiveIntensity=.55+$i*1.4,Tn.detached){Xe.plateInitialized[ft]===0&&(Xe.plateInitialized[ft]=1,Xe.plateRotX[ft]=0,Xe.plateRotY[ft]=Mt.yaw,Xe.plateRotZ[ft]=0);const jn=Math.hypot(Tn.worldVel.x,Tn.worldVel.y,Tn.worldVel.z),St=ft%2===0?1:-1;if(Tn.worldPos.y>.32||jn>1.2){const Gt=Ei(jn*.22,.2,6.8);Xe.plateRotX[ft]+=St*Gt*1.35*Ct,Xe.plateRotY[ft]+=St*Gt*.92*Ct,Xe.plateRotZ[ft]+=-St*Gt*1.65*Ct}Zn.rotation.set(Xe.plateRotX[ft],Xe.plateRotY[ft],Xe.plateRotZ[ft],"XYZ")}else Xe.plateInitialized[ft]=0,Zn.rotation.set(0,Mt.yaw,0,"XYZ")}}else if(Xe.role==="HEAT_INTERCEPTOR"){const ft=Math.sin(Ce*20+xt*2.1)>0;Xe.flasherLeftMat&&Xe.flasherRightMat&&(Xe.flasherLeftMat.color.copy(ft?Vf:Wf),Xe.flasherLeftMat.emissive.copy(ft?Vf:Wf),Xe.flasherLeftMat.emissiveIntensity=ft?3.6:.15,Xe.flasherRightMat.color.copy(ft?Yf:Xf),Xe.flasherRightMat.emissive.copy(ft?Yf:Xf),Xe.flasherRightMat.emissiveIntensity=ft?.15:3.6),Xe.flasherGlowLeft&&Xe.flasherGlowRight&&(Xe.flasherGlowLeft.visible=ft,Xe.flasherGlowRight.visible=!ft)}else if(Xe.flasherLeftMat){const ft=Math.sin(Ce*12+xt*1.7)>0;Xe.flasherLeftMat.color.copy(ft?Kf:qf),Xe.flasherLeftMat.emissive.copy(ft?Kf:qf),Xe.flasherLeftMat.emissiveIntensity=ft?3.6:.2}}const pt=ne.stalker,oo=pt.posture!=="IN_RIG";if(kt.visible=oo,Tt.visible=oo,oo){kt.position.set(pt.pos.x,pt.pos.y,pt.pos.z),kt.rotation.y=pt.yaw;const xt=pt.posture==="BOARDED_ROOF"&&ui!==null,Mt=xt&&ui?ui.pos.y+ui.deckHeightM+.03:.03;Tt.position.set(pt.pos.x,Mt,pt.pos.z);const Xe=xt&&ui?pt.vel.x-ui.vel.x:pt.vel.x,Sn=xt&&ui?pt.vel.z-ui.vel.z:pt.vel.z,si=Math.hypot(Xe,Sn);if(pt.berserkActive){const St=.5+.5*Math.sin(Ce*14);ii.color.copy(kf).lerp(ac,St),ii.emissive.copy(ii.color),ii.emissiveIntensity=2.8+St*1}else pt.witchSightActive?(ii.color.copy(zo),ii.emissive.copy(zo),ii.emissiveIntensity=2.6):(ii.color.copy($y),ii.emissive.copy(oc),ii.emissiveIntensity=1.65);const $n=Ei(pt.toxicity/100,0,1),Mi=$n>=.75?.5+.5*Math.sin(Ce*12):0;for(let St=0;St<3;St++){const Gt=Ei(.22+$n*.78,.22,1);ks[St].scale.y=Gt,ks[St].position.y=.04-(1-Gt)*.14,$n<.75?ml.copy(Zy).lerp(jy,$n/.75):ml.copy(kf).lerp(ac,Mi),Hs[St].color.copy(ml),Hs[St].emissive.copy(ml),Hs[St].emissiveIntensity=1.9+$n*.7+Mi*.8}pt.activeBladeOil==="THERMITE_OIL"?(cn.color.copy(nu),cn.emissive.copy(nu),cn.emissiveIntensity=2.6,Ii.emissive.copy(ac),Ii.emissiveIntensity=1.35):pt.activeBladeOil==="VOLTAIC_BANE_OIL"?(cn.color.copy(zo),cn.emissive.copy(zo),cn.emissiveIntensity=2.6,Ii.emissive.copy(oc),Ii.emissiveIntensity=1.45):(cn.color.copy(qy),cn.emissive.copy($f),cn.emissiveIntensity=.55,Ii.emissive.copy($f),Ii.emissiveIntensity=.35);const ft=Ei(si/9,0,1.4);Nn+=(2.5+si*1.45)*Ct;const Tn=Math.sin(Nn)*.72*Ei(ft,0,1);vn.rotation.x=.16+ft*.58+Math.sin(Ce*5.2)*.08;const Zn=Ei(pt.actionElapsedMs/Math.max(1,pt.actionDurationMs),0,1);if(pt.action==="DODGE_ROLL")nn.rotation.x=Zn*Math.PI*2,nn.position.y=.86+Math.sin(Zn*Math.PI)*.28,os.rotation.x=-.65,gs.rotation.x=-.65,_i.rotation.x=-.85,Bn.rotation.x=-.85,Ae.visible=!1;else if(nn.rotation.x=pt.action==="STAGGERED"?-.32:ft*.1,nn.position.y=.96+Math.abs(Math.sin(Nn))*.045*Ei(ft,0,1),os.rotation.x=Tn,gs.rotation.x=-Tn,pt.action==="LIGHT_1"||pt.action==="LIGHT_2"||pt.action==="HEAVY_3"){const St=pt.action==="LIGHT_2",Gt=pt.action==="HEAVY_3";_i.rotation.set(-.45,0,.2),Gt?(Bn.rotation.set(-2.2+Zn*3.1,0,-.2),Ae.rotation.set(.25,0,Math.PI*.42),Ae.scale.set(1.22,1,1.22)):St?(Bn.rotation.set(-.95,1.15-Zn*2.35,-.35),Ae.rotation.set(-.22,.3-Zn*1.4,-.24),Ae.scale.set(1,1,1)):(Bn.rotation.set(-.95,-1.25+Zn*2.55,.25),Ae.rotation.set(.18,-.4+Zn*1.4,.22),Ae.scale.set(1,1,1)),Ae.visible=Zn>.08&&Zn<.88,Ze.color.copy(pt.activeBladeOil==="THERMITE_OIL"?nu:pt.activeBladeOil==="VOLTAIC_BANE_OIL"?zo:Gt?ac:oc).multiplyScalar(2.1),Ze.opacity=Math.sin(Ei((Zn-.08)/.8,0,1)*Math.PI)*.88}else pt.action==="PARRY_STANCE"?(_i.rotation.set(-1.15,.4,.35),Bn.rotation.set(-1.25,-.55,-.4),Ae.visible=!1):pt.action==="CAST_SIGN"?(_i.rotation.set(-1.45,.1,0),Bn.rotation.set(.35,0,.2),Ae.visible=!1):(_i.rotation.set(-Tn*.8,0,0),Bn.rotation.set(Tn*.65-.22,.12,.12),Ae.visible=!1);const $i=1/(1+(Math.max(0,pt.pos.y-(Mt-.03))+Math.max(0,nn.position.y-.96))*.45),jn=.78+.22*$i;Tt.scale.set(jn,1,jn),it.opacity=.65*$i,$e.visible=pt.kineticWardCharges>0,$e.visible&&($e.rotation.y=Ce*1.4,$e.rotation.x=Math.sin(Ce*.9)*.28,ot.opacity=.24+.12*Math.sin(Ce*5))}else Ae.visible=!1,$e.visible=!1;if(pt.lastCastSignTimerSec>0&&pt.lastCastSign!=="NONE"){Je.visible=!0;const xt=Ei(1-pt.lastCastSignTimerSec/.8,0,1),Mt=.9+xt*4.8;Je.position.set(pt.pos.x,pt.pos.y+.16,pt.pos.z),Je.scale.set(Mt,1,Mt),je.opacity=(1-xt)*.92,pt.lastCastSign==="SLAG_FLARE"?je.color.copy(ac).multiplyScalar(1.9):pt.lastCastSign==="SIREN_HEX"?je.color.copy(Hf).multiplyScalar(1.9):pt.lastCastSign==="KINETIC_WARD"?je.color.copy(tu).multiplyScalar(1.9):je.color.copy(oc).multiplyScalar(1.9)}else Je.visible=!1;if(xi.visible=pt.witchSightActive,pt.witchSightActive){const xt=pt.witchSightPulseTimer*1.35%1,Mt=.9+xt*9.5;xi.position.set(pt.pos.x,pt.pos.y+.14,pt.pos.z),xi.scale.set(Mt,1,Mt),Rt.opacity=(1-xt)*.62}const Dt=ne.beast,Po=Dt.state!=="DORMANT_SPOOR";if(Ni.visible=Po,Ue.visible=Po,Po){Ni.position.set(Dt.pos.x,Dt.pos.y,Dt.pos.z),Ni.rotation.y=Dt.yaw;const xt=Dt.onTankerRoof&&ui?ui.pos.y+ui.deckHeightM+.03:.03;Ue.position.set(Dt.pos.x,xt,Dt.pos.z),Ue.rotation.y=Dt.yaw,Ss.visible=!Dt.glandSevered;const Mt=Dt.state==="TELEGRAPH_VOLTAIC_ARC"||Dt.state==="STRIKE_VOLTAIC_ARC",Xe=Dt.state==="TELEGRAPH_SLAM"||Dt.state==="STRIKE_SLAM";if(Ss.visible){const St=Mt?1.24+.22*Math.sin(Ce*24):1+.1*Math.sin(Ce*5.2);Ss.scale.set(St,St,St),rs.emissiveIntensity=Dt.state==="SLAIN_HARVESTABLE"?.25:Mt?4.2:2.75+.5*Math.sin(Ce*5.2),ra.visible=Dt.state!=="SLAIN_HARVESTABLE"}if(Dt.state==="SLAIN_HARVESTABLE")zt.color.copy(Gf),zt.emissive.copy(Gf),zt.emissiveIntensity=0;else{const St=Xe?oE:sE;zt.color.copy(St),zt.emissive.copy(St),zt.emissiveIntensity=Xe?3.8:3}let Sn=0,si=0,$n=1.32+Math.sin(Ce*3.8)*.08,Mi=3.8,ft=.28;Dt.state==="SLAIN_HARVESTABLE"?($n=.46,si=Math.PI*.44,Sn=.14,Mi=0,ft=0,Lt.emissiveIntensity=.12,Ht.emissiveIntensity=.08):Dt.state==="TELEGRAPH_SLAM"?($n=1.98+Math.sin(Ce*14)*.1,Sn=-.58,Mi=9,ft=.44,Lt.emissiveIntensity=.85,Ht.emissiveIntensity=.72):Dt.state==="STRIKE_SLAM"?($n=.96,Sn=.36,Mi=11,ft=.42):Dt.state==="TELEGRAPH_VOLTAIC_ARC"?($n=1.12+Math.sin(Ce*24)*.06,Sn=.18,Mi=14,ft=.56,Lt.emissiveIntensity=1.25,Ht.emissiveIntensity=1.1):Dt.state==="STRIKE_VOLTAIC_ARC"?($n=1.35,Sn=-.18,Mi=16,ft=.52):Dt.state==="STAGGERED"||Dt.state==="HARPOON_ANCHORED"?(si=Math.sin(Ce*14)*.16,Sn=-.14,Lt.emissiveIntensity=.55,Ht.emissiveIntensity=.42):(Lt.emissiveIntensity=.62,Ht.emissiveIntensity=.42);const Tn=Ei(Ct*11,0,1);ye.position.y+=($n-ye.position.y)*Tn,ye.rotation.x+=(Sn-ye.rotation.x)*Tn,ye.rotation.z+=(si-ye.rotation.z)*Tn;const ls=1/(1+(Math.max(0,Dt.pos.y-(xt-.03))+Math.max(0,ye.position.y-1.32)*.5)*.38),$i=.84+.16*ls;Ue.scale.set($i,1,$i),tt.opacity=.72*ls;const jn=Dt.state==="SLAIN_HARVESTABLE"?0:Xe?12:7.5;for(let St=0;St<4;St++){const Gt=Ba[St],Jn=Ce*jn+St*1.57;Dt.state==="TELEGRAPH_SLAM"&&Gt.isFront?(Gt.hip.rotation.x=-.92+Math.sin(Ce*18+St)*.12,Gt.knee.rotation.x=-.35):Dt.state==="STRIKE_SLAM"&&Gt.isFront?(Gt.hip.rotation.x=.55,Gt.knee.rotation.x=.18):Dt.state==="SLAIN_HARVESTABLE"?(Gt.hip.rotation.x=.25*Gt.side,Gt.knee.rotation.x=.45):(Gt.hip.rotation.x=Math.sin(Jn)*.34,Gt.knee.rotation.x=Math.max(0,-Math.sin(Jn))*.28)}for(let St=0;St<ca.length;St++){const Gt=ca[St];for(let Jn=0;Jn<Gt.segments.length;Jn++){const ao=Gt.segments[Jn];if(ft<=.001)ao.rotation.x=-.18,ao.rotation.y=Jn===0?Gt.baseYaw:.12;else{const kr=Ce*Mi+Gt.phaseOffset+Jn*.72,Gr=.65+Jn*.28;ao.rotation.y=(Jn===0?Gt.baseYaw:0)+Math.sin(kr)*ft*Gr,ao.rotation.x=Math.cos(kr*.85)*ft*.75*Gr}}}if(Es.visible=Dt.telegraphKind!=="NONE",Es.visible){const St=.92+.24*Math.sin(Ce*16);Es.position.set(Dt.pos.x,xt+.06,Dt.pos.z),Es.scale.set(St,1,St),ys.color.copy(Dt.telegraphKind==="VOLTAIC_ARC"?zo:Hf).multiplyScalar(1.9),ys.opacity=.58+.28*Math.abs(Math.sin(Ce*14))}}else Es.visible=!1}function Ys(ne){return As?ne.copy(hn):(Bt.getWorldPosition(ne),ne)}function ha(){for(let ne=0;ne<m.length;ne++)m[ne].dispose();for(let ne=0;ne<_.length;ne++)n.remove(_[ne]);for(let ne=0;ne<d.length;ne++)d[ne].dispose();for(let ne=0;ne<v.length;ne++)v[ne].dispose()}return{update:Ki,getHarpoonTurretWorldPos:Ys,dispose:ha}}const _a=256,hr=128,lE=Math.PI*2,gl=Math.PI*.5,qm=160,$m=240,Zm=120,Qd=Math.hypot(qm,$m,Zm),iu=qm/Qd,hE=$m/Qd,su=Zm/Qd;function Pa(n){return!Number.isFinite(n)||n<=0?0:n>=1?1:n}function mn(n,e,t){return n+(e-n)*t}function Rs(n,e,t){const i=Pa((t-n)/(e-n));return i*i*(3-2*i)}function uE(n){const e=!!(n.capabilities&&n.capabilities.isWebGL2);return e&&n.extensions&&n.extensions.has("OES_texture_float_linear")?"FLOAT":e?"HALF_FLOAT":"UBYTE"}function dE(n,e,t,i,s,o,a,r){const c=Math.max(0,o),l=Math.max(0,a),u=Math.max(0,r);if(n==="FLOAT"&&e){e[s]=c,e[s+1]=l,e[s+2]=u,e[s+3]=1;return}if(n==="HALF_FLOAT"&&t){t[s]=Gc.toHalfFloat(Math.min(65504,c)),t[s+1]=Gc.toHalfFloat(Math.min(65504,l)),t[s+2]=Gc.toHalfFloat(Math.min(65504,u)),t[s+3]=Gc.toHalfFloat(1);return}i&&(i[s]=Math.min(255,Math.round(c/(1+c*.22)*255)),i[s+1]=Math.min(255,Math.round(l/(1+l*.22)*255)),i[s+2]=Math.min(255,Math.round(u/(1+u*.22)*255)),i[s+3]=255)}function Zf(n,e){const t=_a*hr*4,i=n==="FLOAT"?new Float32Array(t):null,s=n==="HALF_FLOAT"?new Uint16Array(t):null,o=n==="UBYTE"?new Uint8Array(t):null;for(let r=0;r<hr;r++){const l=((r+.5)/hr-.5)*Math.PI,u=Math.sin(l),p=Math.cos(l);for(let f=0;f<_a;f++){const v=((f+.5)/_a-.5)*lE,_=p*Math.cos(v),m=u,h=p*Math.sin(v);let x=0,M=0,g=0;if(e==="VICE"){const w=Pa(l/gl),A=Math.exp(-Math.pow(l/.19,2));let C=mn(.085,.032,Math.pow(w,.65)),y=mn(.28,.068,Math.pow(w,.6)),S=mn(.38,.21,Math.pow(w,.75));C=mn(C,1.48,A*.82),y=mn(y,.58,A*.76),S=mn(S,.34,A*.55);const b=Pa(-l/gl),D=mn(.045,.014,Math.pow(b,.55)),I=mn(.145,.042,Math.pow(b,.55)),N=mn(.21,.085,Math.pow(b,.55)),B=Rs(-.04,.04,l);x=mn(D,C,B),M=mn(I,y,B),g=mn(N,S,B);const F=Rs(-.06,-.01,l)*(1-Rs(.09,.16,l));if(F>.001){const z=.5+.5*Math.sin(v*5+Math.cos(v*2)*.9),W=Math.pow(.5+.5*Math.cos(v*9-.6),2.5),j=Rs(.25,.75,z),oe=mn(1.85,.16,j),be=mn(.88,1.55,j),ze=mn(.22,1.95,j),K=F*(.35+.65*W);x+=oe*K,M+=be*K,g+=ze*K}const G=_*iu+m*hE+h*su;if(G>0){const z=Math.pow(G,12),W=Math.pow(G,96),j=Rs(.9955,.9988,G);x+=z*1.45+W*3.8+j*20,M+=z*.86+W*2.65+j*17.2,g+=z*.42+W*1.45+j*12.4}if(l<.02){const z=Math.max(0,(_*iu+h*su)/Math.hypot(iu,su)),W=Math.pow(z,18)*Math.exp(-Math.pow((l+.12)/.16,2));x+=W*.55,M+=W*.34,g+=W*.22}}else{const w=Pa(l/gl),A=.5+.28*Math.sin(_*3.4+h*2.7+m*4.2)+.22*Math.cos(_*6.1-h*5.4+m*7.5),C=.65+.35*A;let y=mn(.11,.036,Math.pow(w,.6))*C,S=mn(.32,.09,Math.pow(w,.58))*C,b=mn(.42,.155,Math.pow(w,.62))*C;const D=Rs(-.06,0,l)*(1-Rs(.12,.24,l)),I=.72+.28*Math.sin(v*4+A*2.2);y=mn(y,.24*I,D*.85),S=mn(S,.96*I,D*.85),b=mn(b,1.18*I,D*.85);const N=Pa(-l/gl),B=mn(.035,.012,Math.pow(N,.6)),F=mn(.125,.048,Math.pow(N,.6)),G=mn(.165,.075,Math.pow(N,.6)),z=Rs(-.04,.04,l);x=mn(B,y,z),M=mn(F,S,z),g=mn(G,b,z);const W=Rs(.22,.36,l)*(1-Rs(.62,.82,l));if(W>.001){const j=Math.pow(Math.max(0,Math.sin(v*2+.75)),10),oe=Math.pow(Math.max(0,Math.cos(v*3-1.15)),14),be=Rs(.38,.88,A),ze=W*Math.min(1,(j*.85+oe*.95)*(.45+.55*be));x+=ze*5.2,M+=ze*7.4,g+=ze*8}}const P=(r*_a+f)*4;dE(n,i,s,o,P,x,M,g)}}let a;return n==="FLOAT"&&i?a=new Hl(i,_a,hr,Ci,Os):n==="HALF_FLOAT"&&s?a=new Hl(s,_a,hr,Ci,Da):a=new Hl(o??new Uint8Array(t),_a,hr,Ci,zs),a.mapping=Xl,a.colorSpace=yo,a.minFilter=mi,a.magFilter=mi,a.generateMipmaps=!1,a.needsUpdate=!0,a}function pE(n){const e=uE(n),t=Zf(e,"VICE"),i=Zf(e,"STORM"),s=new _d(n);s.compileEquirectangularShader();const o=s.fromEquirectangular(t),a=s.fromEquirectangular(i);return t.dispose(),i.dispose(),s.dispose(),{update:(r,c,l)=>{const u=Pa(c.weather.stormIntensity),p=Pa(c.weather.lightningFlash),f=u>=.5?a.texture:o.texture;r.environment!==f&&(r.environment=f),r.environmentIntensity=Math.max(0,l.envIntensity*(1-u*.22+p*1.15))},dispose:()=>{o.dispose(),a.dispose()}}}function jm(){return{qualityTier:"AUTO",activeTier:"HIGH",toneMapping:"AGX",exposure:1.12,envIntensity:1.25,taaEnabled:!0,motionBlurStrength:.65,bloomStrength:.32,bloomThreshold:1.08,contactShadowStrength:.75,atmosphereStrength:1,directionalShadows:!0}}const fE=[.5-.5,.25-.5,.75-.5,.125-.5,.625-.5,.375-.5,.875-.5,.0625-.5],mE=[1/3-.5,2/3-.5,1/9-.5,4/9-.5,7/9-.5,2/9-.5,5/9-.5,8/9-.5],ou=8;function gE(n,e){const t=((n|0)%ou+ou)%ou;e.x=fE[t],e.y=mE[t]}const jf=new U(160,240,120).normalize(),au=new xe(1280,720),ru={x:0,y:0},vl=new jt,cu=new jt,_l=new jt,lu=new U,hu=new xe(.5,.8),uu=new U,vE=new ce("#1f3448"),_E=new ce("#122638"),xE=new ce("#99e6ff"),xl=new ce,rc=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,ME=`
varying vec2 vUv;

uniform sampler2D tColor;
uniform sampler2D tDepth;
uniform mat4 uInvViewProj;
uniform mat4 uPrevViewProj;
uniform vec3 uCameraPos;
uniform vec3 uSunDir;
uniform vec2 uSunScreenDir;
uniform float uStormIntensity;
uniform float uLightningFlash;
uniform float uSpeedMph;
uniform float uMotionBlurStrength;
uniform float uContactShadowStrength;
uniform float uAtmosphereStrength;
uniform vec2 uResolution;
uniform vec3 uFogColor;
uniform float uNear;
uniform float uFar;

float linearizeDepth(float d) {
  float z = d * 2.0 - 1.0;
  return (2.0 * uNear * uFar) / max(0.0001, uFar + uNear - z * (uFar - uNear));
}

vec3 reconstructWorldPos(vec2 uv, float d) {
  vec4 ndc = vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0);
  vec4 worldH = uInvViewProj * ndc;
  return worldH.xyz / max(0.0001, worldH.w);
}

void main() {
  float d = texture2D(tDepth, vUv).r;
  vec3 baseCol = texture2D(tColor, vUv).rgb;
  vec3 worldPos = reconstructWorldPos(vUv, d);
  bool isSky = d >= 0.9997;

  // Depth-aware per-pixel velocity motion blur
  vec3 col = baseCol;
  if (uMotionBlurStrength > 0.01) {
    vec4 prevClip = uPrevViewProj * vec4(worldPos, 1.0);
    vec2 prevUV = (prevClip.xy / max(0.0001, prevClip.w)) * 0.5 + 0.5;
    vec2 vel = (vUv - prevUV) * 0.55 * uMotionBlurStrength;

    vec2 fromCenter = vUv - vec2(0.5, 0.5);
    float distFromCenter = length(fromCenter) * 1.41421356;
    float speedFactor = clamp((uSpeedMph - 65.0) / 85.0, 0.0, 1.0);
    float radialMask = smoothstep(0.28, 0.9, distFromCenter) * speedFactor * uMotionBlurStrength;
    vel += fromCenter * radialMask * 0.032;

    float velLen = length(vel);
    if (velLen > 0.032) {
      vel = vel * (0.032 / velLen);
    }

    if (velLen > 0.0005) {
      float centerLinD = linearizeDepth(d);
      vec3 accum = vec3(0.0, 0.0, 0.0);
      float weightSum = 0.0;
      for (int i = 0; i < 8; i++) {
        float t = (float(i) / 7.0) - 0.5;
        vec2 tapUv = clamp(vUv + vel * t, vec2(0.001, 0.001), vec2(0.999, 0.999));
        vec3 tapCol = texture2D(tColor, tapUv).rgb;
        float tapD = texture2D(tDepth, tapUv).r;
        float w = 1.0;
        if (isSky) {
          w = tapD >= 0.9997 ? 1.0 : 0.05;
        } else if (tapD >= 0.9997) {
          w = 0.15;
        } else {
          float tapLinD = linearizeDepth(tapD);
          float depthDiff = abs(tapLinD - centerLinD) / max(1.0, centerLinD);
          w = 1.0 - smoothstep(0.08, 0.35, depthDiff) * 0.85;
        }
        accum += tapCol * w;
        weightSum += w;
      }
      col = accum / max(0.0001, weightSum);
    }
  }

  // Guard sky dome so crisp HDR sky values stay untouched by fog and contact shadows
  if (isSky) {
    gl_FragColor = vec4(col, 1.0);
    return;
  }

  // Screen-space contact shadows and micro-crevice AO
  if (uContactShadowStrength > 0.01 && d < 0.9995) {
    float centerLinD = linearizeDepth(d);
    vec2 texel = 1.0 / max(uResolution, vec2(1.0, 1.0));
    float distFade = 1.0 - smoothstep(75.0, 240.0, centerLinD);

    if (distFade > 0.001) {
      float ao = 0.0;
      float aoScale = mix(3.5, 1.5, clamp(centerLinD / 80.0, 0.0, 1.0));
      float aoMaxDelta = clamp(centerLinD * 0.035, 0.18, 2.2);

      vec2 sp0 = clamp(vUv + vec2( 0.7071,  0.7071) * texel * (aoScale * 1.2), vec2(0.001, 0.001), vec2(0.999, 0.999));
      vec2 sp1 = clamp(vUv + vec2(-0.9239,  0.3827) * texel * (aoScale * 1.9), vec2(0.001, 0.001), vec2(0.999, 0.999));
      vec2 sp2 = clamp(vUv + vec2(-0.3827, -0.9239) * texel * (aoScale * 2.6), vec2(0.001, 0.001), vec2(0.999, 0.999));
      vec2 sp3 = clamp(vUv + vec2( 0.9239, -0.3827) * texel * (aoScale * 3.3), vec2(0.001, 0.001), vec2(0.999, 0.999));

      float diff0 = centerLinD - linearizeDepth(texture2D(tDepth, sp0).r);
      float diff1 = centerLinD - linearizeDepth(texture2D(tDepth, sp1).r);
      float diff2 = centerLinD - linearizeDepth(texture2D(tDepth, sp2).r);
      float diff3 = centerLinD - linearizeDepth(texture2D(tDepth, sp3).r);

      ao += smoothstep(0.02, 0.14, diff0) * (1.0 - smoothstep(aoMaxDelta * 0.5, aoMaxDelta, diff0));
      ao += smoothstep(0.02, 0.14, diff1) * (1.0 - smoothstep(aoMaxDelta * 0.5, aoMaxDelta, diff1));
      ao += smoothstep(0.02, 0.14, diff2) * (1.0 - smoothstep(aoMaxDelta * 0.5, aoMaxDelta, diff2));
      ao += smoothstep(0.02, 0.14, diff3) * (1.0 - smoothstep(aoMaxDelta * 0.5, aoMaxDelta, diff3));
      ao *= 0.25;

      float contactShadow = 0.0;
      vec2 sunStep = uSunScreenDir * (0.0032 * mix(1.2, 0.55, clamp(centerLinD / 90.0, 0.0, 1.0)));
      float thickness = clamp(centerLinD * 0.028 + 0.18, 0.18, 1.85);
      float bias = clamp(centerLinD * 0.003, 0.015, 0.14);

      for (int s = 1; s <= 6; s++) {
        vec2 rayUv = vUv + sunStep * float(s);
        if (rayUv.x > 0.001 && rayUv.x < 0.999 && rayUv.y > 0.001 && rayUv.y < 0.999) {
          float rayD = texture2D(tDepth, rayUv).r;
          if (rayD < 0.9995) {
            float rayLinD = linearizeDepth(rayD);
            float rayDelta = centerLinD - rayLinD;
            if (rayDelta > bias && rayDelta < thickness) {
              float hitWeight = (1.0 - float(s) / 7.0) * (1.0 - smoothstep(thickness * 0.6, thickness, rayDelta));
              contactShadow = max(contactShadow, hitWeight);
            }
          }
        }
      }

      float occ = 1.0 - clamp(ao * 0.42 + contactShadow * 0.52, 0.0, 0.72) * uContactShadowStrength * distFade;
      col *= occ;
    }
  }

  // Atmospheric aerial perspective + Henyey-Greenstein Mie forward scatter
  if (uAtmosphereStrength > 0.001) {
    vec3 toFrag = worldPos - uCameraPos;
    float dist = length(toFrag);
    vec3 viewDir = toFrag / max(0.0001, dist);

    float heightDensity = exp(-max(0.0, worldPos.y) * 0.045);
    float baseExt = (0.00052 + uStormIntensity * 0.00115) * uAtmosphereStrength;
    float fogFactor = 1.0 - exp(-dist * baseExt * (0.42 + 0.88 * heightDensity));
    fogFactor = clamp(fogFactor, 0.0, 0.92);

    float cosTheta = dot(viewDir, normalize(uSunDir));
    float g = 0.76;
    float g2 = g * g;
    float hg = (1.0 - g2) / (4.0 * 3.14159265 * pow(max(0.001, 1.0 + g2 - 2.0 * g * cosTheta), 1.5));
    vec3 sunScatter = vec3(1.0, 0.78, 0.48) * hg * 0.42 * (1.0 - uStormIntensity * 0.65);
    vec3 stormScatter = vec3(0.16, 0.68, 0.92) * (0.18 * uStormIntensity + 0.45 * uLightningFlash);
    vec3 scatterCol = uFogColor + sunScatter + stormScatter;

    col = mix(col, scatterCol, fogFactor);
  }

  gl_FragColor = vec4(col, 1.0);
}
`,SE=`
varying vec2 vUv;

uniform sampler2D tCurrent;
uniform sampler2D tHistory;
uniform sampler2D tDepth;
uniform mat4 uInvViewProj;
uniform mat4 uPrevViewProj;
uniform vec2 uResolution;
uniform float uTaaActive;
uniform float uSpeedDelta;

void main() {
  vec3 curr = texture2D(tCurrent, vUv).rgb;
  if (uTaaActive < 0.5) {
    gl_FragColor = vec4(curr, 1.0);
    return;
  }

  float d = texture2D(tDepth, vUv).r;
  vec4 ndc = vec4(vUv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0);
  vec4 worldH = uInvViewProj * ndc;
  vec3 worldPos = worldH.xyz / max(0.0001, worldH.w);
  vec4 prevClip = uPrevViewProj * vec4(worldPos, 1.0);
  vec2 prevUV = (prevClip.xy / max(0.0001, prevClip.w)) * 0.5 + 0.5;

  vec2 texel = 1.0 / max(uResolution, vec2(1.0, 1.0));
  vec3 n0 = texture2D(tCurrent, clamp(vUv + vec2(-texel.x, -texel.y), vec2(0.001, 0.001), vec2(0.999, 0.999))).rgb;
  vec3 n1 = texture2D(tCurrent, clamp(vUv + vec2(     0.0, -texel.y), vec2(0.001, 0.001), vec2(0.999, 0.999))).rgb;
  vec3 n2 = texture2D(tCurrent, clamp(vUv + vec2( texel.x, -texel.y), vec2(0.001, 0.001), vec2(0.999, 0.999))).rgb;
  vec3 n3 = texture2D(tCurrent, clamp(vUv + vec2(-texel.x,      0.0), vec2(0.001, 0.001), vec2(0.999, 0.999))).rgb;
  vec3 n4 = texture2D(tCurrent, clamp(vUv + vec2( texel.x,      0.0), vec2(0.001, 0.001), vec2(0.999, 0.999))).rgb;
  vec3 n5 = texture2D(tCurrent, clamp(vUv + vec2(-texel.x,  texel.y), vec2(0.001, 0.001), vec2(0.999, 0.999))).rgb;
  vec3 n6 = texture2D(tCurrent, clamp(vUv + vec2(     0.0,  texel.y), vec2(0.001, 0.001), vec2(0.999, 0.999))).rgb;
  vec3 n7 = texture2D(tCurrent, clamp(vUv + vec2( texel.x,  texel.y), vec2(0.001, 0.001), vec2(0.999, 0.999))).rgb;

  vec3 cMin = min(curr, min(min(min(n0, n1), min(n2, n3)), min(min(n4, n5), min(n6, n7))));
  vec3 cMax = max(curr, max(max(max(n0, n1), max(n2, n3)), max(max(n4, n5), max(n6, n7))));

  bool outOfBounds = prevUV.x < 0.0 || prevUV.x > 1.0 || prevUV.y < 0.0 || prevUV.y > 1.0;
  vec3 hist = texture2D(tHistory, clamp(prevUV, vec2(0.001, 0.001), vec2(0.999, 0.999))).rgb;
  hist = clamp(hist, cMin, cMax);

  float alpha = (outOfBounds || uSpeedDelta > 0.5) ? 0.45 : 0.16;
  vec3 resolved = mix(hist, curr, alpha);
  gl_FragColor = vec4(resolved, 1.0);
}
`,yE=`
varying vec2 vUv;

uniform sampler2D tColor;
uniform float uThreshold;
uniform vec2 uTexelSize;

vec3 sampleCapped(vec2 uv) {
  return min(
    texture2D(tColor, clamp(uv, vec2(0.001, 0.001), vec2(0.999, 0.999))).rgb,
    vec3(12.0, 12.0, 12.0)
  );
}

void main() {
  vec2 off = uTexelSize * 0.5;
  vec3 hdr = (
    sampleCapped(vUv + vec2(-off.x, -off.y)) +
    sampleCapped(vUv + vec2( off.x, -off.y)) +
    sampleCapped(vUv + vec2(-off.x,  off.y)) +
    sampleCapped(vUv + vec2( off.x,  off.y))
  ) * 0.25;

  float luma = dot(hdr, vec3(0.2126, 0.7152, 0.0722));
  float knee = max(0.05, uThreshold * 0.5);
  float soft = luma - uThreshold + knee;
  soft = clamp(soft, 0.0, 2.0 * knee);
  soft = (soft * soft) / max(0.0001, 4.0 * knee);
  float contrib = max(soft, luma - uThreshold);
  contrib = contrib / max(luma, 0.0001);
  vec3 bloom = hdr * max(contrib, 0.0);
  gl_FragColor = vec4(bloom, 1.0);
}
`,EE=`
varying vec2 vUv;

uniform sampler2D tColor;
uniform vec2 uDirection;

void main() {
  vec3 sum = texture2D(tColor, vUv).rgb * 0.22702703;
  vec2 d1 = uDirection * 1.35;
  vec2 d2 = uDirection * 2.70;
  vec2 d3 = uDirection * 4.05;
  vec2 d4 = uDirection * 5.40;

  sum += texture2D(tColor, clamp(vUv + d1, vec2(0.001, 0.001), vec2(0.999, 0.999))).rgb * 0.19459459;
  sum += texture2D(tColor, clamp(vUv - d1, vec2(0.001, 0.001), vec2(0.999, 0.999))).rgb * 0.19459459;
  sum += texture2D(tColor, clamp(vUv + d2, vec2(0.001, 0.001), vec2(0.999, 0.999))).rgb * 0.12162162;
  sum += texture2D(tColor, clamp(vUv - d2, vec2(0.001, 0.001), vec2(0.999, 0.999))).rgb * 0.12162162;
  sum += texture2D(tColor, clamp(vUv + d3, vec2(0.001, 0.001), vec2(0.999, 0.999))).rgb * 0.05405405;
  sum += texture2D(tColor, clamp(vUv - d3, vec2(0.001, 0.001), vec2(0.999, 0.999))).rgb * 0.05405405;
  sum += texture2D(tColor, clamp(vUv + d4, vec2(0.001, 0.001), vec2(0.999, 0.999))).rgb * 0.01621622;
  sum += texture2D(tColor, clamp(vUv - d4, vec2(0.001, 0.001), vec2(0.999, 0.999))).rgb * 0.01621622;

  gl_FragColor = vec4(sum, 1.0);
}
`,AE=`
varying vec2 vUv;

uniform sampler2D tColor;
uniform sampler2D tBloom;
uniform vec2 uResolution;
uniform float uExposure;
uniform float uBloomStrength;
uniform float uUseAgX;
uniform float uChromaticAberration;

vec3 agxDefaultContrastApprox(vec3 x) {
  vec3 x2 = x * x;
  vec3 x4 = x2 * x2;
  return 15.5 * x4 * x2
       - 40.14 * x4 * x
       + 31.96 * x4
       - 6.868 * x2 * x
       + 0.4298 * x2
       + 0.1191 * x
       - 0.00232;
}

vec3 toneMapAgX(vec3 color) {
  mat3 linearSrgbToRec2020 = mat3(
    vec3(0.6274, 0.0691, 0.0164),
    vec3(0.3293, 0.9195, 0.0880),
    vec3(0.0433, 0.0113, 0.8956)
  );
  mat3 agxInsetMatrix = mat3(
    vec3(0.856627153315983, 0.137318972929847, 0.11189821299995),
    vec3(0.0951212405381588, 0.761241990602591, 0.0767994186031903),
    vec3(0.0482516061458583, 0.101439036467562, 0.811302368396859)
  );
  mat3 agxOutsetMatrix = mat3(
    vec3(1.1271005818144368, -0.1413297634984383, -0.14132976349843826),
    vec3(-0.11060664309660323, 1.157823702216272, -0.11060664309660294),
    vec3(-0.016493938717834573, -0.016493938717834257, 1.2519364065950405)
  );
  mat3 rec2020ToLinearSrgb = mat3(
    vec3(1.6605, -0.1246, -0.0182),
    vec3(-0.5876, 1.1329, -0.1006),
    vec3(-0.0728, -0.0083, 1.1187)
  );

  float minEv = -12.47393;
  float maxEv = 4.026069;

  vec3 val = linearSrgbToRec2020 * max(color, vec3(0.0, 0.0, 0.0));
  val = agxInsetMatrix * val;
  val = max(val, vec3(0.000001, 0.000001, 0.000001));
  val = log2(val);
  val = clamp((val - minEv) / (maxEv - minEv), 0.0, 1.0);
  val = agxDefaultContrastApprox(val);

  // Punchy AgX look for crisp saturation and contrast without hue clipping
  float agxLuma = dot(val, vec3(0.2126, 0.7152, 0.0722));
  val = pow(max(val, vec3(0.0, 0.0, 0.0)), vec3(1.12, 1.12, 1.12));
  val = mix(vec3(agxLuma, agxLuma, agxLuma), val, 1.16);

  val = agxOutsetMatrix * val;
  val = pow(max(val, vec3(0.0, 0.0, 0.0)), vec3(2.2, 2.2, 2.2));
  val = rec2020ToLinearSrgb * val;
  return clamp(val, 0.0, 1.0);
}

vec3 toneMapACES(vec3 color) {
  mat3 acesInput = mat3(
    vec3(0.59719, 0.07600, 0.02840),
    vec3(0.35458, 0.90834, 0.13383),
    vec3(0.04823, 0.01566, 0.83777)
  );
  mat3 acesOutput = mat3(
    vec3(1.60475, -0.10208, -0.00327),
    vec3(-0.53108, 1.10813, -0.07276),
    vec3(-0.07367, -0.00605, 1.07602)
  );

  vec3 v = acesInput * max(color / 0.6, vec3(0.0, 0.0, 0.0));
  vec3 a = v * (v + 0.0245786) - 0.000090537;
  vec3 b = v * (0.983729 * v + 0.4329510) + 0.238081;
  return clamp(acesOutput * (a / max(b, vec3(0.0001, 0.0001, 0.0001))), 0.0, 1.0);
}

vec3 linearToSrgb(vec3 c) {
  vec3 lo = c * 12.92;
  vec3 hi = 1.055 * pow(max(c, vec3(0.0, 0.0, 0.0)), vec3(1.0 / 2.4)) - 0.055;
  vec3 cutoff = step(vec3(0.0031308, 0.0031308, 0.0031308), c);
  return mix(lo, hi, cutoff);
}

void main() {
  vec2 texel = 1.0 / max(uResolution, vec2(1.0, 1.0));
  vec3 c = texture2D(tColor, vUv).rgb;
  vec3 n = texture2D(tColor, clamp(vUv + vec2(0.0, texel.y), vec2(0.001, 0.001), vec2(0.999, 0.999))).rgb;
  vec3 s = texture2D(tColor, clamp(vUv - vec2(0.0, texel.y), vec2(0.001, 0.001), vec2(0.999, 0.999))).rgb;
  vec3 e = texture2D(tColor, clamp(vUv + vec2(texel.x, 0.0), vec2(0.001, 0.001), vec2(0.999, 0.999))).rgb;
  vec3 w = texture2D(tColor, clamp(vUv - vec2(texel.x, 0.0), vec2(0.001, 0.001), vec2(0.999, 0.999))).rgb;

  // Contrast-Adaptive Sharpening (CAS mild strength 0.18)
  vec3 minRGB = min(c, min(min(n, s), min(e, w)));
  vec3 maxRGB = max(c, max(max(n, s), max(e, w)));
  vec3 mMin = minRGB / (1.0 + max(minRGB, vec3(0.0, 0.0, 0.0)));
  vec3 mMax = maxRGB / (1.0 + max(maxRGB, vec3(0.0, 0.0, 0.0)));
  vec3 amp = sqrt(clamp(min(mMin, 1.0 - mMax) / max(mMax, vec3(0.0001, 0.0001, 0.0001)), 0.0, 1.0));
  vec3 weight = amp * (-0.18 * 0.25);
  vec3 col = max((c + (n + s + e + w) * weight) / max(1.0 + 4.0 * weight, vec3(0.0001, 0.0001, 0.0001)), vec3(0.0, 0.0, 0.0));

  // Speed and HUD-warp radial chromatic aberration
  if (uChromaticAberration > 0.001) {
    vec2 centered = vUv - vec2(0.5, 0.5);
    vec2 caDir = centered * length(centered) * uChromaticAberration * 0.008;
    float rShift = texture2D(tColor, clamp(vUv + caDir, vec2(0.001, 0.001), vec2(0.999, 0.999))).r;
    float bShift = texture2D(tColor, clamp(vUv - caDir, vec2(0.001, 0.001), vec2(0.999, 0.999))).b;
    col.r = mix(col.r, rShift, 0.85);
    col.b = mix(col.b, bShift, 0.85);
  }

  // Bloom + exposure
  vec3 bloom = texture2D(tBloom, vUv).rgb;
  col = (col + bloom * uBloomStrength) * uExposure;

  // Single-pass tone mapping
  if (uUseAgX > 0.5) {
    col = toneMapAgX(col);
  } else {
    col = toneMapACES(col);
  }

  // Subtle optical lens vignette
  vec2 vDist = (vUv - vec2(0.5, 0.5)) * vec2(1.15, 1.0);
  float vig = smoothstep(0.95, 0.28, dot(vDist, vDist));
  col *= mix(0.78, 1.0, vig);

  // Exact linear-to-sRGB transfer + deterministic high-frequency anti-banding film dither
  col = linearToSrgb(col);
  float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  col += (ign - 0.5) / 255.0;
  col = clamp(col, 0.0, 1.0);

  gl_FragColor = vec4(col, 1.0);
}
`;function TE(n,e,t){const s=n.capabilities.isWebGL2?Da:zs;n.getSize(au);const o=n.getPixelRatio();let a=Math.max(1,Math.round(au.x*o)),r=Math.max(1,Math.round(au.y*o)),c=Math.max(1,Math.floor(a*.5)),l=Math.max(1,Math.floor(r*.5));const u=new Gd(a,r,$o);u.format=Ia,u.minFilter=Bi,u.magFilter=Bi,u.generateMipmaps=!1;const p=new Eo(a,r,{type:s,format:Ci,minFilter:mi,magFilter:mi,generateMipmaps:!1,depthBuffer:!0,stencilBuffer:!1,depthTexture:u,colorSpace:yo});p.stencilBuffer=!1;const f=(te,pe)=>new Eo(te,pe,{type:s,format:Ci,minFilter:mi,magFilter:mi,generateMipmaps:!1,depthBuffer:!1,stencilBuffer:!1,colorSpace:yo}),d=f(a,r),v=f(a,r),_=f(a,r),m=f(c,l),h=f(c,l),x=f(c,l),M=new Nm,g=new Hd(-1,1,1,-1,0,1),P=new wi(2,2),w=new xe(a,r),A=new xe(1/a,1/r),C=new xe(1/c,0),y=new ns({vertexShader:rc,fragmentShader:ME,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{tColor:{value:p.texture},tDepth:{value:u},uInvViewProj:{value:cu},uPrevViewProj:{value:_l},uCameraPos:{value:t.position},uSunDir:{value:jf},uSunScreenDir:{value:hu},uStormIntensity:{value:0},uLightningFlash:{value:0},uSpeedMph:{value:0},uMotionBlurStrength:{value:.65},uContactShadowStrength:{value:.75},uAtmosphereStrength:{value:1},uResolution:{value:w},uFogColor:{value:xl},uNear:{value:t.near},uFar:{value:t.far}}}),S=new ns({vertexShader:rc,fragmentShader:SE,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{tCurrent:{value:d.texture},tHistory:{value:v.texture},tDepth:{value:u},uInvViewProj:{value:cu},uPrevViewProj:{value:_l},uResolution:{value:w},uTaaActive:{value:0},uSpeedDelta:{value:0}}}),b=new ns({vertexShader:rc,fragmentShader:yE,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{tColor:{value:_.texture},uThreshold:{value:1.08},uTexelSize:{value:A}}}),D=new ns({vertexShader:rc,fragmentShader:EE,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{tColor:{value:m.texture},uDirection:{value:C}}}),I=new ns({vertexShader:rc,fragmentShader:AE,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{tColor:{value:_.texture},tBloom:{value:x.texture},uResolution:{value:w},uExposure:{value:1.12},uBloomStrength:{value:.32},uUseAgX:{value:1},uChromaticAberration:{value:0}}}),N=new k(P,y);N.frustumCulled=!1,M.add(N);let B=0,F=!1,G=!0,z=0,W=!1;function j(te,pe){N.material=pe,n.setRenderTarget(te),n.render(M,g)}function oe(te,pe,ue){if(W)return;const Re=Math.max(1,Math.round(te*ue)),He=Math.max(1,Math.round(pe*ue));a=Re,r=He,c=Math.max(1,Math.floor(a*.5)),l=Math.max(1,Math.floor(r*.5)),p.setSize(a,r),u.image.width=a,u.image.height=r,u.needsUpdate=!0,d.setSize(a,r),v.setSize(a,r),_.setSize(a,r),m.setSize(c,l),h.setSize(c,l),x.setSize(c,l),w.set(a,r),A.set(1/a,1/r),F=!1}function be(){F=!1,B=0}function ze(te,pe,ue){if(W)return;const Re=n.toneMapping;n.toneMapping=Js,t.updateMatrixWorld(),vl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),cu.copy(vl).invert(),F||(_l.copy(vl),uu.copy(t.position),z=te.rig.speedMph),lu.copy(jf).transformDirection(t.matrixWorldInverse);const He=lu.x*t.projectionMatrix.elements[0],Ve=lu.y*t.projectionMatrix.elements[5],at=He*He+Ve*Ve;if(at>1e-6){const X=1/Math.sqrt(at);hu.set(He*X,Ve*X)}else hu.set(.5,.866);e.fog!==null?xl.copy(e.fog.color):(xl.copy(vE).lerp(_E,te.weather.stormIntensity),te.weather.lightningFlash>.05&&xl.lerp(xE,te.weather.lightningFlash*.45));const ae=pe.taaEnabled&&pe.activeTier!=="MEDIUM",se=t.projectionMatrix.elements[8],O=t.projectionMatrix.elements[9];ae&&(gE(B,ru),t.projectionMatrix.elements[8]=se+ru.x*2/a,t.projectionMatrix.elements[9]=O+ru.y*2/r),n.setRenderTarget(p),n.render(e,t),t.projectionMatrix.elements[8]=se,t.projectionMatrix.elements[9]=O,y.uniforms.uCameraPos.value=t.position,y.uniforms.uStormIntensity.value=te.weather.stormIntensity,y.uniforms.uLightningFlash.value=te.weather.lightningFlash,y.uniforms.uSpeedMph.value=te.rig.speedMph,y.uniforms.uMotionBlurStrength.value=pe.motionBlurStrength,y.uniforms.uContactShadowStrength.value=pe.contactShadowStrength,y.uniforms.uAtmosphereStrength.value=pe.atmosphereStrength,y.uniforms.uNear.value=t.near,y.uniforms.uFar.value=t.far,j(d,y);const ke=G?v:_,le=G?_:v,Ie=uu.distanceToSquared(t.position),ge=Math.abs(te.rig.speedMph-z)>12||Ie>64?1:0;S.uniforms.tHistory.value=ke.texture,S.uniforms.uTaaActive.value=ae&&F?1:0,S.uniforms.uSpeedDelta.value=ge,j(le,S);const Ye=pe.bloomStrength>.001;Ye&&(b.uniforms.tColor.value=le.texture,b.uniforms.uThreshold.value=pe.bloomThreshold,j(m,b),C.set(1/c,0),D.uniforms.tColor.value=m.texture,j(h,D),C.set(0,1/l),D.uniforms.tColor.value=h.texture,j(x,D));const De=Math.max(0,(te.rig.speedMph-90)/80),R=Math.max(0,te.stalker.hudWarpIntensity),E=Math.min(1,De*.55+R*.75);I.uniforms.tColor.value=le.texture,I.uniforms.tBloom.value=x.texture,I.uniforms.uExposure.value=pe.exposure,I.uniforms.uBloomStrength.value=Ye?pe.bloomStrength:0,I.uniforms.uUseAgX.value=pe.toneMapping==="AGX"?1:0,I.uniforms.uChromaticAberration.value=E,j(null,I),n.toneMapping=Re,_l.copy(vl),uu.copy(t.position),z=te.rig.speedMph,G=!G,F=!0,B=B+1|0}function K(){W||(W=!0,p.dispose(),u.dispose(),d.dispose(),v.dispose(),_.dispose(),m.dispose(),h.dispose(),x.dispose(),P.dispose(),y.dispose(),S.dispose(),b.dispose(),D.dispose(),I.dispose())}return{render:ze,resize:oe,resetHistory:be,dispose:K}}const Bs=Math.PI*2;function Yn(n,e,t,i,s){const o=(n%t+t)%t,a=(e%i+i)%i;let r=Math.imul(o,374761393)+Math.imul(a,668265263)+Math.imul(s,1442695041)|0;return r=Math.imul(r^r>>>13,1274126177),((r^r>>>16)>>>0)/4294967296}function ms(n,e,t,i,s){const o=(n*t%t+t)%t,a=(e*i%i+i)%i,r=Math.floor(o),c=Math.floor(a),l=o-r,u=a-c,p=l*l*(3-2*l),f=u*u*(3-2*u),d=(r+1)%t,v=(c+1)%i,_=Yn(r,c,t,i,s),m=Yn(d,c,t,i,s),h=Yn(r,v,t,i,s),x=Yn(d,v,t,i,s),M=_+(m-_)*p,g=h+(x-h)*p;return M+(g-M)*f}function Vt(n){return n<=0?0:n>=255?255:n|0}function Gi(n){return n<=0?0:n>=1?1:n}function Le(n,e,t){return n+(e-n)*t}function an(n,e,t){const i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)}function Vi(n,e){const t=document.createElement("canvas");return t.width=n,t.height=e,t}function Wi(n,e,t,i,s){const o=new B1(n);return o.colorSpace=e?ki:vo,o.wrapS=t,o.wrapT=i,o.anisotropy=s,o.generateMipmaps=!0,o.minFilter=Vo,o.magFilter=mi,o.needsUpdate=!0,o}function bi(n,e,t){const i=(n-e)/t;return Math.exp(-.5*i*i)}function Jo(n,e,t,i){const s=Vi(e,t),o=s.getContext("2d");if(o){const a=o.createImageData(e,t),r=a.data,c=e*t;for(let l=0;l<c;l++){const u=Vt(n[l]*255),p=l*4;r[p]=u,r[p+1]=u,r[p+2]=u,r[p+3]=255}o.putImageData(a,0,0)}return Wi(s,!1,yn,yn,i)}function Qo(n,e,t,i,s){const o=Vi(e,t),a=o.getContext("2d");if(a){const r=a.createImageData(e,t),c=r.data;for(let l=0;l<t;l++){const u=l===0?t-1:l-1,p=l===t-1?0:l+1,f=u*e,d=l*e,v=p*e;for(let _=0;_<e;_++){const m=_===0?e-1:_-1,h=_===e-1?0:_+1,x=n[f+m],M=n[f+_],g=n[f+h],P=n[d+m],w=n[d+h],A=n[v+m],C=n[v+_],y=n[v+h],S=g+2*w+y-(x+2*P+A),b=A+2*C+y-(x+2*M+g),D=-S*i,I=b*i,N=1,B=1/Math.hypot(D,I,N),F=(d+_)*4;c[F]=Vt((D*B*.5+.5)*255),c[F+1]=Vt((I*B*.5+.5)*255),c[F+2]=Vt((N*B*.5+.5)*255),c[F+3]=255}}a.putImageData(r,0,0)}return Wi(o,!1,yn,yn,s)}function bE(n){const i=Vi(512,512),s=i.getContext("2d"),o=new Float32Array(512*512),a=new Float32Array(512*512);if(s){const r=s.createImageData(512,512),c=r.data;for(let l=0;l<512;l++){const u=l/512,p=u*Bs;for(let f=0;f<512;f++){const d=f/512,v=d*Bs,_=Yn(f,l,512,512,17),m=Yn(f>>1,l>>1,256,256,53),h=ms(d,u,6,6,131),x=ms(d,u,12,12,197),M=.5+.25*Math.sin(v*3+Math.cos(p*2)*1.1)+.25*Math.cos(p*4-Math.sin(v*2)*.9),g=_*.55+m*.3+M*.15,P=bi(d,.16,.028)+bi(d,.22,.028)+bi(d,.34,.028)+bi(d,.4,.028)+bi(d,.6,.028)+bi(d,.66,.028)+bi(d,.78,.028)+bi(d,.84,.028),w=Math.min(1,P),A=h*.65+x*.35+w*.22,C=an(.62,.74,A)*an(.06,.12,d)*an(.94,.88,d),y=an(.08,0,d)+an(.92,1,d),S=Math.abs(Math.sin(p)),b=S<.014?1-S/.014:0;let D=24+g*22-w*8+y*16-b*10,I=28+g*24-w*9+y*13-b*10,N=36+g*28-w*10+y*8-b*11;_>.965&&C<.3&&(D+=24,I+=26,N+=30),D=Le(D,D*.62,C),I=Le(I,I*.66,C),N=Le(N,N*.74,C);const B=.83+(g-.5)*.1+y*.05+b*.06,F=Le(B,.23+(_-.5)*.06,w);let G=Le(F,.14+(M-.5)*.03,C),W=.45+(_*.6+m*.4)*(1-w*.42)*(1-C*.88)*.38-b*.35-w*.06;const j=d>=.032&&d<=.056,oe=d>=.944&&d<=.968;if(j||oe){const He=.85+.15*m;D=Le(D,245,.92*He),I=Le(I,162,.92*He),N=Le(N,20,.92*He),G=Le(G,.46,.85),W+=.06*He}if(d>=.006&&d<=.022||d>=.978&&d<=.994){const He=Math.max(0,Math.sin(p*16));W-=He*.22,(l>>4&1)===0&&(D=Le(D,215,.72),I=Le(I,130,.72),N=Le(N,24,.72),G=Le(G,.72,.7))}u%.5<.24&&(d>=.273&&d<=.283||d>=.717&&d<=.727)&&(D=Le(D,198,.78),I=Le(I,214,.78),N=Le(N,224,.78),G=Le(G,.48,.8),W+=.05);const K=u%.25<.145,te=d>=.493&&d<=.507,pe=d>=.482&&d<=.488||d>=.512&&d<=.518;K&&te?(D=Le(D,232,.96),I=Le(I,250,.96),N=Le(N,255,.96),G=Le(G,.4,.9),W+=.06):K&&pe&&(D=Le(D,34,.92),I=Le(I,211,.92),N=Le(N,238,.92),G=Le(G,.42,.88),W+=.05);const ue=l*512+f;o[ue]=Gi(W),a[ue]=Gi(G);const Re=ue*4;c[Re]=Vt(D),c[Re+1]=Vt(I),c[Re+2]=Vt(N),c[Re+3]=255}}s.putImageData(r,0,0)}return{map:Wi(i,!0,yn,yn,n),normalMap:Qo(o,512,512,2.2,n),roughnessMap:Jo(a,512,512,n)}}function wE(n){const i=Vi(512,512),s=i.getContext("2d"),o=new Float32Array(512*512),a=new Float32Array(512*512);if(s){const r=s.createImageData(512,512),c=r.data;for(let l=0;l<512;l++){const u=l/512,p=u*Bs;for(let f=0;f<512;f++){const d=f/512,v=d*Bs,_=Yn(f,l,512,512,101),m=ms(d,u,16,16,211),h=ms(d+.03*Math.sin(p*4),u+.03*Math.cos(v*4),10,10,227),x=ms(d,u,20,20,241),M=.5+.26*Math.sin(v*2+Math.sin(p*3)*.9)+.24*Math.cos(p*2-Math.cos(v*3)*.8),g=an(.32,.78,M*.7+m*.3),P=Math.abs(h-.5)*.7+Math.abs(x-.5)*.3,w=1-an(.012,.048,P);let A=Le(94,152,g)+(_-.5)*26,C=Le(92,145,g)+(_-.5)*24,y=Le(84,128,g)+(_-.5)*22;const b=Math.min(1,bi(d,.19,.05)+bi(d,.37,.048)+bi(d,.63,.048)+bi(d,.81,.05))*(.68+.32*Math.sin(p*2+d*12));A=Le(A,154,b*.62),C=Le(C,118,b*.62),y=Le(y,86,b*.62);const I=Math.max(an(.18,0,d),an(.82,1,d))*an(.25,.85,M*.6+m*.4);A=Le(A,34,I*.72),C=Le(C,134,I*.72),y=Le(y,142,I*.72);const N=Math.abs(Math.sin(p*2)),B=N<.018?1-N/.018:0;B>0&&(A*=Le(1,.66,B),C*=Le(1,.66,B),y*=Le(1,.64,B)),A=Le(A,48,w*.65),C=Le(C,52,w*.65),y=Le(y,50,w*.65);const F=d>=.036&&d<=.058||d>=.942&&d<=.964,G=an(.28,.65,m*.65+_*.35);F&&(A=Le(A,42,.8*G),C=Le(C,212,.8*G),y=Le(y,234,.8*G)),u%.25<.135&&d>=.486&&d<=.514&&(A=Le(A,178,.75*G),C=Le(C,238,.75*G),y=Le(y,246,.75*G));const W=.55+g*.14+(_-.5)*.18+I*.12-b*.16-w*.32-B*.38;let j=Le(.7,.88,g)+(_-.5)*.08;j=Le(j,.42,b*.75),j=Le(j,.3,I*.65),j=Le(j,.94,Math.max(w,B)*.8);const oe=l*512+f;o[oe]=Gi(W),a[oe]=Gi(j);const be=oe*4;c[be]=Vt(A),c[be+1]=Vt(C),c[be+2]=Vt(y),c[be+3]=255}}s.putImageData(r,0,0)}return{map:Wi(i,!0,yn,yn,n),normalMap:Qo(o,512,512,2.5,n),roughnessMap:Jo(a,512,512,n)}}function CE(n){const i=Vi(512,512),s=i.getContext("2d"),o=new Float32Array(512*512),a=new Float32Array(512*512);if(s){const r=s.createImageData(512,512),c=r.data;for(let l=0;l<512;l++){const u=l/512,p=u*Bs;for(let f=0;f<512;f++){const d=f/512,v=d*Bs,_=Math.sin(p*2+Math.cos(v*2)*1.1)*.75+Math.cos(v*3-p)*.45,m=.5+.5*Math.sin(v*8+p*4+_*2.4),h=.5+.5*Math.cos(p*6-v*2+_*1.4),x=Math.pow(m*.72+h*.28,1.35),M=Yn(f,l,512,512,307),g=ms(d,u,24,24,313);let P=Le(18,72,x)+(M-.5)*14,w=Le(38,86,x)+(M-.5)*14,A=Le(46,80,x)+(M-.5)*12;if(x>.84){const D=(x-.84)/.16;P=Le(P,126,D*.5),w=Le(w,134,D*.5),A=Le(A,122,D*.5)}M>.975&&(P+=22,w+=32,A+=28);const C=x*.74+g*.14+M*.12,y=Le(.38,.82,x)+(M-.5)*.08,S=l*512+f;o[S]=Gi(C),a[S]=Gi(y);const b=S*4;c[b]=Vt(P),c[b+1]=Vt(w),c[b+2]=Vt(A),c[b+3]=255}}s.putImageData(r,0,0)}return{map:Wi(i,!0,yn,yn,n),normalMap:Qo(o,512,512,3,n),roughnessMap:Jo(a,512,512,n)}}function RE(n){const i=Vi(512,512),s=i.getContext("2d"),o=new Float32Array(512*512),a=new Float32Array(512*512);if(s){const r=s.createImageData(512,512),c=r.data;for(let l=0;l<512;l++){const u=l/512*Bs;for(let p=0;p<512;p++){const f=p/512*Bs,d=Math.sin(f*3+u*2+Math.cos(u*3)*.8),v=Math.cos(f*5-u*4+Math.sin(f*2+u)*.9),_=Math.sin(f*8+u*7-Math.cos(f*4)*.6),m=Math.cos(f*14-u*11+Math.sin(u*6)*.45),h=.5+.28*d+.15*v+.07*_,x=Gi(.5+.24*d+.14*v+.08*_+.04*m),M=1-Math.abs(Math.sin(f*4+u*3+d*1.1)),g=1-Math.abs(Math.cos(f*3-u*5+v*.9)),P=Math.pow(Math.max(0,M*g),5),w=Math.pow(Math.max(0,1-Math.abs(d*.6+v*.4)),7);let A=Le(6,14,h),C=Le(30,74,h),y=Le(50,108,h);const S=Math.min(1,P*1.15+w*.65);A=Le(A,98,S*.85),C=Le(C,232,S*.96),y=Le(y,250,S);const b=Le(.08+h*.04,.22,S),D=l*512+p;o[D]=x,a[D]=Gi(b);const I=D*4;c[I]=Vt(A),c[I+1]=Vt(C),c[I+2]=Vt(y),c[I+3]=255}}s.putImageData(r,0,0)}return{map:Wi(i,!0,yn,yn,n),normalMap:Qo(o,512,512,2.4,n),roughnessMap:Jo(a,512,512,n)}}function LE(n){const i=Vi(512,512),s=i.getContext("2d"),o=new Float32Array(512*512),a=new Float32Array(512*512);if(s){const r=s.createImageData(512,512),c=r.data,l=4,u=4;for(let p=0;p<512;p++){const f=p/512,d=f*u%1,v=Math.floor(f*u);for(let _=0;_<512;_++){const m=_/512,h=m*l%1,x=Math.floor(m*l),M=Yn(_,p,512,512,503),g=ms(m,f,32,32,509),P=ms(m,f,8,2,521),w=(Yn(x,v,l,u,541)-.5)*14,A=Math.min(h,1-h,d,1-d),C=1-an(.008,.026,A),y=Math.abs(h-.25),S=Math.abs(h-.75),b=Math.abs(d-.5),D=Math.min(Math.hypot(y,b),Math.hypot(S,b)),I=1-an(.022,.042,D),N=Math.min(y,S),F=(d>.5?an(.5,.56,d)*(1-an(.56,.98,d)):0)*(1-an(.015,.065,N))*(.65+.35*P),G=(1-an(.02,.36,d))*an(.38,.85,P),z=M<.06?(.06-M)*8:0;let W=112+w+(g-.5)*22+(M-.5)*14-z*18,j=W+3,oe=W+2,be=W-2;const ze=Math.min(1,G*.75+F*.85);j=Le(j,j*.62,ze),oe=Le(oe,oe*.65,ze),be=Le(be,be*.6,ze);const K=Math.max(C,I);j=Le(j,42,K*.82),oe=Le(oe,44,K*.82),be=Le(be,46,K*.82);const te=.72+(g-.5)*.14+(M-.5)*.08-z*.32-C*.45-I*.58;let pe=.82+(g-.5)*.12+z*.08;pe=Le(pe,.52,ze*.7),pe=Le(pe,.92,K*.85);const ue=p*512+_;o[ue]=Gi(te),a[ue]=Gi(pe);const Re=ue*4;c[Re]=Vt(j),c[Re+1]=Vt(oe),c[Re+2]=Vt(be),c[Re+3]=255}}s.putImageData(r,0,0)}return{map:Wi(i,!0,yn,yn,n),normalMap:Qo(o,512,512,2.8,n),roughnessMap:Jo(a,512,512,n)}}function PE(n){const i=Vi(512,512),s=i.getContext("2d"),o=new Float32Array(512*512),a=new Float32Array(512*512);if(s){const r=s.createImageData(512,512),c=r.data,l=16,u=32,p=512/l,f=512/u;for(let d=0;d<512;d++){const v=Math.floor(d/f),_=d-v*f,m=Yn(v,7,u,64,409),h=v===0||v===1,x=v===15||v===16,M=m<.48,g=.35+m*.45;for(let P=0;P<512;P++){const w=Math.floor(P/p),A=P-w*p,C=d*512+P,y=C*4,S=A<3||A>=p-1,b=_<4||_>=f-1,D=Yn(P,d,512,512,709);if(x){if(w%4===0&&A>=8&&A<21&&_>=7&&_<9)c[y]=34,c[y+1]=211,c[y+2]=238,c[y+3]=255,o[C]=.72,a[C]=.25;else{const K=(d&3)<2?1:0;c[y]=K?16:9,c[y+1]=K?26:16,c[y+2]=K?38:26,c[y+3]=255,o[C]=S||b?.96:K?.62:.34,a[C]=.78}continue}if(h&&_>=4&&!S){v===0?(c[y]=34,c[y+1]=211,c[y+2]=238):(c[y]=245,c[y+1]=158,c[y+2]=11),c[y+3]=255,o[C]=.45,a[C]=.14;continue}if(S||b){const ze=(D-.5)*10;c[y]=Vt((S?14:16)+ze),c[y+1]=Vt((S?24:27)+ze),c[y+2]=Vt((S?38:42)+ze),c[y+3]=255,o[C]=S&&b?1:.92,a[C]=.84;continue}const I=Yn(w,v,l,u,733),N=Yn(w,v,l,u,977),B=A===3||A===p-2||_===4||_===f-2,F=Math.abs(_-(4+(f-6)*.68))<1,G=(A-3)/(p-4)-.5,z=(_-4)/(f-5)-.5,W=(1-4*(G*G+z*z))*.04;o[C]=B?.56:F?.32:.2+W,a[C]=F?.62:.06;let j=9,oe=19,be=31;I<=g?(M?N>.72?(j=253,oe=230,be=138):N>.32?(j=245,oe=158,be=11):(j=251,oe=146,be=60):N>.72?(j=207,oe=250,be=254):N>.3?(j=34,oe=211,be=238):(j=14,oe=165,be=233),F&&(j*=.65,oe*=.65,be*=.65)):I>.88&&(j=16,oe=34,be=53),c[y]=Vt(j),c[y+1]=Vt(oe),c[y+2]=Vt(be),c[y+3]=255}}s.putImageData(r,0,0)}return{map:Wi(i,!0,yn,yn,n),normalMap:Qo(o,512,512,3.2,n),roughnessMap:Jo(a,512,512,n)}}function IE(n){const i=Vi(512,512),s=i.getContext("2d"),o=new Float32Array(512*512),a=new Float32Array(512*512);if(s){const r=s.createImageData(512,512),c=r.data,l=2,u=4;for(let p=0;p<512;p++){const f=p/512,d=f*u%1,v=Math.floor(f*u);for(let _=0;_<512;_++){const m=_/512,h=m*l%1,x=Math.floor(m*l),M=ms(m,f,8,256,809),g=ms(m,f,16,512,821),P=M*.65+g*.35,w=(Yn(x,v,l,u,827)-.5)*14,A=Math.min(h,1-h),C=Math.min(d,1-d),y=Math.min(A,C*.5),S=1-an(.005,.016,y),b=ms(m,f,14,14,839),D=(1-an(.014,.055,y))*an(.008,.018,y)*an(.35,.8,b),I=h*6%1,N=d*4%1,B=Math.abs(d-.08)<.045||Math.abs(d-.92)<.045,F=Math.abs(h-.045)<.03||Math.abs(h-.955)<.03;let G=0,z=0;if(B){const ue=d<.5?.08:.92,Re=Math.hypot((I-.5)/6,(d-ue)/2);Re<.014?G=Math.sqrt(Math.max(0,1-Re/.014*(Re/.014))):Re<.022&&(z=1-(Re-.014)/.008)}if(F){const ue=h<.5?.045:.955,Re=Math.hypot(h-ue,(N-.5)/4);Re<.014?G=Math.max(G,Math.sqrt(Math.max(0,1-Re/.014*(Re/.014)))):Re<.022&&(z=Math.max(z,1-(Re-.014)/.008))}let W=68+w+(P-.5)*26,j=78+w+(P-.5)*26,oe=90+w+(P-.5)*28;W=Le(W,146,D*.72+G*.45),j=Le(j,160,D*.72+G*.45),oe=Le(oe,174,D*.72+G*.45);const be=Math.max(S,z*.5);W=Le(W,24,be*.8),j=Le(j,28,be*.8),oe=Le(oe,34,be*.8);const ze=.55+(P-.5)*.14-S*.48+G*.38-z*.08;let K=.34+(1-P)*.12;K=Le(K,.18,D*.88),K=Le(K,.22,G*.7),K=Le(K,.46,S*.75);const te=p*512+_;o[te]=Gi(ze),a[te]=Gi(K);const pe=te*4;c[pe]=Vt(W),c[pe+1]=Vt(j),c[pe+2]=Vt(oe),c[pe+3]=255}}s.putImageData(r,0,0)}return{map:Wi(i,!0,yn,yn,n),normalMap:Qo(o,512,512,2.6,n),roughnessMap:Jo(a,512,512,n)}}function NE(n){const i=Vi(512,512),s=i.getContext("2d"),o=new Float32Array(512*512),a=new Float32Array(512*512);if(s){const r=s.createImageData(512,512),c=r.data,l=8,u=8;for(let p=0;p<512;p++){const f=p/512;for(let d=0;d<512;d++){const v=d/512,_=v*l,m=f*u,h=Math.floor(m),x=Math.floor(_);let M=0,g=1,P=0,w=.5;for(let F=-1;F<=1;F++){const G=h+F,z=(G&1)!==0?.5:0;for(let W=-1;W<=1;W++){const j=x+W,oe=j+.5+z,be=G+.5;let ze=_-oe;ze>l*.5&&(ze-=l),ze<-l*.5&&(ze+=l);let K=m-be;K>u*.5&&(K-=u),K<-u*.5&&(K+=u);const te=Math.hypot(ze*1.15,K*.92);if(te<.72){const pe=1-te/.72,ue=(1-K*.28)*.14,Re=Math.exp(-ze*ze*28)*an(0,.55,pe),He=Math.pow(pe,.65)*.7+Re*.24+ue;He>M&&(M=He,g=an(0,.26,pe),P=Re,w=Yn(j,G,l,u,907))}}}const A=ms(v,f,32,32,919),C=Yn(d,p,512,512,929);let y=Le(12,30,g)+P*18+(w-.5)*10+(C-.5)*8,S=Le(24,62,g)+P*36+(w-.5)*12+(C-.5)*10,b=Le(32,74,g)+P*44+(w-.5)*14+(C-.5)*10;if(A>.72&&g>.4){const F=(A-.72)/.28;y=Le(y,76,F*.35),S=Le(S,84,F*.35),b=Le(b,58,F*.35)}const D=M*.86+A*.1+C*.04,I=Le(.58,.22-P*.06,g)+(A-.5)*.08,N=p*512+d;o[N]=Gi(D),a[N]=Gi(I);const B=N*4;c[B]=Vt(y),c[B+1]=Vt(S),c[B+2]=Vt(b),c[B+3]=255}}s.putImageData(r,0,0)}return{map:Wi(i,!0,yn,yn,n),normalMap:Qo(o,512,512,3,n),roughnessMap:Jo(a,512,512,n)}}function DE(){const e=Vi(256,256),t=e.getContext("2d");if(t){t.clearRect(0,0,256,256);const i=256*.5,s=t.createRadialGradient(i,i,4,i,i,i*.94);s.addColorStop(0,"rgba(3, 8, 16, 0.78)"),s.addColorStop(.35,"rgba(4, 10, 20, 0.52)"),s.addColorStop(.68,"rgba(5, 12, 22, 0.16)"),s.addColorStop(1,"rgba(5, 12, 22, 0.0)"),t.fillStyle=s,t.fillRect(0,0,256,256)}return Wi(e,!0,is,is,1)}function OE(){const e=Vi(256,256),t=e.getContext("2d");if(t){t.clearRect(0,0,256,256);const i=256*.5,s=t.createRadialGradient(i,i,0,i,i,i*.96);s.addColorStop(0,"rgba(255, 255, 255, 1.0)"),s.addColorStop(.14,"rgba(235, 250, 255, 0.88)"),s.addColorStop(.34,"rgba(120, 232, 255, 0.42)"),s.addColorStop(.68,"rgba(34, 211, 238, 0.09)"),s.addColorStop(1,"rgba(0, 0, 0, 0.0)"),t.fillStyle=s,t.fillRect(0,0,256,256),t.save(),t.translate(i,i);const o=t.createLinearGradient(-i*.85,0,i*.85,0);o.addColorStop(0,"rgba(255,255,255,0)"),o.addColorStop(.5,"rgba(255,255,255,0.42)"),o.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=o,t.fillRect(-i*.85,-3,i*1.7,6);const a=t.createLinearGradient(0,-i*.65,0,i*.65);a.addColorStop(0,"rgba(255,255,255,0)"),a.addColorStop(.5,"rgba(255,255,255,0.34)"),a.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=a,t.fillRect(-3,-i*.65,6,i*1.3),t.restore()}return Wi(e,!0,is,is,1)}function UE(){const t=Vi(1024,512),i=t.getContext("2d");if(i){const s=i.createLinearGradient(0,0,0,512);s.addColorStop(0,"#070f24"),s.addColorStop(.18,"#0d1f3e"),s.addColorStop(.32,"#133b56"),s.addColorStop(.42,"#1f6473"),s.addColorStop(.48,"#e36f52"),s.addColorStop(.515,"#ffb15c"),s.addColorStop(.55,"#c95c48"),s.addColorStop(.62,"#1a384c"),s.addColorStop(.76,"#0c2233"),s.addColorStop(1,"#05101b"),i.fillStyle=s,i.fillRect(0,0,1024,512);for(let c=0;c<160;c++){const l=Yn(c,3,256,32,601)*1024,u=Yn(c,9,256,32,607)*512*.34,p=.25+Yn(c,17,256,32,613)*.65,f=Yn(c,23,256,32,619)>.85?1.5:.9;i.fillStyle=`rgba(220, 244, 255, ${p.toFixed(2)})`,i.beginPath(),i.arc(l,u,f,0,Bs),i.fill()}const o=i.getImageData(0,0,1024,512),a=o.data,r=.85;for(let c=Math.floor(512*.22);c<Math.floor(512*.56);c++){const l=c/512,u=bi(l,.495,.048),p=bi(l,.415,.078);for(let f=0;f<1024;f++){const d=f/1024*Bs,v=Math.cos(d),_=Math.sin(d),m=Math.max(0,Math.cos(d-r)),h=Math.pow(m,8)*u,x=Math.pow(m,84)*bi(l,.495,.018),M=Math.sin(v*3.2+_*2.1+l*26),g=Math.cos(v*5.4-_*4.7+l*48+M*.9),P=an(.18,.9,M*.55+g*.45)*p,w=(c*1024+f)*4;let A=a[w]+h*95+x*130,C=a[w+1]+h*54+x*110,y=a[w+2]+h*18+x*60;if(P>.01){const S=.35+.65*Math.pow(m,2),b=Le(180,255,S),D=Le(88,178,S),I=Le(108,128,S);A=Le(A,b,P*.48),C=Le(C,D,P*.48),y=Le(y,I,P*.48)}a[w]=Vt(A),a[w+1]=Vt(C),a[w+2]=Vt(y)}}i.putImageData(o,0,0)}return Wi(t,!0,yn,is,2)}function FE(){const t=Vi(1024,512),i=t.getContext("2d");if(i){const s=i.createLinearGradient(0,0,0,512);s.addColorStop(0,"#050911"),s.addColorStop(.2,"#0c1623"),s.addColorStop(.36,"#143040"),s.addColorStop(.46,"#235669"),s.addColorStop(.51,"#4ca3b4"),s.addColorStop(.56,"#1b4757"),s.addColorStop(.68,"#0c202d"),s.addColorStop(1,"#040a11"),i.fillStyle=s,i.fillRect(0,0,1024,512);const o=i.getImageData(0,0,1024,512),a=o.data;for(let r=0;r<Math.floor(512*.6);r++){const c=r/512,l=an(.04,.28,c)*an(.58,.46,c),u=bi(c,.508,.036);for(let p=0;p<1024;p++){const f=p/1024*Bs,d=Math.cos(f),v=Math.sin(f),_=Math.sin(d*3.8+v*2.9+c*20),m=Math.cos(d*6.5-v*5.2+c*34+_*1.2),h=Math.sin(d*11+v*9-c*16+m*.7),x=an(-.35,.85,_*.5+m*.35+h*.15)*l,M=Math.pow(Math.max(0,m*h),3)*an(.18,.42,c)*an(.52,.38,c),g=(.65+.35*Math.sin(d*4-v*3))*u,P=(r*1024+p)*4,w=Le(a[P],10,x*.62)+M*36+g*24,A=Le(a[P+1],18,x*.62)+M*112+g*66,C=Le(a[P+2],30,x*.62)+M*138+g*78;a[P]=Vt(w),a[P+1]=Vt(A),a[P+2]=Vt(C)}}i.putImageData(o,0,0)}return Wi(t,!0,yn,is,2)}function zE(n=4){const e=Math.max(1,n),t=bE(e),i=wE(e),s=CE(e),o=RE(e),a=LE(e),r=PE(e),c=IE(e),l=NE(e),u=DE(),p=OE(),f=UE(),d=FE();return s.map.repeat.set(92,92),s.normalMap.repeat.set(92,92),s.roughnessMap.repeat.set(92,92),o.map.repeat.set(64,64),o.normalMap.repeat.set(64,64),o.roughnessMap.repeat.set(64,64),{asphaltMap:t.map,asphaltNormalMap:t.normalMap,asphaltRoughnessMap:t.roughnessMap,saltRoadMap:i.map,saltRoadNormalMap:i.normalMap,saltRoadRoughnessMap:i.roughnessMap,seabedCoralMap:s.map,seabedNormalMap:s.normalMap,seabedRoughnessMap:s.roughnessMap,oceanWaterMap:o.map,oceanNormalMap:o.normalMap,oceanRoughnessMap:o.roughnessMap,concreteMap:a.map,concreteNormalMap:a.normalMap,concreteRoughnessMap:a.roughnessMap,buildingWindowMap:r.map,buildingNormalMap:r.normalMap,buildingRoughnessMap:r.roughnessMap,metalMap:c.map,metalNormalMap:c.normalMap,metalRoughnessMap:c.roughnessMap,organicMap:l.map,organicNormalMap:l.normalMap,organicRoughnessMap:l.roughnessMap,contactShadowMap:u,glowSpriteMap:p,skyViceMap:f,skyStormMap:d,dispose:()=>{t.map.dispose(),t.normalMap.dispose(),t.roughnessMap.dispose(),i.map.dispose(),i.normalMap.dispose(),i.roughnessMap.dispose(),s.map.dispose(),s.normalMap.dispose(),s.roughnessMap.dispose(),o.map.dispose(),o.normalMap.dispose(),o.roughnessMap.dispose(),a.map.dispose(),a.normalMap.dispose(),a.roughnessMap.dispose(),r.map.dispose(),r.normalMap.dispose(),r.roughnessMap.dispose(),c.map.dispose(),c.normalMap.dispose(),c.roughnessMap.dispose(),l.map.dispose(),l.normalMap.dispose(),l.roughnessMap.dispose(),u.dispose(),p.dispose(),f.dispose(),d.dispose()}}}const po=96,Bo=64,du=320,Ml=13,pu=5,Jf=16,Hi=new U,Ks=new U,qs=new U,di=new Oa,Ls=new jt,cc=new ce,Ho=new U,fo=new U,BE=new U(0,1,0),Sl=new U(0,0,1),Qf=new ce("#475569"),HE=new ce("#c2b28f"),kE=new ce("#67e8f9"),e0=new ce("#fbbf24").multiplyScalar(2.6),GE=new ce("#38f9ff").multiplyScalar(2.5),VE=new ce("#fb7185").multiplyScalar(2.6),WE=new ce("#f59e0b"),t0=new ce("#ef4444"),n0=new ce("#fff1e0"),XE=new ce("#a5f3fc"),YE=new ce("#e2d4b7");function ur(n,e,t){return n<e?e:n>t?t:n}function KE(n,e){const t=[],i=[],s=[];function o(L){return t.push(L),L}function a(L){return i.push(L),L}function r(L){return n.add(L),s.push(L),L}let c=1372173031;function l(){let L=c|0;return L===0&&(L=1831565813),L^=L<<13,L^=L>>>17,L^=L<<5,c=L,(L>>>0&268435455)/268435456}const u=o(new ah(.55,1)),p=a(new At({color:"#ffffff",roughness:.92,metalness:0,envMapIntensity:.85,transparent:!0,opacity:.48,depthWrite:!1})),f=r(new Qt(u,p,po));f.frustumCulled=!1,f.castShadow=!1,f.receiveShadow=!1;const d=new Float32Array(po*3),v=new Float32Array(po*3),_=new Float32Array(po),m=new Float32Array(po),h=new Float32Array(po);let x=0;Ks.set(0,0,0),di.identity(),Hi.set(0,-999,0),Ls.compose(Hi,di,Ks);for(let L=0;L<po;L++)f.setMatrixAt(L,Ls),f.setColorAt(L,Qf);f.instanceMatrix.needsUpdate=!0,f.instanceColor&&(f.instanceColor.needsUpdate=!0);function M(L,we,Z,ie,me,fe,Be,rt,Et){const ct=x;x=(x+1)%po;const Xt=ct*3;d[Xt]=L,d[Xt+1]=we,d[Xt+2]=Z,v[Xt]=ie,v[Xt+1]=me,v[Xt+2]=fe,_[ct]=rt,m[ct]=rt,h[ct]=Be,Et===1?f.setColorAt(ct,HE):Et===2?f.setColorAt(ct,kE):f.setColorAt(ct,Qf),f.instanceColor&&(f.instanceColor.needsUpdate=!0)}const g=o(new Te(.065,.065,.72)),P=a(new en({color:"#ffffff",transparent:!0,opacity:.92,blending:gn,depthWrite:!1,toneMapped:!1})),w=r(new Qt(g,P,Bo));w.frustumCulled=!1;const A=new Float32Array(Bo*3),C=new Float32Array(Bo*3),y=new Float32Array(Bo),S=new Float32Array(Bo);let b=0;for(let L=0;L<Bo;L++)w.setMatrixAt(L,Ls),w.setColorAt(L,e0);w.instanceMatrix.needsUpdate=!0,w.instanceColor&&(w.instanceColor.needsUpdate=!0);function D(L,we,Z,ie,me,fe){const Be=fe===1?GE:fe===2?VE:e0;for(let rt=0;rt<ie;rt++){const Et=b;b=(b+1)%Bo;const ct=Et*3,Xt=l()*Math.PI*2,bt=.2+l()*.9,sn=me*(.45+l()*.75);A[ct]=L+(l()-.5)*.35,A[ct+1]=we+(l()-.5)*.35,A[ct+2]=Z+(l()-.5)*.35,C[ct]=Math.cos(Xt)*sn,C[ct+1]=bt*sn*.75,C[ct+2]=Math.sin(Xt)*sn;const qt=.2+l()*.28;y[Et]=qt,S[Et]=qt,w.setColorAt(Et,Be)}w.instanceColor&&(w.instanceColor.needsUpdate=!0)}const I=new Float32Array(du*6);for(let L=0;L<du;L++){const we=(l()-.5)*92,Z=l()*38,ie=(l()-.5)*92,me=L*6;I[me]=we,I[me+1]=Z,I[me+2]=ie,I[me+3]=we,I[me+4]=Z-2.8,I[me+5]=ie}const N=o(new kn),B=new Ri(I,3);N.setAttribute("position",B);const F=a(new gc({color:"#a5f3fc",transparent:!0,opacity:.45,depthWrite:!1})),G=r(new z1(N,F));G.frustumCulled=!1;const z=new Float32Array(Ml*3),W=o(new kn),j=new Ri(z,3);W.setAttribute("position",j);const oe=a(new gc({color:new ce("#e0f2fe").multiplyScalar(3.2),transparent:!0,opacity:.95,blending:gn,depthWrite:!1,toneMapped:!1})),be=r(new kl(W,oe));be.frustumCulled=!1,be.visible=!1;const ze=new Float32Array(pu*3),K=o(new kn),te=new Ri(ze,3);K.setAttribute("position",te);const pe=a(new gc({color:new ce("#38f9ff").multiplyScalar(2.4),transparent:!0,opacity:.85,blending:gn,depthWrite:!1,toneMapped:!1})),ue=r(new kl(K,pe));ue.frustumCulled=!1,ue.visible=!1;const Re=o(new wi(18,18)),He=a(new en({map:e,color:new ce("#bae6fd").multiplyScalar(1.95),transparent:!0,opacity:.65,blending:gn,depthWrite:!1,side:On,toneMapped:!1})),Ve=r(new k(Re,He));Ve.visible=!1;let at=0,ae=0,se=0;function O(L,we){const ie=L,me=we;for(let bt=0;bt<Ml;bt++){const sn=bt/(Ml-1),qt=148*(1-sn),wn=bt===0||bt===Ml-1?0:14*(1-sn*.45),zn=bt*3;z[zn]=ie+(l()-.5)*wn,z[zn+1]=qt,z[zn+2]=me+(l()-.5)*wn}j.needsUpdate=!0;const fe=4,Be=z[fe*3],rt=z[fe*3+1],Et=z[fe*3+2],ct=l()>.5?1:-1,Xt=(l()-.5)*1.4;for(let bt=0;bt<pu;bt++){const sn=bt/(pu-1),qt=bt*3;ze[qt]=Be+ct*sn*24+(bt===0?0:(l()-.5)*7),ze[qt+1]=rt-sn*44,ze[qt+2]=Et+Xt*sn*18+(bt===0?0:(l()-.5)*7)}te.needsUpdate=!0,Ve.position.set(ie,4.5,me)}const ke=o(new Kt(.055,.055,1,6)),le=a(new en({color:new ce("#f59e0b").multiplyScalar(2),toneMapped:!1})),Ie=r(new k(ke,le));Ie.frustumCulled=!1,Ie.visible=!1;const ge=o(new kn),Ye=new Float32Array(6),De=new Ri(Ye,3);ge.setAttribute("position",De);const R=a(new gc({color:new ce("#fff1e0").multiplyScalar(2.3),transparent:!0,opacity:.78,toneMapped:!1})),E=r(new kl(ge,R));E.frustumCulled=!1,E.visible=!1;const X=r(new It),Q=a(new en({color:new ce("#f59e0b").multiplyScalar(2),toneMapped:!1})),he=new k(o(new zi(.24,1.35,6)).rotateX(Math.PI*.5),Q);X.add(he);for(let L=0;L<3;L++){const we=L*Math.PI*2/3,Z=new k(o(new Te(.08,.42,.14)),Q);Z.position.set(Math.cos(we)*.18,Math.sin(we)*.18,-.35),Z.rotation.z=we+Math.PI*.5,Z.rotation.x=-.55,X.add(Z)}const ee=a(new en({map:e,color:new ce("#fbbf24").multiplyScalar(2),transparent:!0,opacity:.65,blending:gn,depthWrite:!1,side:On,toneMapped:!1})),We=new k(o(new wi(1.5,1.5)),ee);X.add(We),X.visible=!1;let Oe=0,Y=0,ve=0,J="STOWED",Me="IDLE",_e=!1,Ge=0,Ee=0;const nt=new Uint8Array(Jf);function st(L,we,Z,ie){const me=ur(we,0,.1),fe=L.rig,Be=L.harpoon,rt=L.stalker,Et=L.beast,ct=L.weather.biome==="SALT_TRENCH"&&fe.speedMps>8;if((fe.drifting||fe.nitroActive||ct)&&(Oe-=me,Oe<=0)){Oe=fe.drifting?.028:fe.nitroActive?.036:.065;const lt=fe.nitroActive&&!fe.drifting?2:ct&&!fe.drifting?1:0,Bt=Math.sin(fe.yaw),mt=Math.cos(fe.yaw),gt=mt,tn=-Bt;for(let Wt=2;Wt<=3;Wt++){const $t=fe.wheels[Wt].localOffset,qn=fe.pos.x+gt*$t.x+Bt*($t.z-.35),T=fe.pos.z+tn*$t.x+mt*($t.z-.35);M(qn+(l()-.5)*.45,.35+l()*.25,T+(l()-.5)*.45,-fe.vel.x*.08+(l()-.5)*1.8,1.2+l()*1.6,-fe.vel.z*.08+(l()-.5)*1.8,fe.drifting?1.15:.85,.55+l()*.35,lt)}}let bt=!1;for(let lt=0;lt<po;lt++){const Bt=_[lt];if(Bt<=0)continue;bt=!0;const mt=Bt-me;if(_[lt]=mt,mt<=0){Ks.set(0,0,0),Hi.set(0,-999,0),di.identity(),Ls.compose(Hi,di,Ks),f.setMatrixAt(lt,Ls);continue}const gt=lt*3,tn=Math.exp(-1.8*me);v[gt]*=tn,v[gt+2]*=tn,d[gt]+=v[gt]*me,d[gt+1]+=v[gt+1]*me,d[gt+2]+=v[gt+2]*me;const Wt=1-mt/Math.max(.001,m[lt]),$t=h[lt]*(.65+Wt*2.15)*(1-Wt*.45);Hi.set(d[gt],d[gt+1],d[gt+2]),Ks.set($t,$t*.82,$t),di.identity(),Ls.compose(Hi,di,Ks),f.setMatrixAt(lt,Ls)}bt&&(f.instanceMatrix.needsUpdate=!0);const sn=Be.status==="LATCHED_PLATE"||Be.status==="LATCHED_BEAST"||Be.status==="LATCHED_PILLAR";Be.status!==J&&sn&&D(Be.tipPos.x,Be.tipPos.y,Be.tipPos.z,14,15,Be.status==="LATCHED_BEAST"?1:0),J=Be.status,sn&&Be.tensionN>1e4&&(Y-=me,Y<=0&&(Y=.06,D(Be.tipPos.x,Be.tipPos.y,Be.tipPos.z,3,12,0))),fe.overwatchFlashTimerSec>0&&Ge<=0&&D(ie.x,ie.y,ie.z,10,14,0),Ge=fe.overwatchFlashTimerSec;let qt=0;for(let lt=0;lt<L.convoy.length;lt++){const Bt=L.convoy[lt];for(let mt=0;mt<Bt.plates.length&&qt<Jf;mt++){const gt=Bt.plates[mt].detached?1:0;if(gt===1&&nt[qt]===0){const tn=Bt.plates[mt].worldPos;D(tn.x,tn.y,tn.z,22,18,0)}nt[qt]=gt,qt++}}if(rt.posture!=="IN_RIG"){if(rt.attackHitApplied&&!_e){const lt=Math.sin(rt.yaw),Bt=Math.cos(rt.yaw),mt=rt.activeBladeOil==="VOLTAIC_BANE_OIL"?1:0;D(rt.pos.x+lt*1.4,rt.pos.y+1.15,rt.pos.z+Bt*1.4,14,13,mt)}if(rt.action==="PARRY_STANCE"&&Me!=="PARRY_STANCE"){const lt=Math.sin(rt.yaw),Bt=Math.cos(rt.yaw);D(rt.pos.x+lt*.9,rt.pos.y+1.2,rt.pos.z+Bt*.9,8,10,1)}}if(_e=rt.attackHitApplied,Me=rt.action,Et.telegraphKind!=="NONE"&&Et.state!=="DORMANT_SPOOR"&&Et.state!=="SLAIN_HARVESTABLE"&&(ve-=me,ve<=0)){ve=.08;const lt=Et.telegraphKind==="VOLTAIC_ARC"?1:2;D(Et.pos.x,Et.pos.y+1.85,Et.pos.z,4,11,lt)}let wn=!1;for(let lt=0;lt<Bo;lt++){const Bt=y[lt];if(Bt<=0)continue;wn=!0;const mt=Bt-me;if(y[lt]=mt,mt<=0){Ks.set(0,0,0),Hi.set(0,-999,0),di.identity(),Ls.compose(Hi,di,Ks),w.setMatrixAt(lt,Ls);continue}const gt=lt*3;C[gt+1]-=28*me,A[gt]+=C[gt]*me,A[gt+1]+=C[gt+1]*me,A[gt+2]+=C[gt+2]*me,A[gt+1]<.05&&(A[gt+1]=.05,C[gt+1]=Math.abs(C[gt+1])*.35),qs.set(C[gt],C[gt+1],C[gt+2]);const tn=qs.length();tn>.001?(qs.multiplyScalar(1/tn),di.setFromUnitVectors(Sl,qs)):di.identity();const Wt=ur(mt/Math.max(.001,S[lt]),0,1);Hi.set(A[gt],A[gt+1],A[gt+2]),Ks.set(Wt,Wt,ur(tn*.08,.35,1.8)*Wt),Ls.compose(Hi,di,Ks),w.setMatrixAt(lt,Ls)}wn&&(w.instanceMatrix.needsUpdate=!0);const zn=L.weather.stormIntensity;if(G.visible=zn>.12||L.weather.biome==="SALT_TRENCH",G.visible){const lt=L.weather.biome==="SALT_TRENCH"?.35*(1-zn*.5):0;F.color.copy(XE).lerp(YE,lt),F.opacity=ur(.16+zn*.46,.16,.65);const Bt=L.weather.windVec.x,mt=L.weather.windVec.z,gt=Bt*me,tn=mt*me,Wt=(28+zn*14)*me,$t=L.camera.target.x,qn=L.camera.target.z,T=Bt*.1,H=mt*.1,$=2.4+zn*1.4;for(let q=0;q<du;q++){const V=q*6;let Se=I[V]+gt,Ne=I[V+1]-Wt,Ke=I[V+2]+tn;Ne<0&&(Ne+=38),Se-$t>46?Se-=92:Se-$t<-46&&(Se+=92),Ke-qn>46?Ke-=92:Ke-qn<-46&&(Ke+=92),I[V]=Se,I[V+1]=Ne,I[V+2]=Ke,I[V+3]=Se-T,I[V+4]=Ne-$,I[V+5]=Ke-H}B.needsUpdate=!0}const gi=L.weather.lightningFlash;if(gi>.4){if(be.visible=!0,ue.visible=!0,Ve.visible=!0,se-=me,Ee<=.4||se<=0){if(se=.08,Ee<=.4){const mt=L.convoy.length>0?L.convoy[0].pos:fe.pos,gt=l()>.5?1:-1;at=mt.x+gt*(55+l()*55),ae=mt.z+(l()-.35)*90}O(at,ae)}const lt=ur((gi-.35)/.65,0,1);oe.opacity=.45+lt*.55,pe.opacity=.3+lt*.55,He.opacity=lt*.65;const Bt=.85+lt*.55;Ve.scale.set(Bt,Bt,1)}else be.visible=!1,ue.visible=!1,Ve.visible=!1;Ee=gi;const Gn=Be.status!=="STOWED";if(Ie.visible=Gn,E.visible=Gn,X.visible=Gn,Gn){Ho.set(ie.x,ie.y,ie.z),fo.set(Be.tipPos.x,Be.tipPos.y,Be.tipPos.z),qs.subVectors(fo,Ho);const lt=qs.length(),Bt=Math.max(1e3,L.tuning.armorPlateBreakForceN),mt=ur(Be.tensionN/Bt,0,1);mt<.72?cc.copy(WE).lerp(t0,mt/.72):cc.copy(t0).lerp(n0,(mt-.72)/.28);const gt=1.9+mt*1.5;le.color.copy(cc).multiplyScalar(gt),Q.color.copy(cc).multiplyScalar(gt*.95),R.color.copy(n0).multiplyScalar(2.1+mt*1.2),ee.color.copy(cc).multiplyScalar(1.9+mt*.9),ee.opacity=.36+mt*.44;const tn=.75+mt*.95;if(We.scale.set(tn,tn,1),lt>.05){const Wt=mt>.35?Math.sin(Z*90)*.045*mt:0;Ie.position.set((Ho.x+fo.x)*.5+Wt,(Ho.y+fo.y)*.5+Wt*.5,(Ho.z+fo.z)*.5),qs.multiplyScalar(1/lt),di.setFromUnitVectors(BE,qs),Ie.quaternion.copy(di);const $t=.85+mt*.65;Ie.scale.set($t,lt,$t),Be.status==="FLYING"?(Hi.set(Be.tipVel.x,Be.tipVel.y,Be.tipVel.z),Hi.lengthSq()>1?(Hi.normalize(),di.setFromUnitVectors(Sl,Hi)):di.setFromUnitVectors(Sl,qs)):di.setFromUnitVectors(Sl,qs),X.position.copy(fo),X.quaternion.copy(di)}Ye[0]=Ho.x,Ye[1]=Ho.y,Ye[2]=Ho.z,Ye[3]=fo.x,Ye[4]=fo.y,Ye[5]=fo.z,De.needsUpdate=!0}}function vt(){for(let L=0;L<s.length;L++)n.remove(s[L]);for(let L=0;L<t.length;L++)t[L].dispose();for(let L=0;L<i.length;L++)i[L].dispose()}return{update:st,dispose:vt}}const qE=20,Sr=th,Jm=Un+wc,yl=Jm-Sr,vc=wc,Qm=th,fu=Qm-vc,i0=32,mu=350,$E=1400,ZE=1388,jE=new ce("#ffffff"),JE=new ce("#d2f6ff"),s0=new ce("#22d3ee"),QE=new ce("#7df9ff"),eA=new ce("#10b981"),tA=new ce("#f59e0b"),nA=new ce("#fde68a"),iA=new ce("#f59e0b"),sA=new ce("#fcd34d"),$s=new ce,Ps=new ce;function gu(n){return!Number.isFinite(n)||n<0?0:n>1?1:n}function oA(n){let e=n|0;return e===0&&(e=1831565813),()=>(e^=e<<13,e^=e>>>17,e^=e<<5,(e>>>0&268435455)/268435456)}function o0(n,e){let t=(n-e)%Un;return t>Un*.5&&(t-=Un),t<-Un*.5&&(t+=Un),t}function aA(){return{s:0,pos:{x:0,y:0,z:0},tangent:{x:0,y:0,z:1},right:{x:1,y:0,z:0},yaw:0,roadHalfWidthM:qE}}function a0(n,e,t,i,s){const o=[],a=[],r=[];for(let l=0;l<=t;l++){const u=l/t,p=n+u*(e-n);ln(p,s);const f=s.roadHalfWidthM,d=s.pos.x-s.right.x*f,v=s.pos.z-s.right.z*f,_=s.pos.x+s.right.x*f,m=s.pos.z+s.right.z*f,h=(p-n)/i;if(o.push(d,0,v,_,0,m),a.push(0,h,1,h),l<t){const x=l*2;r.push(x,x+2,x+1,x+1,x+2,x+3)}}const c=new kn;return c.setAttribute("position",new Jt(o,3)),c.setAttribute("uv",new Jt(a,2)),c.setIndex(r),c.computeVertexNormals(),c}function rA(n,e){const t=[[{x:-21.38,y:-.95},{x:-21.38,y:1.18}],[{x:-21.38,y:1.18},{x:-20.42,y:1.18}],[{x:-20.42,y:1.18},{x:-20.02,y:0}],[{x:20.02,y:0},{x:20.42,y:1.18}],[{x:20.42,y:1.18},{x:21.38,y:1.18}],[{x:21.38,y:1.18},{x:21.38,y:-.95}],[{x:21.38,y:-.95},{x:-21.38,y:-.95}]],i=[],s=[],o=[];let a=0;for(let c=0;c<t.length;c++){const l=t[c][0],u=t[c][1],p=i.length/3,f=Math.hypot(u.x-l.x,u.y-l.y)*.25;for(let d=0;d<=n;d++){const v=d/n*Un;ln(v,e);const _=e.pos.x+e.right.x*l.x,m=e.pos.z+e.right.z*l.x,h=e.pos.x+e.right.x*u.x,x=e.pos.z+e.right.z*u.x,M=v/24;if(i.push(_,l.y,m,h,u.y,x),s.push(a,M,a+f,M),d<n){const g=p+d*2;o.push(g,g+2,g+1,g+1,g+2,g+3)}}a+=f}const r=new kn;return r.setAttribute("position",new Jt(i,3)),r.setAttribute("uv",new Jt(s,2)),r.setIndex(o),r.computeVertexNormals(),r}function cA(n,e,t){const i=[],s=de=>(i.push(de),de),o=new It;o.name="leviathan-world-environment",n.add(o);const a=aA(),r=new Kn,c=new ce,l=oA(1369947887),u=s(new Is($E,24,14)),p=s(new en({map:t.skyViceMap,side:Li,depthWrite:!1,fog:!1,color:"#ffffff"})),f=new k(u,p);f.renderOrder=-10,f.frustumCulled=!1,o.add(f);const d=s(new Is(ZE,24,14)),v=s(new en({map:t.skyStormMap,side:Li,depthWrite:!1,fog:!1,transparent:!0,opacity:gu(e.weather.stormIntensity),color:"#ffffff"})),_=new k(d,v);_.renderOrder=-9,_.frustumCulled=!1,o.add(_);const m=s(new wi(1,1));m.rotateX(-Math.PI/2);const h=s(new en({map:t.contactShadowMap,transparent:!0,opacity:.72,depthWrite:!1})),x=s(new en({map:t.contactShadowMap,transparent:!0,opacity:.42,depthWrite:!1})),M=s(new wi(5400,5400));M.rotateX(-Math.PI/2);const g=s(new At({map:t.seabedCoralMap,normalMap:t.seabedNormalMap,normalScale:new xe(.85,.85),roughnessMap:t.seabedRoughnessMap,color:"#bfd0ca",roughness:1,metalness:.04,envMapIntensity:.9})),P=new k(M,g);P.position.y=-1.6,P.receiveShadow=!0,o.add(P);const w=s(new wi(5400,5400));w.rotateX(-Math.PI/2);const A=s(new ei({map:t.oceanWaterMap,normalMap:t.oceanNormalMap,normalScale:new xe(.75,.75),roughnessMap:t.oceanRoughnessMap,emissiveMap:t.oceanWaterMap,emissive:"#14b8c8",emissiveIntensity:.28,roughness:.14,metalness:.14,ior:1.333,reflectivity:.95,clearcoat:1,clearcoatRoughness:.07,envMapIntensity:1.75,transparent:!0,opacity:.92,depthWrite:!1})),C=new k(w,A);C.position.y=-1.2,C.receiveShadow=!0,o.add(C);const y=s(a0(Sr,Jm,160,i0,a)),S=s(new ei({map:t.asphaltMap,normalMap:t.asphaltNormalMap,normalScale:new xe(.85,.85),roughnessMap:t.asphaltRoughnessMap,roughness:1,metalness:.08,clearcoat:.62,clearcoatRoughnessMap:t.asphaltRoughnessMap,clearcoatRoughness:.45,envMapIntensity:1.45})),b=new k(y,S);b.receiveShadow=!0,o.add(b);const D=s(a0(vc,Qm,320,i0,a)),I=s(new At({map:t.saltRoadMap,normalMap:t.saltRoadNormalMap,normalScale:new xe(.9,.9),roughnessMap:t.saltRoadRoughnessMap,roughness:1,metalness:.05,envMapIntensity:1.1})),N=new k(D,I);N.receiveShadow=!0,o.add(N);const B=s(rA(320,a)),F=s(new At({map:t.concreteMap,normalMap:t.concreteNormalMap,normalScale:new xe(.85,.85),roughnessMap:t.concreteRoughnessMap,color:"#9aa6b4",roughness:1,metalness:.04,envMapIntensity:.95})),G=new k(B,F);G.castShadow=!0,G.receiveShadow=!0,o.add(G);const z=Math.floor(yl/30),W=Math.floor(fu/30),j=z*2,oe=W*2,be=j+oe,ze=s(new Te(.18,.72,.22)),K=s(new At({map:t.metalMap,normalMap:t.metalNormalMap,normalScale:new xe(.75,.75),roughnessMap:t.metalRoughnessMap,color:"#64748b",roughness:.34,metalness:.86,envMapIntensity:1.35})),te=s(new Qt(ze,K,be));te.castShadow=!0,te.receiveShadow=!0;const pe=s(new Te(.24,.58,.78)),ue=s(new At({color:"#f59e0b",emissive:"#f59e0b",emissiveIntensity:2.5,roughness:.25,metalness:.15,envMapIntensity:1.2})),Re=s(new At({color:"#22d3ee",emissive:"#22d3ee",emissiveIntensity:2.5,roughness:.25,metalness:.15,envMapIntensity:1.2})),He=s(new Qt(pe,ue,j));He.castShadow=!0,He.receiveShadow=!0;const Ve=s(new Qt(pe,Re,oe));Ve.castShadow=!0,Ve.receiveShadow=!0;let at=0,ae=0;for(let de=0;de<z;de++){const Ze=Sr+15+de*30;ln(Ze,a);for(let Ae=0;Ae<2;Ae++){const ot=Ae===0?-1:1,$e=a.pos.x+a.right.x*ot*20.9,je=a.pos.z+a.right.z*ot*20.9;r.position.set($e,1.48,je),r.rotation.set(0,a.yaw,0),r.scale.set(1,1,1),r.updateMatrix(),te.setMatrixAt(at++,r.matrix),r.position.set($e-a.right.x*ot*.08,1.88,je-a.right.z*ot*.08),r.rotation.set(0,a.yaw+ot*.2,0),r.updateMatrix(),He.setMatrixAt(ae++,r.matrix)}}let se=0;for(let de=0;de<W;de++){const Ze=vc+15+de*30;ln(Ze,a);for(let Ae=0;Ae<2;Ae++){const ot=Ae===0?-1:1,$e=a.pos.x+a.right.x*ot*20.9,je=a.pos.z+a.right.z*ot*20.9;r.position.set($e,1.48,je),r.rotation.set(0,a.yaw,0),r.scale.set(1,1,1),r.updateMatrix(),te.setMatrixAt(at++,r.matrix),r.position.set($e-a.right.x*ot*.08,1.88,je-a.right.z*ot*.08),r.rotation.set(0,a.yaw+ot*.2,0),r.updateMatrix(),Ve.setMatrixAt(se++,r.matrix)}}te.instanceMatrix.needsUpdate=!0,He.instanceMatrix.needsUpdate=!0,Ve.instanceMatrix.needsUpdate=!0,o.add(te,He,Ve);const O=Math.floor(Un/120),ke=s(new Kt(1.55,1.95,4.2,8)),le=s(new At({map:t.concreteMap,normalMap:t.concreteNormalMap,normalScale:new xe(.85,.85),roughnessMap:t.concreteRoughnessMap,color:"#8f9ba8",roughness:1,metalness:.04,envMapIntensity:.95})),Ie=s(new Qt(ke,le,O*2));Ie.castShadow=!0,Ie.receiveShadow=!0;const ge=s(new Kt(2.3,2.6,.72,8)),Ye=s(new Qt(ge,le,O*2));Ye.castShadow=!0,Ye.receiveShadow=!0;const De=s(new Te(43.2,.92,3.3)),R=s(new Qt(De,le,O));R.castShadow=!0,R.receiveShadow=!0;const E=s(new Qt(m,h,O*2)),X=s(new Qt(m,x,O*2));for(let de=0;de<O;de++){const Ze=de*120;ln(Ze,a),r.position.set(a.pos.x,-1.25,a.pos.z),r.rotation.set(0,a.yaw,0),r.scale.set(1,1,1),r.updateMatrix(),R.setMatrixAt(de,r.matrix);for(let Ae=0;Ae<2;Ae++){const $e=(Ae===0?-1:1)*16.5,je=a.pos.x+a.right.x*$e,ht=a.pos.z+a.right.z*$e,Je=de*2+Ae;r.position.set(je,-2.55,ht),r.rotation.set(0,a.yaw,0),r.scale.set(1,1,1),r.updateMatrix(),Ie.setMatrixAt(Je,r.matrix),r.position.set(je,-1.28,ht),r.updateMatrix(),Ye.setMatrixAt(Je,r.matrix),r.position.set(je,-1.55,ht),r.scale.set(8.6,1,8.6),r.updateMatrix(),E.setMatrixAt(Je,r.matrix),r.position.set(je,-1.16,ht),r.scale.set(7.6,1,7.6),r.updateMatrix(),X.setMatrixAt(Je,r.matrix)}}Ie.instanceMatrix.needsUpdate=!0,Ye.instanceMatrix.needsUpdate=!0,R.instanceMatrix.needsUpdate=!0,E.instanceMatrix.needsUpdate=!0,X.instanceMatrix.needsUpdate=!0,o.add(Ie,Ye,R,E,X);const Q=new It;ln(wc,a),Q.position.set(a.pos.x,0,a.pos.z),Q.rotation.y=a.yaw;const he=s(new At({map:t.concreteMap,normalMap:t.concreteNormalMap,normalScale:new xe(.9,.9),roughnessMap:t.concreteRoughnessMap,color:"#8290a2",roughness:1,metalness:.04,envMapIntensity:.95})),ee=s(new At({map:t.metalMap,normalMap:t.metalNormalMap,normalScale:new xe(.85,.85),roughnessMap:t.metalRoughnessMap,color:"#94a3b8",roughness:.34,metalness:.86,envMapIntensity:1.35})),We=s(new At({color:"#f59e0b",emissive:"#f59e0b",emissiveIntensity:2.4,roughness:.25,metalness:.2,envMapIntensity:1.2})),Oe=s(new en({color:new ce("#fff7d6").multiplyScalar(2.8),toneMapped:!1})),Y=s(new en({color:new ce("#fde68a").multiplyScalar(1.45),transparent:!0,opacity:.14,depthWrite:!1,blending:gn,side:On,toneMapped:!1})),ve=s(new Te(9,44,14)),J=s(new Te(10.8,4.2,16.2)),Me=s(new Te(3.2,24,19)),_e=s(new Te(64,22,10)),Ge=s(new Te(66,2.2,12));for(let de=0;de<2;de++){const Ze=de===0?-1:1,Ae=new k(ve,he);Ae.position.set(Ze*28.5,20.5,0),Ae.castShadow=!0,Ae.receiveShadow=!0;const ot=new k(J,ee);ot.position.set(Ze*28.5,42.5,0),ot.castShadow=!0,ot.receiveShadow=!0;const $e=new k(Me,he);$e.position.set(Ze*33,10.5,0),$e.castShadow=!0,$e.receiveShadow=!0;const je=new k(_e,he);je.position.set(Ze*64.5,9.5,0),je.castShadow=!0,je.receiveShadow=!0;const ht=new k(Ge,ee);ht.position.set(Ze*64.5,21.4,0),ht.castShadow=!0,ht.receiveShadow=!0;const Je=new k(m,x);Je.position.set(Ze*28.5,-1.16,0),Je.scale.set(22,1,26);const Rt=new Qr(s(new Mr({map:t.glowSpriteMap,color:new ce("#f59e0b").multiplyScalar(2.4),transparent:!0,opacity:.9,blending:gn,depthWrite:!1,toneMapped:!1})));Rt.position.set(Ze*28.5,46.8,0),Rt.scale.set(11,11,1),Q.add(Ae,ot,$e,je,ht,Je,Rt)}const Ee=s(new Te(60,1.8,9.6)),nt=new k(Ee,ee);nt.position.set(0,30.2,0),nt.castShadow=!0,nt.receiveShadow=!0;const st=new k(Ee,ee);st.position.set(0,37.8,0),st.castShadow=!0,st.receiveShadow=!0;const vt=new k(s(new Te(58,3,4.4)),he);vt.position.set(0,34,0),vt.castShadow=!0,vt.receiveShadow=!0;const L=s(new Te(1.1,7.6,8.8)),we=Math.hypot(8.5,7),Z=s(new Te(we,.72,.78)),ie=Math.atan2(7,8.5);for(let de=-3;de<=3;de++){const Ze=de*8.5,Ae=new k(L,ee);if(Ae.position.set(Ze,34,0),Ae.castShadow=!0,Ae.receiveShadow=!0,Q.add(Ae),de<3){const ot=Ze+4.25;for(let $e=-1;$e<=1;$e+=2){const je=new k(Z,ee);je.position.set(ot,34,$e*4.1),je.rotation.z=ie,je.castShadow=!0,je.receiveShadow=!0;const ht=new k(Z,ee);ht.position.set(ot,34,$e*4.1),ht.rotation.z=-ie,ht.castShadow=!0,ht.receiveShadow=!0,Q.add(je,ht)}}}const me=s(new Te(46,1.9,10.6)),fe=new k(me,We);fe.position.set(0,28.6,0),fe.castShadow=!0,fe.receiveShadow=!0;const Be=new It;Be.position.set(-22.5,40.5,0);const rt=new It;rt.position.set(22.5,40.5,0);const Et=s(new Kt(1.15,1.65,3.6,10));Et.rotateX(Math.PI/2);const ct=s(new Yd(1.3,12)),Xt=s(new zi(7.2,74,14,1,!0));Xt.rotateX(-Math.PI/2),Xt.translate(0,0,37);const bt=[Be,rt];for(let de=0;de<bt.length;de++){const Ze=bt[de];Ze.rotation.order="YXZ";const Ae=new k(Et,ee);Ae.castShadow=!0,Ae.receiveShadow=!0;const ot=new k(ct,Oe);ot.position.set(0,0,1.85);const $e=new k(Xt,Y);$e.position.set(0,0,1.85),Ze.add(Ae,ot,$e),Q.add(Ze)}Q.add(nt,st,vt,fe),o.add(Q);const sn=new It;ln(mu,a),sn.position.set(a.pos.x,0,a.pos.z),sn.rotation.y=a.yaw;const qt=s(new ei({color:"#0a2b36",emissive:"#22d3ee",emissiveIntensity:2.35,roughness:.16,metalness:.18,clearcoat:.88,clearcoatRoughness:.12,envMapIntensity:1.6,transparent:!0,opacity:.92})),wn=s(new ei({color:"#331c05",emissive:"#f59e0b",emissiveIntensity:2.3,roughness:.16,metalness:.18,clearcoat:.88,clearcoatRoughness:.12,envMapIntensity:1.6,transparent:!0,opacity:.9})),zn=s(new Ca(23.8,.72,10,42,Math.PI)),gi=s(new Ca(21.4,.46,10,42,Math.PI)),Gn=new k(zn,qt);Gn.position.set(0,.8,1.6),Gn.castShadow=!0,Gn.receiveShadow=!0;const lt=new k(gi,wn);lt.position.set(0,.8,-1.6),lt.castShadow=!0,lt.receiveShadow=!0,sn.add(Gn,lt);const Bt=s(new Te(.65,2.2,3.8));for(let de=1;de<8;de++){const Ze=de/8*Math.PI,Ae=new k(Bt,ee);Ae.position.set(Math.cos(Ze)*22.6,Math.sin(Ze)*22.6+.8,0),Ae.rotation.z=Ze-Math.PI*.5,Ae.castShadow=!0,Ae.receiveShadow=!0,sn.add(Ae)}const mt=s(new Te(2.6,5.2,4.8)),gt=s(new Te(.95,19,1.2)),tn=s(new Mr({map:t.glowSpriteMap,color:new ce("#22d3ee").multiplyScalar(2.3),transparent:!0,opacity:.82,blending:gn,depthWrite:!1,toneMapped:!1}));for(let de=0;de<2;de++){const Ze=de===0?-1:1,Ae=new k(mt,ee);Ae.position.set(Ze*23.2,1,0),Ae.castShadow=!0,Ae.receiveShadow=!0;const ot=new k(gt,Ze===-1?qt:wn);ot.position.set(Ze*23.2,12.2,0),ot.castShadow=!0,ot.receiveShadow=!0;const $e=new k(m,x);$e.position.set(Ze*23.2,-1.16,0),$e.scale.set(7.5,1,9.5);const je=new Qr(tn);je.position.set(Ze*23.2,22.5,0),je.scale.set(10,10,1),sn.add(Ae,ot,$e,je)}o.add(sn);const Wt=44,$t=s(new Te(1,1,1)),qn=s(new ei({map:t.buildingWindowMap,normalMap:t.buildingNormalMap,normalScale:new xe(.85,.85),roughnessMap:t.buildingRoughnessMap,emissiveMap:t.buildingWindowMap,emissive:"#ffffff",emissiveIntensity:1.65,metalness:.35,roughness:.85,clearcoat:.78,clearcoatRoughness:.14,envMapIntensity:1.6})),T=s(new Qt($t,qn,Wt));T.castShadow=!0,T.receiveShadow=!0;const H=s(new Te(1,1,1)),$=s(new ei({map:t.metalMap,normalMap:t.metalNormalMap,normalScale:new xe(.75,.75),roughnessMap:t.metalRoughnessMap,color:"#1b2c40",roughness:.45,metalness:.62,clearcoat:.55,clearcoatRoughness:.2,envMapIntensity:1.35})),q=s(new Qt(H,$,Wt));q.castShadow=!0,q.receiveShadow=!0;const V=s(new Te(1,1,1)),Se=s(new en({color:"#ffffff",toneMapped:!1})),Ne=s(new Qt(V,Se,Wt)),Ke=s(new Qt(m,h,Wt)),Qe=s(new Qt(m,x,Wt)),ut=["#22d3ee","#f59e0b","#fb7185","#38bdf8"];for(let de=0;de<Wt;de++){let Ze=Sr+45+de/Wt*(yl-105);Math.abs(o0(Ze,mu))<42&&(Ze+=48),ln(Ze,a);const Ae=de%2===0?-1:1,ot=48+de%5*20+l()*14,$e=15+l()*14,je=15+l()*15,ht=34+l()*94,Je=a.pos.x+a.right.x*Ae*ot,Rt=a.pos.z+a.right.z*Ae*ot,In=a.yaw+(l()-.5)*.25;r.position.set(Je,ht*.5-1.6,Rt),r.rotation.set(0,In,0),r.scale.set($e,ht,je),r.updateMatrix(),T.setMatrixAt(de,r.matrix);const xi=5+l()*8;r.position.set(Je,ht-1.6+xi*.5,Rt),r.scale.set($e*.64,xi,je*.64),r.updateMatrix(),q.setMatrixAt(de,r.matrix),r.position.set(Je,ht-1.6+.6,Rt),r.scale.set($e+.9,1.3,je+.9),r.updateMatrix(),Ne.setMatrixAt(de,r.matrix),r.position.set(Je,-1.55,Rt),r.scale.set($e*1.45,1,je*1.45),r.updateMatrix(),Ke.setMatrixAt(de,r.matrix),r.position.set(Je,-1.16,Rt),r.scale.set($e*1.35,1,je*1.35),r.updateMatrix(),Qe.setMatrixAt(de,r.matrix),c.set(ut[de%ut.length]).multiplyScalar(2.35),Ne.setColorAt(de,c)}T.instanceMatrix.needsUpdate=!0,q.instanceMatrix.needsUpdate=!0,Ne.instanceMatrix.needsUpdate=!0,Ke.instanceMatrix.needsUpdate=!0,Qe.instanceMatrix.needsUpdate=!0,Ne.instanceColor&&(Ne.instanceColor.needsUpdate=!0),o.add(T,q,Ne,Ke,Qe);const dt=32,et=s(new Kt(.45,1.15,1,7)),Ut=s(new At({map:t.organicMap,normalMap:t.organicNormalMap,normalScale:new xe(.85,.85),roughnessMap:t.organicRoughnessMap,color:"#5a4638",roughness:1,metalness:.04,envMapIntensity:.85})),Ft=s(new Qt(et,Ut,dt));Ft.castShadow=!0,Ft.receiveShadow=!0;const kt=s(new br(1,0)),En=s(new At({map:t.organicMap,normalMap:t.organicNormalMap,normalScale:new xe(.75,.75),roughnessMap:t.organicRoughnessMap,color:"#ffffff",emissive:"#0891b2",emissiveIntensity:1.35,roughness:.9,metalness:.06,envMapIntensity:1})),Tt=s(new Qt(kt,En,dt));Tt.castShadow=!0,Tt.receiveShadow=!0;const it=s(new Qt(m,h,dt)),nn=s(new Qt(m,x,dt)),yt=["#10b981","#06b6d4","#2dd4bf","#22d3ee"];for(let de=0;de<dt;de++){let Ze=Sr+30+de/dt*(yl-75);Math.abs(o0(Ze,mu))<26&&(Ze+=30),ln(Ze,a);const Ae=de%2===0?-1:1,ot=28+l()*14,$e=a.pos.x+a.right.x*Ae*ot,je=a.pos.z+a.right.z*Ae*ot,ht=7.5+l()*6.5;r.position.set($e,ht*.5-1.6,je),r.rotation.set((l()-.5)*.16,l()*Math.PI*2,(l()-.5)*.16),r.scale.set(1+l()*.45,ht,1+l()*.45),r.updateMatrix(),Ft.setMatrixAt(de,r.matrix);const Je=3.8+l()*2.8;r.position.set($e,ht-1.8,je),r.rotation.set(0,l()*Math.PI*2,0),r.scale.set(Je,Je*.52,Je*(.85+l()*.35)),r.updateMatrix(),Tt.setMatrixAt(de,r.matrix),r.position.set($e,-1.55,je),r.rotation.set(0,0,0),r.scale.set(Je*2.2,1,Je*2.2),r.updateMatrix(),it.setMatrixAt(de,r.matrix),r.position.set($e,-1.16,je),r.scale.set(Je*1.9,1,Je*1.9),r.updateMatrix(),nn.setMatrixAt(de,r.matrix),c.set(yt[de%yt.length]),Tt.setColorAt(de,c)}Ft.instanceMatrix.needsUpdate=!0,Tt.instanceMatrix.needsUpdate=!0,it.instanceMatrix.needsUpdate=!0,nn.instanceMatrix.needsUpdate=!0,Tt.instanceColor&&(Tt.instanceColor.needsUpdate=!0),o.add(Ft,Tt,it,nn);const Cn=18,An=s(new Ca(36,1.45,6,22,Math.PI*.94)),Vn=s(new At({map:t.metalMap,normalMap:t.metalNormalMap,normalScale:new xe(.95,.95),roughnessMap:t.metalRoughnessMap,color:"#ffffff",roughness:.34,metalness:.86,envMapIntensity:1.35})),Rn=s(new Qt(An,Vn,Cn));Rn.castShadow=!0,Rn.receiveShadow=!0;const Yt=["#724030","#635046","#5e392c","#544642"];for(let de=0;de<Cn;de++){const Ze=vc+140+de/(Cn-1)*(fu-280);ln(Ze,a);const Ae=(l()-.5)*9,ot=.96+l()*.28;r.position.set(a.pos.x+a.right.x*Ae,-2.6,a.pos.z+a.right.z*Ae),r.rotation.set((l()-.5)*.22,a.yaw+(l()-.5)*.26,(l()-.5)*.14),r.scale.set(ot,ot*(.95+l()*.22),1+l()*.55),r.updateMatrix(),Rn.setMatrixAt(de,r.matrix),c.set(Yt[de%Yt.length]),Rn.setColorAt(de,c)}Rn.instanceMatrix.needsUpdate=!0,Rn.instanceColor&&(Rn.instanceColor.needsUpdate=!0),o.add(Rn);const vn=72,Xi=s(new Kt(.16,1,1,7)),Ln=s(new At({map:t.seabedCoralMap,normalMap:t.seabedNormalMap,normalScale:new xe(.9,.9),roughnessMap:t.seabedRoughnessMap,color:"#ffffff",roughness:1,metalness:.04,envMapIntensity:.9})),_n=s(new Qt(Xi,Ln,vn));_n.castShadow=!0,_n.receiveShadow=!0;const Pn=s(new Qt(m,h,vn)),li=s(new Qt(m,x,vn)),ii=["#aba08d","#918878","#b8ae99","#777e78","#9f9482"];for(let de=0;de<vn;de++){const Ze=vc+85+de/vn*(fu-165);ln(Ze,a);const Ae=de%2===0?-1:1,ot=35+de%6*19+l()*12,$e=15+l()*44,je=4.2+l()*6.5,ht=a.pos.x+a.right.x*Ae*ot,Je=a.pos.z+a.right.z*Ae*ot,Rt=.72+l()*.56;r.position.set(ht,$e*.44-1.6,Je),r.rotation.set((l()-.5)*.34,l()*Math.PI*2,(l()-.5)*.34),r.scale.set(je,$e,je*Rt),r.updateMatrix(),_n.setMatrixAt(de,r.matrix),r.position.set(ht,-1.55,Je),r.rotation.set(0,0,0),r.scale.set(je*2.8,1,je*Rt*2.8),r.updateMatrix(),Pn.setMatrixAt(de,r.matrix),r.position.set(ht,-1.16,Je),r.scale.set(je*2.5,1,je*Rt*2.5),r.updateMatrix(),li.setMatrixAt(de,r.matrix),c.set(ii[de%ii.length]),_n.setColorAt(de,c)}_n.instanceMatrix.needsUpdate=!0,Pn.instanceMatrix.needsUpdate=!0,li.instanceMatrix.needsUpdate=!0,_n.instanceColor&&(_n.instanceColor.needsUpdate=!0),o.add(_n,Pn,li);const vi=e.pillars.length,ss=s(new Kt(1.48,1.82,1,10)),Ao=s(new At({map:t.metalMap,normalMap:t.metalNormalMap,normalScale:new xe(.85,.85),roughnessMap:t.metalRoughnessMap,color:"#9aa8b8",roughness:.34,metalness:.86,envMapIntensity:1.35})),Hs=s(new Kt(2.05,2.35,1.25,10)),ks=s(new Kt(2.1,1.75,.9,10)),ea=s(new Ca(2.12,.24,8,20));ea.rotateX(Math.PI/2);const Gs=s(new At({color:"#f59e0b",emissive:"#f59e0b",emissiveIntensity:2.4,roughness:.25,metalness:.2,envMapIntensity:1.2})),ta=s(new Mr({map:t.glowSpriteMap,color:new ce("#f59e0b").multiplyScalar(2.3),transparent:!0,opacity:.72,blending:gn,depthWrite:!1,toneMapped:!1}));if(vi>0){const de=s(new Qt(ss,Ao,vi));de.castShadow=!0,de.receiveShadow=!0;const Ze=s(new Qt(Hs,he,vi));Ze.castShadow=!0,Ze.receiveShadow=!0;const Ae=s(new Qt(ks,ee,vi));Ae.castShadow=!0,Ae.receiveShadow=!0;const ot=s(new Qt(ea,Gs,vi*2)),$e=s(new Qt(m,h,vi)),je=s(new Qt(m,x,vi));for(let ht=0;ht<vi;ht++){const Je=e.pillars[ht],Rt=Je.radiusM/1.8;r.position.set(Je.pos.x,Je.heightM*.5-.85,Je.pos.z),r.rotation.set(0,0,0),r.scale.set(Rt,Je.heightM+1.7,Rt),r.updateMatrix(),de.setMatrixAt(ht,r.matrix),r.position.set(Je.pos.x,.35,Je.pos.z),r.scale.set(Rt,1,Rt),r.updateMatrix(),Ze.setMatrixAt(ht,r.matrix),r.position.set(Je.pos.x,Je.heightM+.1,Je.pos.z),r.scale.set(Rt,1,Rt),r.updateMatrix(),Ae.setMatrixAt(ht,r.matrix),r.position.set(Je.pos.x,-1.55,Je.pos.z),r.scale.set(9.2*Rt,1,9.2*Rt),r.updateMatrix(),$e.setMatrixAt(ht,r.matrix),r.position.set(Je.pos.x,-1.16,Je.pos.z),r.scale.set(8.2*Rt,1,8.2*Rt),r.updateMatrix(),je.setMatrixAt(ht,r.matrix),r.position.set(Je.pos.x,4.6,Je.pos.z),r.scale.set(Rt,1,Rt),r.updateMatrix(),ot.setMatrixAt(ht*2,r.matrix),r.position.set(Je.pos.x,Math.min(Je.heightM-2.2,9.4),Je.pos.z),r.updateMatrix(),ot.setMatrixAt(ht*2+1,r.matrix);const In=new Qr(ta);In.position.set(Je.pos.x,Je.heightM+.9,Je.pos.z),In.scale.set(6.5,6.5,1),o.add(In)}de.instanceMatrix.needsUpdate=!0,Ze.instanceMatrix.needsUpdate=!0,Ae.instanceMatrix.needsUpdate=!0,ot.instanceMatrix.needsUpdate=!0,$e.instanceMatrix.needsUpdate=!0,je.instanceMatrix.needsUpdate=!0,o.add(de,Ze,Ae,ot,$e,je)}const Vs=28,to=3,os=Vs*to,na=s(new Kt(.24,.32,1.5,6)),ia=s(new Is(.22,6,6)),gs=s(new At({map:t.organicMap,normalMap:t.organicNormalMap,normalScale:new xe(.55,.55),roughnessMap:t.organicRoughnessMap,color:"#1e293b",roughness:.78,metalness:.16,envMapIntensity:.9})),no=s(new wi(3.4,.88));no.rotateX(-Math.PI/2);const To=s(new en({map:t.contactShadowMap,transparent:!0,opacity:.62,depthWrite:!1})),vs=s(new Qt(na,gs,os));vs.castShadow=!0,vs.receiveShadow=!0;const _s=s(new Qt(ia,gs,os));_s.castShadow=!0,_s.receiveShadow=!0;const _i=s(new Qt(no,To,Vs)),io=[],Bn=[];for(let de=0;de<4;de++)Bn.push(s(new Mr({map:t.glowSpriteMap,color:new ce("#22d3ee").multiplyScalar(2.4),transparent:!0,opacity:.55,blending:gn,depthWrite:!1,toneMapped:!1})));let Ws=0;for(let de=0;de<Vs;de++){const Ze=Sr+35+de/Vs*(yl-85);ln(Ze,a);const Ae=de%2===0?-1:1,ot=20.85,$e=a.pos.x+a.right.x*Ae*ot,je=a.pos.z+a.right.z*Ae*ot;r.position.set($e,1.21,je),r.rotation.set(0,a.yaw+Math.PI*.5,0),r.scale.set(1,1,1),r.updateMatrix(),_i.setMatrixAt(de,r.matrix);for(let Rt=0;Rt<to;Rt++){const In=(Rt-1)*.85+(l()-.5)*.2,xi=(l()-.5)*.24,Ni=.88+l()*.26,re=$e+a.tangent.x*In+a.right.x*xi,Ue=je+a.tangent.z*In+a.right.z*xi;r.position.set(re,1.18+.75*Ni,Ue),r.rotation.set(0,a.yaw,0),r.scale.set(1,Ni,1),r.updateMatrix(),vs.setMatrixAt(Ws,r.matrix),r.position.set(re,1.18+1.68*Ni,Ue),r.scale.set(1,1,1),r.updateMatrix(),_s.setMatrixAt(Ws,r.matrix),Ws++}const ht=new Qr(Bn[de&3]);ht.position.set($e-a.right.x*Ae*.28,2.62,je-a.right.z*Ae*.28);const Je=2.4+l()*1.1;ht.scale.set(Je,Je,1),o.add(ht),io.push({sprite:ht,phase:de*1.73,baseScale:Je})}vs.instanceMatrix.needsUpdate=!0,_s.instanceMatrix.needsUpdate=!0,_i.instanceMatrix.needsUpdate=!0,o.add(_i,vs,_s);const bo=s(new Kt(.18,.92,18,12,1,!0)),xs=s(new wa(.75,1.95,24));xs.rotateX(-Math.PI/2);const sa=s(new qd(.55,0)),Ii=[];for(let de=0;de<e.spoorNodes.length;de++){const Ze=e.spoorNodes[de],Ae=s(new en({color:"#22d3ee",transparent:!0,opacity:.36,blending:gn,depthWrite:!1,side:On,toneMapped:!1})),ot=new k(bo,Ae);ot.position.set(Ze.pos.x,9,Ze.pos.z);const $e=s(new en({color:"#22d3ee",transparent:!0,opacity:.52,blending:gn,depthWrite:!1,side:On,toneMapped:!1})),je=new k(xs,$e);je.position.set(Ze.pos.x,.09,Ze.pos.z);const ht=s(new en({color:"#7df9ff",transparent:!0,opacity:.88,toneMapped:!1})),Je=new k(sa,ht);Je.position.set(Ze.pos.x,2,Ze.pos.z);const Rt=s(new Mr({map:t.glowSpriteMap,color:"#22d3ee",transparent:!0,opacity:.65,blending:gn,depthWrite:!1,toneMapped:!1})),In=new Qr(Rt);In.position.set(Ze.pos.x,2,Ze.pos.z),In.scale.set(5.5,5.5,1),o.add(ot,je,Je,In),Ii.push({column:ot,columnMat:Ae,ring:je,ringMat:$e,core:Je,coreMat:ht,glow:In,glowMat:Rt,baseX:Ze.pos.x,baseZ:Ze.pos.z,phase:de*2.1})}let cn=e.stalker.witchSightActive?1:0;function wo(de,Ze,Ae){const ot=gu(de.weather.stormIntensity),$e=gu(de.weather.lightningFlash),je=de.camera.pos.x,ht=de.camera.pos.z;f.position.x=je,f.position.z=ht,_.position.x=je,_.position.z=ht,_.rotation.y=Ae*.0055,v.opacity=ot,$s.copy(jE).lerp(JE,$e*.82);const Je=1+$e*.55;p.color.setRGB($s.r*Je,$s.g*Je,$s.b*Je),v.color.setRGB($s.r*(1+$e*.85),$s.g*(1+$e*.85),$s.b*(1+$e*.85)),t.oceanWaterMap.offset.x=Ae*.018%1,t.oceanWaterMap.offset.y=Ae*.011%1,t.oceanNormalMap.offset.x=Ae*.023%1,t.oceanNormalMap.offset.y=1-Ae*.013%1,A.emissiveIntensity=.26+.08*Math.sin(Ae*1.45)+$e*.42,S.roughness=1-ot*.28,S.clearcoat=.62+ot*.32,S.clearcoatRoughness=.45-ot*.25,I.roughness=1-ot*.22,Be.rotation.y=Math.sin(Ae*.62)*.95,Be.rotation.x=.36+.14*Math.cos(Ae*.44),rt.rotation.y=Math.PI-Math.sin(Ae*.62+.7)*.95,rt.rotation.x=.36+.14*Math.sin(Ae*.44),Y.opacity=.1+ot*.08+.025*Math.sin(Ae*2.1);const Rt=.5+.5*Math.sin(Ae*3.8);We.emissive.copy(iA).lerp(sA,Rt*.55),We.emissiveIntensity=2.2+Rt*.6;const In=Math.sin(Ae*2.4),xi=Math.cos(Ae*2.4);qt.emissiveIntensity=2.25+.45*In,wn.emissiveIntensity=2.2+.45*xi,qt.opacity=.88+.08*In,wn.opacity=.86+.08*xi;const Ni=.5+.5*Math.sin(Ae*3.1);Gs.emissiveIntensity=2.2+Ni*.8,Gs.emissive.copy(tA).lerp(nA,Ni*.45),ta.opacity=.54+Ni*.34;for(let tt=0;tt<4;tt++){const ye=Math.sin(Ae*5.2+tt*1.57),Lt=ye>.76?(ye-.76)/.24:0;Bn[tt].opacity=.24+Lt*.74,Bn[tt].color.copy(s0).multiplyScalar(1.75+Lt*1.25)}for(let tt=0;tt<io.length;tt++){const ye=io[tt],Lt=.85+.45*Math.max(0,Math.sin(Ae*4.4+ye.phase)),Ht=ye.baseScale*Lt;ye.sprite.scale.set(Ht,Ht,1)}const re=de.stalker.witchSightActive?1:0,Ue=Ze>0?Math.min(1,Ze*6):.1;cn+=(re-cn)*Ue;for(let tt=0;tt<Ii.length;tt++){const ye=Ii[tt],Lt=de.spoorNodes[tt],Ht=Lt?Lt.inspected:!1,zt=.5+.5*Math.sin(Ae*(2.6+cn*3)+ye.phase);if(Ht)Ps.copy(eA).multiplyScalar(1.2),ye.columnMat.color.copy(Ps),ye.ringMat.color.copy(Ps),ye.coreMat.color.copy(Ps),ye.glowMat.color.copy(Ps),ye.columnMat.opacity=.11+zt*.05,ye.ringMat.opacity=.24,ye.coreMat.opacity=.45,ye.glowMat.opacity=.22,ye.column.scale.set(.65,.45,.65),ye.column.position.y=4.05;else{$s.copy(s0).lerp(QE,cn);const Ms=1.7+cn*.75+zt*.25;Ps.copy($s).multiplyScalar(Ms),ye.columnMat.color.copy(Ps),ye.ringMat.color.copy(Ps);const as=2.25+cn*.75+zt*.25;Ps.copy($s).multiplyScalar(as),ye.coreMat.color.copy(Ps),ye.glowMat.color.copy(Ps);const Yi=.88+cn*.68+zt*.18,so=.92+cn*.48+zt*.12;ye.column.scale.set(so,Yi,so),ye.column.position.y=9*Yi,ye.columnMat.opacity=.28+cn*.46+zt*.12;const Ss=.9+cn*.45+zt*.28;ye.ring.scale.set(Ss,1,Ss),ye.ringMat.opacity=.42+cn*.42,ye.coreMat.opacity=.78+cn*.2;const rs=4.8+cn*4.4+zt*1.4;ye.glow.scale.set(rs,rs,1),ye.glowMat.opacity=.52+cn*.42}const Di=2+Math.sin(Ae*2.2+ye.phase)*.35;ye.core.position.x=ye.baseX,ye.core.position.y=Di,ye.core.position.z=ye.baseZ,ye.core.rotation.y=Ae*(1.2+cn*2.2)+ye.phase,ye.core.rotation.x=Math.sin(Ae*1.4+ye.phase)*.4,ye.glow.position.y=Di}}function oa(){n.remove(o);for(let de=0;de<i.length;de++)i[de].dispose();i.length=0}return wo(e,0,0),{update:wo,dispose:oa}}const Td=1024,_c=55,lA=_c*2,El=lA/Td,r0=95,c0=142,l0=72,lc={s:0,pos:{x:0,y:0,z:0},tangent:{x:0,y:0,z:1},right:{x:1,y:0,z:0},yaw:0,roadHalfWidthM:20},h0=new U,u0=new ce("#1f3448"),hA=new ce("#122638"),uA=new ce("#99e6ff"),vu=new ce;function dA(n){const e=jm(),t=document.createElement("canvas");t.style.width="100%",t.style.height="100%",t.style.display="block",t.style.touchAction="none",n.appendChild(t);const i=t.getContext("2d");function s(a,r){t.width=Math.max(320,a),t.height=Math.max(200,r)}s(n.clientWidth||1280,n.clientHeight||720);function o(a,r){if(!i)return;const c=t.width,l=t.height,u=a.weather.stormIntensity;i.fillStyle=u>.5?"#10202e":"#193048",i.fillRect(0,0,c,l);const p=c*.5,f=l*.55,d=a.activeProtagonist==="LUX"?4.2:9.5,v=a.camera.target.x,_=a.camera.target.z,m=x=>p+(x-v)*d,h=x=>f-(x-_)*d;i.strokeStyle=u>.5?"#4a463d":"#1f2630",i.lineWidth=40*d*.35,i.beginPath();for(let x=0;x<80;x++){const M=(a.rig.splineS-200+x*6+Un)%Un;ln(M,lc),x===0?i.moveTo(m(lc.pos.x),h(lc.pos.z)):i.lineTo(m(lc.pos.x),h(lc.pos.z))}i.stroke();for(let x=0;x<a.convoy.length;x++){const M=a.convoy[x];if(M.disabled&&M.role==="HEAT_INTERCEPTOR")continue;i.save(),i.translate(m(M.pos.x),h(M.pos.z)),i.rotate(-M.yaw),i.fillStyle=M.role==="ICHOR_TANKER"?"#0891b2":M.role==="HEAT_INTERCEPTOR"?"#ef4444":"#7f1d1d";const g=M.role==="ICHOR_TANKER"?6.2*d:2.6*d,P=M.role==="ICHOR_TANKER"?18.4*d:5.2*d;i.fillRect(-g*.5,-P*.5,g,P),i.restore()}a.harpoon.status!=="STOWED"&&(i.strokeStyle="#f59e0b",i.lineWidth=3,i.beginPath(),i.moveTo(m(a.rig.pos.x),h(a.rig.pos.z)),i.lineTo(m(a.harpoon.tipPos.x),h(a.harpoon.tipPos.z)),i.stroke()),i.save(),i.translate(m(a.rig.pos.x),h(a.rig.pos.z)),i.rotate(-a.rig.yaw),i.fillStyle="#f59e0b",i.fillRect(-1.6*d,-2.8*d,3.2*d,5.6*d),i.restore(),a.beast.state!=="SLAIN_HARVESTABLE"&&(i.fillStyle=a.beast.telegraphKind==="VOLTAIC_ARC"?"#22d3ee":"#ef4444",i.beginPath(),i.arc(m(a.beast.pos.x),h(a.beast.pos.z),2.4*d,0,Math.PI*2),i.fill()),i.fillStyle="#e2e8f0",i.beginPath(),i.arc(m(a.stalker.pos.x),h(a.stalker.pos.z),1.1*d,0,Math.PI*2),i.fill()}return{render:o,resize:s,cycleQualityTier:()=>"GFX: 2D",toggleToneMapping:()=>"TM: NONE",resetTemporalHistory:()=>{},getSettings:()=>e,isWebGL:()=>!1,dispose:()=>t.remove()}}function _u(n,e){const t=typeof window<"u"&&window.devicePixelRatio||1;if(e==="MEDIUM")return 1;const i=e==="ULTRA"?n<=900?1.5:2:n<=900?1.25:1.75;return Math.min(t,i)}function pA(n,e){const t=jm();let i;try{i=new O1({antialias:!1,powerPreference:"high-performance"})}catch(N){return console.warn("WebGL unavailable, activating Canvas2D tactical projection fallback:",N),dA(n)}const s=Math.max(320,n.clientWidth||1280),o=Math.max(200,n.clientHeight||720);let a=_u(s,t.activeTier),r=0,c=0,l=0,u=0,p=e.quest.phase;i.setPixelRatio(a),i.setSize(s,o),i.shadowMap.enabled=!0,i.shadowMap.type=im,i.toneMapping=Js,i.toneMappingExposure=t.exposure,i.outputColorSpace=ki,i.domElement.style.display="block",i.domElement.style.width="100%",i.domElement.style.height="100%",i.domElement.style.touchAction="none",n.appendChild(i.domElement);const f=new Nm,d=new Vd(u0.getHex(),55e-5);f.fog=d;const v=new es(66,s/o,.5,1900),_=new _y("#a8e2ff","#3a2e22",.92);f.add(_);const m=new Tf("#ffd08a",2.45);m.position.set(r0,c0,l0),m.castShadow=!0,m.shadow.mapSize.set(Td,Td),m.shadow.camera.near=20,m.shadow.camera.far=420,m.shadow.camera.left=-_c,m.shadow.camera.right=_c,m.shadow.camera.top=_c,m.shadow.camera.bottom=-_c,m.shadow.bias=-5e-4,m.shadow.normalBias=.035,f.add(m),f.add(m.target);const h=new Tf("#38bdf8",.85);h.position.set(-140,110,-180),f.add(h);const x=pE(i),M=zE(Math.min(8,i.capabilities.getMaxAnisotropy())),g=cA(f,e,M),P=cE(f,e,M),w=KE(f,M.glowSpriteMap),A=TE(i,f,v);function C(N){t.activeTier=N,N==="ULTRA"?(t.exposure=1.15,t.envIntensity=1.38,t.taaEnabled=!0,t.motionBlurStrength=.72,t.bloomStrength=.36,t.bloomThreshold=1.05,t.contactShadowStrength=.85,t.atmosphereStrength=1,t.directionalShadows=!0):N==="HIGH"?(t.exposure=1.12,t.envIntensity=1.25,t.taaEnabled=!0,t.motionBlurStrength=.65,t.bloomStrength=.32,t.bloomThreshold=1.08,t.contactShadowStrength=.75,t.atmosphereStrength=1,t.directionalShadows=!0):(t.exposure=1.12,t.envIntensity=1.2,t.taaEnabled=!1,t.motionBlurStrength=.52,t.bloomStrength=.28,t.bloomThreshold=1.12,t.contactShadowStrength=.65,t.atmosphereStrength=.92,t.directionalShadows=!1),i.shadowMap.enabled=t.directionalShadows,m.castShadow=t.directionalShadows;const B=Math.max(320,n.clientWidth||1280),F=Math.max(200,n.clientHeight||720),G=_u(B,N);Math.abs(G-a)>.05&&(a=G,i.setPixelRatio(a),i.setSize(B,F)),A.resize(B,F,a)}function y(){return t.qualityTier==="AUTO"?`GFX: AUTO (${t.activeTier==="MEDIUM"?"MED":t.activeTier})`:`GFX: ${t.qualityTier==="MEDIUM"?"MED":t.qualityTier}`}function S(){const N=["AUTO","ULTRA","HIGH","MEDIUM"],B=N.indexOf(t.qualityTier),F=N[(B+1)%N.length];return t.qualityTier=F,r=0,c=0,C(F==="AUTO"?"HIGH":F),A.resetHistory(),y()}function b(){return t.toneMapping=t.toneMapping==="AGX"?"ACES":"AGX",`TM: ${t.toneMapping}`}function D(N,B){const F=Math.max(320,N),G=Math.max(200,B);v.aspect=F/G,v.updateProjectionMatrix();const z=_u(F,t.activeTier);Math.abs(z-a)>.05&&(a=z,i.setPixelRatio(a)),i.setSize(F,G),A.resize(F,G,a)}function I(N,B){const F=B>0&&B<.2?B:.016666666666666666;l+=F,N.quest.phase!==p&&(p=N.quest.phase,A.resetHistory()),t.qualityTier==="AUTO"&&(N.perfFrameMs>28?(r+=F,c=0,r>=2.5&&t.activeTier!=="MEDIUM"&&C("MEDIUM")):N.perfFrameMs<15.5?(c+=F,r=0,c>=3&&t.activeTier==="MEDIUM"&&C("HIGH")):(r=0,c=0));const G=N.weather.stormIntensity,z=N.weather.lightningFlash;vu.copy(u0).lerp(hA,G),z>.05&&vu.lerp(uA,z*.45),d.color.copy(vu),d.density=38e-5+G*62e-5,m.intensity=2.45-G*.8+z*1.6,_.intensity=.92-G*.14+z*.55,h.intensity=.85+G*.35+z*.6;const W=Math.round(N.camera.target.x/El)*El,j=Math.round(N.camera.target.z/El)*El;m.target.position.set(W,0,j),m.position.set(W+r0,c0,j+l0),m.target.updateMatrixWorld(),x.update(f,N,t),v.position.set(N.camera.pos.x,N.camera.pos.y,N.camera.pos.z),Math.abs(v.fov-N.camera.fovDeg)>.05&&(v.fov=N.camera.fovDeg,v.updateProjectionMatrix()),v.lookAt(N.camera.target.x,N.camera.target.y,N.camera.target.z);const oe=N.activeProtagonist==="LUX"?Fe(N.rig.angularVelY*-.04,-.09,.09):0;u+=(oe-u)*Math.min(1,F*7.5),Math.abs(u)>5e-4&&v.rotateZ(u),g.update(N,F,l),P.update(N,F,l),P.getHarpoonTurretWorldPos(h0),w.update(N,F,l,h0),A.render(N,t)}return{render:I,resize:D,cycleQualityTier:S,toggleToneMapping:b,resetTemporalHistory:()=>A.resetHistory(),getSettings:()=>t,isWebGL:()=>!0,dispose:()=>{A.dispose(),w.dispose(),P.dispose(),g.dispose(),M.dispose(),x.dispose(),i.dispose(),i.domElement.remove()}}}const d0=14,p0=2.5,f0=55,m0=f0*f0,g0=.14,v0=12,_0=15;function fA(n,e,t,i){const s=n.rig,o=n.convoy.length>0?n.convoy[0]:void 0;if(o===void 0)i.throttle=0,i.brake=0,i.steer=0,i.handbrake=!1,i.nitro=!1;else{const u=o.pos.x+o.right.x*d0,p=o.pos.z+o.right.z*d0,f=u-s.pos.x,d=p-s.pos.z,v=f*o.forward.x+d*o.forward.z,_=f*o.right.x+d*o.right.z,m=Fe(o.speedMps+v*.65,0,56),h=s.vel.x*o.forward.x+s.vel.z*o.forward.z,x=m-h;x>.4?(i.throttle=Fe(x*.22+.18,0,1),i.brake=0):x<-1.5?(i.throttle=0,i.brake=Fe((-x-1)*.2,0,1)):(i.throttle=Fe(.16+x*.15,0,.5),i.brake=0);const M=Math.max(10,o.speedMps*.9),g=o.yaw+Fe(Math.atan2(_,M),-.42,.42),P=bc(g-s.yaw);i.steer=Fe(P*2.2-s.angularVelY*.28,-1,1),i.handbrake=!1,i.nitro=!1}if(s.overwatchCooldownSec=Math.max(0,s.overwatchCooldownSec-e),s.overwatchCooldownSec>0)return;const a=n.beast;if(a.state!=="DORMANT_SPOOR"&&a.state!=="SLAIN_HARVESTABLE"&&a.hp>0&&Wl(s.pos,a.pos)<=m0){a.hp=Math.max(0,a.hp-v0),s.overwatchCooldownSec=p0,s.overwatchFlashTimerSec=g0,rn(n.events,"OVERWATCH_SHOT",t,v0,-1,-1,"BEAST"),a.hp<=0&&(a.glandSevered||(a.glandSevered=!0,s.mountedTrophy="KRAKEN_HOUND_HEAD",rn(n.events,"BEAST_DISMEMBERED",t,0,0,-1,"KRAKEN_HOUND_HEAD")),a.state="SLAIN_HARVESTABLE",a.stateTimerMs=0,a.telegraphKind="NONE",a.strikeAppliedInWindow=!1,n.quest.beastSlain=!0,rn(n.events,"BEAST_SLAIN",t,0,0,-1,"VOLTAIC_KRAKEN_HOUND"));return}let c=-1,l=m0;for(let u=0;u<n.convoy.length;u++){const p=n.convoy[u];if(p.role==="ICHOR_TANKER"||p.disabled||p.hijacked||p.hp<=0)continue;const f=Wl(s.pos,p.pos);f<=l&&(l=f,c=u)}if(c>=0){const u=n.convoy[c];u.hp=Math.max(0,u.hp-_0),u.hp<=0&&(u.disabled=!0),s.overwatchCooldownSec=p0,s.overwatchFlashTimerSec=g0,rn(n.events,"OVERWATCH_SHOT",t,_0,c,-1,u.role)}}const Al=1.05,Xo=1.55,mA=.42,eg=3600,xu=9.81,tg=2.236936,x0=4.2,gA=.55,Tl=6500,vA=6,ng=100;function bl(n,e,t){return{localOffset:{x:n,y:e,z:t},compression:0,compressionVel:0,suspForceN:0,slipAngleRad:0,lateralForceN:0,spinAngleRad:0,grounded:!0}}function _A(){return{pos:{x:0,y:.62,z:0},vel:{x:0,y:0,z:0},forward:{x:0,y:0,z:1},right:{x:1,y:0,z:0},up:{x:0,y:1,z:0},yaw:0,angularVelY:0,pitch:0,roll:0,speedMps:0,speedMph:0,steerAngleRad:0,rideMode:"ASPHALT",currentRideHeightM:.62,nitroFuel:ng,nitroActive:!1,chassisHp:200,maxChassisHp:200,wheels:[bl(-Al,0,Xo),bl(Al,0,Xo),bl(-Al,0,-Xo),bl(Al,0,-Xo)],mountedTrophy:"NONE",thermiteOilActive:!1,aiOverwatchActive:!1,overwatchCooldownSec:0,overwatchFlashTimerSec:0,drifting:!1,lateralSlipPeak:0,splineS:0}}function bd(n){const e=Math.sin(n.yaw),t=Math.cos(n.yaw);n.forward.x=e,n.forward.y=0,n.forward.z=t,n.right.x=t,n.right.y=0,n.right.z=-e,n.up.x=0,n.up.y=1,n.up.z=0}function xA(n,e,t){const i=t?.045:.015;return i*Math.sin(n*.22+e*.17)+i*.6*Math.cos(e*.41-n*.13)}function M0(n,e,t,i,s,o){const a=Fe(o,-1.5,1.5),r=Fe(i*Math.atan(t*a),-2.65,2.65);return n*e*s*Math.sin(r)}function MA(n,e,t){const i=n.rig,s=n.tuning,o=Math.max(s.rigMassKg,400),a=o*xu;bd(i);const r=i.vel.x*i.forward.x+i.vel.z*i.forward.z,c=i.vel.x*i.right.x+i.vel.z*i.right.z,l=Math.sqrt(r*r+c*c),p=Fe(t.steer,-1,1)*s.maxSteerRad,f=1-Math.exp(-12*e);i.steerAngleRad=Fe(i.steerAngleRad+(p-i.steerAngleRad)*f,-s.maxSteerRad,s.maxSteerRad);const d=i.rideMode==="CORAL_DUNE",v=n.weather.biome==="SALT_TRENCH";let _=1;d?_=v?1.12:.9:v&&(_=.9);const m=Math.max(.05,s.tireLateralGrip*n.weather.lateralGripMult*_),h=m,x=m*(t.handbrake?s.driftRearGripMult:1),M=Fe(t.throttle,0,1),g=Fe(t.brake,0,1);let P=M*s.engineForceN;if(g>0&&(r>.5?P-=g*s.engineForceN*1.35:P-=g*s.engineForceN*.55),t.handbrake){const vt=Fe(r*1800,-9e3,9e3);P-=vt}t.nitro&&i.nitroFuel>0?(i.nitroActive=!0,P+=s.nitroImpulseN,i.nitroFuel=Math.max(0,i.nitroFuel-s.nitroDrainPerSec*e)):(i.nitroActive=!1,i.drifting||(i.nitroFuel=Math.min(ng,i.nitroFuel+vA*e)));const w=-1.6*r*Math.abs(r),A=-260*r,C=-Fe(r*600,-350,350),y=P+w+A+C,S=Fe(y/o,-18,18),b=Fe(S/xu*a*.16,-a*.22,a*.22),D=Fe(a*.5-b,a*.25,a*.75),I=Fe(a*.5+b,a*.25,a*.75),N=c+i.angularVelY*Xo,B=c-i.angularVelY*Xo,F=Math.cos(i.steerAngleRad),G=Math.sin(i.steerAngleRad),z=r*F+N*G,W=-r*G+N*F,j=-Math.atan2(W,Math.max(Math.abs(z),1)),oe=-Math.atan2(B,Math.max(Math.abs(r),1)),be=Fe(l/2,0,1);let ze=M0(h,D,s.pacejkaB,s.pacejkaC,s.pacejkaD,j)*be,K=M0(x,I,s.pacejkaB,s.pacejkaC,s.pacejkaD,oe)*be;const te=1/Math.max(e,1e-4),pe=Math.abs(W)*(o*.5)*te*.85,ue=Math.abs(B)*(o*.5)*te*.85;Math.abs(W)<2.5&&Math.abs(ze)>pe&&(ze=ze>=0?pe:-pe),Math.abs(B)<2.5&&Math.abs(K)>ue&&(K=K>=0?ue:-ue);const Re=ze*F,He=-ze*G*.25,Ve=y+He,at=Re+K,ae=Fe(n.weather.windVec.x*110,-Tl,Tl),se=Fe(n.weather.windVec.z*110,-Tl,Tl),O=i.forward.x*Ve+i.right.x*at+ae,ke=i.forward.z*Ve+i.right.z*at+se,le=O/o,Ie=ke/o;if(i.vel.x+=le*e,i.vel.z+=Ie*e,l<.8&&M<.05&&g<.05){const vt=Math.exp(-6*e);i.vel.x*=vt,i.vel.z*=vt}const ge=Xo*Re-Xo*K,Ye=-i.angularVelY*s.yawDampingTorque;i.angularVelY=Fe(i.angularVelY+(ge+Ye)/eg*e,-x0,x0);let De=i.yaw+i.angularVelY*e;for(;De>Math.PI;)De-=Math.PI*2;for(;De<-Math.PI;)De+=Math.PI*2;i.yaw=Number.isFinite(De)?De:0,i.pos.x+=i.vel.x*e,i.pos.z+=i.vel.z*e,bd(i);const R=le*i.forward.x+Ie*i.forward.z,E=le*i.right.x+Ie*i.right.z,X=d?.0085:.0055,Q=d?.0055:.0038,he=Fe(-R*Q,-.09,.09),ee=Fe(E*X+i.angularVelY*r*.0022,-.14,.14),We=1-Math.exp(-8*e);i.pitch+=(he-i.pitch)*We,i.roll+=(ee-i.roll)*We;const Oe=d?s.rideHeightCoralM:s.rideHeightAsphaltM,Y=d?s.suspStiffnessCoral:s.suspStiffnessAsphalt,ve=d?s.suspDampingCoral:s.suspDampingAsphalt,J=o*.25*xu/Math.max(Y,1e3),Me=Math.sin(i.pitch),_e=Math.sin(i.roll);let Ge=0;for(let vt=0;vt<4;vt++){const L=i.wheels[vt],we=L.localOffset.x,Z=L.localOffset.z,ie=i.pos.x+i.right.x*we+i.forward.x*Z,me=i.pos.z+i.right.z*we+i.forward.z*Z,fe=xA(ie,me,d),Be=we*_e-Z*Me,rt=i.currentRideHeightM+Be,Et=Fe(Oe+J-(rt-fe),0,gA),ct=Fe((Et-L.compression)*te,-4,4);L.compression=Et,L.compressionVel=ct,L.grounded=Et>.001,L.suspForceN=L.grounded?Math.max(0,Y*Et+ve*ct):0,Ge+=L.suspForceN,L.spinAngleRad+=r/mA*e,(L.spinAngleRad>Math.PI*2||L.spinAngleRad<-Math.PI*2)&&(L.spinAngleRad=L.spinAngleRad%(Math.PI*2)),vt<2?(L.slipAngleRad=j,L.lateralForceN=ze*.5):(L.slipAngleRad=oe,L.lateralForceN=K*.5)}const Ee=Ge-a;i.vel.y=Fe(i.vel.y+Ee/o*e,-5,5),i.currentRideHeightM=Fe(i.currentRideHeightM+i.vel.y*e,.25,1.55),i.pos.y=i.currentRideHeightM;const nt=i.vel.x*i.right.x+i.vel.z*i.right.z;i.speedMps=Ea(i.vel),i.speedMph=i.speedMps*tg,i.drifting=Math.abs(nt)>4.5&&i.speedMph>25;const st=i.lateralSlipPeak*Math.max(0,1-.5*e);i.lateralSlipPeak=Math.abs(nt)>st?Math.abs(nt):st}const SA=1.4,yA=3.5,EA=2.5,ig=4,AA=2.5,TA=12e4,bA=14e3,wA=2600,CA=95e3,RA=8500,S0=.85,LA=1.4,y0=5200,Ti={x:0,y:0,z:0},ds={x:0,y:0,z:0},ai={x:0,y:0,z:0},un={x:0,y:0,z:0},dr={x:0,y:0,z:0};function PA(){return{status:"STOWED",tipPos:{x:0,y:0,z:0},tipVel:{x:0,y:0,z:0},restLengthM:0,currentLengthM:0,tensionN:0,targetVehicleIdx:-1,targetPlateIdx:-1,targetPillarIdx:-1}}function sg(n){const e=n.rig;Ru(Ti,e.pos,e.up,SA)}function wd(n){const e=n.beast;return e.state!=="DORMANT_SPOOR"&&e.state!=="SLAIN_HARVESTABLE"&&e.hp>0}function eh(n,e){const t=n.pillars[e],i=t.pos.y,s=t.pos.y+Math.max(0,t.heightM);Hn(ds,t.pos.x,Fe(Ti.y,i,s),t.pos.z)}function mo(n){n.status="RETRACTING",n.tensionN=0,n.targetVehicleIdx=-1,n.targetPlateIdx=-1,n.targetPillarIdx=-1}function Mu(n,e,t,i,s,o){const a=n.harpoon,r=n.tuning.harpoonProjectileSpeedMps;_r(ai,ds,Ti);const c=Ea(ai);Aa(un,ai,n.rig.forward.x,n.rig.forward.y,n.rig.forward.z),a.status="FLYING",bn(a.tipPos,Ti),a.tipVel.x=un.x*r,a.tipVel.y=un.y*r,a.tipVel.z=un.z*r,a.currentLengthM=0,a.restLengthM=Math.max(ig,c),a.tensionN=0,a.targetVehicleIdx=t,a.targetPlateIdx=i,a.targetPillarIdx=s;const l=t>=0?t:s;rn(n.events,"HARPOON_FIRED",e,c,l,i,o)}function og(n,e,t,i,s,o){const a=n.harpoon;if(a.status!=="STOWED"&&a.status!=="RETRACTING")return!1;sg(n);const r=n.tuning.harpoonMaxRangeM;let c=r,l=-1,u=-1,p="";for(let v=0;v<n.convoy.length;v++){const _=n.convoy[v];if(!_.hijacked)for(let m=0;m<_.plates.length;m++){const h=_.plates[m];if(h.detached)continue;const x=Yo(Ti,h.worldPos);x<=c&&(c=x,l=v,u=m,p=h.slot)}}if(l>=0&&u>=0)return bn(ds,n.convoy[l].plates[u].worldPos),Mu(n,e,l,u,-1,p),!0;if(wd(n)&&Yo(Ti,n.beast.pos)<=r)return bn(ds,n.beast.pos),Mu(n,e,-1,-1,-1,"BEAST"),!0;let f=r,d=-1;for(let v=0;v<n.pillars.length;v++){eh(n,v);const _=Yo(Ti,ds);_<=f&&(f=_,d=v)}return d>=0?(eh(n,d),Mu(n,e,-1,-1,d,"PILLAR"),!0):!1}function ep(n,e,t,i,s){return og(n,0)}function Su(n,e,t,i,s){const o=n.harpoon,a=n.tuning,r=n.input.harpoonReelHeld;if(r&&(o.restLengthM=Math.max(AA,o.restLengthM-a.harpoonReelSpeedMps*e)),o.currentLengthM<=o.restLengthM&&!r)return o.tensionN=0,0;dr.x=t-n.rig.vel.x,dr.y=i-n.rig.vel.y,dr.z=s-n.rig.vel.z;const c=dr.x*un.x+dr.y*un.y+dr.z*un.z,l=Math.max(0,o.currentLengthM-o.restLengthM),u=r?a.harpoonReelForceN*.55:0,p=a.harpoonSpringK*l+a.harpoonDamperC*c+u,f=Fe(p,0,TA);return o.tensionN=f,f}function yu(n,e,t,i){const s=n.rig,o=Math.max(n.tuning.rigMassKg,400),a=un.x*t,r=un.z*t;s.vel.x+=a/o*e,s.vel.z+=r/o*e;const c=s.forward.x*i,u=s.forward.z*i*a-c*r;s.angularVelY=Fe(s.angularVelY+u/eg*e,-4.2,4.2)}function IA(n,e,t){const i=n.harpoon,s=n.rig;if(sg(n),n.input.harpoonReleasePressed&&i.status!=="STOWED"&&mo(i),n.input.harpoonFirePressed&&og(n,t),i.status==="STOWED"){bn(i.tipPos,Ti),Hn(i.tipVel,0,0,0),i.currentLengthM=0,i.restLengthM=0,i.tensionN=0;return}if(i.status==="RETRACTING"){_r(ai,Ti,i.tipPos);const o=Ea(ai),a=n.tuning.harpoonProjectileSpeedMps*1.35,r=a*e;if(o<=EA||o<=r){i.status="STOWED",bn(i.tipPos,Ti),Hn(i.tipVel,0,0,0),i.currentLengthM=0,i.restLengthM=0,i.tensionN=0,i.targetVehicleIdx=-1,i.targetPlateIdx=-1,i.targetPillarIdx=-1;return}Aa(un,ai,0,0,-1),Ru(i.tipPos,i.tipPos,un,r),i.tipVel.x=un.x*a,i.tipVel.y=un.y*a,i.tipVel.z=un.z*a,i.currentLengthM=Yo(Ti,i.tipPos),i.tensionN=0;return}if(i.status==="FLYING"){let o=!1,a="",r="LATCHED_BEAST";if(i.targetVehicleIdx>=0&&i.targetPlateIdx>=0){if(i.targetVehicleIdx<n.convoy.length){const p=n.convoy[i.targetVehicleIdx];if(i.targetPlateIdx<p.plates.length){const f=p.plates[i.targetPlateIdx];f.detached||(bn(ds,f.worldPos),o=!0,r="LATCHED_PLATE",a=f.slot)}}}else i.targetPillarIdx>=0?i.targetPillarIdx<n.pillars.length&&(eh(n,i.targetPillarIdx),o=!0,r="LATCHED_PILLAR",a="PILLAR"):wd(n)&&(bn(ds,n.beast.pos),o=!0,r="LATCHED_BEAST",a="BEAST");if(!o){mo(i);return}_r(ai,ds,i.tipPos);const c=Ea(ai),l=n.tuning.harpoonProjectileSpeedMps,u=l*e;if(c<=yA||c<=u){bn(i.tipPos,ds),Hn(i.tipVel,0,0,0);const p=Yo(Ti,ds);i.currentLengthM=p,i.restLengthM=Math.max(ig,p),i.status=r,r==="LATCHED_BEAST"&&(n.beast.anchoredTimerSec=Math.max(n.beast.anchoredTimerSec,3));const f=i.targetVehicleIdx>=0?i.targetVehicleIdx:i.targetPillarIdx;rn(n.events,"HARPOON_LATCHED",t,p,f,i.targetPlateIdx,a);return}Aa(un,ai,s.forward.x,s.forward.y,s.forward.z),Ru(i.tipPos,i.tipPos,un,u),i.tipVel.x=un.x*l,i.tipVel.y=un.y*l,i.tipVel.z=un.z*l,i.currentLengthM=Yo(Ti,i.tipPos),i.currentLengthM>n.tuning.harpoonMaxRangeM+10&&mo(i);return}if(i.status==="LATCHED_PLATE"){const o=i.targetVehicleIdx,a=i.targetPlateIdx;if(o<0||o>=n.convoy.length){mo(i);return}const r=n.convoy[o];if(a<0||a>=r.plates.length){mo(i);return}const c=r.plates[a];if(c.detached||r.hijacked){mo(i);return}bn(i.tipPos,c.worldPos),bn(i.tipVel,r.vel),_r(ai,c.worldPos,Ti);const l=Ea(ai);i.currentLengthM=l,Aa(un,ai,s.right.x,0,s.right.z);const u=Su(n,e,r.vel.x,r.vel.y,r.vel.z);if(u>0){yu(n,e,u,S0);const d=r.role==="ICHOR_TANKER",v=d?bA:wA,_=d?CA:RA,m=-un.x*u,h=-un.z*u;r.vel.x+=m/v*e,r.vel.z+=h/v*e;const x=m*r.right.x+h*r.right.z;r.lateralOffsetM=Fe(r.lateralOffsetM+x/v*e*2.2,-12,12);const M=c.worldPos.x-r.pos.x,P=(c.worldPos.z-r.pos.z)*m-M*h;r.angularVelY=Fe(r.angularVelY+P/_*e,-2.5,2.5)}const p=Math.max(.2,n.tuning.armorPlateBreakForceN/26e3),f=c.breakForceN*p*(s.thermiteOilActive?n.tuning.thermiteBreakMult:1);(u>=f||c.armorIntegrity<=0)&&(c.detached=!0,c.worldVel.x=r.vel.x-un.x*16,c.worldVel.y=7.5,c.worldVel.z=r.vel.z-un.z*16,n.quest.platesRipped++,n.hitstopFramesRemaining=Math.max(n.hitstopFramesRemaining,4),rn(n.events,"ARMOR_PLATE_RIPPED",t,u,o,a,c.slot),mo(i));return}if(i.status==="LATCHED_BEAST"){const o=n.beast;if(!wd(n)){mo(i);return}bn(i.tipPos,o.pos),bn(i.tipVel,o.vel),_r(ai,o.pos,Ti),i.currentLengthM=Ea(ai),Aa(un,ai,s.forward.x,0,s.forward.z),o.anchoredTimerSec=Math.max(o.anchoredTimerSec,3);const a=Su(n,e,o.vel.x,o.vel.y,o.vel.z);a>0&&(yu(n,e,a,S0),o.onTankerRoof||(o.vel.x-=un.x*a/y0*e,o.vel.z-=un.z*a/y0*e));return}if(i.status==="LATCHED_PILLAR"){const o=i.targetPillarIdx;if(o<0||o>=n.pillars.length){mo(i);return}eh(n,o),bn(i.tipPos,ds),Hn(i.tipVel,0,0,0),_r(ai,ds,Ti),i.currentLengthM=Ea(ai),Aa(un,ai,s.right.x,0,s.right.z);const a=Su(n,e,0,0,0);a>0&&yu(n,e,a,LA)}}const xa={throttle:0,brake:0,steer:0,handbrake:!1,nitro:!1};function NA(n){Number.isFinite(n.pos.x)||(n.pos.x=0),Number.isFinite(n.pos.y)||(n.pos.y=n.currentRideHeightM),Number.isFinite(n.pos.z)||(n.pos.z=0),Number.isFinite(n.vel.x)||(n.vel.x=0),Number.isFinite(n.vel.y)||(n.vel.y=0),Number.isFinite(n.vel.z)||(n.vel.z=0),Number.isFinite(n.yaw)||(n.yaw=0),Number.isFinite(n.angularVelY)||(n.angularVelY=0),Number.isFinite(n.pitch)||(n.pitch=0),Number.isFinite(n.roll)||(n.roll=0),Number.isFinite(n.steerAngleRad)||(n.steerAngleRad=0),Number.isFinite(n.currentRideHeightM)||(n.currentRideHeightM=.62),Number.isFinite(n.nitroFuel)||(n.nitroFuel=0),Number.isFinite(n.speedMps)||(n.speedMps=0),Number.isFinite(n.speedMph)||(n.speedMph=0)}function DA(n){Number.isFinite(n.tipPos.x)||(n.tipPos.x=0),Number.isFinite(n.tipPos.y)||(n.tipPos.y=0),Number.isFinite(n.tipPos.z)||(n.tipPos.z=0),Number.isFinite(n.tipVel.x)||(n.tipVel.x=0),Number.isFinite(n.tipVel.y)||(n.tipVel.y=0),Number.isFinite(n.tipVel.z)||(n.tipVel.z=0),Number.isFinite(n.restLengthM)||(n.restLengthM=0),Number.isFinite(n.currentLengthM)||(n.currentLengthM=0),Number.isFinite(n.tensionN)||(n.tensionN=0)}function OA(n,e){const t=Fe(e.dt,0,.05);if(t<=0)return;const i=n.rig;n.input.rideHeightTogglePressed&&(i.rideMode=i.rideMode==="ASPHALT"?"CORAL_DUNE":"ASPHALT"),i.overwatchFlashTimerSec>0&&(i.overwatchFlashTimerSec=Math.max(0,i.overwatchFlashTimerSec-t)),i.aiOverwatchActive?fA(n,t,e.tick,xa):(xa.throttle=n.input.throttle,xa.brake=n.input.brake,xa.steer=n.input.steer,xa.handbrake=n.input.handbrake,xa.nitro=n.input.nitro),MA(n,t,xa),IA(n,t,e.tick),bd(i),i.speedMps=Math.hypot(i.vel.x,i.vel.z),i.speedMph=i.speedMps*tg,NA(i),DA(n.harpoon)}const Cd=100,UA=.8,FA=20,zA=1800,E0=1.4,BA=10,HA=.4,A0=1024,kA=1296,T0=4225,b0=2;function ag(n,e){const t=Fe(n.toxicity,0,Cd);n.toxicity=t;const i=e.toxicityBerserkThreshold;if(t>=i){n.berserkActive=!0;const s=Math.max(1,Cd-i);n.hudWarpIntensity=Fe((t-i)/s,.2,1)}else n.berserkActive=!1,n.hudWarpIntensity=0}function rg(n,e,t,i){const s=n.beast;if(s.state==="SLAIN_HARVESTABLE"||s.state==="DORMANT_SPOOR")return 0;const o=Number.isFinite(e)&&e>0?e:0;if(o<=0)return 0;s.hp=Math.max(0,s.hp-o);const a=s.maxHp>0?s.hp/s.maxHp:0;return!s.glandSevered&&(i&&a<=n.tuning.dismemberThresholdRatio||s.hp<=0)&&(s.glandSevered=!0,n.rig.mountedTrophy="KRAKEN_HOUND_HEAD",rn(n.events,"BEAST_DISMEMBERED",t,s.hp,0,-1,"KRAKEN_HOUND_HEAD")),s.hp<=0&&(s.hp=0,s.state="SLAIN_HARVESTABLE",s.stateTimerMs=0,s.telegraphKind="NONE",s.strikeAppliedInWindow=!1,n.quest.beastSlain=!0,rn(n.events,"BEAST_SLAIN",t,0,0,-1,"VOLTAIC_KRAKEN_HOUND")),o}function GA(n,e,t=0){const i=n.stalker;return i.activeDecoction=e,i.toxicity=Fe(i.toxicity+n.tuning.toxicityPerDecoction,0,Cd),ag(i,n.tuning),n.quest.decoctionBrewed=!0,rn(n.events,"ALCHEMY_USED",t,i.toxicity,0,-1,e),!0}function cg(n,e,t=0){return n.stalker.activeBladeOil=e,n.rig.thermiteOilActive=e==="THERMITE_OIL",n.quest.oilApplied=e!=="NONE",rn(n.events,"ALCHEMY_USED",t,1,0,-1,e),!0}function ch(n,e){n.lastCastSign=e,n.lastCastSignTimerSec=UA,n.action==="IDLE"&&(n.action="CAST_SIGN",n.actionElapsedMs=0,n.actionDurationMs=220,n.attackHitApplied=!1)}function tp(n,e){const t=n.beast;if(t.state==="SLAIN_HARVESTABLE"||t.state==="DORMANT_SPOOR")return!1;const i=t.pos.x-n.stalker.pos.x,s=t.pos.y-n.stalker.pos.y,o=t.pos.z-n.stalker.pos.z;return i*i+s*s+o*o<=e}function VA(n,e){const t=n.stalker,i=n.beast;t.signCooldowns.ARC_SNAP=n.tuning.signCooldownArcSnapSec,ch(t,"ARC_SNAP");let s=0;tp(n,kA)&&((i.state==="TELEGRAPH_SLAM"||i.state==="STRIKE_SLAM"||i.state==="TELEGRAPH_VOLTAIC_ARC"||i.state==="STRIKE_VOLTAIC_ARC"||i.state==="ROOF_LATCHED")&&(i.state="STAGGERED",i.stateTimerMs=zA,i.telegraphKind="NONE",i.strikeAppliedInWindow=!1),s=rg(n,FA,e,!1)),rn(n.events,"SIGN_CAST",e,s,0,-1,"ARC_SNAP")}function WA(n,e){const t=n.stalker,i=n.beast;t.signCooldowns.SLAG_FLARE=n.tuning.signCooldownSlagFlareSec,ch(t,"SLAG_FLARE"),tp(n,A0)&&(i.armorMultiplier=E0,i.armorMeltTimerSec=BA);let s=-1,o=-1,a=Number.POSITIVE_INFINITY;for(let r=0;r<n.convoy.length;r++){const c=n.convoy[r];if(c.role!=="ICHOR_TANKER")continue;const l=c.pos.x-t.pos.x,u=c.pos.y-t.pos.y,p=c.pos.z-t.pos.z,f=l*l+u*u+p*p,d=t.boardedVehicleIdx===r;for(let v=0;v<c.plates.length;v++){const _=c.plates[v];if(_.detached)continue;const m=_.worldPos.x-t.pos.x,h=_.worldPos.y-t.pos.y,x=_.worldPos.z-t.pos.z,M=m*m+h*h+x*x,g=M<f?M:f;(d||g<=A0)&&g<a&&(a=g,s=r,o=v)}}if(s>=0&&o>=0){const r=n.convoy[s].plates[o];r.armorIntegrity=Math.max(0,r.armorIntegrity-HA)}rn(n.events,"SIGN_CAST",e,E0,s,o,"SLAG_FLARE")}function XA(n,e){const t=n.stalker;t.signCooldowns.KINETIC_WARD=n.tuning.signCooldownKineticWardSec,t.kineticWardCharges=b0,ch(t,"KINETIC_WARD"),rn(n.events,"SIGN_CAST",e,b0,-1,-1,"KINETIC_WARD")}function YA(n,e){const t=n.stalker,i=n.tuning.sirenHexDurationSec;t.signCooldowns.SIREN_HEX=n.tuning.signCooldownSirenHexSec,ch(t,"SIREN_HEX"),tp(n,T0)&&(n.beast.frenziedTimerSec=i);let s=0;for(let o=0;o<n.convoy.length;o++){const a=n.convoy[o];if(a.role!=="CARTEL_ESCORT"||a.disabled)continue;const r=a.pos.x-t.pos.x,c=a.pos.y-t.pos.y,l=a.pos.z-t.pos.z;r*r+c*c+l*l<=T0&&(a.frenziedTimerSec=i,s++)}rn(n.events,"SIGN_CAST",e,i,s,-1,"SIREN_HEX")}function KA(n,e){const t=n.stalker,i=n.tuning,s=n.input,o=Number.isFinite(t.toxicity)?t.toxicity:0;t.toxicity=Math.max(0,o-i.toxicityDecayPerSec*e.dt),ag(t,i),t.berserkActive&&t.hp>1&&(t.hp=Math.max(1,t.hp-i.toxicityBleedHpPerSec*e.dt)),t.signCooldowns.ARC_SNAP=Math.max(0,t.signCooldowns.ARC_SNAP-e.dt),t.signCooldowns.SLAG_FLARE=Math.max(0,t.signCooldowns.SLAG_FLARE-e.dt),t.signCooldowns.KINETIC_WARD=Math.max(0,t.signCooldowns.KINETIC_WARD-e.dt),t.signCooldowns.SIREN_HEX=Math.max(0,t.signCooldowns.SIREN_HEX-e.dt),t.lastCastSignTimerSec>0&&(t.lastCastSignTimerSec=Math.max(0,t.lastCastSignTimerSec-e.dt),t.lastCastSignTimerSec===0&&(t.lastCastSign="NONE")),t.witchSightPulseTimer>0&&(t.witchSightPulseTimer=Math.max(0,t.witchSightPulseTimer-e.dt)),s.witchSightTogglePressed&&(t.witchSightActive=!t.witchSightActive,t.witchSightPulseTimer=t.witchSightActive?1:0),!(n.activeProtagonist!=="VANE"||t.aiControl||t.hp<=0||t.action==="STAGGERED")&&(s.sign1Pressed&&t.signCooldowns.ARC_SNAP<=0&&VA(n,e.tick),s.sign2Pressed&&t.signCooldowns.SLAG_FLARE<=0&&WA(n,e.tick),s.sign3Pressed&&t.signCooldowns.KINETIC_WARD<=0&&XA(n,e.tick),s.sign4Pressed&&t.signCooldowns.SIREN_HEX<=0&&YA(n,e.tick))}const qA=.35,$A=2.8,w0=22,C0=650,ZA=280,jA=300,R0=460,L0=6.5,JA=L0*L0,QA=1.45,eT=.2,tT=.3,nT=1500,P0=3.2,hc=jo(),uc=jo(),ts=jo(),I0=jo();function iT(){return{protagonist:"VANE",pos:{x:0,y:0,z:0},vel:{x:0,y:0,z:0},yaw:0,hp:120,maxHp:120,stamina:100,maxStamina:100,posture:"ON_FOOT",boardedVehicleIdx:-1,roofLocalPos:{x:0,y:0,z:0},vaultProgress:0,vaultStartPos:{x:0,y:0,z:0},action:"IDLE",actionElapsedMs:0,actionDurationMs:0,attackHitApplied:!1,comboStep:0,comboWindowMs:0,bufferedAction:"NONE",bufferRemainingMs:0,coyoteRemainingMs:0,witchSightActive:!1,witchSightPulseTimer:0,toxicity:0,berserkActive:!1,hudWarpIntensity:0,activeDecoction:"NONE",activeBladeOil:"NONE",signCooldowns:{ARC_SNAP:0,SLAG_FLARE:0,KINETIC_WARD:0,SIREN_HEX:0},lastCastSign:"NONE",lastCastSignTimerSec:0,kineticWardCharges:0,aiControl:!1}}function sT(){return{protagonist:"LUX",pos:{x:0,y:0,z:0},vel:{x:0,y:0,z:0},yaw:0,hp:100,maxHp:100,inRig:!0,aiControl:!0,sniperCooldownSec:0}}function oT(n,e,t=0){const i=n.stalker,s=n.tuning;let o=Number.isFinite(e.rawDamage)&&e.rawDamage>0?e.rawDamage:0;if(o<=0||i.hp<=0)return 0;if(i.action==="DODGE_ROLL"&&i.actionElapsedMs>=s.dodgeIframeStartMs&&i.actionElapsedMs<=s.dodgeIframeEndMs)return rn(n.events,"PERFECT_DODGE",t,o,e.sourceId,-1,e.damageType),0;if(i.action==="PARRY_STANCE"&&i.actionElapsedMs<=s.parryWindowMs){if(e.damageType!=="VOLTAIC"||i.activeDecoction==="GROUNDING_DECOCTION"){const c=n.beast.pos.x-i.pos.x,l=n.beast.pos.z-i.pos.z;n.beast.state!=="SLAIN_HARVESTABLE"&&n.beast.state!=="DORMANT_SPOOR"&&c*c+l*l<=100&&(n.beast.state="STAGGERED",n.beast.stateTimerMs=nT,n.beast.telegraphKind="NONE",n.beast.strikeAppliedInWindow=!1);const u=Math.round(s.meleeHitstopMs/Ld);return n.hitstopFramesRemaining=Math.max(n.hitstopFramesRemaining,u),n.camera.shakeIntensity=Math.max(n.camera.shakeIntensity,.35),rn(n.events,"PARRY_SUCCESS",t,o,e.sourceId,-1,e.damageType),0}o*=.45}i.kineticWardCharges>0&&(i.kineticWardCharges--,o*=eT,rn(n.events,"SIGN_CAST",t,o,e.sourceId,i.kineticWardCharges,"KINETIC_WARD_ABSORB")),e.damageType==="VOLTAIC"&&i.activeDecoction==="GROUNDING_DECOCTION"&&(o*=tT);const a=i.hp;return i.hp=Math.max(0,i.hp-o),a-i.hp}function lg(n){const e=n.input,t=Number.isFinite(e.moveX)?e.moveX:0,i=Number.isFinite(e.moveZ)?e.moveZ:0;if(t*t+i*i<1e-4)return Hn(ts,0,0,0),0;const s=Number.isFinite(n.camera.yaw)?n.camera.yaw:0,o=Math.sin(s),a=Math.cos(s);hc.x=o,hc.y=0,hc.z=a,uc.x=a,uc.y=0,uc.z=-o;const r=hc.x*i+uc.x*t,c=hc.z*i+uc.z*t,l=Math.sqrt(r*r+c*c);if(!Number.isFinite(l)||l<1e-5)return Hn(ts,0,0,0),0;const u=Math.min(1,l),p=u/l;return ts.x=r*p,ts.y=0,ts.z=c*p,u}function aT(n,e){const t=n.stalker,i=n.tuning;e==="DODGE"?(lg(n)>.05&&(t.yaw=Math.atan2(ts.x,ts.z)),t.action="DODGE_ROLL",t.actionElapsedMs=0,t.actionDurationMs=i.dodgeDurationMs,t.attackHitApplied=!1,t.stamina=Math.max(0,t.stamina-14)):e==="PARRY"?(t.action="PARRY_STANCE",t.actionElapsedMs=0,t.actionDurationMs=Math.max(i.parryWindowMs+140,360),t.attackHitApplied=!1,t.stamina=Math.max(0,t.stamina-5)):e==="HEAVY"?(t.action="HEAVY_3",t.actionElapsedMs=0,t.actionDurationMs=R0,t.attackHitApplied=!1,t.comboStep=0,t.comboWindowMs=0,t.stamina=Math.max(0,t.stamina-14)):e==="LIGHT"&&(t.comboStep===1&&t.comboWindowMs>0?(t.action="LIGHT_2",t.actionDurationMs=jA,t.comboStep=2,t.comboWindowMs=C0):t.comboStep===2&&t.comboWindowMs>0?(t.action="HEAVY_3",t.actionDurationMs=R0,t.comboStep=0,t.comboWindowMs=0):(t.action="LIGHT_1",t.actionDurationMs=ZA,t.comboStep=1,t.comboWindowMs=C0),t.actionElapsedMs=0,t.attackHitApplied=!1,t.stamina=Math.max(0,t.stamina-7)),t.bufferedAction="NONE",t.bufferRemainingMs=0}function rT(n,e){const t=n.stalker,i=t.boardedVehicleIdx>=0?t.boardedVehicleIdx:0,s=n.convoy[i];if(!s){const a=n.rig,r=Number.isFinite(a.right.x)&&(a.right.x!==0||a.right.z!==0)?a.right.x:Math.cos(a.yaw),c=Number.isFinite(a.right.z)&&(a.right.x!==0||a.right.z!==0)?a.right.z:-Math.sin(a.yaw);t.posture="ON_FOOT",t.boardedVehicleIdx=-1,t.vaultProgress=0,Hn(t.pos,a.pos.x+r*P0,a.pos.y,a.pos.z+c*P0);return}t.vaultProgress+=e.dt/qA;const o=Fe(t.vaultProgress,0,1);Hn(I0,s.pos.x,s.pos.y+s.deckHeightM,s.pos.z),Lu(t.pos,t.vaultStartPos,I0,o),t.pos.y+=4*o*(1-o)*$A,bn(t.vel,s.vel),t.yaw=s.yaw,t.vaultProgress>=1&&(t.vaultProgress=1,t.posture="BOARDED_ROOF",t.boardedVehicleIdx=i,Hn(t.roofLocalPos,0,0,-2.5),t.coyoteRemainingMs=n.tuning.coyoteTimeMs,hg(t,s))}function hg(n,e){const t=Math.abs(e.right.x)+Math.abs(e.right.z)>1e-4,i=t?e.right.x:Math.cos(e.yaw),s=t?e.right.z:-Math.sin(e.yaw),o=Math.abs(e.forward.x)+Math.abs(e.forward.z)>1e-4,a=o?e.forward.x:Math.sin(e.yaw),r=o?e.forward.z:Math.cos(e.yaw);n.pos.x=e.pos.x+i*n.roofLocalPos.x+a*n.roofLocalPos.z,n.pos.y=e.pos.y+e.deckHeightM+n.roofLocalPos.y,n.pos.z=e.pos.z+s*n.roofLocalPos.x+r*n.roofLocalPos.z}function N0(n,e,t,i,s){const o=n.stalker,a=n.convoy[o.boardedVehicleIdx];if(!a)return;const r=Math.abs(a.right.x)+Math.abs(a.right.z)>1e-4,c=r?a.right.x:Math.cos(a.yaw),l=r?a.right.z:-Math.sin(a.yaw),u=Math.abs(a.forward.x)+Math.abs(a.forward.z)>1e-4,p=u?a.forward.x:Math.sin(a.yaw),f=u?a.forward.z:Math.cos(a.yaw),d=e*c+t*l,v=e*p+t*f,_=Math.max(.8,a.deckHalfWidthM-.4),m=Math.max(1.5,a.deckHalfLengthM-.6);o.roofLocalPos.x=Fe(o.roofLocalPos.x+d*i*s,-_,_),o.roofLocalPos.z=Fe(o.roofLocalPos.z+v*i*s,-m,m),hg(o,a)}function cT(n,e){const t=n.stalker,i=n.beast,s=n.tuning;if(t.attackHitApplied=!0,i.state==="SLAIN_HARVESTABLE"||i.state==="DORMANT_SPOOR"||Wl(t.pos,i.pos)>JA)return;const o=t.action==="HEAVY_3"?s.meleeHeavyDamage:s.meleeLightDamage,a=t.activeBladeOil==="VOLTAIC_BANE_OIL"?QA:1,r=t.berserkActive?s.toxicityBerserkDamageMult:1,c=o*i.armorMultiplier*a*r,l=rg(n,c,e,!0),u=Math.max(1,Math.round(s.meleeHitstopMs/Ld));n.hitstopFramesRemaining=Math.max(n.hitstopFramesRemaining,u),n.camera.shakeIntensity=Math.max(n.camera.shakeIntensity,.45),rn(n.events,"MELEE_HIT",e,l,0,-1,t.action)}function lT(n,e){const t=n.stalker,i=n.tuning,s=n.input,o=n.activeProtagonist==="VANE"&&!t.aiControl&&t.hp>0;if(t.comboWindowMs>0&&(t.comboWindowMs=Math.max(0,t.comboWindowMs-e.dtMs)),t.bufferRemainingMs>0&&(t.bufferRemainingMs=Math.max(0,t.bufferRemainingMs-e.dtMs),t.bufferRemainingMs===0&&(t.bufferedAction="NONE")),o&&(s.dodgePressed?(t.bufferedAction="DODGE",t.bufferRemainingMs=i.inputBufferMs):s.parryPressed?(t.bufferedAction="PARRY",t.bufferRemainingMs=i.inputBufferMs):s.heavyAttackPressed?(t.bufferedAction="HEAVY",t.bufferRemainingMs=i.inputBufferMs):s.lightAttackPressed&&(t.bufferedAction="LIGHT",t.bufferRemainingMs=i.inputBufferMs)),t.posture==="IN_RIG"){bn(t.pos,n.rig.pos),bn(t.vel,n.rig.vel),t.yaw=n.rig.yaw,t.action="IDLE",t.actionElapsedMs=0,t.actionDurationMs=0,t.attackHitApplied=!1,t.coyoteRemainingMs=Math.max(0,t.coyoteRemainingMs-e.dtMs),t.stamina=Math.min(t.maxStamina,t.stamina+w0*e.dt);return}if(t.posture==="VAULTING_TO_ROOF"){rT(n,e),t.coyoteRemainingMs=Math.max(0,t.coyoteRemainingMs-e.dtMs);return}t.coyoteRemainingMs=i.coyoteTimeMs;let a=!1;if(t.action!=="IDLE"){if(t.actionElapsedMs+=e.dtMs,t.action==="DODGE_ROLL"){const r=Math.sin(t.yaw),c=Math.cos(t.yaw);t.posture==="ON_FOOT"?(t.vel.x=r*i.dodgeSpeedMps,t.vel.y=0,t.vel.z=c*i.dodgeSpeedMps,t.pos.x+=t.vel.x*e.dt,t.pos.z+=t.vel.z*e.dt):t.posture==="BOARDED_ROOF"&&N0(n,r,c,i.dodgeSpeedMps*.45,e.dt)}else(t.action==="LIGHT_1"||t.action==="LIGHT_2"||t.action==="HEAVY_3")&&!t.attackHitApplied&&t.actionElapsedMs>=t.actionDurationMs*.4?cT(n,e.tick):t.posture==="ON_FOOT"&&(t.vel.x*=.85,t.vel.z*=.85);t.actionElapsedMs>=t.actionDurationMs&&(t.action="IDLE",t.actionElapsedMs=0,t.actionDurationMs=0,t.attackHitApplied=!1)}if(o&&t.bufferedAction!=="NONE"&&t.bufferRemainingMs>0&&(t.action==="IDLE"||t.action==="CAST_SIGN"&&(t.bufferedAction==="DODGE"||t.bufferedAction==="PARRY"))&&(aT(n,t.bufferedAction),a=!0),t.action==="IDLE")if(t.comboWindowMs===0&&(t.comboStep=0),t.stamina=Math.min(t.maxStamina,t.stamina+w0*e.dt),o){const r=lg(n);if(r>.01){const l=(s.sprint?i.sprintSpeedMps:i.moveSpeedMps)*r;t.yaw=Math.atan2(ts.x,ts.z),t.posture==="ON_FOOT"?(t.vel.x=ts.x*l,t.vel.y=0,t.vel.z=ts.z*l,t.pos.x+=t.vel.x*e.dt,t.pos.z+=t.vel.z*e.dt):t.posture==="BOARDED_ROOF"&&N0(n,ts.x,ts.z,l,e.dt)}else t.posture==="ON_FOOT"&&Hn(t.vel,0,0,0)}else t.posture==="ON_FOOT"&&Hn(t.vel,0,0,0);else if(a&&t.action==="DODGE_ROLL"&&t.posture==="ON_FOOT"){const r=Math.sin(t.yaw),c=Math.cos(t.yaw);t.vel.x=r*i.dodgeSpeedMps,t.vel.y=0,t.vel.z=c*i.dodgeSpeedMps}}const Eu=Math.PI*2,hT=2704,D0=3.2,wl=1.35,dc=jo(),us=jo(),pi=jo(),Qi=jo(),Cl=vg();function uT(n){if(!Number.isFinite(n))return 0;const e=((n+Math.PI)%Eu+Eu)%Eu-Math.PI;return Number.isFinite(e)?e:0}function pr(n,e,t,i){Number.isFinite(n.x)||(n.x=e),Number.isFinite(n.y)||(n.y=t),Number.isFinite(n.z)||(n.z=i)}function Au(n){const e=n.x*n.x+n.y*n.y+n.z*n.z+n.w*n.w;if(!Number.isFinite(n.x)||!Number.isFinite(n.y)||!Number.isFinite(n.z)||!Number.isFinite(n.w)||e<1e-10){n.x=0,n.y=0,n.z=0,n.w=1;return}const t=1/Math.sqrt(e);n.x*=t,n.y*=t,n.z*=t,n.w*=t}function ug(n){const e=n.stalker;n.activeProtagonist==="LUX"?n.camera.mode="RIG_CHASE":e.posture==="BOARDED_ROOF"||e.posture==="VAULTING_TO_ROOF"?n.camera.mode="ROOF_DUEL":n.camera.mode="FOOT_COMBAT"}function dT(){return{pos:{x:0,y:3.6,z:-8},target:{x:0,y:1.4,z:0},up:{x:0,y:1,z:0},quaternion:{x:0,y:0,z:0,w:1},fovDeg:66,shakeIntensity:0,yaw:0,pitch:0,mode:"FOOT_COMBAT"}}function np(n,e=0){const t=n.rig,i=n.stalker,s=n.lux;if(n.activeProtagonist==="LUX"){n.activeProtagonist="VANE",i.aiControl=!1,s.aiControl=!0,t.aiOverwatchActive=!0;const o=n.convoy[0];let a=!1;if(o&&!o.hijacked){const r=t.pos.x-o.pos.x,c=t.pos.z-o.pos.z;Number.isFinite(r)&&Number.isFinite(c)&&r*r+c*c<=hT&&(a=!0)}if(a)i.posture="VAULTING_TO_ROOF",i.boardedVehicleIdx=0,i.vaultProgress=0,bn(i.vaultStartPos,t.pos),bn(i.pos,t.pos),i.action="IDLE",i.actionElapsedMs=0,i.actionDurationMs=0,i.attackHitApplied=!1;else if(i.posture==="IN_RIG"){const r=Math.abs(t.right.x)+Math.abs(t.right.z)>1e-4,c=r?t.right.x:Math.cos(t.yaw),l=r?t.right.z:-Math.sin(t.yaw);i.posture="ON_FOOT",i.boardedVehicleIdx=-1,Hn(i.pos,t.pos.x+c*D0,t.pos.y,t.pos.z+l*D0),bn(i.vel,t.vel),i.yaw=t.yaw}}else n.activeProtagonist="LUX",i.aiControl=!0,s.aiControl=!1,t.aiOverwatchActive=!1,i.posture!=="BOARDED_ROOF"&&i.posture!=="VAULTING_TO_ROOF"&&(i.posture="IN_RIG",i.boardedVehicleIdx=-1,bn(i.pos,t.pos));s.inRig&&(bn(s.pos,t.pos),bn(s.vel,t.vel),s.yaw=t.yaw),ug(n),rn(n.events,"HOT_SWAP",e,n.activeProtagonist==="VANE"?1:0,i.boardedVehicleIdx,-1,n.activeProtagonist)}function O0(n,e){const t=n.camera,i=n.input,s=n.rig,o=n.stalker,a=n.lux;a.inRig&&(bn(a.pos,s.pos),bn(a.vel,s.vel),a.yaw=Number.isFinite(s.yaw)?s.yaw:0),a.sniperCooldownSec>0&&(a.sniperCooldownSec=Math.max(0,a.sniperCooldownSec-e.dt));const r=Number.isFinite(i.cameraYawDelta)?i.cameraYawDelta:0,c=Number.isFinite(i.cameraPitchDelta)?i.cameraPitchDelta:0;t.yaw=uT((Number.isFinite(t.yaw)?t.yaw:0)+r),t.pitch=Fe((Number.isFinite(t.pitch)?t.pitch:0)+c,-wl,wl);const l=Number.isFinite(t.shakeIntensity)?t.shakeIntensity:0;t.shakeIntensity=Math.max(0,l-e.dt*2.5),ug(n);let u=66;if(t.mode==="RIG_CHASE"){const h=Number.isFinite(s.yaw)?s.yaw:0;Aa(dc,s.forward,Math.sin(h),0,Math.cos(h));const x=Fe(s.speedMph,0,220);u=Fe(64+x/130*18,64,82);const M=9.5+x/130*2.2,g=4.1;Hn(pi,s.pos.x+dc.x*8,s.pos.y+1.4,s.pos.z+dc.z*8),Hn(us,s.pos.x-dc.x*M,s.pos.y+g,s.pos.z-dc.z*M)}else if(t.mode==="ROOF_DUEL"){u=70;const h=Math.cos(t.pitch),x=Math.sin(t.pitch),M=Math.sin(t.yaw)*h,g=-x,P=Math.cos(t.yaw)*h;if(Hn(pi,o.pos.x,o.pos.y+1.5,o.pos.z),n.beast.state!=="SLAIN_HARVESTABLE"&&n.beast.state!=="DORMANT_SPOOR"){const w=n.beast.pos.x-o.pos.x,A=n.beast.pos.y-o.pos.y,C=n.beast.pos.z-o.pos.z;w*w+A*A+C*C<=625&&(pi.x+=w*.25,pi.y+=A*.25,pi.z+=C*.25)}Hn(us,pi.x-M*7.8,pi.y-g*7.8+2.2,pi.z-P*7.8)}else{u=66;const h=Math.cos(t.pitch),x=Math.sin(t.pitch),M=Math.sin(t.yaw)*h,g=-x,P=Math.cos(t.yaw)*h;Hn(pi,o.pos.x,o.pos.y+1.45,o.pos.z),Hn(us,pi.x-M*6.4,pi.y-g*6.4+1.8,pi.z-P*6.4)}if(t.shakeIntensity>.001){const h=Math.min(t.shakeIntensity,1)*.35;us.x+=Math.sin(e.tick*1.91)*h,us.y+=Math.cos(e.tick*2.37)*h*.6}pr(pi,0,1.4,0),pr(us,0,3.6,-8),us.y<.85&&(us.y=.85),pr(t.target,pi.x,pi.y,pi.z),pr(t.pos,us.x,us.y,us.z);const p=Number.isFinite(e.dt)&&e.dt>=0?e.dt:0,f=Fe(1-Math.exp(-10*p),0,1),d=Fe(1-Math.exp(-14*p),0,1),v=Fe(1-Math.exp(-8*p),0,1),_=Fe(1-Math.exp(-12*p),0,1);Lu(t.pos,t.pos,us,f),Lu(t.target,t.target,pi,d),t.fovDeg=Fe(Ns(Number.isFinite(t.fovDeg)?t.fovDeg:66,u,v),50,95),Qi.x=t.target.x-t.pos.x,Qi.y=t.target.y-t.pos.y,Qi.z=t.target.z-t.pos.z;const m=Qi.x*Qi.x+Qi.z*Qi.z;if(Number.isFinite(Qi.x)&&Number.isFinite(Qi.y)&&Number.isFinite(Qi.z)&&m>1e-8){const h=Math.sqrt(m),x=Math.atan2(Qi.x,Qi.z),M=Fe(-Math.atan2(Qi.y,Math.max(h,1e-4)),-wl,wl);rp(Cl,x,M,0)}else rp(Cl,t.yaw,t.pitch,0);Au(t.quaternion),Au(Cl),_g(t.quaternion,t.quaternion,Cl,_),pr(t.pos,0,3.6,-8),pr(t.target,0,1.4,0),t.up.x=0,t.up.y=1,t.up.z=0,Au(t.quaternion)}function pT(n,e){if(n.input.hotSwapPressed&&np(n,e.tick),n.hitstopFramesRemaining>0){O0(n,e);return}KA(n,e),lT(n,e),O0(n,e)}const dg="leviathan_highway_ledger_v1",fT=144,Pt={s:0,pos:{x:0,y:0,z:0},tangent:{x:0,y:0,z:1},right:{x:1,y:0,z:0},yaw:0,roadHalfWidthM:20};let Vl=0;function mT(){try{if(typeof window>"u"||!window.localStorage)return null;const n=window.localStorage.getItem(dg);if(!n)return null;const e=JSON.parse(n);if(typeof e!="object"||e===null)return null;const t=e;if(typeof t.cartelPower!="number"||typeof t.communeStability!="number"||typeof t.nightclubCashChips!="number"||typeof t.ordnancePriceMult!="number"||typeof t.cloutHeatMult!="number"||typeof t.monsterMigrationInward!="boolean"||!Array.isArray(t.entries))return null;const i=t.causewayJobOutcome;return i!=="PENDING"&&i!=="CARTEL_SYNDICATE"&&i!=="REFUGEE_COMMUNE"&&i!=="VICE_NIGHTCLUB"?null:{causewayJobOutcome:i,cartelPower:t.cartelPower,communeStability:t.communeStability,nightclubCashChips:t.nightclubCashChips,ordnancePriceMult:t.ordnancePriceMult,cloutHeatMult:t.cloutHeatMult,monsterMigrationInward:t.monsterMigrationInward,entries:t.entries.filter(s=>typeof s=="string").slice(-12)}}catch(n){return console.warn("Ledger load failed:",n),null}}function gT(n){const e=mT();e&&(n.ledger=e,n.reefBones.playerChips=Math.max(n.reefBones.playerChips,e.nightclubCashChips))}function vT(n){try{if(typeof window>"u"||!window.localStorage)return;window.localStorage.setItem(dg,JSON.stringify(n.ledger))}catch(e){console.warn("Ledger persist failed:",e)}}function ip(n,e){GA(n,"GROUNDING_DECOCTION",e),cg(n,"THERMITE_OIL",e),n.quest.cluesInspected=n.spoorNodes.length;for(let t=0;t<n.spoorNodes.length;t++)n.spoorNodes[t].inspected=!0;n.quest.bannerText="PREP LOCKED: GROUNDING DECOCTION + THERMITE OIL ARMED",n.quest.bannerTimerSec=2.6}function Ds(n,e,t=3.2){n.quest.bannerText=e,n.quest.bannerTimerSec=t}function _T(n,e,t){Vl=0,n.moralChoiceOpen=!1,n.reefBones.open=!1,n.harpoon.status="STOWED",n.harpoon.tensionN=0;const i=n.convoy[0];if(e===1){ln(1112,Pt),n.activeProtagonist="VANE",n.rig.aiOverwatchActive=!1,n.rig.splineS=1112,n.rig.pos.x=Pt.pos.x-Pt.right.x*5,n.rig.pos.y=n.rig.currentRideHeightM,n.rig.pos.z=Pt.pos.z-Pt.right.z*5,n.rig.vel.x=0,n.rig.vel.y=0,n.rig.vel.z=0,n.rig.yaw=Pt.yaw,n.rig.speedMps=0,n.rig.speedMph=0,ln(1116,Pt),n.stalker.posture="ON_FOOT",n.stalker.boardedVehicleIdx=-1,n.stalker.aiControl=!1,n.stalker.pos.x=Pt.pos.x+Pt.right.x*1.2,n.stalker.pos.y=0,n.stalker.pos.z=Pt.pos.z+Pt.right.z*1.2,n.stalker.yaw=Pt.yaw,n.stalker.hp=n.stalker.maxHp,n.stalker.toxicity=0,n.stalker.berserkActive=!1,n.lux.aiControl=!0,n.lux.inRig=!0,n.beast.state="DORMANT_SPOOR",n.beast.hp=n.beast.maxHp,n.beast.glandSevered=!1,n.beast.onTankerRoof=!1,i.splineS=1265,i.hijacked=!1,i.disabled=!1,i.lateralOffsetM=0;for(let s=0;s<i.plates.length;s++)i.plates[s].detached=!1,i.plates[s].armorIntegrity=1;n.heat.heatScore=0,n.heat.stars=0,n.quest.phase="ACT1_FORENSIC_PREP",n.quest.objectiveText="ACT I: Inspect Sea-Wall wreck with Witch-Sight [V]",n.quest.subObjectiveText="Scan clues, brew oils [G], then press [TAB] to launch Hurricane Intercept",Ds(n,"ACT I: SEA-WALL FORENSIC PREP");return}if(e===2){ln(1650,Pt),i.splineS=1654,i.hijacked=!1,i.disabled=!1,i.speedMps=40,i.targetSpeedMps=44,i.lateralOffsetM=0,i.pos.x=Pt.pos.x,i.pos.y=0,i.pos.z=Pt.pos.z,i.yaw=Pt.yaw,i.forward.x=Pt.tangent.x,i.forward.z=Pt.tangent.z,i.right.x=Pt.right.x,i.right.z=Pt.right.z;for(let s=0;s<i.plates.length;s++)i.plates[s].detached=!1,i.plates[s].armorIntegrity=1;n.activeProtagonist="LUX",n.rig.aiOverwatchActive=!1,n.rig.splineS=1656,n.rig.pos.x=Pt.pos.x-Pt.right.x*12.5,n.rig.pos.y=n.rig.currentRideHeightM,n.rig.pos.z=Pt.pos.z-Pt.right.z*12.5,n.rig.yaw=Pt.yaw,n.rig.forward.x=Pt.tangent.x,n.rig.forward.z=Pt.tangent.z,n.rig.right.x=Pt.right.x,n.rig.right.z=Pt.right.z,n.rig.vel.x=Pt.tangent.x*43,n.rig.vel.y=0,n.rig.vel.z=Pt.tangent.z*43,n.rig.speedMps=43,n.rig.speedMph=43*2.236936,n.rig.nitroFuel=100,n.rig.thermiteOilActive=!0,n.lux.aiControl=!1,n.lux.inRig=!0,n.stalker.aiControl=!0,n.stalker.posture="IN_RIG",n.stalker.hp=n.stalker.maxHp,n.beast.state="ROOF_LATCHED",n.beast.stateTimerMs=900,n.beast.onTankerRoof=!0,n.beast.hp=n.beast.maxHp,n.beast.glandSevered=!1,n.beast.roofLocalPos.x=0,n.beast.roofLocalPos.z=3.8,n.quest.decoctionBrewed=!0,n.quest.oilApplied=!0,n.quest.platesRipped=0,n.quest.beastSlain=!1,n.quest.tankerHijacked=!1,n.quest.phase="ACT2_HURRICANE_INTERCEPT",n.quest.objectiveText="ACT II: Harpoon tanker armor [F] + Reel [R], then Swap [TAB]",n.quest.subObjectiveText="Vault to the moving roof to slay the Voltaic Kraken-Hound",cg(n,"THERMITE_OIL",t),Ds(n,"ACT II: RIFT-HURRICANE CONVOY INTERCEPT");return}ln(40,Pt),n.activeProtagonist="LUX",n.rig.aiOverwatchActive=!1,n.rig.splineS=40,n.rig.pos.x=Pt.pos.x,n.rig.pos.y=n.rig.currentRideHeightM,n.rig.pos.z=Pt.pos.z,n.rig.yaw=Pt.yaw,n.rig.forward.x=Pt.tangent.x,n.rig.forward.z=Pt.tangent.z,n.rig.right.x=Pt.right.x,n.rig.right.z=Pt.right.z,n.rig.vel.x=Pt.tangent.x*36,n.rig.vel.y=0,n.rig.vel.z=Pt.tangent.z*36,n.rig.speedMps=36,n.rig.speedMph=36*2.236936,n.rig.mountedTrophy="KRAKEN_HOUND_HEAD",n.rig.nitroFuel=100,n.lux.aiControl=!1,n.lux.inRig=!0,n.stalker.aiControl=!0,n.stalker.posture="IN_RIG",n.beast.state="SLAIN_HARVESTABLE",n.beast.hp=0,n.beast.glandSevered=!0,i.splineS=22,i.hijacked=!0,i.disabled=!1,n.quest.beastSlain=!0,n.quest.tankerHijacked=!0,n.quest.platesRipped=Math.max(1,n.quest.platesRipped),n.quest.phase="ACT3_CLOUT_GETAWAY",n.quest.objectiveText="ACT III: Reach Isla Vice Neon Drop-Zone (s=350) under 4-Star Heat",n.quest.subObjectiveText="CloutBleed witnesses are live! Outrun corporate war-rigs",n.heat.heatScore=250,rn(n.events,"TANKER_HIJACKED",t,250,0,-1,"ICHOR_TANKER"),Ds(n,"ACT III: 4-STAR CLOUTBLEED GETAWAY")}function xT(n,e,t){const i=n.ledger;i.causewayJobOutcome=e,e==="CARTEL_SYNDICATE"?(i.cartelPower=Math.min(100,i.cartelPower+28),i.communeStability=Math.max(0,i.communeStability-18),i.ordnancePriceMult=.78,i.cloutHeatMult=1.25,i.monsterMigrationInward=!0,n.reefBones.playerChips+=250,i.entries.push("Payload sold to La Marea Cartel: cheap ordnance, inward monster migration."),Ds(n,"LEDGER MUTATED: CARTEL DOMINANCE (+CHIPS, CHEAPER AMMO, +HEAT)")):e==="REFUGEE_COMMUNE"?(i.communeStability=Math.min(100,i.communeStability+32),i.cartelPower=Math.max(0,i.cartelPower-16),i.ordnancePriceMult=1.05,i.cloutHeatMult=.75,i.monsterMigrationInward=!1,n.reefBones.playerChips+=150,i.entries.push("Payload given to Sea-Wall Commune: lower street heat, stronger defenses."),Ds(n,"LEDGER MUTATED: COMMUNE PROTECTED (-25% CLOUT HEAT)")):(i.nightclubCashChips+=600,i.cartelPower=Math.max(0,i.cartelPower-8),i.ordnancePriceMult=1,i.cloutHeatMult=1.15,i.monsterMigrationInward=!1,n.reefBones.playerChips+=600,i.entries.push("Payload laundered via Club Abyssl: +600 Reef-Bones chips, cartel retaliation."),Ds(n,"LEDGER MUTATED: VICE NIGHTCLUB (+600 REEF-BONES CHIPS)")),i.nightclubCashChips=n.reefBones.playerChips,vT(n),n.moralChoiceOpen=!1,n.quest.phase="COMPLETE_FREE_ROAM",n.quest.objectiveText="JOB COMPLETE: Free-Roam Gulf or play Reef-Bones [B]",n.quest.subObjectiveText=`Outcome: ${e.replace(/_/g," ")}`,n.reefBones.open=!0,n.reefBones.statusMessage="Victory stakes unlocked! Place your bet and roll the bones.",rn(n.events,"CONSEQUENCE_COMMITTED",t,1,-1,-1,e)}function MT(n,e,t){const i=n.quest;switch(i.bannerTimerSec>0&&(i.bannerTimerSec=Math.max(0,i.bannerTimerSec-e)),i.phase){case"ACT1_FORENSIC_PREP":{let s=0;for(let o=0;o<n.spoorNodes.length;o++){const a=n.spoorNodes[o];if(!a.inspected){const r=a.pos.x-n.stalker.pos.x,c=a.pos.z-n.stalker.pos.z,l=r*r+c*c;(n.stalker.witchSightActive&&l<=fT||l<=16)&&(a.inspected=!0,rn(n.events,"SPOOR_INSPECTED",t,o,o,-1,a.clueType),Ds(n,`CLUE: ${a.diagnosisLabel}`,3.5))}a.inspected&&s++}i.cluesInspected=s,(n.activeProtagonist==="LUX"||n.rig.splineS>=1190)&&(i.phase="ACT2_HURRICANE_INTERCEPT",i.objectiveText="ACT II: Harpoon tanker armor [F] + Reel [R], then Swap [TAB]",i.subObjectiveText="Voltaic Kraken-Hound ambushed the tanker inside the Rift-Hurricane!",n.beast.state="ROOF_LATCHED",n.beast.onTankerRoof=!0,n.beast.stateTimerMs=900,Ds(n,"ACT II: RIFT-HURRICANE CONVOY INTERCEPT"));break}case"ACT2_HURRICANE_INTERCEPT":{n.stalker.posture==="BOARDED_ROOF"||n.stalker.posture==="VAULTING_TO_ROOF"?(i.phase="ACT2_ROOF_DUEL",i.objectiveText="ACT II: Slay the Kraken-Hound on the Tanker Roof [J/K/L/1-4]",i.subObjectiveText="Dodge [Space] blue Voltaic arcs; Parry [Q] slams; cast Arc-Snap [1]",Ds(n,"ROOF DUEL: VOLTAIC KRAKEN-HOUND")):i.beastSlain&&(i.phase="ACT2_ROOF_DUEL");break}case"ACT2_ROOF_DUEL":{if(i.beastSlain&&(Vl+=e,i.objectiveText="Press [E] to Hijack Ichor-Tanker Payload!",i.subObjectiveText="Trophy mounted on Fury-Rig prow. Prepare for CloutBleed Heat.",n.input.interactPressed||Vl>=2.2)){Vl=0;const s=n.convoy[0];s.hijacked=!0,i.tankerHijacked=!0,n.activeProtagonist="LUX",n.rig.aiOverwatchActive=!1,n.lux.aiControl=!1,n.lux.inRig=!0,n.stalker.aiControl=!0,n.stalker.posture="IN_RIG",i.phase="ACT3_CLOUT_GETAWAY",i.objectiveText="ACT III: Reach Isla Vice Neon Drop-Zone (s=350) under 4-Star Heat",i.subObjectiveText="CloutBleed cameras live! Cross the Sea-Wall gate back into Isla Vice",rn(n.events,"TANKER_HIJACKED",t,240,0,-1,"ICHOR_TANKER"),Ds(n,"TANKER HIJACKED! 4-STAR CLOUTBLEED GETAWAY")}break}case"ACT3_CLOUT_GETAWAY":{const s=n.rig.splineS;s>=280&&s<=1050&&(i.phase="ACT3_MORAL_CHOICE",n.moralChoiceOpen=!0,i.objectiveText="ACT III: Choose Payload Recipient",i.subObjectiveText="Irreversible update to World Consequence Ledger",Ds(n,"ISLA VICE REACHED: CHOOSE FACTION RECIPIENT"));break}}}const U0=16,fr=1e3,ST=120,yT=240,ET=75,AT=60,F0=4,Rl=.6,TT=38,bT=48,wT=55,CT=6,RT=14,LT=8,pg=["CLEAR","Corrupt Vice PD","Spike Strips & Bayou Airboats","Cartel Hit-Squads","Corporate War-Rig Interceptors","Mutagen Hunter Kill-Teams","Full Sea-Wall Harpoon Lockdown"],z0=["@vice_dashcam","@causeway_drone","@gulf_scanner","@saltwire_live"],PT=["RIG JUST TORE A STEEL VALVE RIGHT OFF AN ICHOR TANKER","HARPOON SPARKS ACROSS THREE LANES ON THE CAUSEWAY","CONVOYS LOSING ARMOR AT 100+ MPH IN THE SQUALL","SOMEBODY CHECK IF THAT WINCH IS LEGAL"],B0=["@bayou_bioleak","@reef_watch99","@ichor_insider","@stormchaser_fl"],IT=["HE SEVERED A KRAKEN-HOUND GLAND ON A MOVING ROOF","ACID SPRAYING OFF THE TANKER DECK RIGHT NOW","TROPHY HARVESTED AT HIGHWAY SPEED, STREAM GOING CRAZY","VOLTAIC HOUND JUST LOST ITS MAIN STINGER"],H0=["@isla_vice_news","@night_freight","@dockside_tv","@salt_syndicate"],NT=["APEX KRAKEN-HOUND DOWN ON THE SEVEN-MILE CAUSEWAY","RIFT-STALKER JUST ENDED A HURRICANE CONVOY BEAST","CLIP THIS BEFORE VICE PD SCRUBS THE FEED","THE TANKER ROOF IS A SLAUGHTERHOUSE, 40K WATCHING"],k0=["@cartel_watch","@vice_chopper4","@sea_wall_ops","@clout_oracle"],DT=["CODE RED: ICHOR-TANKER HIJACKED HEADING FOR ISLA VICE","WAR-RIG INTERCEPTORS SCRAMBLED TO SEA-WALL GATE","STOLEN CARGO CROSSING THE BRIDGE UNDER FULL LIGHTS","4-STAR RESPONSE AUTHORIZED, LOCKDOWN IMMINENT"],G0=["@drift_bayou","@nitro_v8_club","@coral_runners","@causeway_cams"],OT=["FURY-RIG HOLDING A 90 MPH SLIDE THROUGH CROSSWIND","BLUE FLAME DRIFTING OFF THE FLOODED APRON","WHO IS BEHIND THAT WHEEL, VANE OR LUX?!","TIRE SMOKE MIXED WITH HURRICANE SPRAY LIVE"],V0=["@roof_spotter","@bridge_reel","@vice_burners","@salt_cam_live"],UT=["MID-AIR TRANSFER AT HIGHWAY SPEED, UNBELIEVABLE","DID THE DRIVER JUST SWAP INTO A MOVING CONVOY?!","ZERO-FEAR STUNT OVER THE GUARDRAIL","SOMEONE GET LUX ON THE LINE, RIG IS SELF-PILOTING"],wr={seed:1};function mr(n,e){wr.seed=n.rngSeed;const t=Go(wr,0,e-1);return n.rngSeed=wr.seed,t}function gr(n,e,t){wr.seed=n.rngSeed;const i=Go(wr,0,t);n.rngSeed=wr.seed;const s=Number.isFinite(n.tuning.cloutWitnessMult)?Math.max(.25,n.tuning.cloutWitnessMult):1;return Math.round((e+i)*s)}function FT(n){return n<20?0:n<70?1:n<130?2:n<200?3:n<290?4:n<400?5:6}function vr(n,e,t,i,s){const o=n.items[n.head];o.handle=e,o.caption=t,o.viewers=i,o.heatDelta=s,o.ageSec=0,o.active=!0,n.head=(n.head+1)%n.capacity,n.count<n.capacity&&n.count++,n.totalViewers+=i}function zT(){return{stars:0,heatScore:0,notoriety:0,tierLabel:pg[0],seaWallLockdown:!1,activeUnitsCount:0,witnessCountNearby:0}}function BT(){const n=[];for(let e=0;e<U0;e++)n.push({handle:"",caption:"",viewers:0,heatDelta:0,ageSec:0,active:!1});return{capacity:U0,items:n,head:0,count:0,totalViewers:0,postCooldownSec:0}}function HT(n,e){const t=Number.isFinite(e.dt)&&e.dt>0?e.dt:0,i=n.heat,s=n.clout,o=n.tuning,a=n.ledger,r=i.stars;Number.isFinite(i.heatScore)||(i.heatScore=0),Number.isFinite(i.notoriety)||(i.notoriety=0);for(let g=0;g<s.capacity;g++){const P=s.items[g];P.active&&(P.ageSec+=t)}s.postCooldownSec>0&&(s.postCooldownSec=Math.max(0,s.postCooldownSec-t));const c=Math.max(0,o.heatEscalationMult*o.cloutWitnessMult*a.cloutHeatMult),l=Number.isFinite(c)?c:1;let u=!1,p=!1;const f=n.events,d=f.capacity,v=f.count,_=(f.head-v+d)%d;for(let g=0;g<v;g++)switch(f.events[(_+g)%d].type){case"ARMOR_PLATE_RIPPED":{const w=TT*l;i.heatScore=Fe(i.heatScore+w,0,fr),i.notoriety+=w,u=!0;const A=mr(n,z0.length),C=gr(n,3400,4200);vr(s,z0[A],PT[A],C,w),s.postCooldownSec=Math.max(s.postCooldownSec,Rl);break}case"BEAST_DISMEMBERED":{const w=bT*l;i.heatScore=Fe(i.heatScore+w,0,fr),i.notoriety+=w,u=!0;const A=mr(n,B0.length),C=gr(n,6200,6800);vr(s,B0[A],IT[A],C,w),s.postCooldownSec=Math.max(s.postCooldownSec,Rl);break}case"BEAST_SLAIN":{const w=wT*l;i.heatScore=Fe(i.heatScore+w,0,fr),i.notoriety+=w,u=!0;const A=mr(n,H0.length),C=gr(n,11800,12e3);vr(s,H0[A],NT[A],C,w),s.postCooldownSec=Math.max(s.postCooldownSec,Rl);break}case"TANKER_HIJACKED":{const w=i.heatScore;i.heatScore=Fe(Math.max(i.heatScore,yT),0,fr);const A=Math.max(0,i.heatScore-w);i.notoriety+=Math.max(A,40*l),u=!0,p=!0;const C=mr(n,k0.length),y=gr(n,18500,15e3);vr(s,k0[C],DT[C],y,A),s.postCooldownSec=Math.max(s.postCooldownSec,Rl);break}case"HOT_SWAP":{if(n.rig.speedMph>AT){const w=CT*l;if(i.heatScore=Fe(i.heatScore+w,0,fr),i.notoriety+=LT*l,u=!0,s.postCooldownSec<=0){const A=mr(n,V0.length),C=gr(n,1800,2400);vr(s,V0[A],UT[A],C,w),s.postCooldownSec=F0*.5}}break}}if(n.rig.drifting&&n.rig.speedMph>ET&&s.postCooldownSec<=0){const g=RT*l;i.heatScore=Fe(i.heatScore+g,0,fr),i.notoriety+=g*.6,u=!0;const P=mr(n,G0.length),w=gr(n,2200,3200);vr(s,G0[P],OT[P],w,g),s.postCooldownSec=F0}const m=n.quest.phase==="ACT3_CLOUT_GETAWAY"?ST:0;if(u)i.heatScore<m&&(i.heatScore=m);else{const g=Number.isFinite(o.heatDecayPerSec)?Math.max(0,o.heatDecayPerSec):0;i.heatScore=Math.max(m,i.heatScore-g*t)}const h=FT(i.heatScore);i.stars=h,i.tierLabel=pg[h],i.seaWallLockdown=h===6,i.activeUnitsCount=h===0?0:h*2+(h>=4?2:0);let x=1;n.weather.biome==="ISLA_VICE"?x=9:n.weather.biome==="SEA_WALL_GATE"&&(x=5);const M=n.rig.speedMph>60?3:0;i.witnessCountNearby=x+h*2+M,p&&rn(f,"CLOUT_SPIKE",e.tick,i.heatScore,-1,-1,"TANKER_HIJACKED"),h!==r&&rn(f,"HEAT_STAR_CHANGED",e.tick,h,r,-1,i.tierLabel)}const kT=500,GT=1200,VT=100,fg=25,ko={seed:1};function Rd(n){const e=n[0],t=n[1],i=n[2],s=e+t+i;if(e===t&&t===i)return{score:3e6+e*1e3+s,label:`TRIPLE ${e}s`};if(e===t||t===i||e===i){let o=e,a=i;return t===i?(o=t,a=e):e===i&&(o=e,a=t),{score:2e6+o*1e3+a*10+s,label:`PAIR ${o}s (K:${a})`}}return{score:1e6+s,label:`SUM ${s}`}}function Or(n){return Rd(n).label}function WT(){return{open:!1,playerChips:kT,houseChips:GT,currentBet:VT,playerDice:[1,1,1],houseDice:[1,1,1],availableTotems:{KRAKEN_FANG:!0,SIREN_SCALE:!0,ABYSSAL_SKULL:!0},usedTotemThisRound:!1,roundStatus:"BETTING",statusMessage:"Place your wager and roll the Reef-Bones."}}function XT(n,e){const t=n.reefBones;if(t.playerChips<=0){t.currentBet=0,t.roundStatus="BETTING",t.statusMessage="Out of chips. Win cargo payouts or restake before rolling.";return}const i=Math.min(fg,t.playerChips),s=Math.round(Fe(e,i,t.playerChips));t.currentBet=s,ko.seed=n.rngSeed,t.playerDice[0]=Go(ko,1,6),t.playerDice[1]=Go(ko,1,6),t.playerDice[2]=Go(ko,1,6),t.houseDice[0]=Go(ko,1,6),t.houseDice[1]=Go(ko,1,6),t.houseDice[2]=Go(ko,1,6),n.rngSeed=ko.seed,t.roundStatus="ROLLED",t.usedTotemThisRound=!1;const o=Or(t.playerDice),a=Or(t.houseDice);t.statusMessage=`Rolled ${o} vs House ${a}. Invoke a totem or settle.`}function YT(n){let e=0;return n[1]<n[e]&&(e=1),n[2]<n[e]&&(e=2),e}function KT(n){let e=0;return n[1]>n[e]&&(e=1),n[2]>n[e]&&(e=2),e}function qT(n,e){const t=n.reefBones;if(!t.availableTotems[e]){t.statusMessage=`${e} is already spent.`;return}if(t.usedTotemThisRound){t.statusMessage="Only one totem may be invoked per round.";return}switch(e){case"KRAKEN_FANG":{if(t.roundStatus!=="ROLLED"){t.statusMessage="Roll the bones first to invoke Kraken Fang.";return}const i=YT(t.playerDice),s=t.playerDice[i];t.playerDice[i]=6,t.availableTotems.KRAKEN_FANG=!1,t.usedTotemThisRound=!0,t.statusMessage=`KRAKEN FANG rerolled die ${i+1} (${s} -> 6). Now: ${Or(t.playerDice)}.`;break}case"SIREN_SCALE":{if(t.roundStatus!=="ROLLED"){t.statusMessage="Roll the bones first to invoke Siren Scale.";return}const i=KT(t.houseDice),s=t.houseDice[i],o=Math.max(1,s-2);t.houseDice[i]=o,t.availableTotems.SIREN_SCALE=!1,t.usedTotemThisRound=!0,t.statusMessage=`SIREN SCALE dragged house die ${i+1} (${s} -> ${o}). House: ${Or(t.houseDice)}.`;break}case"ABYSSAL_SKULL":{if(t.roundStatus!=="ROLLED"){t.statusMessage="Roll the bones first to invoke Abyssal Skull.";return}t.availableTotems.ABYSSAL_SKULL=!1,t.usedTotemThisRound=!0,t.currentBet=Math.max(fg,Math.min(t.playerChips,t.currentBet*2)),t.statusMessage=`ABYSSAL SKULL doubled the wager to ${t.currentBet} chips!`;break}}}function $T(n){const e=n.reefBones;if(e.roundStatus!=="ROLLED"){e.statusMessage="Roll a fresh hand before settling.";return}const t=Rd(e.playerDice),i=Rd(e.houseDice);if(t.score>i.score){const s=Math.max(0,Math.min(e.currentBet,e.houseChips));e.playerChips+=s,e.houseChips-=s,e.roundStatus="PLAYER_WIN",e.statusMessage=`YOU WIN +${s} chips (${t.label} beats ${i.label}).`}else if(i.score>t.score){const s=Math.max(0,Math.min(e.currentBet,e.playerChips));e.playerChips-=s,e.houseChips+=s,e.roundStatus="HOUSE_WIN",e.statusMessage=`HOUSE WINS -${s} chips (${i.label} beats ${t.label}).`}else e.roundStatus="PUSH",e.statusMessage=`PUSH (${t.label} ties ${i.label}). Wager returned.`}const Ll=[{id:"VEHICLE",label:"VEHICLE"},{id:"HARPOON",label:"HARPOON"},{id:"COMBAT",label:"COMBAT"},{id:"SIGNS",label:"SIGNS"},{id:"ALCHEMY_HEAT",label:"ALCHEMY"}];function Pl(n,e,t){let i=0;e<.05?i=2:e<1&&(i=1);const s=n.toFixed(i);return t?`${s} ${t}`:s}function ZT(n){if(!(n instanceof HTMLElement))return!1;const e=n.tagName;if(e==="TEXTAREA")return!0;if(e==="INPUT"){const t=n;return t.type!=="range"&&t.type!=="button"&&t.type!=="checkbox"}return n.isContentEditable}function jT(n,e,t){let i=!1,s="VEHICLE";const o=[],a=new Map,r=new Map,c=document.createElement("div");c.id="f5-tweak-panel",c.hidden=!0,c.setAttribute("role","dialog"),c.setAttribute("aria-label","Runtime Tuning Panel");const l=document.createElement("div");l.className="lh-tweak-header";const u=document.createElement("span");u.className="lh-tweak-title",u.textContent=`F5 TWEAK // ${Pc.length} PARAMS`;const p=document.createElement("button");p.type="button",p.className="lh-btn",p.textContent="CLOSE [F5]",l.appendChild(u),l.appendChild(p),c.appendChild(l);const f=document.createElement("div");f.className="lh-tweak-tabs";const d=document.createElement("div");d.className="lh-tweak-body";for(let b=0;b<Ll.length;b++){const D=Ll[b],I=document.createElement("button");I.type="button",I.className="lh-tab-btn",I.textContent=D.label,I.dataset.group=D.id,r.set(D.id,I),f.appendChild(I);const N=document.createElement("div");N.className="lh-tweak-group",N.dataset.group=D.id,a.set(D.id,N),d.appendChild(N)}c.appendChild(f),c.appendChild(d);for(let b=0;b<Pc.length;b++){const D=Pc[b],I=a.get(D.group);if(!I)continue;const N=document.createElement("div");N.className="lh-slider-row";const B=document.createElement("div");B.className="lh-slider-top";const F=document.createElement("label");F.className="lh-slider-label";const G=`tweak-slider-${D.key}`;F.htmlFor=G,F.textContent=D.label;const z=document.createElement("span");z.className="lh-slider-value",z.id=`tweak-val-${D.key}`,B.appendChild(F),B.appendChild(z);const W=document.createElement("input");W.type="range",W.id=G,W.className="lh-slider-input",W.min=String(D.min),W.max=String(D.max),W.step=String(D.step);const j=e.tuning[D.key];W.value=String(j),z.textContent=Pl(j,D.step,D.unit);const oe=be=>{be.stopPropagation()};W.addEventListener("pointerdown",oe),W.addEventListener("pointermove",oe),W.addEventListener("touchstart",oe,{passive:!0}),W.addEventListener("touchmove",oe,{passive:!0}),W.addEventListener("input",()=>{const be=Number(W.value);if(!Number.isFinite(be))return;const ze=Fe(be,D.min,D.max);e.tuning[D.key]=ze,z.textContent=Pl(ze,D.step,D.unit),x.textContent=`Applied ${D.key} = ${Pl(ze,D.step,D.unit)}`}),N.appendChild(B),N.appendChild(W),I.appendChild(N),o.push({desc:D,input:W,valueEl:z})}const v=document.createElement("div");v.className="lh-tweak-footer";const _=document.createElement("div");_.className="lh-tweak-actions";const m=document.createElement("button");m.type="button",m.id="btn-reset-tuning",m.className="lh-btn lh-btn-crimson",m.textContent="Reset Defaults";const h=document.createElement("button");h.type="button",h.id="btn-export-config",h.className="lh-btn lh-btn-amber",h.textContent="Export to Config",_.appendChild(m),_.appendChild(h);const x=document.createElement("div");x.id="tweak-status",x.textContent="Live tuning active. Press F5 or ` to hide.";const M=document.createElement("textarea");M.id="export-json-output",M.readOnly=!0,M.placeholder='Click "Export to Config" to serialize live TuningConfig JSON...',M.setAttribute("aria-label","Exported Tuning JSON"),v.appendChild(_),v.appendChild(x),v.appendChild(M),c.appendChild(v),n.appendChild(c);function g(b){s=b;for(let D=0;D<Ll.length;D++){const I=Ll[D].id,N=r.get(I),B=a.get(I),F=I===s;N&&(N.classList.toggle("is-active",F),N.setAttribute("aria-selected",F?"true":"false")),B&&(B.hidden=!F)}}function P(){for(let b=0;b<o.length;b++){const D=o[b],I=e.tuning[D.desc.key];w(D.input,I)&&(D.input.value=String(I)),D.valueEl.textContent=Pl(I,D.desc.step,D.desc.unit)}}function w(b,D){const I=Number(b.value);return!Number.isFinite(I)||Math.abs(I-D)>1e-6}function A(b){i=b,c.hidden=!i,c.classList.toggle("is-open",i),c.setAttribute("aria-hidden",i?"false":"true"),i&&P(),t?.(i)}function C(b){A(b!==void 0?b:!i)}f.addEventListener("click",b=>{const D=b.target;if(!(D instanceof HTMLButtonElement))return;const I=D.dataset.group;I&&a.has(I)&&g(I)}),p.addEventListener("click",()=>{A(!1)}),m.addEventListener("click",()=>{const b=Object.keys(Pu);for(let D=0;D<b.length;D++){const I=b[D];e.tuning[I]=Pu[I]}P(),M.value=JSON.stringify(e.tuning,null,2),x.textContent=`Defaults restored across all ${Pc.length} tuning parameters.`}),h.addEventListener("click",()=>{const b=JSON.stringify(e.tuning,null,2);M.value=b;let D="Exported JSON to inspector";if(typeof navigator<"u"&&navigator.clipboard&&typeof navigator.clipboard.writeText=="function"&&(navigator.clipboard.writeText(b).then(()=>{x.textContent="Exported JSON, copied to clipboard & downloaded leviathan-tuning.json."},I=>{const N=I instanceof Error?I.message:"permission denied";x.textContent=`Exported JSON & downloaded (clipboard skipped: ${N}).`}),D="Exported JSON, copying to clipboard..."),typeof Blob<"u"&&typeof URL<"u"&&typeof URL.createObjectURL=="function"&&typeof URL.revokeObjectURL=="function"){const I=new Blob([b],{type:"application/json"}),N=URL.createObjectURL(I),B=document.createElement("a");B.href=N,B.download="leviathan-tuning.json",B.style.display="none",document.body.appendChild(B),B.click(),document.body.removeChild(B),URL.revokeObjectURL(N),D+=" + downloaded leviathan-tuning.json"}x.textContent=D});const y=b=>{if(b.key==="F5"){b.preventDefault(),b.stopPropagation(),C();return}if((b.key==="`"||b.code==="Backquote")&&!ZT(b.target)){b.preventDefault(),C();return}b.key==="Escape"&&i&&(b.preventDefault(),A(!1))};window.addEventListener("keydown",y,!0);const S=b=>{b.stopPropagation()};return c.addEventListener("pointerdown",S),c.addEventListener("pointermove",S),c.addEventListener("touchstart",S,{passive:!0}),c.addEventListener("touchmove",S,{passive:!0}),c.addEventListener("wheel",S,{passive:!0}),c.addEventListener("keydown",b=>{b.key!=="F5"&&b.key!=="`"&&b.key!=="Escape"&&b.stopPropagation()}),g("VEHICLE"),A(!1),{panel:c,isOpen:()=>i,toggle:C,syncFromWorld:P,dispose:()=>{window.removeEventListener("keydown",y,!0),c.remove()}}}const W0=[{keyNum:"1",id:"ARC_SNAP",label:"ARC-SNAP",maxKey:"signCooldownArcSnapSec"},{keyNum:"2",id:"SLAG_FLARE",label:"SLAG-FLARE",maxKey:"signCooldownSlagFlareSec"},{keyNum:"3",id:"KINETIC_WARD",label:"K-WARD",maxKey:"signCooldownKineticWardSec"},{keyNum:"4",id:"SIREN_HEX",label:"SIREN-HEX",maxKey:"signCooldownSirenHexSec"}];function X0(n){return n>=1e6?`${(n/1e6).toFixed(1)}M`:n>=1e3?`${(n/1e3).toFixed(1)}K`:String(Math.round(n))}function Y0(n){switch(n){case"ACT1_FORENSIC_PREP":return"ACT 1";case"ACT2_HURRICANE_INTERCEPT":case"ACT2_ROOF_DUEL":return"ACT 2";case"ACT3_CLOUT_GETAWAY":case"ACT3_MORAL_CHOICE":return"ACT 3";case"COMPLETE_FREE_ROAM":return"FREE"}}function K0(n){if(n.activeProtagonist==="LUX")return n.lux.inRig?"DRIVER":"OVERWATCH";switch(n.stalker.posture){case"IN_RIG":return"IN RIG";case"ON_FOOT":return"ON FOOT";case"VAULTING_TO_ROOF":return"VAULTING";case"BOARDED_ROOF":return"ROOF DUEL"}}function q0(n){return n==="NONE"?"NONE":n.replace(/_DECOCTION$/,"").replace(/_OIL$/,"").replace(/_/g," ")}function JT(n){if(!(n instanceof HTMLElement))return!1;const e=n.tagName;if(e==="TEXTAREA")return!0;if(e==="INPUT"){const t=n;return t.type!=="range"&&t.type!=="button"}return n.isContentEditable}function Tu(n){const e=t=>{t.stopPropagation()};n.addEventListener("pointerdown",e),n.addEventListener("touchstart",e,{passive:!0}),n.addEventListener("touchmove",e,{passive:!0}),n.addEventListener("wheel",e,{passive:!0})}function QT(n){const e=n.tuning.harpoonMaxRangeM;if(n.beast.state!=="DORMANT_SPOOR"&&n.beast.state!=="SLAIN_HARVESTABLE"&&Yo(n.rig.pos,n.beast.pos)<=e)return!0;for(let t=0;t<n.convoy.length;t++){const i=n.convoy[t];if(!(i.disabled||i.hijacked))for(let s=0;s<i.plates.length;s++){const o=i.plates[s];if(!o.detached&&Yo(n.rig.pos,o.worldPos)<=e)return!0}}return!1}function eb(n,e){const t=document.getElementById("leviathan-hud-root");t&&t.remove();const i=document.createElement("div");i.id="leviathan-hud-root";const s=document.createElement("div");s.id="hud-toxicity-vignette",i.appendChild(s);const o=document.createElement("header");o.id="hud-top-bar",o.className="lh-card";const a=document.createElement("div");a.className="lh-top-left";const r=document.createElement("div");r.id="hud-protagonist";const c=document.createElement("span");c.textContent=n.activeProtagonist;const l=document.createElement("span");l.className="lh-posture-tag",l.textContent=K0(n),r.appendChild(c),r.appendChild(l);const u=document.createElement("div");u.id="hud-objective-wrap";const p=document.createElement("span");p.id="hud-act-badge",p.textContent=Y0(n.quest.phase);const f=document.createElement("div");f.className="lh-objective-lines";const d=document.createElement("div");d.id="hud-objective-text";const v=document.createElement("div");v.id="hud-sub-objective-text",f.appendChild(d),f.appendChild(v),u.appendChild(p),u.appendChild(f),a.appendChild(r),a.appendChild(u);const _=document.createElement("nav");_.className="lh-top-controls",_.setAttribute("aria-label","HUD Quick Controls");const m=(re,Ue,tt="")=>{const ye=document.createElement("button");return ye.type="button",ye.id=re,ye.className=tt?`lh-btn ${tt}`:"lh-btn",ye.textContent=Ue,ye},h=m("btn-act-1","ACT 1"),x=m("btn-act-2","ACT 2"),M=m("btn-act-3","ACT 3"),g=m("btn-quick-prep","PREP [G]"),P=m("btn-hot-swap","SWAP [TAB]"),w=m("btn-reef-bones","REEF-BONES [B]","lh-btn-amber"),A=m("btn-touch-toggle","TOUCH");A.setAttribute("aria-pressed","false"),A.setAttribute("title","Toggle Touch Controls");const C=m("btn-gfx-tier","GFX: AUTO");C.setAttribute("title","Cycle Graphics Quality Tier [P]");const y=m("btn-mute-audio","MUTE"),S=m("btn-f5-toggle","F5 TWEAK"),b=document.createElement("div");b.id="hud-fps",b.textContent="60 FPS · 16.6ms",_.appendChild(h),_.appendChild(x),_.appendChild(M),_.appendChild(g),_.appendChild(P),_.appendChild(w),_.appendChild(A),_.appendChild(C),_.appendChild(y),_.appendChild(S),_.appendChild(b),o.appendChild(a),o.appendChild(_),Tu(o),i.appendChild(o);const D=document.createElement("div");D.id="hud-quest-banner",D.hidden=!0,i.appendChild(D);const I=document.createElement("aside");I.id="hud-top-right";const N=document.createElement("section");N.id="hud-heat-panel",N.className="lh-card";const B=document.createElement("div");B.className="lh-heat-header";const F=document.createElement("span");F.className="lh-section-label",F.textContent="6-STAR HEAT MATRIX";const G=document.createElement("div");G.id="hud-heat-stars";const z=[];for(let re=0;re<6;re++){const Ue=document.createElement("span");Ue.className="lh-star",Ue.textContent="★",z.push(Ue),G.appendChild(Ue)}B.appendChild(F),B.appendChild(G);const W=document.createElement("div");W.id="hud-heat-tier",W.textContent="CLEAR";const j=document.createElement("div");j.className="lh-heat-meta";const oe=document.createElement("span"),be=document.createElement("span"),ze=document.createElement("span");j.appendChild(oe),j.appendChild(be),j.appendChild(ze),N.appendChild(B),N.appendChild(W),N.appendChild(j);const K=document.createElement("section");K.id="hud-clout-feed",K.className="lh-card";const te=document.createElement("div");te.className="lh-clout-header";const pe=document.createElement("span");pe.className="lh-live-tag";const ue=document.createElement("span");ue.className="lh-live-dot";const Re=document.createElement("span");Re.textContent="CLOUTBLEED LIVE",pe.appendChild(ue),pe.appendChild(Re);const He=document.createElement("span");He.id="hud-clout-viewers",He.textContent="0 VIEWS",te.appendChild(pe),te.appendChild(He);const Ve=document.createElement("div");Ve.className="lh-clout-list";const at=document.createElement("div");at.className="lh-clout-empty",at.textContent="Awaiting causeway witnesses...",Ve.appendChild(at);const ae=[];for(let re=0;re<4;re++){const Ue=document.createElement("div");Ue.className="lh-clout-row",Ue.hidden=!0;const tt=document.createElement("div");tt.className="lh-clout-row-top";const ye=document.createElement("span");ye.className="lh-clout-handle";const Lt=document.createElement("span");Lt.className="lh-clout-stat",tt.appendChild(ye),tt.appendChild(Lt);const Ht=document.createElement("div");Ht.className="lh-clout-caption",Ue.appendChild(tt),Ue.appendChild(Ht),Ve.appendChild(Ue),ae.push({el:Ue,handleEl:ye,statEl:Lt,captionEl:Ht,lastSig:""})}K.appendChild(te),K.appendChild(Ve),I.appendChild(N),I.appendChild(K),i.appendChild(I);const se=document.createElement("div");se.id="hud-telegraph-callout",se.hidden=!0,i.appendChild(se);const O=document.createElement("aside");O.id="hud-bottom-left";const ke=document.createElement("section");ke.id="hud-rig-panel",ke.className="lh-card";const le=document.createElement("div");le.className="lh-rig-top";const Ie=document.createElement("div");Ie.className="lh-speed-block";const ge=document.createElement("span");ge.id="hud-speed-mph",ge.textContent="0";const Ye=document.createElement("span");Ye.className="lh-speed-unit",Ye.textContent="MPH",Ie.appendChild(ge),Ie.appendChild(Ye);const De=document.createElement("div");De.className="lh-rig-badges";const R=document.createElement("span");R.id="hud-ride-mode",R.textContent="ASPHALT";const E=document.createElement("span");E.id="hud-overwatch-badge",E.textContent="AI OVERWATCH",E.hidden=!0,De.appendChild(R),De.appendChild(E),le.appendChild(Ie),le.appendChild(De);const X=document.createElement("div");X.className="lh-bar-row";const Q=document.createElement("div");Q.className="lh-bar-label-row";const he=document.createElement("span");he.textContent="NITRO-ICHOR";const ee=document.createElement("span");ee.textContent="100%",Q.appendChild(he),Q.appendChild(ee);const We=document.createElement("div");We.className="lh-bar-track";const Oe=document.createElement("div");Oe.id="hud-nitro-fill",Oe.className="lh-bar-fill",We.appendChild(Oe),X.appendChild(Q),X.appendChild(We);const Y=document.createElement("div");Y.className="lh-harpoon-row";const ve=document.createElement("span");ve.id="hud-harpoon-state";const J=document.createElement("span");J.id="hud-harpoon-tension";const Me=document.createElement("span");Me.id="hud-trophy-badge",Y.appendChild(ve),Y.appendChild(J),Y.appendChild(Me),ke.appendChild(le),ke.appendChild(X),ke.appendChild(Y);const _e=document.createElement("div");_e.id="hud-key-hints",_e.className="lh-card lh-key-hints",_e.textContent="WASD Drive/Move · Space Drift/Dodge · Shift Nitro · F Harpoon · R Reel · V Witch-Sight · 1-4 Signs · G Prep · TAB Swap · B Bones · F5 Tweak",O.appendChild(ke),O.appendChild(_e),i.appendChild(O);const Ge=document.createElement("aside");Ge.id="hud-bottom-right";const Ee=document.createElement("section");Ee.id="hud-vane-panel",Ee.className="lh-card";const nt=document.createElement("div");nt.className="lh-vane-header";const st=document.createElement("span");st.className="lh-section-label",st.textContent="VANE // RIFT-STALKER";const vt=document.createElement("span");vt.id="hud-berserk-chip",vt.textContent="BERSERK",vt.hidden=!0,nt.appendChild(st),nt.appendChild(vt);const L=document.createElement("div");L.className="lh-bar-row";const we=document.createElement("div");we.className="lh-bar-label-row";const Z=document.createElement("span");Z.textContent="HP";const ie=document.createElement("span");we.appendChild(Z),we.appendChild(ie);const me=document.createElement("div");me.className="lh-bar-track";const fe=document.createElement("div");fe.id="hud-hp-fill",fe.className="lh-bar-fill",me.appendChild(fe),L.appendChild(we),L.appendChild(me);const Be=document.createElement("div");Be.className="lh-bar-row";const rt=document.createElement("div");rt.className="lh-bar-label-row";const Et=document.createElement("span");Et.textContent="STAMINA";const ct=document.createElement("span");rt.appendChild(Et),rt.appendChild(ct);const Xt=document.createElement("div");Xt.className="lh-bar-track";const bt=document.createElement("div");bt.id="hud-stamina-fill",bt.className="lh-bar-fill",Xt.appendChild(bt),Be.appendChild(rt),Be.appendChild(Xt);const sn=document.createElement("div");sn.className="lh-bar-row";const qt=document.createElement("div");qt.className="lh-bar-label-row";const wn=document.createElement("span");wn.textContent="TOXICITY";const zn=document.createElement("span");qt.appendChild(wn),qt.appendChild(zn);const gi=document.createElement("div");gi.className="lh-bar-track";const Gn=document.createElement("div");Gn.id="hud-toxicity-fill",Gn.className="lh-bar-fill";const lt=document.createElement("div");lt.id="hud-toxicity-redline",gi.appendChild(Gn),gi.appendChild(lt),sn.appendChild(qt),sn.appendChild(gi);const Bt=document.createElement("div");Bt.className="lh-signs-row";const mt=[];for(let re=0;re<W0.length;re++){const Ue=W0[re],tt=document.createElement("div");tt.className="lh-sign-pill";const ye=document.createElement("div");ye.className="lh-sign-key",ye.textContent=`[${Ue.keyNum}]`;const Lt=document.createElement("div");Lt.className="lh-sign-name",Lt.textContent=Ue.label;const Ht=document.createElement("div");Ht.className="lh-sign-cd",Ht.textContent="RDY";const zt=document.createElement("div");zt.className="lh-sign-bar",tt.appendChild(ye),tt.appendChild(Lt),tt.appendChild(Ht),tt.appendChild(zt),Bt.appendChild(tt),mt.push({id:Ue.id,maxKey:Ue.maxKey,label:Ue.label,el:tt,cdEl:Ht,barEl:zt,lastCdText:"RDY",lastCooling:!1})}const gt=document.createElement("div");gt.className="lh-alchemy-row";const tn=document.createElement("div");tn.id="hud-decoction-badge",tn.className="lh-alchemy-badge";const Wt=document.createElement("div");Wt.id="hud-oil-badge",Wt.className="lh-alchemy-badge",gt.appendChild(tn),gt.appendChild(Wt),Ee.appendChild(nt),Ee.appendChild(L),Ee.appendChild(Be),Ee.appendChild(sn),Ee.appendChild(Bt),Ee.appendChild(gt),Ge.appendChild(Ee),i.appendChild(Ge);const $t=document.createElement("div");$t.id="moral-choice-modal",$t.className="lh-modal-backdrop",$t.hidden=!0,$t.setAttribute("role","dialog"),$t.setAttribute("aria-label","Seven-Mile Causeway Faction Decision");const qn=document.createElement("div");qn.className="lh-modal-box";const T=document.createElement("div");T.className="lh-modal-header";const H=document.createElement("div");H.className="lh-modal-title",H.textContent="DELIVER THE ICHOR-TANKER";const $=document.createElement("span");$.className="lh-section-label",$.textContent="ACT III CONSEQUENCE",T.appendChild(H),T.appendChild($);const q=document.createElement("div");q.className="lh-faction-grid";const V=[{outcome:"CARTEL_SYNDICATE",cls:"is-cartel",name:"Cartel Syndicate",desc:"Cartel power surges and ordnance prices drop. Clout Heat multiplier rises and Rift monsters migrate inward.",cta:"SELL TO CARTEL"},{outcome:"REFUGEE_COMMUNE",cls:"is-commune",name:"Refugee Commune",desc:"Commune stability rises and Clout Heat multiplier drops. Modest chip payout, safer Sea-Wall crossing.",cta:"AID COMMUNE"},{outcome:"VICE_NIGHTCLUB",cls:"is-nightclub",name:"Vice Nightclub",desc:"Nightclub cash chips surge for Reef-Bones high-stakes tables. Cartel pressure and Vice scrutiny escalate.",cta:"BANK AT CLUB"}];for(let re=0;re<V.length;re++){const Ue=V[re],tt=document.createElement("div");tt.className=`lh-faction-card ${Ue.cls}`;const ye=document.createElement("div"),Lt=document.createElement("div");Lt.className="lh-faction-name",Lt.textContent=Ue.name;const Ht=document.createElement("div");Ht.className="lh-faction-desc",Ht.textContent=Ue.desc,ye.appendChild(Lt),ye.appendChild(Ht);const zt=document.createElement("button");zt.type="button",zt.className="lh-btn lh-btn-amber",zt.dataset.outcome=Ue.outcome,zt.textContent=Ue.cta,zt.addEventListener("click",()=>{e.onResumeAudio(),e.onCommitMoralChoice(Ue.outcome)}),tt.appendChild(ye),tt.appendChild(zt),q.appendChild(tt)}qn.appendChild(T),qn.appendChild(q),$t.appendChild(qn),Tu($t),i.appendChild($t);const Se=document.createElement("div");Se.id="reef-bones-modal",Se.className="lh-modal-backdrop",Se.hidden=!0,Se.setAttribute("role","dialog"),Se.setAttribute("aria-label","Reef-Bones Dice Table");const Ne=document.createElement("div");Ne.className="lh-modal-box";const Ke=document.createElement("div");Ke.className="lh-modal-header";const Qe=document.createElement("div");Qe.className="lh-modal-title",Qe.textContent="REEF-BONES // TOTEM WAGER";const ut=document.createElement("button");ut.type="button",ut.id="rb-close-btn",ut.className="lh-btn",ut.textContent="CLOSE [B]",Ke.appendChild(Qe),Ke.appendChild(ut);const dt=document.createElement("div");dt.className="lh-rb-chips";const et=re=>{const Ue=document.createElement("div");Ue.className="lh-rb-stat";const tt=document.createElement("div");tt.className="lh-section-label",tt.textContent=re;const ye=document.createElement("div");return ye.className="lh-rb-stat-val",Ue.appendChild(tt),Ue.appendChild(ye),{box:Ue,val:ye}},Ut=et("PLAYER CHIPS"),Ft=et("HOUSE CHIPS"),kt=et("ACTIVE WAGER");dt.appendChild(Ut.box),dt.appendChild(Ft.box),dt.appendChild(kt.box);const En=document.createElement("div");En.className="lh-rb-arena";const Tt=(re,Ue)=>{const tt=document.createElement("div");tt.className="lh-rb-side";const ye=document.createElement("div");ye.className="lh-rb-side-head";const Lt=document.createElement("span");Lt.textContent=re;const Ht=document.createElement("span");Ht.className="lh-mono",ye.appendChild(Lt),ye.appendChild(Ht);const zt=document.createElement("div");zt.className="lh-dice-row";const Di=[];for(let Ms=0;Ms<3;Ms++){const as=document.createElement("div");as.className=Ue?"lh-die is-house":"lh-die",as.textContent="1",Di.push(as),zt.appendChild(as)}return tt.appendChild(ye),tt.appendChild(zt),{wrap:tt,handEl:Ht,dice:Di}},it=Tt("YOUR BONES",!1),nn=Tt("HOUSE BONES",!0);En.appendChild(it.wrap),En.appendChild(nn.wrap);const yt=document.createElement("div");yt.className="lh-rb-bet-row";const Cn=document.createElement("span");Cn.className="lh-section-label",Cn.textContent="BET";const An=document.createElement("input");An.type="number",An.inputMode="numeric",An.id="rb-bet-input",An.min="25",An.step="25",An.value=String(n.reefBones.currentBet),yt.appendChild(Cn),yt.appendChild(An);const Vn=[25,100,250];for(let re=0;re<Vn.length;re++){const Ue=Vn[re],tt=document.createElement("button");tt.type="button",tt.className="lh-btn",tt.textContent=`${Ue}`,tt.addEventListener("click",()=>{const ye=Math.min(Ue,Math.max(25,n.reefBones.playerChips));An.value=String(ye)}),yt.appendChild(tt)}const Rn=document.createElement("button");Rn.type="button",Rn.className="lh-btn",Rn.textContent="ALL IN",Rn.addEventListener("click",()=>{An.value=String(Math.max(0,n.reefBones.playerChips))}),yt.appendChild(Rn);const Yt=document.createElement("div");Yt.className="lh-rb-totems";const vn=[{id:"KRAKEN_FANG",label:"KRAKEN FANG",hint:"Low die -> 6"},{id:"SIREN_SCALE",label:"SIREN SCALE",hint:"House high -2"},{id:"ABYSSAL_SKULL",label:"ABYSSAL SKULL",hint:"2x Bet"}],Xi=new Map;for(let re=0;re<vn.length;re++){const Ue=vn[re],tt=document.createElement("button");tt.type="button",tt.className="lh-btn lh-btn-amber",tt.id=`rb-totem-${Ue.id}`,tt.textContent=`${Ue.label} (${Ue.hint})`,tt.addEventListener("click",()=>{e.onResumeAudio(),qT(n,Ue.id),ss(n)}),Xi.set(Ue.id,tt),Yt.appendChild(tt)}const Ln=document.createElement("div");Ln.id="rb-status",Ln.className="lh-rb-status";const _n=document.createElement("div");_n.className="lh-rb-actions";const Pn=document.createElement("button");Pn.type="button",Pn.id="rb-roll-btn",Pn.className="lh-btn lh-btn-amber",Pn.textContent="ROLL BONES";const li=document.createElement("button");li.type="button",li.id="rb-settle-btn",li.className="lh-btn",li.textContent="SETTLE HAND",_n.appendChild(Pn),_n.appendChild(li),Ne.appendChild(Ke),Ne.appendChild(dt),Ne.appendChild(En),Ne.appendChild(yt),Ne.appendChild(Yt),Ne.appendChild(Ln),Ne.appendChild(_n),Se.appendChild(Ne),Tu(Se),i.appendChild(Se);const ii=jT(i,n,re=>{S.classList.toggle("is-open",re),S.setAttribute("aria-pressed",re?"true":"false")});document.body.appendChild(i);let vi="";function ss(re){const Ue=re.reefBones;if(Se.hidden=!Ue.open,!Ue.open)return;const tt=`${Ue.playerChips}|${Ue.houseChips}|${Ue.currentBet}|${Ue.playerDice.join(",")}|${Ue.houseDice.join(",")}|${Ue.roundStatus}|${Ue.usedTotemThisRound}|${Ue.availableTotems.KRAKEN_FANG}|${Ue.availableTotems.SIREN_SCALE}|${Ue.availableTotems.ABYSSAL_SKULL}|${Ue.statusMessage}`;if(tt!==vi){vi=tt,Ut.val.textContent=String(Ue.playerChips),Ft.val.textContent=String(Ue.houseChips),kt.val.textContent=String(Ue.currentBet);for(let ye=0;ye<3;ye++)it.dice[ye].textContent=String(Ue.playerDice[ye]),nn.dice[ye].textContent=String(Ue.houseDice[ye]);it.handEl.textContent=Or(Ue.playerDice),nn.handEl.textContent=Or(Ue.houseDice);for(let ye=0;ye<vn.length;ye++){const Lt=vn[ye],Ht=Xi.get(Lt.id);if(!Ht)continue;const zt=Ue.availableTotems[Lt.id];Ht.disabled=!zt||Ue.usedTotemThisRound,Ht.textContent=zt?`${Lt.label} (${Lt.hint})`:`${Lt.label} [USED]`}Pn.disabled=Ue.roundStatus==="ROLLED"||Ue.playerChips<=0,li.disabled=Ue.roundStatus!=="ROLLED",Ln.textContent=Ue.statusMessage}}function Ao(re){const Ue=re!==void 0?re:!n.reefBones.open;n.reefBones.open=Ue,vi="",ss(n),w.classList.toggle("lh-btn-active",Ue)}h.addEventListener("click",()=>{e.onResumeAudio(),e.onJumpAct(1)}),x.addEventListener("click",()=>{e.onResumeAudio(),e.onJumpAct(2)}),M.addEventListener("click",()=>{e.onResumeAudio(),e.onJumpAct(3)}),g.addEventListener("click",()=>{e.onResumeAudio(),e.onQuickPrep()}),P.addEventListener("click",()=>{e.onResumeAudio(),e.onHotSwap()}),w.addEventListener("click",()=>{e.onResumeAudio(),Ao()});function Hs(re){A.classList.toggle("is-touch-active",re),A.setAttribute("aria-pressed",re?"true":"false")}let ks=document.body.classList.contains("lh-touch-active");Hs(ks),A.addEventListener("click",()=>{e.onResumeAudio();const re=e.onToggleTouchMode?.(),Ue=document.body.classList.contains("lh-touch-active");ks=Ue,Hs(typeof re=="boolean"?re:Ue)}),C.addEventListener("click",()=>{e.onResumeAudio();const re=e.onCycleGraphicsQuality?.();typeof re=="string"&&(C.textContent=re)}),y.addEventListener("click",()=>{e.onResumeAudio();const re=e.onToggleMute();y.textContent=re?"UNMUTE":"MUTE",y.classList.toggle("lh-btn-crimson",re)}),S.addEventListener("click",()=>{e.onResumeAudio(),ii.toggle()}),ut.addEventListener("click",()=>Ao(!1)),Pn.addEventListener("click",()=>{e.onResumeAudio();const re=Number(An.value),Ue=Number.isFinite(re)?re:n.reefBones.currentBet;XT(n,Ue),An.value=String(n.reefBones.currentBet),ss(n)}),li.addEventListener("click",()=>{e.onResumeAudio(),$T(n),ss(n)});const ea=re=>{JT(re.target)||(re.key==="b"||re.key==="B"?(re.preventDefault(),Ao()):(re.key==="g"||re.key==="G")&&(e.onResumeAudio(),e.onQuickPrep()))};window.addEventListener("keydown",ea);let Gs="",ta="",Vs="",to="",os="",na="",ia="",gs=-1,no=!1,To="",vs="",_s="",_i=-1,io="",Bn="",Ws=!1,bo=-1,xs="",sa="",Ii="",cn="",wo=-1,oa="",de=-1,Ze="",Ae=-1,ot=-1,$e=!1,je="",ht="",Je="",Rt=!1,In=!1,xi="";function Ni(re){const Ue=document.body.classList.contains("lh-touch-active");Ue!==ks&&(ks=Ue,Hs(Ue)),re.activeProtagonist!==Gs&&(Gs=re.activeProtagonist,c.textContent=Gs,r.classList.toggle("is-lux",Gs==="LUX"));const tt=K0(re);tt!==ta&&(ta=tt,l.textContent=tt);const ye=Y0(re.quest.phase);ye!==Vs&&(Vs=ye,p.textContent=ye,h.classList.toggle("lh-btn-active",ye==="ACT 1"),x.classList.toggle("lh-btn-active",ye==="ACT 2"),M.classList.toggle("lh-btn-active",ye==="ACT 3")),re.quest.objectiveText!==to&&(to=re.quest.objectiveText,d.textContent=to),re.quest.subObjectiveText!==os&&(os=re.quest.subObjectiveText,v.textContent=os);const Lt=`${Math.round(re.perfFps)} FPS · ${re.perfFrameMs.toFixed(1)}ms`;Lt!==na&&(na=Lt,b.textContent=Lt);const Ht=re.quest.bannerTimerSec>0&&re.quest.bannerText.length>0,zt=Ht?re.quest.bannerText:"";zt!==ia&&(ia=zt,D.hidden=!Ht,D.textContent=zt);const Di=re.heat.stars;if(Di!==gs){gs=Di;for(let Nn=0;Nn<6;Nn++){const hn=z[Nn],As=Nn<Di;hn.classList.toggle("is-lit",As&&Di<5),hn.classList.toggle("is-critical",As&&Di>=5)}}re.heat.seaWallLockdown!==no&&(no=re.heat.seaWallLockdown,N.classList.toggle("is-lockdown",no)),re.heat.tierLabel!==To&&(To=re.heat.tierLabel,W.textContent=To);const Ms=`${Math.round(re.heat.heatScore)}|${re.heat.activeUnitsCount}|${re.heat.witnessCountNearby}`;Ms!==vs&&(vs=Ms,oe.textContent=`SCORE ${Math.round(re.heat.heatScore)}`,be.textContent=`UNITS ${re.heat.activeUnitsCount}`,ze.textContent=`WIT ${re.heat.witnessCountNearby}`);const as=`${X0(re.clout.totalViewers)} VIEWS`;as!==_s&&(_s=as,He.textContent=as);const Yi=re.clout.count;Yi!==_i&&(_i=Yi,at.hidden=Yi>0);const so=re.clout.capacity,Ss=re.clout.head;for(let Nn=0;Nn<4;Nn++){const hn=ae[Nn];if(Nn>=Yi){hn.el.hidden||(hn.el.hidden=!0,hn.lastSig="");continue}const As=(Ss-1-Nn+so)%so,Ki=re.clout.items[As];if(!Ki.active){hn.el.hidden=!0,hn.lastSig="";continue}const Ys=`${Ki.handle}|${Ki.viewers}|${Math.round(Ki.heatDelta)}|${Ki.caption}`;Ys!==hn.lastSig&&(hn.lastSig=Ys,hn.el.hidden=!1,hn.handleEl.textContent=Ki.handle,hn.statEl.textContent=`${X0(Ki.viewers)} · +${Math.round(Ki.heatDelta)}`,hn.captionEl.textContent=Ki.caption)}const rs=String(Math.round(re.rig.speedMph));rs!==io&&(io=rs,ge.textContent=rs),re.rig.rideMode!==Bn&&(Bn=re.rig.rideMode,R.textContent=Bn,R.classList.toggle("is-coral",Bn==="CORAL_DUNE")),re.rig.aiOverwatchActive!==Ws&&(Ws=re.rig.aiOverwatchActive,E.hidden=!Ws);const aa=Math.round(Fe(re.rig.nitroFuel,0,100));if(aa!==bo&&(bo=aa,ee.textContent=`${aa}%`,Oe.style.width=`${aa}%`),re.harpoon.status!==xs){xs=re.harpoon.status,ve.textContent=`HARPOON: ${xs}`;const Nn=xs==="LATCHED_PLATE"||xs==="LATCHED_BEAST"||xs==="LATCHED_PILLAR";ve.classList.toggle("is-latched",Nn)}const za=`${(re.harpoon.tensionN/1e3).toFixed(1)} kN`;if(za!==sa&&(sa=za,J.textContent=za),re.rig.mountedTrophy!==Ii){Ii=re.rig.mountedTrophy;const Nn=Ii==="KRAKEN_HOUND_HEAD";Me.textContent=Nn?"TROPHY: KRAKEN HEAD":"NO TROPHY",Me.classList.toggle("is-mounted",Nn)}const xn=re.stalker,ra=Math.round(Fe(xn.hp/Math.max(1,xn.maxHp)*100,0,100)),Ba=`${Math.round(xn.hp)}/${Math.round(xn.maxHp)}`;Ba!==cn&&(cn=Ba,ie.textContent=Ba),ra!==wo&&(wo=ra,fe.style.width=`${ra}%`,fe.classList.toggle("is-low",ra<35));const Br=Math.round(Fe(xn.stamina/Math.max(1,xn.maxStamina)*100,0,100)),Hr=`${Math.round(xn.stamina)}/${Math.round(xn.maxStamina)}`;Hr!==oa&&(oa=Hr,ct.textContent=Hr),Br!==de&&(de=Br,bt.style.width=`${Br}%`);const Ha=Math.round(Fe(xn.toxicity,0,100)),ka=`${Ha}%`;ka!==Ze&&(Ze=ka,zn.textContent=ka),Ha!==Ae&&(Ae=Ha,Gn.style.width=`${Ha}%`);const ca=Math.round(Fe(re.tuning.toxicityBerserkThreshold,0,100));ca!==ot&&(ot=ca,lt.style.left=`${ca}%`),xn.berserkActive!==$e&&($e=xn.berserkActive,vt.hidden=!$e,Gn.classList.toggle("is-berserk",$e),s.classList.toggle("is-berserk",$e));const la=(xn.berserkActive?Fe(.35+xn.hudWarpIntensity*.65,.35,.92):xn.toxicity>55?Fe((xn.toxicity-55)/140,0,.25):0).toFixed(2);la!==xi&&(xi=la,s.style.opacity=la);for(let Nn=0;Nn<mt.length;Nn++){const hn=mt[Nn],As=xn.signCooldowns[hn.id],Ki=Math.max(.1,re.tuning[hn.maxKey]),Ys=As>.05;let ha="RDY";Ys?ha=`${As.toFixed(1)}s`:hn.id==="KINETIC_WARD"&&xn.kineticWardCharges>0&&(ha=`RDY ×${xn.kineticWardCharges}`),ha!==hn.lastCdText&&(hn.lastCdText=ha,hn.cdEl.textContent=ha),Ys!==hn.lastCooling&&(hn.lastCooling=Ys,hn.el.classList.toggle("is-cooling",Ys));const ne=Ys?Fe(As/Ki*100,0,100):0;hn.barEl.style.width=`${ne.toFixed(0)}%`}xn.activeDecoction!==je&&(je=xn.activeDecoction,tn.textContent=`DEC: ${q0(je)}`,tn.classList.toggle("is-active",je!=="NONE")),xn.activeBladeOil!==ht&&(ht=xn.activeBladeOil,Wt.textContent=`OIL: ${q0(ht)}`,Wt.classList.toggle("is-oil-active",ht!=="NONE"));let ys="",Xs="";const Es=re.beast.state;re.activeProtagonist==="VANE"&&(Es==="TELEGRAPH_SLAM"||Es==="STRIKE_SLAM")?(ys="PARRY!",Xs="telegraph"):re.activeProtagonist==="VANE"&&(Es==="TELEGRAPH_VOLTAIC_ARC"||Es==="STRIKE_VOLTAIC_ARC")?(ys="DODGE!",Xs="telegraph"):re.harpoon.status==="STOWED"&&QT(re)?(ys="HARPOON READY!",Xs="harpoon"):xn.witchSightActive&&(ys="WITCH-SIGHT ACTIVE",Xs="witch");const Ga=`${ys}|${Xs}`;Ga!==Je&&(Je=Ga,ys.length===0?se.hidden=!0:(se.hidden=!1,se.textContent=ys,se.classList.toggle("is-harpoon",Xs==="harpoon"),se.classList.toggle("is-witch",Xs==="witch"))),re.moralChoiceOpen!==Rt&&(Rt=re.moralChoiceOpen,$t.hidden=!Rt),re.reefBones.open!==In&&(In=re.reefBones.open,w.classList.toggle("lh-btn-active",In),vi=""),re.reefBones.open&&ss(re)}return Ni(n),{update:Ni,toggleTweakPanel:re=>ii.toggle(re),toggleReefBones:Ao,dispose:()=>{window.removeEventListener("keydown",ea),ii.dispose(),i.remove()}}}const Ai={s:0,pos:{x:0,y:0,z:0},tangent:{x:0,y:0,z:1},right:{x:1,y:0,z:0},yaw:0,roadHalfWidthM:20},Ma={sourceId:0,targetKind:"STALKER",targetIdx:0,rawDamage:0,damageType:"PHYSICAL",canDismember:!1};function tb(){return{causewayJobOutcome:"PENDING",cartelPower:50,communeStability:50,nightclubCashChips:500,ordnancePriceMult:1,cloutHeatMult:1,monsterMigrationInward:!1,entries:["Contract accepted: Seven-Mile Causeway Job."]}}function nb(){const n=_A(),e=PA(),t=iT(),i=sT(),s=dT(),o=By(),a=Hy(),r=ky(),c=Ny(),l=Gy(),u=BT(),p=zT(),f=WT();return ln(1112,Ai),n.splineS=1112,n.yaw=Ai.yaw,n.forward.x=Ai.tangent.x,n.forward.y=0,n.forward.z=Ai.tangent.z,n.right.x=Ai.right.x,n.right.y=0,n.right.z=Ai.right.z,n.pos.x=Ai.pos.x-Ai.right.x*5,n.pos.y=n.currentRideHeightM,n.pos.z=Ai.pos.z-Ai.right.z*5,i.pos.x=n.pos.x,i.pos.y=n.pos.y+.8,i.pos.z=n.pos.z,i.yaw=n.yaw,i.inRig=!0,i.aiControl=!0,ln(1116,Ai),t.pos.x=Ai.pos.x+Ai.right.x*1.2,t.pos.y=0,t.pos.z=Ai.pos.z+Ai.right.z*1.2,t.yaw=Ai.yaw,t.posture="ON_FOOT",t.aiControl=!1,s.yaw=t.yaw,s.pitch=.22,s.pos.x=t.pos.x-Math.sin(t.yaw)*8.5,s.pos.y=t.pos.y+4,s.pos.z=t.pos.z-Math.cos(t.yaw)*8.5,s.target.x=t.pos.x,s.target.y=t.pos.y+1.4,s.target.z=t.pos.z,{activeProtagonist:"VANE",hitstopFramesRemaining:0,tuning:Mg(),rngSeed:1369947887,rig:n,harpoon:e,stalker:t,lux:i,camera:s,convoy:o,pillars:a,spoorNodes:r,beast:c,weather:l,clout:u,heat:p,ledger:tb(),quest:{phase:"ACT1_FORENSIC_PREP",cluesInspected:0,decoctionBrewed:!1,oilApplied:!1,platesRipped:0,beastSlain:!1,tankerHijacked:!1,objectiveText:"ACT I: Inspect Sea-Wall wreck with Witch-Sight [V]",subObjectiveText:"Scan spoor clues, brew Grounding Decoction & oils [G], swap to Lux [TAB]",bannerTimerSec:4,bannerText:"ACT I: THE SEVEN-MILE CAUSEWAY JOB"},reefBones:f,events:Sg(64),input:Eg(),perfFps:60,perfFrameMs:16.6,perfFixedTickMs:.1,moralChoiceOpen:!1}}let bu=0,$0=0,Z0=!1;function ib(n,e){const t=n.hitstopFramesRemaining>0;if(!t){OA(n,e);const i=n.events,s=i.head,o=i.count;Ky(n,e);const a=i.capacity;bu=0;const r=(i.head-s+a)%a,c=i.count>o?i.count-o:r;for(let l=0;l<c&&l<a;l++){const u=i.events[(s+l)%a];u.type==="BEAST_STRIKE_STALKER"&&n.stalker.posture==="BOARDED_ROOF"&&(bu=1,$0=u.value,Z0=u.code==="VOLTAIC")}bu>0&&(Ma.sourceId=900,Ma.targetKind="STALKER",Ma.targetIdx=0,Ma.rawDamage=$0,Ma.damageType=Z0?"VOLTAIC":"PHYSICAL",Ma.canDismember=!1,oT(n,Ma,e.tick))}pT(n,e),HT(n,e),t&&(n.hitstopFramesRemaining=Math.max(0,n.hitstopFramesRemaining-1)),Ag(n.input)}function sb(n){yg(n.events)}const Rc=document.getElementById("app");if(!Rc)throw new Error("Missing #app container");const wt=nb();gT(wt);const Zo=pA(Rc,wt),ps=bg(),fi=new Set;let Fs=0;const Cr=Ig(Rc,{onResumeAudio:()=>ps.resume(),onHotSwap:()=>{ps.resume(),np(wt,Fs)},onQuickPrep:()=>{ps.resume(),ip(wt,Fs)}}),ob=eb(wt,{onHotSwap:()=>{ps.resume(),np(wt,Fs)},onQuickPrep:()=>{ps.resume(),ip(wt,Fs)},onJumpAct:n=>{ps.resume(),_T(wt,n,Fs),Zo.resetTemporalHistory()},onCommitMoralChoice:n=>{ps.resume(),xT(wt,n,Fs)},onToggleMute:()=>ps.toggleMute(),onResumeAudio:()=>ps.resume(),onToggleTouchMode:()=>Cr.toggleTouchMode(),onCycleGraphicsQuality:()=>Zo.cycleQualityTier()});function ab(n){if(!(n instanceof HTMLElement))return!1;const e=n.tagName;if(e==="TEXTAREA"||e==="SELECT")return!0;if(e==="INPUT"){const t=n.type;return t!=="range"&&t!=="button"}return n.isContentEditable}window.addEventListener("keydown",n=>{if(ab(n.target))return;ps.resume();const e=n.code;(e==="Tab"||e==="Space"||e==="ArrowUp"||e==="ArrowDown"||e==="ArrowLeft"||e==="ArrowRight")&&n.preventDefault();const t=!fi.has(e);if(fi.add(e),!!t)switch(e){case"Tab":wt.input.hotSwapPressed=!0;break;case"KeyF":ep(wt);break;case"KeyX":wt.input.harpoonReleasePressed=!0;break;case"KeyC":wt.input.rideHeightTogglePressed=!0;break;case"KeyV":wt.input.witchSightTogglePressed=!0;break;case"KeyG":ip(wt,Fs);break;case"KeyE":wt.input.interactPressed=!0;break;case"KeyJ":wt.input.lightAttackPressed=!0;break;case"KeyK":wt.input.heavyAttackPressed=!0;break;case"KeyL":case"Space":wt.activeProtagonist==="VANE"&&(wt.input.dodgePressed=!0);break;case"KeyQ":wt.input.parryPressed=!0;break;case"KeyP":{const i=Zo.cycleQualityTier(),s=document.getElementById("btn-gfx-tier");s&&(s.textContent=i);break}case"Digit1":wt.input.sign1Pressed=!0;break;case"Digit2":wt.input.sign2Pressed=!0;break;case"Digit3":wt.input.sign3Pressed=!0;break;case"Digit4":wt.input.sign4Pressed=!0;break}});window.addEventListener("keyup",n=>{fi.delete(n.code)});window.addEventListener("pointerdown",n=>{n.pointerType!=="touch"&&(ps.resume(),n.target===Rc.querySelector("canvas")&&(wt.activeProtagonist==="VANE"?n.button===0?wt.input.lightAttackPressed=!0:n.button===2&&(wt.input.heavyAttackPressed=!0):(n.button===0||n.button===2)&&ep(wt)))});window.addEventListener("contextmenu",n=>{n.target===Rc.querySelector("canvas")&&n.preventDefault()});window.addEventListener("resize",()=>{Zo.resize(window.innerWidth,window.innerHeight)});window.addEventListener("orientationchange",()=>{Zo.resize(window.innerWidth,window.innerHeight)});function rb(){const n=wt.input,e=fi.has("KeyW")||fi.has("ArrowUp"),t=fi.has("KeyS")||fi.has("ArrowDown"),i=fi.has("KeyA")||fi.has("ArrowLeft"),s=fi.has("KeyD")||fi.has("ArrowRight");n.throttle=e?1:0,n.brake=t?1:0,n.steer=(s?1:0)-(i?1:0),n.handbrake=fi.has("Space")&&wt.activeProtagonist==="LUX",n.nitro=fi.has("ShiftLeft")||fi.has("ShiftRight"),n.harpoonReelHeld=fi.has("KeyR"),n.moveX=(s?1:0)-(i?1:0),n.moveZ=(e?1:0)-(t?1:0),n.sprint=fi.has("ShiftLeft")||fi.has("ShiftRight"),Pg(Cr.state,n,wt.activeProtagonist),n.throttle=Fe(n.throttle,0,1),n.brake=Fe(n.brake,0,1),n.steer=Fe(n.steer,-1,1)}Object.defineProperty(window,"__LEVIATHAN_WORLD__",{value:wt,configurable:!1,writable:!1});Object.defineProperty(window,"__LEVIATHAN_MOBILE__",{value:Cr.state,configurable:!1,writable:!1});Object.defineProperty(window,"__LEVIATHAN_GFX__",{value:Zo.getSettings(),configurable:!1,writable:!1});const wu={tick:0,dt:xr,dtMs:Ld,elapsedSec:0};let Cu=0,j0=performance.now(),Il=0,pc=0;function mg(n){const e=Math.min(.1,Math.max(0,(n-j0)*.001));j0=n,rb(),Cu+=e;let t=0;for(;Cu>=xr&&t<4;){Fs++,wu.tick=Fs,wu.elapsedSec=Fs*xr,t===0&&Cr.state.actions.harpoonFireQueued&&ep(wt);const i=performance.now();ib(wt,wu),MT(wt,xr,Fs),wt.perfFixedTickMs=wt.perfFixedTickMs*.85+(performance.now()-i)*.15,ps.update(wt,xr),sb(wt),t===0&&Q0(Cr.state.actions),Cu-=xr,t++}Zo.render(wt,e),Il++,pc+=e,pc>=.4&&(wt.perfFps=Math.round(Il/pc),wt.perfFrameMs=pc/Math.max(1,Il)*1e3,Il=0,pc=0),Cr.update(wt),ob.update(wt),requestAnimationFrame(mg)}Zo.resize(window.innerWidth,window.innerHeight);requestAnimationFrame(mg);
//# sourceMappingURL=index-EEf7oqdg.js.map
