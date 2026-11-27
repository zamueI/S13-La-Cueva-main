import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { Reloj } from '../core/Reloj.js';

// Experiencia de Look to Windward. La postal y la landing comparten esta escena 3D.
export class Cueva {
  constructor(mundo, calidad) {
    this.mundo = mundo; this.escena = mundo.escena; this.camara = mundo.camara; this.calidad = calidad;
    this.objetivoX = 0; this.objetivoY = 0; this.entrado = false; this.velocidad = 5.2;
    this.teclas = new Set(); this.puntoActivo = 0; this.mensajeVisible = false;
    this.grupo = new THREE.Group(); this.escena.add(this.grupo);
    this.crearEscenario(); this.crearInterfaz();
    this.onMouse = (e) => { this.objetivoX = (e.clientX / innerWidth - .5) * .48; this.objetivoY = (e.clientY / innerHeight - .5) * .22; };
    this.onDown = (e) => { this.teclas.add(e.key.toLowerCase()); if (e.key === 'Escape') this.cerrarMensaje(); if (e.key.toLowerCase() === 'e') this.interactuar(); };
    this.onUp = (e) => this.teclas.delete(e.key.toLowerCase());
    addEventListener('mousemove', this.onMouse); addEventListener('keydown', this.onDown); addEventListener('keyup', this.onUp);
    this.actualizar = this.actualizar.bind(this); Reloj.agregar(this.actualizar);
    mundo.alRedimensionar(() => {});
  }

  crearEscenario() {
    const fondo = 0x100b12; this.escena.background = new THREE.Color(fondo); this.escena.fog = new THREE.FogExp2(fondo, .018);
    this.camara.position.set(0, 2.2, 10); this.camara.lookAt(0, 2.8, -8);
    this.escena.add(new THREE.HemisphereLight(0xb99aa9, 0x171018, 1.25));
    const luna = new THREE.DirectionalLight(0xe8c6d0, 2.0); luna.position.set(-5, 10, 7); this.escena.add(luna);
    const frontal = new THREE.PointLight(0xa64e6e, 38, 30); frontal.position.set(0, 5, -7); this.escena.add(frontal);
    const piedra = new THREE.MeshStandardMaterial({ color: 0x555057, roughness: .94, metalness: .05 });
    const sueloMat = new THREE.MeshStandardMaterial({ color: 0x211b22, roughness: 1 });
    const suelo = new THREE.Mesh(new THREE.PlaneGeometry(90, 90), sueloMat); suelo.rotation.x = -Math.PI/2; suelo.position.set(0, -.08, -12); this.grupo.add(suelo);
    // Nave clásica construida con geometría ligera para evitar depender del pesado C4D.
    for (let z=1; z>=-29; z-=4.5) for (const x of [-5.2,5.2]) {
      const columna = new THREE.Mesh(new THREE.CylinderGeometry(.34,.48,6.2,12), piedra); columna.position.set(x,3,z); this.grupo.add(columna);
      const base = new THREE.Mesh(new THREE.CylinderGeometry(.62,.62,.34,12), piedra); base.position.set(x,.17,z); this.grupo.add(base);
      const cap = new THREE.Mesh(new THREE.BoxGeometry(1.05,.34,1.05), piedra); cap.position.set(x,6.1,z); this.grupo.add(cap);
    }
    // Vigas superiores y altar.
    for (const x of [-5.2,5.2]) { const viga=new THREE.Mesh(new THREE.BoxGeometry(.5,.45,33),piedra); viga.position.set(x,6.45,-13); this.grupo.add(viga); }
    const altar = new THREE.Mesh(new THREE.BoxGeometry(4.5,.7,2.4), piedra); altar.position.set(0,.35,-8); this.grupo.add(altar);
    const escalon = new THREE.Mesh(new THREE.BoxGeometry(5.8,.28,3.3), piedra); escalon.position.set(0,.14,-8.1); this.grupo.add(escalon);
    // Eclipse negro con anillo y halo magenta.
    this.eclipse = new THREE.Group(); this.eclipse.position.set(0,9.2,-19); this.grupo.add(this.eclipse);
    const disco = new THREE.Mesh(new THREE.CircleGeometry(2.15,96),new THREE.MeshBasicMaterial({color:0x050407})); this.eclipse.add(disco);
    const anillo = new THREE.Mesh(new THREE.TorusGeometry(2.28,.075,12,120),new THREE.MeshBasicMaterial({color:0xb86c87})); anillo.position.z=-.025; this.eclipse.add(anillo);
    const halo = new THREE.PointLight(0xa64e6e,70,42); halo.position.set(0,8.7,-18); this.grupo.add(halo);
    // Partículas ambientales.
    const n=320, pos=new Float32Array(n*3); for(let i=0;i<n;i++){pos[i*3]=(Math.random()-.5)*24;pos[i*3+1]=Math.random()*9;pos[i*3+2]=-Math.random()*36;}
    const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(pos,3));
    this.particulas=new THREE.Points(pg,new THREE.PointsMaterial({color:0xc58a9e,size:.035,transparent:true,opacity:.65}));this.grupo.add(this.particulas);
    // Puntos de interés visuales: altar/ángel, eclipse y columnas.
    this.puntos=[
      {nombre:'EL ÁNGEL', texto:'La figura central representa la presencia y el misterio que atraviesan la canción.'},
      {nombre:'EL ECLIPSE', texto:'El eclipse marca el clímax: oscuridad, tensión y una luz que permanece al borde de desaparecer.'},
      {nombre:'EL TEMPLO', texto:'La arquitectura clásica transforma la atmósfera del metal progresivo en un espacio monumental.'}
    ];
  }

 async cargar() {
  const loader = new GLTFLoader();

  try {
    const gltf = await loader.loadAsync(
      `${import.meta.env.BASE_URL}models/angel3dmodel.gltf`
    );

    const modelo = gltf.scene;

    modelo.traverse(o => {
      if (o.isMesh) {
        o.material = new THREE.MeshStandardMaterial({
          color: 0xc7bdc0,
          roughness: 0.86,
          metalness: 0.08
        });

        o.castShadow = true;
        o.receiveShadow = true;
      }
    });

    // Escalar el modelo
    const boxInicial = new THREE.Box3().setFromObject(modelo);
    const size = boxInicial.getSize(new THREE.Vector3());
    const escala = 4.6 / Math.max(size.x, size.y, size.z);

    modelo.scale.setScalar(escala);
    modelo.updateMatrixWorld(true);

    // Centrar el modelo y colocar su base en Y = 0
    const box = new THREE.Box3().setFromObject(modelo);
    const center = box.getCenter(new THREE.Vector3());

    modelo.position.x -= center.x;
    modelo.position.y -= box.min.y;
    modelo.position.z -= center.z;

    // Crear pivote para controlar posición y rotación
    this.angel = new THREE.Group();
    this.angel.add(modelo);

    // Centro del podio
    this.angel.position.set(0, 0.72, -8.1);

    // Rotación de 90 grados
    this.angel.rotation.y = Math.PI / 2;

    this.grupo.add(this.angel);

  } catch (err) {
    console.error('No se pudo cargar el modelo del ángel:', err);
    this.estado.textContent = 'No se pudo cargar el modelo 3D.';
  }
}

  crearInterfaz() {
    this.portada=document.createElement('section'); this.portada.className='portada';
    this.portada.innerHTML=`<div class="portada__marco"><p class="eyebrow">SLEEP TOKEN · EXPERIENCIA INTERACTIVA</p><h1>LOOK TO<br><em>WINDWARD</em></h1><p class="subtitulo">PROGRESSIVE METAL · UNA TRAVESÍA ENTRE SOMBRA Y LUZ</p><button class="entrar">ENTRAR <span>↗</span></button><p class="instruccion">UNA INTERPRETACIÓN VISUAL DE LA CANCIÓN</p></div>`;
    document.body.append(this.portada); this.boton=this.portada.querySelector('button');
    this.hud=document.createElement('div');this.hud.className='hud';this.hud.innerHTML='<span>W A S D · MOVERSE</span><span>MOUSE · OBSERVAR</span><span>E · INTERACTUAR</span>';
    document.body.append(this.hud);
    this.tarjetas=document.createElement('section');
    this.tarjetas.className='tarjetas-info';
    this.tarjetas.setAttribute('aria-label','Información del proyecto');
    this.tarjetas.innerHTML=`
      <article class="tarjeta-info"><span class="tarjeta-info__numero">01 / CONCEPTO</span><p>Mi carta es <strong>Progressive Metal</strong>, y quien la abra va a encontrarse en un mundo 3D, bajo una interpretación de la sucesión de eventos que suceden en una canción específica.</p></article>
      <article class="tarjeta-info"><span class="tarjeta-info__numero">02 / GÉNERO</span><p>Lo que hace reconocible al Metal Progresivo es su variación de ritmos y uso de muchos géneros: desde música electrónica, hip hop, metal pesado, entre otros.</p></article>
      <article class="tarjeta-info"><span class="tarjeta-info__numero">03 / HISTORIA</span><p>Mi landing construirá escenarios basados en las letras poéticas interpretados en una canción y gradualmente va a escalar desde una escena de suspenso hasta un momento de clímax con un mundo 3D fantástico.</p></article>
      <article class="tarjeta-info"><span class="tarjeta-info__numero">04 / SISTEMA VISUAL</span><p>La paleta de colores y las tipografías toman como referencia la identidad visual de <strong>Sleep Token</strong>: tonos oscuros, vino y rosa apagado, junto con una estética ritual y monumental. <strong>Cinzel</strong> aporta el carácter clásico de las inscripciones; <strong>Futura</strong> crea contraste moderno en la interfaz.</p></article>
      <article class="tarjeta-info"><span class="tarjeta-info__numero">05 / ASSETS</span><p>Se utilizará la canción <strong>Look To Windward</strong>. Los modelos 3D serán hechos por mí mismo, como el ángel central, y el eclipse funcionará como visualizador de la música.</p></article>`;
    document.body.append(this.tarjetas);
    this.estado=document.createElement('div');this.estado.className='estado';document.body.append(this.estado);
    this.onEnter=()=>{this.entrado=true;this.portada.classList.add('portada--fuera');this.tarjetas.classList.add('tarjetas-info--visibles');document.body.classList.remove('bloqueado');this.estado.textContent='Explora el santuario. Presiona E para descubrir sus elementos.';};
    this.boton.addEventListener('click',this.onEnter);
  }

  entrar(){ /* La postal permanece visible hasta que el usuario pulsa el botón. */ }
  interactuar(){if(!this.entrado)return;this.mensajeVisible=true;const p=this.puntos[this.puntoActivo%this.puntos.length];this.estado.innerHTML=`<strong>${p.nombre}</strong><br>${p.texto}<br><small>E · SIGUIENTE &nbsp; ESC · CERRAR</small>`;this.puntoActivo++;}
  cerrarMensaje(){if(this.mensajeVisible){this.mensajeVisible=false;this.estado.textContent='W A S D · MOVERSE   /   E · INTERACTUAR';}}
  actualizar(dt,t){
    if(this.entrado){const d=new THREE.Vector3();if(this.teclas.has('w')||this.teclas.has('arrowup'))d.z-=1;if(this.teclas.has('s')||this.teclas.has('arrowdown'))d.z+=1;if(this.teclas.has('a')||this.teclas.has('arrowleft'))d.x-=1;if(this.teclas.has('d')||this.teclas.has('arrowright'))d.x+=1;
      if(d.lengthSq()) {d.normalize().multiplyScalar(this.velocidad*dt);this.camara.position.x=THREE.MathUtils.clamp(this.camara.position.x+d.x,-3.4,3.4);this.camara.position.z=THREE.MathUtils.clamp(this.camara.position.z+d.z,-1,12);}}
    const tx=this.camara.position.x+this.objetivoX, ty=2.2-this.objetivoY;
    this.camara.position.x+=(tx-this.camara.position.x)*(1-Math.exp(-2.8*dt));this.camara.position.y+=(ty-this.camara.position.y)*(1-Math.exp(-2.8*dt));
    this.camara.lookAt(this.camara.position.x*.45,2.8,-9);
    if(this.eclipse)this.eclipse.rotation.z=Math.sin(t*.18)*.018;if(this.particulas)this.particulas.rotation.y=t*.006;
    if(this.angel&&this.entrado)this.angel.rotation.y = Math.PI / 2 + Math.sin(t * .22) * .025;
  }
  liberar(){Reloj.quitar(this.actualizar);removeEventListener('mousemove',this.onMouse);removeEventListener('keydown',this.onDown);removeEventListener('keyup',this.onUp);this.boton?.removeEventListener('click',this.onEnter);this.portada?.remove();this.hud?.remove();this.tarjetas?.remove();this.estado?.remove();this.grupo.traverse(o=>{o.geometry?.dispose();if(o.material)for(const m of(Array.isArray(o.material)?o.material:[o.material]))m.dispose();});this.grupo.removeFromParent();}
}
