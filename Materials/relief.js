// Same four coplanar positions in every view. All surface detail is in the fragment shader.
(() => {
const vertex = `
attribute vec2 pos;
uniform float angle, zoom, mail;
varying vec2 uv;
varying vec3 eye;
void main(){
 uv=vec2(.5+.5*pos.x,.5-.5*pos.y);
 float a=angle*.01745329;
 float c=cos(a),s=sin(a);
 vec2 focus=mix(vec2(.32,.49),vec2(.0,-.27),mail)*(zoom-1.)/zoom;
 float z=3.55+s*(pos.x-focus.x);
 eye=vec3(-3.55*s,0.,3.55*c)-vec3(pos-focus,0.);
 gl_Position=vec4((pos-focus)*vec2(c,1.)*zoom*(3.32-.92*abs(s)),0.,z);
}`
const fragment = `
precision highp float;
uniform sampler2D albedo,normalMap,properties;
uniform float lightPos,mode,mail,angle;
varying vec2 uv;
varying vec3 eye;
float sat(float x){return clamp(x,0.,1.);}
vec3 lighting(vec3 n,vec3 v,vec3 l,vec3 base,float metal,float rough){
 vec3 h=normalize(l+v);
 float ndl=sat(dot(n,l)), ndv=max(.05,dot(n,v)), ndh=sat(dot(n,h));
 float a2=pow(max(.26,rough),4.);
 float f=ndh*ndh*(a2-1.)+1.;
 float D=a2/(3.14159*f*f);
 float k=.125*(1.+rough)*(1.+rough);
 float G=1./(4.*mix(ndv,1.,k)*mix(ndl,1.,k));
 vec3 F0=mix(vec3(.04),base,metal);
 vec3 F=F0+(1.-F0)*pow(1.-sat(dot(h,v)),5.);
 return ndl*(base*(1.-metal)*.318+F*D*G);
}
void main(){
 vec2 p=uv*2.-1.;
 if(mode==1.){
   float edge=min(1.-abs(p.x),1.-abs(p.y));
   float line=min(edge,abs(p.x-p.y)*.7071);
   vec3 v=mix(vec3(.095,.145,.174),vec3(.15,.205,.227),step(0.,p.x-p.y));
   gl_FragColor=vec4(mix(vec3(1.,.81,.17),v,smoothstep(.002,.008,line)),1.);
   return;
 }
 vec3 encoded=texture2D(normalMap,uv).rgb;
 if(mode==4.){gl_FragColor=vec4(encoded,1.);return;}
 vec3 rgb=texture2D(albedo,uv).rgb;
 vec3 orm=texture2D(properties,uv).rgb;
 vec3 n=normalize((2.*encoded-1.)*vec3(1.,-1.,1.));
 if(mode==2.)n=vec3(0.,0.,1.);
 vec3 base=pow(rgb,vec3(2.2));
 float ao=orm.x,rough=clamp(orm.y,.25,.84);
 float metal=mix(.52*(1.-orm.z),orm.z,mail);
 float glow=orm.z*(1.-mail);
 if(mode==3.){base=vec3(.38);metal=.18;rough=.45;glow=0.;ao=1.;}
 vec3 v=normalize(eye);
 float a=angle*.01745329;
 vec3 l=vec3(2.6*lightPos,.92,1.52);
 l=normalize(vec3(l.x*cos(a)-l.z*sin(a)-p.x,l.y+p.y,l.x*sin(a)+l.z*cos(a)));
 vec3 r=reflect(-v,n);
 vec3 amb=base*vec3(.27,.32,.39)*(.92+.4*n.y);
 float strip=exp(-pow(abs(r.x-.65*lightPos)/(.09+rough*.37),2.))*smoothstep(-.45,.55,r.y);
 amb+=mix(vec3(.04),base,metal)*(.22+.32*r.y+strip*1.34);
 vec3 color=amb+lighting(n,v,l,base,metal,rough)*vec3(3.55,3.22,2.81);
 color+=lighting(n,v,normalize(vec3(-.82,-.28,.36)),base,metal,rough)*vec3(.6,.78,1.);
 color*=mix(.12,1.,ao);
 if(glow>.01 && uv.y>.185 && uv.y<.55){
   bool right=uv.x>.5;
   vec2 st=(uv-(right?vec2(.753,.344):vec2(.285,.421)))*vec2(3.3,4.);
   vec2 ticks=abs(fract(st*8.+.5)-.5);
   float grid=1.-smoothstep(.018,.055,min(ticks.x,ticks.y));
   float wave=right?.21*sin(18.*st.x+.6)*cos(5.*st.x):.135*sin(st.x*25.)+.036*sin(st.x*51.);
   float d=abs(st.y-wave);
   float trace=exp(-d*178.)+.27*exp(-d*29.);
   color+=glow*vec3(.28,1.,.65)*(.035+.08*grid+2.7*trace);
 }else color+=glow*(rgb+vec3(.16,.61,.43))*.88;
 color=max(vec3(0.),color);
 color=(color*(1.+.14*color))/(1.+color);
 gl_FragColor=vec4(pow(color,vec3(.454545)),1.);
}`
async function setup(el) {
 const canvas=el.querySelector('canvas'), id=el.dataset.relief
 const gl=canvas.getContext('webgl',{alpha:false,antialias:true,preserveDrawingBuffer:true})
 if(!gl) throw Error('WebGL unavailable')
 const prog=gl.createProgram()
 for(const [type,src] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]){
  const shader=gl.createShader(type);gl.shaderSource(shader,src);gl.compileShader(shader)
  if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader))
  gl.attachShader(prog,shader)
 }
 gl.linkProgram(prog)
 if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(prog))
 gl.useProgram(prog)
 const loc=k=>gl.getUniformLocation(prog,k)
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer())
 gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW)
 const a=gl.getAttribLocation(prog,'pos')
 gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0)
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer())
 gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array([0,1,2,2,1,3]),gl.STATIC_DRAW)
 const images=await Promise.all(['color','normal','orm'].map(async name=>{
  const im=new Image();im.src='assets/'+id+'-'+name+'.webp';await im.decode();return im
 }))
 gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE)
 images.forEach((im,i)=>{
  gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im)
  for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE)
  gl.generateMipmap(gl.TEXTURE_2D)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)
  gl.uniform1i(loc(['albedo','normalMap','properties'][i]),i)
 })
 const fields=[...el.querySelectorAll('input')]
 let mode=0
 const draw=()=>{
  gl.viewport(0,0,canvas.width,canvas.height)
  gl.clearColor(.035,.054,.069,1);gl.clear(gl.COLOR_BUFFER_BIT)
  gl.uniform1f(loc('mail'),id==='letters'?1:0)
  gl.uniform1f(loc('mode'),mode)
  for(const f of fields){gl.uniform1f(loc(f.name),+f.value);f.nextElementSibling.value=f.name==='lightPos'?Math.round(f.value*100)+'%':f.value+(f.name==='zoom'?'×':'°')}
  gl.drawElements(gl.TRIANGLES,6,gl.UNSIGNED_SHORT,0)
 }
 const tabs=[...el.querySelectorAll('[data-mode]')]
 for(const t of tabs)t.onclick=()=>{mode=+t.dataset.mode;tabs.forEach(b=>b.setAttribute('aria-pressed',b===t));draw()}
 fields.forEach(f=>f.oninput=draw)
 el.querySelector('[data-reset]').onclick=()=>{fields.forEach(f=>f.value=f.defaultValue);tabs[0].click()}
 draw()
 el.classList.add('ready')
 canvas.addEventListener('webglcontextlost',()=>el.classList.remove('ready'))
}
const items=document.querySelectorAll('[data-relief]')
const init=el=>setup(el).catch(()=>el.classList.add('fallback'))
if('IntersectionObserver' in window){
 const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){obs.unobserve(e.target);init(e.target)}}),{rootMargin:'480px'})
 items.forEach(el=>obs.observe(el))
}else items.forEach(init)
})()
