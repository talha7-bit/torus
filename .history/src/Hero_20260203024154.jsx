import React, { useEffect, useRef } from 'react'
import * as THREE from "three"
import { OrbitControls } from 'three/examples/jsm/Addons.js';
import { reference } from 'three/tsl';
import gsap from 'gsap';


const Hero = () => {
    const ref=useRef();
    const borderref=useRef();

  useEffect(()=>{
    const scene=new THREE.Scene();
    const camera=new THREE.PerspectiveCamera(75,window.innerWidth/window.innerHeight,0.1,1000);
    scene.add(camera);
    //camera.position.z=1;
    //scene.add(new THREE.AmbientLight(0xffffff,1));

    const loader=new THREE.TextureLoader();
    const texture=loader.load("/dot.png");

    const renderer=new THREE.WebGLRenderer();
    renderer.setSize(window.innerWidth,window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setClearColor(new THREE.Color("#21282a"),1);
    ref.current.appendChild(renderer.domElement);

    const geometry=new THREE.BufferGeometry();
    const particlecount=5000;
    const particles=new Float32Array(particlecount*3);
    for(let i=0;i<particlecount;i++){
        particles[i*3]=(Math.random()-0.5)*(Math.random()*5);
        particles[i*3+1]=(Math.random()-0.5);
        particles[i*3+2]=(Math.random()-0.5)*5;
    }
    geometry.setAttribute("position",new THREE.BufferAttribute(particles,3));
    const material=new THREE.PointsMaterial({
        color:new THREE.Color(0.6,0.6,0.6),
        size:0.005,
        map:texture,
        transparent:true
    });
    const points=new THREE.Points(geometry,material);
    scene.add(points);

    const torusgeometry=new THREE.TorusGeometry(1.2,0.35,32,156,Math.PI*2);
    const tmaterial=new THREE.PointsMaterial({
        color:new THREE.Color(0.6,0.6,0.6),
        size:0.005,
    });
    const tmesh=new THREE.Points(torusgeometry,tmaterial);
    //tmesh.scale.set(0.13,0.13,0.13)
    tmesh.position.z=-3.5;
    scene.add(tmesh);

    let mousex=0;
    let mousey=0;
    const controlls=new OrbitControls(camera,renderer.domElement);
    window.addEventListener("mousemove",animateparticles);
    function animateparticles(event){
    mousey=event.clientY;
    mousex=event.clientX;
    }
    const clock=new THREE.Clock();
    function animate(){
        points.rotation.y+=0.001;
       if(mousex>0){
         points.rotation.y=mousex*0.05;
        points.rotation.x=-mousey*0.05;
       }
        tmesh.rotation.y+=0.01;
        renderer.render(scene,camera);
        controlls.update();
        //camera.position.z-=0.001
        window.requestAnimationFrame(animate);
    }
    animate();

    const tl=gsap.timeline();
    tl.to(borderref.current,{
        scaleX:1,
        duration:2.5,
        ease:"power3.out",
        delay:0.8
    })
  },[])

  return (
    <div className='relative w-[100vw] h-[100vh]'>
    <div className='absolute top-0 left-0' ref={ref}>
      
      </div>
      <div className='absolute top-0 left-0 flex items-center justify-center text-white gap-7 px-20 pt-80'>
        <div ref={borderref} className='flex gap-7 ml-7 origin-center scale-x-0 border-t-1 border-gray-400 pt-5 px-80'>
        <h1 className='text-4xl font-bold text-right'>The Next<br/> Dimension</h1>
        <p className='text-sm text-gray-400 mt-1'>Journey of next dimension begins with crazy practice</p>
        </div>
      </div>
    </div>
  )
}

export default Hero