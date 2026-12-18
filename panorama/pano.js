import * as THREE from './three.module.min.js';
const area=document.querySelector('#viewer'),fallback=document.querySelector('#fallback'),status=document.querySelector('#status'),buttons=document.querySelector('.buttons');
let renderer,geometry,material,texture,lat=0,lon=0,fov=75,drag=null,interactive=false;
fallback.addEventListener('error',()=>{fallback.alt='图片暂时无法加载，请返回摄影展。 / Image unavailable. Please return to the exhibition.';status.textContent='图片暂时无法加载，请返回摄影展。 / Image unavailable. Please return to the exhibition.'});
function flatMode(message){interactive=false;buttons.hidden=true;fallback.style.display='block';status.textContent=(fallback.complete&&!fallback.naturalWidth)?'图片暂时无法加载，请返回摄影展。 / Image unavailable. Please return to the exhibition.':message;if(renderer){renderer.domElement.remove();renderer.dispose()}if(geometry)geometry.dispose();if(material)material.dispose();if(texture)texture.dispose()}
try{
 renderer=new THREE.WebGLRenderer({antialias:true,alpha:false});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.outputColorSpace=THREE.SRGBColorSpace;
 renderer.domElement.tabIndex=0;renderer.domElement.setAttribute('role','img');renderer.domElement.setAttribute('aria-label','球形全景。聚焦画面后用方向键调整视角。 / Spherical panorama. Focus and use arrow keys to look around.');
 const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(fov,1,.1,1100);geometry=new THREE.SphereGeometry(500,64,32);geometry.scale(-1,1,1);material=new THREE.MeshBasicMaterial();scene.add(new THREE.Mesh(geometry,material));
 function render(){if(!interactive)return;lat=Math.max(-85,Math.min(85,lat));camera.fov=fov;camera.updateProjectionMatrix();const phi=THREE.MathUtils.degToRad(lat),theta=THREE.MathUtils.degToRad(lon);camera.lookAt(Math.cos(phi)*Math.sin(theta),Math.sin(phi),-Math.cos(phi)*Math.cos(theta));renderer.render(scene,camera)}
 function size(){const r=area.getBoundingClientRect();if(!r.width||!r.height)return;camera.aspect=r.width/r.height;renderer.setSize(r.width,r.height,false);render()}
 texture=new THREE.TextureLoader().load('panorama.webp',()=>{texture.colorSpace=THREE.SRGBColorSpace;material.map=texture;material.needsUpdate=true;area.appendChild(renderer.domElement);fallback.style.display='none';buttons.hidden=false;interactive=true;status.textContent='全景已就绪：拖动画面，或使用下方按钮。 / Panorama ready: drag or use the controls.';size()},undefined,()=>flatMode('全景交互暂不可用，显示展开画幅。 / Interactive view unavailable; showing the flat image.'));
 if(typeof ResizeObserver!=='undefined')new ResizeObserver(size).observe(area);else window.addEventListener('resize',size);
 renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();flatMode('全景交互中断，显示展开画幅。 / Interactive view interrupted; showing the flat image.')});
 renderer.domElement.addEventListener('pointerdown',e=>{if(!e.isPrimary)return;drag={x:e.clientX,y:e.clientY,lon,lat};renderer.domElement.setPointerCapture(e.pointerId)});
 renderer.domElement.addEventListener('pointermove',e=>{if(!drag)return;lon=drag.lon-(e.clientX-drag.x)*.16;lat=drag.lat+(e.clientY-drag.y)*.16;render()});
 for(const type of ['pointerup','pointercancel','lostpointercapture'])renderer.domElement.addEventListener(type,()=>drag=null);
 renderer.domElement.addEventListener('wheel',e=>{e.preventDefault();fov=Math.max(35,Math.min(100,fov+Math.sign(e.deltaY)*5));render()},{passive:false});
 function act(a){if(a==='left')lon-=15;if(a==='right')lon+=15;if(a==='up')lat+=10;if(a==='down')lat-=10;if(a==='in')fov=Math.max(35,fov-10);if(a==='out')fov=Math.min(100,fov+10);if(a==='reset'){lon=lat=0;fov=75}render()}
 document.querySelectorAll('[data-act]').forEach(b=>b.addEventListener('click',()=>act(b.dataset.act)));
 renderer.domElement.addEventListener('keydown',e=>{const m={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down','+':'in','-':'out'};if(m[e.key]){e.preventDefault();act(m[e.key])}});
}catch(e){console.error('Panorama unavailable',e);flatMode('全景交互暂不可用，显示展开画幅。 / Interactive view unavailable; showing the flat image.')}
