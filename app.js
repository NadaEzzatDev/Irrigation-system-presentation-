/* Smart Irrigation System - Grade 7 STEAM presentation. Plain HTML/CSS/JS, no server needed. */
(function(){
"use strict";
var $=function(s,r){return (r||document).querySelector(s)};
var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};

/* ---------- Students ---------- */
var ROLES={1:"Project Introducer",2:"Impact Reporter",3:"Sensor Expert",4:"Arduino Expert",5:"Driver Expert",6:"Pump Expert",7:"System Explainer",8:"Wiring Engineer",9:"Test Pilot",10:"Prototype Designer"};
var COLORS=["","#ff7a59","#ffb703","#06d6a0","#4cc9f0","#b388ff","#ff5d8f","#7be04a","#00b4d8","#ff9f1c","#2ec4b6"];
var TEXT={
1:"Hello everyone! Our project is a Smart Irrigation System. It helps plants get water automatically by checking the soil moisture level.",
2:"Our project helps save water and makes plant care easier. It uses technology to solve a real-life problem.",
3:"This is the soil moisture sensor. It checks if the soil is dry or wet and sends the reading to the Arduino.",
4:"This is the Arduino UNO. It is the brain of our project. It reads the sensor data and decides what to do.",
5:"This is the L298N motor driver. It helps control the water pump using signals from the Arduino.",
6:"This is our water pump. It moves water from the container to the plant when the soil is dry.",
7:"First, the sensor checks the soil. Then, it sends the reading to the Arduino. If the soil moisture is below 30%, the Arduino activates the pump. When the moisture reaches 30% or more, the pump stops.",
8:"We connected the soil moisture sensor to the Arduino. The Arduino sends control signals to the L298N driver, and the driver controls the water pump.",
9:"Now let's test our project! When the soil is dry, the pump turns on. When the soil becomes moist enough, the pump turns off automatically.",
10:"We didn't just connect electronic components. We also designed a prototype to show how our system can be used in real life."
};
var names={};
try{names=JSON.parse(localStorage.getItem("irrNames")||"{}")}catch(e){}
function nm(n){return names[n]||("Student "+n)}

/* ---------- SVG helpers ---------- */
function avatar(n,size){
  var c=COLORS[n]||"#4cc9f0";
  return '<svg viewBox="0 0 60 60" '+(size?'width="'+size+'" height="'+size+'"':'')+'><circle cx="30" cy="30" r="28" fill="'+c+'" stroke="#fff" stroke-width="3"/>'+
  '<circle cx="30" cy="25" r="10" fill="#ffe0bd"/><path d="M19 22c2-12 20-12 22 0c-6-4-16-4-22 0z" fill="#3b2a20"/>'+
  '<circle cx="26" cy="26" r="1.6" fill="#222"/><circle cx="34" cy="26" r="1.6" fill="#222"/><path d="M26 30q4 3 8 0" stroke="#222" stroke-width="1.6" fill="none" stroke-linecap="round"/>'+
  '<path d="M12 52c2-12 10-15 18-15s16 3 18 15" fill="#fff" opacity=".9"/><text x="30" y="52" text-anchor="middle" font-size="11" font-weight="900" fill="'+c+'" font-family="Verdana">'+(n||"")+'</text></svg>';
}
function robotAvatar(){return '<svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="28" fill="#1de9b6" stroke="#fff" stroke-width="3"/><line x1="30" y1="8" x2="30" y2="15" stroke="#fff" stroke-width="3"/><circle cx="30" cy="8" r="3" fill="#ffd93d"/><rect x="14" y="15" width="32" height="26" rx="9" fill="#fff"/><circle cx="23" cy="27" r="5" fill="#0b1e3f"/><circle cx="37" cy="27" r="5" fill="#0b1e3f"/><circle cx="24.5" cy="25.5" r="1.6" fill="#fff"/><circle cx="38.5" cy="25.5" r="1.6" fill="#fff"/><path d="M23 35q7 5 14 0" stroke="#0b1e3f" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>'}
function plant(state,x,y,s){
  var h=state==="healthy";
  var g='<g transform="translate('+x+','+y+') scale('+(s||1)+')"><g class="'+(h?"sway":"")+'">';
  if(h){
    g+='<path d="M0 0C0 -30 0 -60 0 -88" stroke="#2f9e44" stroke-width="9" fill="none" stroke-linecap="round"/>'+
    '<ellipse cx="-28" cy="-44" rx="28" ry="12" transform="rotate(-30 -28 -44)" fill="#5fd85a" stroke="#2f9e44" stroke-width="3"/>'+
    '<ellipse cx="28" cy="-58" rx="28" ry="12" transform="rotate(30 28 -58)" fill="#7be04a" stroke="#2f9e44" stroke-width="3"/>'+
    '<circle cx="0" cy="-106" r="24" fill="#8aea5a" stroke="#2f9e44" stroke-width="3"/>'+
    '<circle cx="-8" cy="-110" r="3.4" fill="#0b1e3f"/><circle cx="8" cy="-110" r="3.4" fill="#0b1e3f"/><path d="M-9 -99q9 9 18 0" stroke="#0b1e3f" stroke-width="3" fill="none" stroke-linecap="round"/>'+
    '<circle cx="-15" cy="-102" r="3.5" fill="#ff8fa3" opacity=".7"/><circle cx="15" cy="-102" r="3.5" fill="#ff8fa3" opacity=".7"/>'+
    '<circle cx="26" cy="-126" r="3" fill="#ffd93d" class="spark"/><circle cx="-30" cy="-120" r="2.4" fill="#fff" class="spark"/>';
  }else{
    g+='<path d="M0 0C0 -40 8 -62 44 -66" stroke="#9a8f2a" stroke-width="9" fill="none" stroke-linecap="round"/>'+
    '<ellipse cx="-24" cy="-16" rx="26" ry="10" transform="rotate(55 -24 -16)" fill="#c2b645" stroke="#8c8423" stroke-width="3"/>'+
    '<ellipse cx="22" cy="-26" rx="26" ry="10" transform="rotate(70 22 -26)" fill="#b5a93e" stroke="#8c8423" stroke-width="3"/>'+
    '<circle cx="54" cy="-60" r="22" fill="#c9c54f" stroke="#8c8423" stroke-width="3"/>'+
    '<path d="M42 -66l8 3M66 -66l-8 3" stroke="#0b1e3f" stroke-width="3" stroke-linecap="round"/><circle cx="47" cy="-60" r="3" fill="#0b1e3f"/><circle cx="61" cy="-60" r="3" fill="#0b1e3f"/><path d="M46 -48q8 -8 16 0" stroke="#0b1e3f" stroke-width="3" fill="none" stroke-linecap="round"/>'+
    '<path d="M72 -76q6 10 0 14q-6 -4 0 -14z" fill="#4cc9f0" class="blink"/>';
  }
  return g+'</g></g>';
}
function robot(x,y,s,drop){
  return '<g transform="translate('+x+','+y+') scale('+(s||1)+')"><g class="float">'+
  '<line x1="0" y1="-118" x2="0" y2="-98" stroke="#0b1e3f" stroke-width="4"/><circle cx="0" cy="-122" r="7" fill="#ffd93d" class="blink"/>'+
  '<rect x="-38" y="-98" width="76" height="56" rx="20" fill="#e8fbff" stroke="#0b1e3f" stroke-width="4"/>'+
  '<circle cx="-15" cy="-72" r="10" fill="#0b1e3f"/><circle cx="15" cy="-72" r="10" fill="#0b1e3f"/><circle cx="-12" cy="-75" r="3.4" fill="#fff"/><circle cx="18" cy="-75" r="3.4" fill="#fff"/>'+
  '<path d="M-12 -55q12 10 24 0" stroke="#0b1e3f" stroke-width="4" fill="none" stroke-linecap="round"/>'+
  '<rect x="-30" y="-38" width="60" height="50" rx="16" fill="#1de9b6" stroke="#0b1e3f" stroke-width="4"/><circle cx="0" cy="-12" r="9" fill="#ffd93d" stroke="#0b1e3f" stroke-width="3"/>'+
  '<path d="M-30 -26q-26 6 -22 -26" stroke="#0b1e3f" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M-30 -26q-26 6 -22 -26" stroke="#e8fbff" stroke-width="4" fill="none" stroke-linecap="round"/>'+
  '<path d="M30 -26q26 6 22 -26" stroke="#0b1e3f" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M30 -26q26 6 22 -26" stroke="#e8fbff" stroke-width="4" fill="none" stroke-linecap="round"/>'+
  (drop?'<path d="M-52 -92c-10 14 -16 20 -16 28a16 16 0 0 0 32 0c0-8 -6 -14 -16 -28z" fill="#4cc9f0" stroke="#0b1e3f" stroke-width="3"/><path d="M-60 -68a9 9 0 0 0 6 8" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>':'')+
  '<rect x="-24" y="12" width="18" height="16" rx="6" fill="#0b1e3f"/><rect x="6" y="12" width="18" height="16" rx="6" fill="#0b1e3f"/></g></g>';
}
function drop(x,y,s,c){return '<path transform="translate('+x+','+y+') scale('+(s||1)+')" d="M0 -14c-8 12 -12 17 -12 23a12 12 0 0 0 24 0c0 -6 -4 -11 -12 -23z" fill="'+(c||"#4cc9f0")+'" stroke="#0b1e3f" stroke-width="2"/>'}
function arduinoC(x,y,w){
  var s=w/220;
  return '<g transform="translate('+x+','+y+') scale('+s+')"><rect x="0" y="0" width="220" height="150" rx="12" fill="#1a78c2" stroke="#0b1e3f" stroke-width="4"/>'+
  '<rect x="-14" y="30" width="46" height="40" rx="4" fill="#cfd8dc" stroke="#0b1e3f" stroke-width="3"/>'+
  '<rect x="-8" y="100" width="34" height="30" rx="6" fill="#222" stroke="#0b1e3f" stroke-width="3"/>'+
  '<rect x="50" y="-10" width="150" height="14" rx="3" fill="#222"/><rect x="60" y="146" width="130" height="14" rx="3" fill="#222"/>'+
  '<rect x="90" y="52" width="60" height="36" rx="4" fill="#222"/><circle cx="170" cy="60" r="20" fill="#00a9b5" stroke="#fff" stroke-width="3"/><text x="170" y="66" text-anchor="middle" font-size="18" font-weight="900" fill="#fff" font-family="Verdana">∞</text>'+
  '<text x="80" y="124" font-size="22" font-weight="900" fill="#fff" font-family="Verdana">UNO</text><circle cx="60" cy="30" r="6" fill="#ff5d6c"/></g>';
}
function sensorC(x,y,s){
  return '<g transform="translate('+x+','+y+') scale('+(s||1)+')"><rect x="0" y="0" width="86" height="56" rx="10" fill="#1b9e5a" stroke="#0b1e3f" stroke-width="4"/>'+
  '<rect x="8" y="8" width="26" height="16" rx="3" fill="#222"/><circle cx="62" cy="16" r="6" fill="#ffd93d"/>'+
  '<rect x="8" y="56" width="22" height="86" rx="5" fill="#d9a441" stroke="#0b1e3f" stroke-width="3"/><rect x="56" y="56" width="22" height="86" rx="5" fill="#d9a441" stroke="#0b1e3f" stroke-width="3"/></g>';
}
function pumpC(x,y,s,on){
  return '<g transform="translate('+x+','+y+') scale('+(s||1)+')"><g class="'+(on?"shake":"")+'">'+
  '<rect x="0" y="14" width="86" height="54" rx="14" fill="#2f6fd6" stroke="#0b1e3f" stroke-width="4"/><rect x="86" y="26" width="24" height="30" rx="6" fill="#cfd8dc" stroke="#0b1e3f" stroke-width="3"/>'+
  '<rect x="30" y="0" width="16" height="16" rx="3" fill="#4cc9f0" stroke="#0b1e3f" stroke-width="3"/>'+
  '<g class="'+(on?"spin":"")+'"><circle cx="43" cy="41" r="14" fill="#fff" stroke="#0b1e3f" stroke-width="3"/><path d="M43 29v24M31 41h24" stroke="#0b1e3f" stroke-width="4"/></g></g></g>';
}
function l298C(x,y,s){
  return '<g transform="translate('+x+','+y+') scale('+(s||1)+')"><rect x="0" y="0" width="110" height="100" rx="8" fill="#e63946" stroke="#0b1e3f" stroke-width="4"/>'+
  '<rect x="30" y="-12" width="50" height="40" rx="3" fill="#333" stroke="#0b1e3f" stroke-width="3"/><rect x="4" y="52" width="26" height="30" rx="3" fill="#2a6fdb"/><rect x="80" y="52" width="26" height="30" rx="3" fill="#2a6fdb"/><rect x="42" y="64" width="26" height="30" rx="3" fill="#2a6fdb"/>'+
  '<text x="55" y="48" text-anchor="middle" font-size="15" font-weight="900" fill="#fff" font-family="Verdana">L298N</text></g>';
}

/* ---------- Main simulation scene (used by How + Demo + Final) ---------- */
function scene(o){
  var dry=o.soil==="dry",moist=o.soil==="moist";
  var soilFill=moist?"#6b4423":"#d2a15c";
  var s='<svg viewBox="0 0 1000 430" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">';
  s+='<rect x="0" y="330" width="1000" height="100" fill="#8fe06a" opacity=".35"/>';
  /* soil */
  s+='<rect x="20" y="300" width="270" height="115" rx="16" fill="'+soilFill+'" stroke="#5a3a18" stroke-width="4"/>';
  if(dry){s+='<path d="M50 320l25 18l-12 22M160 312l-18 26l20 18M240 320l-14 22l18 20" stroke="#8a6128" stroke-width="3" fill="none" stroke-linecap="round"/>';}
  if(moist){s+='<circle cx="60" cy="350" r="5" fill="#3b2410"/><circle cx="130" cy="372" r="6" fill="#3b2410"/><circle cx="215" cy="345" r="5" fill="#3b2410"/><circle cx="250" cy="385" r="5" fill="#3b2410"/><path d="M40 330c20 -6 40 6 60 0" stroke="#4cc9f0" stroke-width="3" fill="none" opacity=".6"/>';}
  s+=plant(o.plant||(moist?"healthy":"thirsty"),130,300,1);
  /* sensor */
  s+='<g class="'+(o.probes?"probe":"")+'">'+'<rect x="213" y="214" width="16" height="104" rx="4" fill="#d9a441" stroke="#0b1e3f" stroke-width="3"/><rect x="249" y="214" width="16" height="104" rx="4" fill="#d9a441" stroke="#0b1e3f" stroke-width="3"/></g>';
  s+='<rect x="200" y="160" width="78" height="56" rx="10" fill="#1b9e5a" stroke="#0b1e3f" stroke-width="4"/><rect x="208" y="168" width="24" height="14" rx="3" fill="#222"/><circle cx="256" cy="178" r="6" fill="'+(o.reading?"#ffd93d":"#456")+'"/>';
  s+='<text x="239" y="150" text-anchor="middle" font-size="15" font-weight="900" fill="#0b1e3f">Soil Moisture Sensor</text>';
  if(o.reading){s+='<g class="readout"><rect x="190" y="82" width="104" height="44" rx="14" fill="#fff" stroke="#0b1e3f" stroke-width="3"/><text x="242" y="112" text-anchor="middle" font-size="22" font-weight="900" fill="'+(o.moisture<30?"#d62828":"#1a9a4f")+'">'+o.moisture+'% wet</text></g>';}
  /* signal wire sensor->arduino */
  s+='<path d="M278 190H390" stroke="'+(o.signal?"#ffd93d":"#8aa")+'" stroke-width="'+(o.signal?7:4)+'" fill="none" '+(o.signal?'class="wire"':'')+'/>';
  if(o.signal){s+='<circle r="11" fill="#ffd93d" stroke="#fff" stroke-width="3"><animateMotion dur="1.1s" repeatCount="indefinite" path="M278 190H390"/></circle>';}
  /* arduino */
  s+='<g class="'+(o.think?"pulse":"")+'"><rect x="390" y="110" width="210" height="160" rx="14" fill="#1a78c2" stroke="#0b1e3f" stroke-width="4"/>'+
     '<rect x="408" y="126" width="174" height="84" rx="10" fill="#0b1e3f" stroke="#4cc9f0" stroke-width="3"/>';
  var L=o.lines||[];
  for(var i=0;i<L.length;i++){s+='<text x="495" y="'+(156+i*26)+'" text-anchor="middle" font-size="19" font-weight="900" font-family="Courier New,monospace" fill="'+(L[i].c||"#7dffb3")+'">'+(L[i].t||L[i])+'</text>';}
  s+='<text x="495" y="248" text-anchor="middle" font-size="22" font-weight="900" fill="#fff">ARDUINO UNO</text></g>';
  /* arduino -> L298N */
  s+='<path d="M600 190H680" stroke="'+(o.wire?"#ff9f1c":"#8aa")+'" stroke-width="'+(o.wire?7:4)+'" fill="none" '+(o.wire?'class="wire"':'')+'/>';
  s+=l298C(680,140,1);
  s+='<text x="735" y="268" text-anchor="middle" font-size="15" font-weight="900" fill="#0b1e3f">L298N Driver</text>';
  /* L298N -> pump */
  s+='<path d="M790 200H812V272H842" stroke="'+(o.pump?"#ff9f1c":"#8aa")+'" stroke-width="'+(o.pump?7:4)+'" fill="none" '+(o.pump?'class="wire"':'')+'/>';
  /* water container */
  s+='<rect x="800" y="300" width="185" height="112" rx="14" fill="#cfefff" stroke="#0b1e3f" stroke-width="4"/><rect x="804" y="330" width="177" height="78" rx="10" fill="#4cc9f0" opacity=".7"/>';
  s+='<text x="892" y="428" text-anchor="middle" font-size="15" font-weight="900" fill="#0b1e3f">Water Container</text>';
  s+=pumpC(838,256,.9,o.pump);
  s+='<text x="898" y="250" text-anchor="start" font-size="15" font-weight="900" fill="#0b1e3f">Water Pump</text>';
  /* tube */
  var tube="M890 256V50H62V272";
  s+='<path d="'+tube+'" stroke="#0b1e3f" stroke-width="13" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="'+tube+'" stroke="#dff6ff" stroke-width="8" fill="none" stroke-linejoin="round" stroke-linecap="round"/>';
  if(o.pump){s+='<path d="'+tube+'" stroke="#2aa9e0" stroke-width="8" fill="none" stroke-linejoin="round" stroke-linecap="round" class="flow"/>';
    s+='<g><circle cx="62" cy="290" r="6" fill="#4cc9f0" class="drip"/><circle cx="66" cy="290" r="5" fill="#4cc9f0" class="drip" style="animation-delay:.6s"/><circle cx="58" cy="290" r="5" fill="#4cc9f0" class="drip" style="animation-delay:1.2s"/></g>';}
  s+='<text x="470" y="40" text-anchor="middle" font-size="15" font-weight="900" fill="#0b1e3f">Water Tube</text>';
  s+='</svg>';
  return s;
}

/* ---------- Components ---------- */
var COMPS=[
{id:"arduino",name:"Arduino UNO",role:"The brain of our project. It receives information from the soil moisture sensor and controls the system.",n:4,img:["arduino.jpg"],ic:function(){return arduinoC(20,20,160)},more:["A small computer board (microcontroller).","It runs the code we wrote.","It reads the sensor on pin A0.","It sends control signals from pins D2 and D3."]},
{id:"sensor",name:"Soil Moisture Sensor",role:"It detects how wet or dry the soil is and sends a reading to the Arduino.",n:3,img:["sensor.jpg"],ic:function(){return sensorC(40,0,1)},more:["Metal probes go into the soil.","Wet soil lets electricity pass more easily.","The sensor turns this into a reading.","Its signal pin (SIG) goes to A0."]},
{id:"l298n",name:"L298N Motor Driver",role:"It acts as a driver between the Arduino control signals and the water pump's power circuit.",n:5,img:["l298n.jpg"],ic:function(){return l298C(30,6,1)},more:["Arduino pins are too weak to run a pump.","The driver uses the external power for the pump.","It listens to the Arduino signals on IN1 and IN2.","The pump connects to OUT1 and OUT2."]},
{id:"pump",name:"DC Water Pump",role:"It moves water from the water container to the plant.",n:6,img:["pump.jpg"],fb:true,ic:function(){return pumpC(20,6,1.1)},more:["A small motor pushes water through the tube.","It turns ON when the soil is dry.","It turns OFF when the soil is moist enough.","It gets its power from the external power supply."]},
{id:"jumpers",name:"Jumper Wires",role:"They connect the electronic components together.",img:["jumpers_mm.jpg","jumpers_ff.jpg"],cap:"Male-to-male (left) and female-to-female (right). Male-to-female wires look like one of each end.",ic:null,more:["Male ends have a metal pin.","Female ends have a small socket.","Different colors help us keep track of each wire.","No soldering needed."]},
{id:"breadboard",name:"Breadboard",role:"It helps us organize electrical connections.",img:["breadboard.jpg"],ic:null,more:["It is a board full of little holes.","Parts and wires plug in, no soldering.","Holes in the same row are connected inside.","Easy to change if we make a mistake."]},
{id:"power",name:"External Power Supply",role:"It provides the required power for the pump and its driver.",img:["adapter.jpg","battery.jpg"],cap:"A DC power adapter or a battery. Use the one that matches your pump and driver ratings.",ic:null,more:["The pump needs more power than the Arduino pin can give.","Check the voltage your pump and driver need.","Its ground (-) is joined to the common GND."]},
{id:"tubing",name:"Water Tubing & Plant Prototype",role:"It carries water from the pump to the plant.",img:["tubing.jpg"],fb:true,ic:null,more:["A soft tube connects the pump to the plant container.","Water leaves the end of the tube next to the plant.","Keep the tube from bending sharply."]}
];
var FB={
 pump:'<svg class="fb" viewBox="0 0 240 170"><rect x="30" y="40" width="130" height="86" rx="22" fill="#2f6fd6" stroke="#0b1e3f" stroke-width="5"/><rect x="160" y="62" width="40" height="40" rx="8" fill="#cfd8dc" stroke="#0b1e3f" stroke-width="4"/><rect x="70" y="18" width="26" height="26" rx="5" fill="#4cc9f0" stroke="#0b1e3f" stroke-width="4"/><circle cx="95" cy="83" r="26" fill="#fff" stroke="#0b1e3f" stroke-width="4"/><path d="M95 62v42M74 83h42" stroke="#0b1e3f" stroke-width="6"/><path d="M30 100c-18 4-18 30-4 40" stroke="#e63946" stroke-width="5" fill="none"/><path d="M30 112c-12 4-12 22 0 28" stroke="#222" stroke-width="5" fill="none"/></svg>',
 tubing:'<svg class="fb" viewBox="0 0 300 190"><rect x="20" y="150" width="90" height="34" rx="8" fill="#cfefff" stroke="#0b1e3f" stroke-width="4"/><rect x="24" y="162" width="82" height="20" fill="#4cc9f0" opacity=".7"/><path d="M70 150V60H215V110" stroke="#0b1e3f" stroke-width="16" fill="none" stroke-linejoin="round"/><path d="M70 150V60H215V110" stroke="#dff6ff" stroke-width="9" fill="none" stroke-linejoin="round"/><path d="M200 112h30l-6 62h-18z" fill="#c4753a" stroke="#0b1e3f" stroke-width="4"/>'+'<rect x="196" y="108" width="38" height="12" rx="4" fill="#d98b4b" stroke="#0b1e3f" stroke-width="4"/><path d="M215 108V70" stroke="#2f9e44" stroke-width="7"/><ellipse cx="195" cy="78" rx="20" ry="9" transform="rotate(-30 195 78)" fill="#5fd85a" stroke="#2f9e44" stroke-width="3"/><ellipse cx="236" cy="72" rx="20" ry="9" transform="rotate(30 236 72)" fill="#7be04a" stroke="#2f9e44" stroke-width="3"/><circle cx="215" cy="124" r="4" fill="#4cc9f0" class="drip"/></svg>'
};
var tubeIc='<svg viewBox="0 0 120 70"><path d="M10 60V20H80V50" stroke="#0b1e3f" stroke-width="9" fill="none"/><path d="M10 60V20H80V50" stroke="#9fe0ff" stroke-width="5" fill="none"/><path d="M70 50h22l-4 18h-14z" fill="#c4753a" stroke="#0b1e3f" stroke-width="3"/><path d="M81 50V30" stroke="#2f9e44" stroke-width="5"/></svg>';

/* ---------- Slides ---------- */
var SLIDES=[];
function sc(n,extra){return '<div class="script'+(extra||"")+'" data-n="'+n+'">'+avatar(n)+'<div><h4>'+nm(n)+' - '+ROLES[n]+'</h4><p>'+TEXT[n]+'</p></div></div>'}

SLIDES.push({who:null,tip:"Welcome!",html:function(){
 return '<div class="big">SMART IRRIGATION SYSTEM</div><div class="sub">A Smart Way to Care for Plants!</div>'+
 '<svg id="scene0" viewBox="0 0 1000 380">'+
  '<ellipse cx="500" cy="345" rx="480" ry="22" fill="#000" opacity=".2"/>'+
  '<rect x="60" y="300" width="170" height="50" rx="12" fill="#d2a15c" stroke="#5a3a18" stroke-width="4"/>'+plant("thirsty",130,300,1.5)+
  '<text x="145" y="372" text-anchor="middle" font-size="16" font-weight="900" fill="#fff">I am thirsty!</text>'+
  robot(360,330,1.5,true)+
  '<g class="float2"><rect x="540" y="210" width="230" height="140" rx="14" fill="#c4915a" stroke="#5a3a18" stroke-width="5"/><rect x="556" y="226" width="90" height="70" rx="8" fill="#6b4423"/>'+plant("healthy",600,296,.7)+'<rect x="660" y="236" width="94" height="60" rx="8" fill="#e63946" stroke="#0b1e3f" stroke-width="3"/><rect x="560" y="310" width="80" height="30" rx="8" fill="#4cc9f0" stroke="#0b1e3f" stroke-width="3"/><path d="M620 310V270" stroke="#fff" stroke-width="5"/><text x="655" y="204" text-anchor="middle" font-size="16" font-weight="900" fill="#fff">Mini Garden Prototype</text></g>'+
  arduinoC(800,120,150)+sensorC(850,260,.9)+
  '<g class="drip"><circle cx="360" cy="40" r="6" fill="#4cc9f0"/></g><g class="drip" style="animation-delay:.7s"><circle cx="500" cy="30" r="5" fill="#4cc9f0"/></g><g class="drip" style="animation-delay:1.3s"><circle cx="640" cy="20" r="6" fill="#4cc9f0"/></g>'+
  '<path d="M720 230q10 -20 30 -22" stroke="#7be04a" stroke-width="6" fill="none" class="spark"/>'+
 '</svg>'+
 '<div class="msg">"Welcome to our Smart Irrigation Project! Let\'s discover how technology can help plants get the water they need."</div>'+
 '<button class="go" id="goStart">START OUR PRESENTATION</button>';
},scripts:function(){return []},ppDefault:{w:"Robot guide - Welcome",t:"Welcome to our Smart Irrigation Project! Let's discover how technology can help plants get the water they need."}});

SLIDES.push({who:1,tip:"What is our project?",html:function(){
 var dryS='<svg viewBox="0 0 220 190"><rect x="10" y="130" width="200" height="56" rx="12" fill="#d2a15c" stroke="#5a3a18" stroke-width="4"/><path d="M40 146l20 14M110 140l-12 20M170 148l-14 18" stroke="#8a6128" stroke-width="3" fill="none"/>'+plant("thirsty",100,130,.85)+'</svg>';
 var wetS='<svg viewBox="0 0 220 190"><rect x="10" y="130" width="200" height="56" rx="12" fill="#6b4423" stroke="#3b2410" stroke-width="4"/><circle cx="50" cy="152" r="4" fill="#3b2410"/><circle cx="120" cy="164" r="5" fill="#3b2410"/><circle cx="175" cy="150" r="4" fill="#3b2410"/>'+plant("healthy",110,130,.85)+drop(40,60,.8)+drop(180,40,.7)+'</svg>';
 return '<h1 class="title"><small>SECTION ONE</small>WHAT IS OUR PROJECT?</h1>'+
 '<div class="card" style="font-size:1.2em;font-weight:800">Our project is an automatic irrigation system. It checks the soil moisture and waters the plant when the soil is dry.</div>'+
 '<div class="compare"><div class="card"><h3 style="color:#c25b00">DRY SOIL</h3>'+dryS+'<b>Thirsty plant</b></div>'+
 '<div class="mid"><svg viewBox="0 0 120 120" width="100%" style="max-height:16vh">'+robot(60,100,.7,true)+'</svg>SMART IRRIGATION SYSTEM<div class="arrow">➜</div></div>'+
 '<div class="card"><h3 style="color:#1a9a4f">MOIST SOIL</h3>'+wetS+'<b>Healthy plant</b></div></div>'+
 '<div class="ps"><div class="card p"><b>PROBLEM</b>Plants may not get the right amount of water.</div><div class="card s"><b>OUR SOLUTION</b>A smart system that checks soil moisture and controls watering automatically.</div></div>'+
 '<div class="say"><div>'+avatar(1)+'</div><div class="bubble"><span class="who">'+nm(1)+' - '+ROLES[1]+'</span>'+TEXT[1]+'</div></div>';
},scripts:function(){return [1]}});

SLIDES.push({who:2,tip:"Why it matters",html:function(){
 var ic1='<svg viewBox="0 0 120 120">'+drop(60,66,3.2,"#4cc9f0")+'<path d="M40 100l40-60" stroke="#ff5d6c" stroke-width="0" /></svg>';
 var ic2='<svg viewBox="0 0 120 120">'+plant("healthy",60,108,.75)+'</svg>';
 var ic3='<svg viewBox="0 0 120 120">'+arduinoC(14,34,92)+'</svg>';
 return '<h1 class="title"><small>SECTION TWO</small>WHY DOES IT MATTER?</h1>'+
 '<div class="three">'+
 '<div class="big3" style="background:linear-gradient(160deg,#a8e6ff,#4cc9f0);animation-delay:.1s">'+ic1+'<h2>SAVE WATER</h2><p>Water is used only when the soil needs it.</p></div>'+
 '<div class="big3" style="background:linear-gradient(160deg,#c9ffb0,#5fd85a);animation-delay:.3s">'+ic2+'<h2>HEALTHY PLANTS</h2><p>The system helps provide water when needed.</p></div>'+
 '<div class="big3" style="background:linear-gradient(160deg,#fff2a6,#ffd93d);animation-delay:.5s">'+ic3+'<h2>SMART TECHNOLOGY</h2><p>We use sensors and Arduino to solve a real-life problem.</p></div></div>'+
 '<div class="scripts">'+sc(2)+'</div>';
},scripts:function(){return [2]}});

var compSel=0;
SLIDES.push({who:"comp",tip:"Meet the components",html:function(){
 var th=COMPS.map(function(c,i){
   var im=c.img&&!c.fb?'<img src="assets/'+c.img[0]+'" alt="'+c.name+'">':(c.id==="tubing"?'<div class="ic">'+tubeIc+'</div>':'<div class="ic"><svg viewBox="0 0 160 110" style="width:100%;height:100%">'+(c.ic?c.ic():"")+'</svg></div>');
   return '<button class="thumb" data-i="'+i+'">'+im+(i+1)+'. '+c.name+'</button>';}).join("");
 var cards=[3,4,5,6].map(function(n){return sc(n)}).join("");
 return '<h1 class="title"><small>SECTION THREE</small>MEET THE COMPONENTS!</h1>'+
 '<div class="split"><div class="l"><div class="cimg" id="cimg"></div><div class="gal" style="margin-top:10px">'+th+'</div></div>'+
 '<div class="r"><h2 id="cname" class="cname"></h2><div class="role" id="crole"></div><span><button class="learn" id="clearn">Learn More ➜</button></span><ul class="more" id="cmore"></ul>'+
 '<div class="scripts" id="cscripts">'+cards+'</div><div class="credit">Real component photos: Wikimedia Commons (see assets/CREDITS.txt)</div></div></div>';
},init:function(root){
 $$(".thumb",root).forEach(function(b){b.onclick=function(){selComp(+b.dataset.i,root)}});
 $$("#cscripts .script",root).forEach(function(c){c.style.cursor="pointer";c.onclick=function(){var n=+c.dataset.n;var i=COMPS.findIndex(function(x){return x.n===n});selComp(i,root)}});
 $("#clearn",root).onclick=function(){var m=$("#cmore",root);m.classList.toggle("open");this.textContent=m.classList.contains("open")?"Show Less ▲":"Learn More ➜"};
 selComp(compSel,root);
},scripts:function(){var c=COMPS[compSel];return c.n?[c.n]:[]},ppDefault:function(){var c=COMPS[compSel];return{w:c.name+" - component role",t:c.role}}});

function selComp(i,root){
 compSel=i;var c=COMPS[i];
 $$(".thumb",root).forEach(function(b,k){b.classList.toggle("sel",k===i)});
 $$("#cscripts .script",root).forEach(function(s){var a=c.n&&+s.dataset.n===c.n;s.classList.toggle("act",!!a);s.classList.toggle("dim",!a)});
 var box=$("#cimg",root),html="";
 var tag='<span class="tag'+(c.fb?" draw":"")+'">'+(c.fb?"DRAWING (add your photo: assets/"+c.img[0]+")":"REAL PHOTO")+'</span>';
 if(c.img.length>1){html='<div class="pair">'+c.img.map(function(f){return '<img src="assets/'+f+'" alt="'+c.name+'">'}).join("")+'</div>'}
 else if(c.fb){html=FB[c.id]+'<img src="assets/'+c.img[0]+'" alt="'+c.name+'" style="position:relative;background:#fff" onload="this.parentNode.querySelector(\'.tag\').className=\'tag\';this.parentNode.querySelector(\'.tag\').textContent=\'REAL PHOTO\'" onerror="this.remove()">'}
 else html='<img src="assets/'+c.img[0]+'" alt="'+c.name+'">';
 box.innerHTML=tag+html+(c.cap?'<span class="tag" style="top:auto;bottom:10px;left:10px;right:10px;font-size:.55em;text-align:center">'+c.cap+'</span>':"");
 $("#cname",root).textContent=(i+1)+". "+c.name;
 $("#crole",root).textContent='"'+c.role+'"';
 var m=$("#cmore",root);m.innerHTML=c.more.map(function(x){return "<li>"+x+"</li>"}).join("");m.classList.remove("open");$("#clearn",root).textContent="Learn More ➜";
 refreshWho();
}

/* How it works */
var HOW=[
 {h:"STEP 1 - DETECT",t:"The soil moisture sensor checks the soil.",o:{soil:"dry",moisture:22,probes:1,reading:1,lines:[{t:"Waiting..."}]}},
 {h:"STEP 2 - SEND DATA",t:"The sensor sends its reading to the Arduino UNO.",o:{soil:"dry",moisture:22,reading:1,signal:1,lines:[{t:"A0 = 22%",c:"#ffd93d"}]}},
 {h:"STEP 3 - MAKE A DECISION",t:"The Arduino checks the moisture level against the programmed limit.",o:{soil:"dry",moisture:22,reading:1,think:1,lines:[{t:"22% < 30% ?",c:"#ffd93d"},{t:"YES!",c:"#ff8fa3"}]}},
 {h:"STEP 4 - WATER THE PLANT",t:"If soil moisture is below 30%, the pump turns ON.",o:{soil:"dry",moisture:22,reading:1,wire:1,pump:1,lines:[{t:"22% < 30%"},{t:"PUMP: ON",c:"#7dffb3"}]}},
 {h:"STEP 5 - STOP",t:"When moisture reaches 30% or more, the pump turns OFF.",o:{soil:"moist",moisture:34,reading:1,lines:[{t:"34% >= 30%",c:"#ffd93d"},{t:"PUMP: OFF",c:"#ff8fa3"}],plant:"healthy"}}
];
var howI=0,howTimer=null;
SLIDES.push({who:7,tip:"How it works",html:function(){
 return '<h1 class="title"><small>SECTION FOUR</small>HOW DOES OUR SYSTEM WORK?</h1>'+
 '<div class="split"><div class="l"><div class="scenebox" id="howscene"></div><div class="stepcap" style="margin-top:10px"><span id="howcap"></span></div></div>'+
 '<div class="r"><div class="steps">'+HOW.map(function(s,i){return '<button class="st" data-i="'+i+'"><b>'+s.h+'</b></button>'}).join("")+'</div>'+
 '<span class="ctrl"><button class="sbtn" id="howplay">▶ Play Steps</button><button class="sbtn" id="howprev">◀</button><button class="sbtn" id="hownext">▶</button></span>'+
 '<div class="scripts">'+sc(7)+'</div></div></div>';
},init:function(root){
 $$(".st",root).forEach(function(b){b.onclick=function(){stopHow();howSet(+b.dataset.i,root)}});
 $("#howplay",root).onclick=function(){if(howTimer){stopHow();return}howSet(0,root);this.textContent="⏸ Stop";howTimer=setInterval(function(){if(howI>=HOW.length-1){stopHow();return}howSet(howI+1,root)},3600)};
 $("#howprev",root).onclick=function(){stopHow();howSet(Math.max(0,howI-1),root)};
 $("#hownext",root).onclick=function(){stopHow();howSet(Math.min(HOW.length-1,howI+1),root)};
 howSet(0,root);
},leave:function(){stopHow()},scripts:function(){return [7]}});
function stopHow(){if(howTimer){clearInterval(howTimer);howTimer=null}var b=$("#howplay");if(b)b.textContent="▶ Play Steps"}
function howSet(i,root){howI=i;var s=HOW[i];
 $("#howscene",root).innerHTML=scene(s.o);
 $("#howcap",root).innerHTML="<em>"+s.h+":</em> "+s.t;
 $$(".st",root).forEach(function(b,k){b.classList.toggle("on",k===i);b.classList.toggle("done",k<i)});
}

/* Wiring */
SLIDES.push({who:8,tip:"Wiring",html:function(){
 var W='<svg viewBox="0 0 1000 520" xmlns="http://www.w3.org/2000/svg"><defs><marker id="ah" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" refX="12" refY="7" orient="auto"><path d="M0 0L14 7L0 14z" fill="context-stroke"/></marker></defs>';
 function box(x,y,w,h,f,t,tx){var ls=t.split("|"),o='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="16" fill="'+f+'" stroke="#fff" stroke-width="4"/>';ls.forEach(function(l,i){o+='<text x="'+(x+w/2)+'" y="'+(y+24+i*20)+'" text-anchor="middle" font-size="'+(ls.length>1?16:19)+'" font-weight="900" fill="'+(tx||"#fff")+'">'+l+'</text>'});return o}
 function pin(x,y,t,side,col){return '<circle cx="'+x+'" cy="'+y+'" r="7" fill="'+(col||"#fff")+'" stroke="#0b1e3f" stroke-width="2"/><text x="'+(side==="l"?x+14:x-14)+'" y="'+(y+6)+'" text-anchor="'+(side==="l"?"start":"end")+'" font-size="17" font-weight="900" fill="#fff">'+t+'</text>'}
 function wire(d,col,w){return '<path d="'+d+'" stroke="'+col+'" stroke-width="'+(w||6)+'" fill="none" class="wire" marker-end="url(#ah)" stroke-linejoin="round"/>'}
 /* parts */
 W+=box(30,60,190,170,"#1b9e5a","SOIL MOISTURE|SENSOR")+box(380,30,230,310,"#1a78c2","ARDUINO UNO")+box(700,30,150,300,"#d62839","L298N DRIVER")+box(890,90,100,100,"#2f6fd6","WATER|PUMP");
 W+=box(660,420,230,80,"#6a4c93","POWER SUPPLY");
 /* sensor pins */
 W+=pin(220,110,"VCC","r")+pin(220,150,"GND","r")+pin(220,190,"SIG","r");
 /* arduino left pins */
 W+=pin(380,110,"5V","l")+pin(380,150,"GND","l")+pin(380,190,"A0","l");
 /* arduino right pins */
 W+=pin(610,110,"D2","r")+pin(610,150,"D3","r")+pin(610,290,"GND","r","#ffd93d");
 /* l298n pins */
 W+=pin(700,110,"IN1","l")+pin(700,150,"IN2","l")+pin(700,290,"GND","l","#ffd93d")+pin(850,110,"OUT1","r")+pin(850,150,"OUT2","r");
 W+=pin(740,330,"+","l","#ff9f1c")+pin(800,330,"GND","l","#ffd93d");
 W+='<text x="1000" y="60" text-anchor="end" font-size="1" fill="none"> </text>';
 /* signal wires */
 W+=wire("M220 110H380","#ff5d6c")+wire("M220 150H380","#222")+wire("M220 190H380","#ffd93d");
 W+=wire("M610 110H700","#4cc9f0")+wire("M610 150H700","#b388ff");
 W+=wire("M850 110H890","#ff9f1c",6)+wire("M850 150H890","#ff9f1c",6);
 /* labels */
 W+='<text x="300" y="100" text-anchor="middle" font-size="14" font-weight="800" fill="#bfeaff">5V power</text><text x="300" y="214" text-anchor="middle" font-size="14" font-weight="800" fill="#bfeaff">signal</text>';
 /* common ground */
 W+='<path d="M610 290H700" stroke="#ffd93d" stroke-width="6" fill="none" class="wire" stroke-dasharray="4 8"/>';
 W+='<path d="M800 330V372H600H700" stroke="none" fill="none"/>';
 /* power supply to driver: motor power (+) and GND */
 W+=wire("M740 420V337","#ff9f1c",7)+'<path d="M800 420V337" stroke="#ffd93d" stroke-width="6" fill="none" class="wire" stroke-dasharray="4 8"/>';
 W+='<text x="735" y="408" text-anchor="end" font-size="15" font-weight="900" fill="#ffb347">+</text><text x="812" y="408" font-size="15" font-weight="900" fill="#ffd93d">-</text>';
 W+='<text x="655" y="312" text-anchor="middle" font-size="14" font-weight="900" fill="#ffd93d">COMMON</text><text x="655" y="328" text-anchor="middle" font-size="14" font-weight="900" fill="#ffd93d">GND</text>';
 W+='<rect x="30" y="300" width="330" height="190" rx="16" fill="rgba(255,255,255,.08)" stroke="rgba(255,255,255,.3)" stroke-width="2" stroke-dasharray="6 6"/>'+
 '<text x="46" y="330" font-size="17" font-weight="900" fill="#ffd93d">KEY</text>'+
 '<path d="M46 350h50" stroke="#ff5d6c" stroke-width="6"/><text x="106" y="356" font-size="15" font-weight="800" fill="#fff">sensor wires</text>'+
 '<path d="M46 380h50" stroke="#4cc9f0" stroke-width="6"/><text x="106" y="386" font-size="15" font-weight="800" fill="#fff">Arduino signals</text>'+
 '<path d="M46 410h50" stroke="#ff9f1c" stroke-width="6"/><text x="106" y="416" font-size="15" font-weight="800" fill="#fff">pump power circuit</text>'+
 '<path d="M46 440h50" stroke="#ffd93d" stroke-width="6" stroke-dasharray="4 8"/><text x="106" y="446" font-size="15" font-weight="800" fill="#fff">common GND</text>'+
 '<text x="46" y="475" font-size="14" font-weight="800" fill="#ff8fa3">Arduino 5V does NOT power the pump.</text>';
 W+='<text x="425" y="428" text-anchor="middle" font-size="14" font-weight="700" fill="#fff"></text>';
 W+='<text x="775" y="470" text-anchor="middle" font-size="13" font-weight="700" fill="#e6d9ff"></text>';
 W+='<text x="775" y="510" text-anchor="middle" font-size="14" font-weight="800" fill="#e6d9ff">Match the pump and driver ratings</text>';
 W+='</svg>';
 return '<h1 class="title"><small>SECTION FIVE</small>HOW DID WE CONNECT OUR COMPONENTS?</h1>'+
 '<div class="split"><div class="l"><div class="scenebox" style="background:linear-gradient(160deg,#0f2a5a,#0b1e3f);border:3px solid var(--sky)">'+W+'</div></div>'+
 '<div class="r conn"><div class="card">SENSOR → ARDUINO<br>VCC → 5V<br>GND → GND<br>SIG → A0</div><div class="card">ARDUINO → L298N<br>D2 → IN1<br>D3 → IN2</div><div class="card">L298N → PUMP<br>OUT1 → pump wire<br>OUT2 → pump wire</div><div class="scripts">'+sc(8)+'</div></div></div>';
},scripts:function(){return [8]}});

/* Demo */
var demoT=[],demoKind=null;
SLIDES.push({who:9,tip:"Live demo",html:function(){
 return '<h1 class="title"><small>SECTION SIX</small>TIME FOR THE LIVE DEMO!</h1>'+
 '<span class="simbanner">⚠ SIMULATION ONLY - not the real hardware demonstration</span>'+
 '<div class="split"><div class="l"><div class="scenebox" id="demoscene"></div><div class="stepcap" style="margin-top:10px"><span id="dcap"></span></div></div>'+
 '<div class="r"><div class="demobtns"><button class="dbtn dry" id="bDry">DRY SOIL</button><button class="dbtn moist" id="bMoist">MOIST SOIL</button></div>'+
 '<div class="pill idle" id="pill">PUMP STATUS: WAITING</div><span class="hw">The real hardware demonstration is shown separately by the team.</span>'+
 '<div class="scripts">'+sc(9)+'</div></div></div>';
},init:function(root){
 $("#bDry",root).onclick=function(){runDemo("dry")};
 $("#bMoist",root).onclick=function(){runDemo("moist")};
 demoPaint(null,0);
},leave:function(){clearDemo()},scripts:function(){return [9]}});
function clearDemo(){demoT.forEach(clearTimeout);demoT=[]}
function demoPaint(kind,ph){
 var sceneBox=$("#demoscene"),pill=$("#pill"),cap=$("#dcap");if(!sceneBox)return;
 $("#bDry").classList.toggle("sel",kind==="dry");$("#bMoist").classList.toggle("sel",kind==="moist");
 if(!kind){sceneBox.innerHTML=scene({soil:"none",plant:"thirsty",lines:[{t:"Ready",c:"#9ad"}]});pill.className="pill idle";pill.textContent="PUMP STATUS: WAITING";cap.textContent="Pick a soil type to start the simulation.";return}
 var dry=kind==="dry",m=dry?18:45,ms=m+"%";
 var o={soil:kind,moisture:m,probes:ph===0,reading:ph>=0,signal:ph===1,think:ph===2,plant:dry?"thirsty":"healthy"};
 var cp=["1. The sensor detects the soil: moisture "+ms+".","2. The sensor sends the reading to the Arduino.","3. The Arduino decides: "+ms+(dry?" is below 30%.":" is 30% or above."),dry?"4. The pump turns ON. Water flows to the plant!":"4. The pump turns OFF. The water stops."];
 if(ph===0)o.lines=[{t:"Sensing..."}];
 if(ph===1)o.lines=[{t:"A0 = "+ms,c:"#ffd93d"}];
 if(ph===2)o.lines=[{t:ms+(dry?" < 30% ?":" >= 30% ?"),c:"#ffd93d"},{t:"Thinking...",c:"#9ad"}];
 if(ph>=3){o.lines=[{t:ms+(dry?" < 30%":" >= 30%")},{t:dry?"PUMP: ON":"PUMP: OFF",c:dry?"#7dffb3":"#ff8fa3"}];o.pump=dry;o.wire=dry}
 sceneBox.innerHTML=scene(o);cap.textContent=cp[Math.min(ph,3)];
 if(ph>=3){pill.className="pill "+(dry?"on":"off");pill.textContent="PUMP STATUS: "+(dry?"ON":"OFF")}
 else{pill.className="pill idle";pill.textContent="PUMP STATUS: CHECKING..."}
}
function runDemo(kind){
 clearDemo();demoKind=kind;
 demoPaint(kind,0);
 demoT.push(setTimeout(function(){demoPaint(kind,1)},1500));
 demoT.push(setTimeout(function(){demoPaint(kind,2)},3000));
 demoT.push(setTimeout(function(){demoPaint(kind,3)},4500));
}
function autoDemo(){runDemo("dry");demoT.push(setTimeout(function(){runDemo("moist")},9500))}

/* Prototype */
var HS=["Plant area","Soil sensor location","Electronics components area","Water container","Water pump","Water tube"];
SLIDES.push({who:10,tip:"Our prototype",html:function(){
 var S='<svg viewBox="0 0 800 460" xmlns="http://www.w3.org/2000/svg">'+
 '<rect x="20" y="360" width="760" height="80" rx="16" fill="#c4915a" stroke="#5a3a18" stroke-width="5"/><rect x="20" y="360" width="760" height="18" rx="9" fill="#d9a86e"/>'+
 '<text x="400" y="415" text-anchor="middle" font-size="17" font-weight="900" fill="#5a3a18">SMART GARDEN PROTOTYPE (illustration)</text>';
 function hs(i,body,cx,cy,rect){return '<g class="hs" data-i="'+i+'">'+body+'<rect class="hl" x="'+rect[0]+'" y="'+rect[1]+'" width="'+rect[2]+'" height="'+rect[3]+'" rx="14"/><circle cx="'+cx+'" cy="'+cy+'" r="18" fill="#ffd93d" stroke="#0b1e3f" stroke-width="3"/><text x="'+cx+'" y="'+(cy+7)+'" text-anchor="middle" font-size="20" font-weight="900" fill="#0b1e3f">'+i+'</text></g>'}
 S+=hs(1,'<path d="M60 250h150l-14 108h-122z" fill="#c4753a" stroke="#0b1e3f" stroke-width="4"/><rect x="52" y="240" width="166" height="22" rx="8" fill="#d98b4b" stroke="#0b1e3f" stroke-width="4"/><rect x="66" y="262" width="138" height="20" fill="#6b4423"/>'+plant("healthy",135,262,1),40,150,[40,110,196,256]);
 S+=hs(2,'<rect x="205" y="210" width="44" height="30" rx="6" fill="#1b9e5a" stroke="#0b1e3f" stroke-width="3"/><rect x="214" y="240" width="9" height="46" rx="2" fill="#d9a441" stroke="#0b1e3f" stroke-width="2"/><rect x="231" y="240" width="9" height="46" rx="2" fill="#d9a441" stroke="#0b1e3f" stroke-width="2"/>',262,200,[195,200,66,92]);
 S+=hs(3,'<rect x="290" y="190" width="250" height="170" rx="16" fill="#e6eef6" stroke="#0b1e3f" stroke-width="4"/>'+arduinoC(306,216,150)+l298C(470,230,.65)+'<text x="415" y="350" text-anchor="middle" font-size="14" font-weight="900" fill="#0b1e3f">Arduino + driver + wiring</text>',316,190,[286,186,258,176]);
 S+=hs(4,'<rect x="590" y="240" width="170" height="120" rx="14" fill="#cfefff" stroke="#0b1e3f" stroke-width="4"/><rect x="594" y="290" width="162" height="66" rx="10" fill="#4cc9f0" opacity=".75"/>',775,230,[586,236,178,128]);
 S+=hs(5,pumpC(630,268,.8),700,262,[624,278,100,60]);
 var tp="M720 270V110H100V235";
 S+='<g class="hs" data-i="6"><path d="'+tp+'" stroke="#0b1e3f" stroke-width="13" fill="none" stroke-linejoin="round"/><path d="'+tp+'" stroke="#dff6ff" stroke-width="8" fill="none" stroke-linejoin="round"/><path d="'+tp+'" stroke="#2aa9e0" stroke-width="8" fill="none" stroke-linejoin="round" class="flow"/><rect class="hl" x="90" y="98" width="640" height="26" rx="12"/><circle cx="420" cy="110" r="18" fill="#ffd93d" stroke="#0b1e3f" stroke-width="3"/><text x="420" y="117" text-anchor="middle" font-size="20" font-weight="900" fill="#0b1e3f">6</text></g>';
 S+='<path d="M549 290H590V318H630" stroke="#ff9f1c" stroke-width="5" fill="none"/>';
 S+='</svg>';
 var lg=HS.map(function(h,i){return '<button class="lg" data-i="'+(i+1)+'"><i>'+(i+1)+'</i>'+h+'</button>'}).join("");
 return '<h1 class="title"><small>SECTION SEVEN</small>FROM IDEAS TO REALITY!</h1>'+
 '<div class="split"><div class="l"><div class="scenebox">'+S+'</div><div class="card" style="font-weight:800;margin-top:10px">We designed a model that represents our smart irrigation system. It combines electronics, programming, and creative design.</div></div>'+
 '<div class="r"><div class="legend">'+lg+'</div><div class="scripts">'+sc(10)+'</div></div></div>';
},init:function(root){
 function on(i){$$(".hs",root).forEach(function(g){g.classList.toggle("on",+g.dataset.i===i)});$$(".lg",root).forEach(function(b){b.classList.toggle("on",+b.dataset.i===i)})}
 $$(".lg",root).forEach(function(b){b.onclick=function(){on(+b.dataset.i)}});
 $$(".hs",root).forEach(function(g){g.onclick=function(){on(+g.dataset.i)}});on(1);
},scripts:function(){return [10]}});

/* Final */
SLIDES.push({who:"all",tip:"Thank you!",html:function(){
 var o={soil:"moist",moisture:34,reading:1,signal:0,wire:1,pump:1,plant:"healthy",lines:[{t:"Moisture OK",c:"#ffd93d"},{t:"WORKING!",c:"#7dffb3"}]};
 return '<div class="finalt"><span style="animation-delay:.1s">WE DESIGNED IT.</span><span style="animation-delay:.5s">WE BUILT IT.</span><span style="animation-delay:.9s">WE MADE IT WORK!</span></div>'+
 '<div class="thanks">THANK YOU FOR LISTENING!</div>'+
 '<div class="finalrow"><svg viewBox="0 0 120 160" class="rb" aria-hidden="true">'+robot(60,140,.95,true)+'</svg><div class="scenebox" id="scene8">'+scene(o)+'</div></div>'+
 '<button class="go" id="goWatch">WATCH OUR PROJECT WORK!</button>';
},scripts:function(){return []},ppDefault:{w:"Everyone",t:"We designed it. We built it. We made it work! Thank you for listening!"}});

/* ---------- Engine ---------- */
var cur=-1,deck=$("#deck"),dots=$("#dots");
SLIDES.forEach(function(s,i){
 var d=document.createElement("section");d.className="slide";d.id="s"+i;d.setAttribute("aria-label","Slide "+(i+1));deck.appendChild(d);
 var dot=document.createElement("i");dot.title="Slide "+(i+1)+": "+s.tip;dot.onclick=function(){go(i)};dots.appendChild(dot);
 s.el=d;s.built=false;
});
function build(i){var s=SLIDES[i];s.el.innerHTML=s.html();s.built=true;if(s.init)s.init(s.el);
 if(i===0){$("#goStart",s.el).onclick=function(){go(1)}}
 if(i===8){$("#goWatch",s.el).onclick=function(){go(6);setTimeout(autoDemo,700)}}
}
function pad(n){return (n<10?"0":"")+n}
function go(i){
 if(i<0||i>=SLIDES.length||i===cur)return;
 if(cur>=0){var o=SLIDES[cur];if(o.leave)o.leave()}
 var prev=cur;cur=i;
 SLIDES.forEach(function(s,k){s.el.classList.toggle("active",k===i);s.el.classList.toggle("past",k<i)});
 var s=SLIDES[i];build(i); /* rebuild so entrance animations replay */
 s.el.scrollTop=0;
 $("#count").textContent=pad(i+1)+" / "+pad(SLIDES.length);
 $("#prog").style.width=((i+1)/SLIDES.length*100)+"%";
 $$("#dots i").forEach(function(d,k){d.classList.toggle("on",k===i)});
 $("#prev").disabled=i===0;$("#next").disabled=i===SLIDES.length-1;
 refreshWho();
 try{history.replaceState(null,"","#"+(i+1))}catch(e){}
}
function whoNow(){
 var s=SLIDES[cur];
 if(s.who==="comp"){var c=COMPS[compSel];return c.n?c.n:"guide"}
 return s.who;
}
function refreshWho(){
 if(cur<0)return;
 var s=SLIDES[cur],w=whoNow(),pr=$("#presenter");
 if(w===null||w==="guide"){pr.innerHTML=robotAvatar()+'<div><span class="lab">Now presenting</span><b>Sprout the Robot Guide</b><small>'+(w==="guide"?"Explaining this component":"Welcome")+'</small></div>'}
 else if(w==="all"){pr.innerHTML=robotAvatar()+'<div><span class="lab">Now presenting</span><b>Whole Team</b><small>Thank you!</small></div>'}
 else{pr.innerHTML=avatar(w)+'<div><span class="lab">Now presenting</span><b>'+nm(w)+'</b><small>'+ROLES[w]+'</small></div>'}
 /* presenter panel */
 var list=s.scripts?s.scripts():[],ppw=$("#ppw"),ppt=$("#ppt");
 if(list.length){ppw.textContent=nm(list[0])+" - "+ROLES[list[0]];ppt.textContent=TEXT[list[0]]}
 else{var d=typeof s.ppDefault==="function"?s.ppDefault():s.ppDefault;ppw.textContent=d.w;ppt.textContent=d.t}
}
$("#presenter").onclick=function(){
 var w=whoNow();if(typeof w!=="number")return;
 var v=prompt("Type the name of "+nm(w)+" (leave empty to reset):",names[w]||"");
 if(v===null)return;v=v.trim().slice(0,24);if(v)names[w]=v;else delete names[w];
 try{localStorage.setItem("irrNames",JSON.stringify(names))}catch(e){}
 build(cur);refreshWho();
};
$("#prev").onclick=function(){go(cur-1)};
$("#next").onclick=function(){go(cur+1)};
function togglePres(){document.body.classList.toggle("presenter");$("#bPres").classList.toggle("on",document.body.classList.contains("presenter"));$("#bPres").textContent=document.body.classList.contains("presenter")?"Exit Presenter Mode":"Presenter Mode"}
function toggleScript(){document.body.classList.toggle("noscript");var h=document.body.classList.contains("noscript");$("#bScript").textContent=h?"Show Script":"Hide Script";$("#bScript").classList.toggle("on",h)}
function toggleFull(){
 var de=document.documentElement;
 if(!document.fullscreenElement&&!document.webkitFullscreenElement){(de.requestFullscreen||de.webkitRequestFullscreen||function(){}).call(de)}
 else{(document.exitFullscreen||document.webkitExitFullscreen).call(document)}
}
$("#bPres").onclick=togglePres;$("#bScript").onclick=toggleScript;$("#bFull").onclick=toggleFull;
document.addEventListener("keydown",function(e){
 if(e.target&&e.target.tagName==="INPUT")return;
 var k=e.key;
 if(k==="ArrowRight"||k==="PageDown"){e.preventDefault();go(cur+1)}
 else if(k==="ArrowLeft"||k==="PageUp"){e.preventDefault();go(cur-1)}
 else if(k==="Home"){go(0)}else if(k==="End"){go(SLIDES.length-1)}
 else if(k==="f"||k==="F"){toggleFull()}
 else if(k==="p"||k==="P"){togglePres()}
 else if(k==="s"||k==="S"){toggleScript()}
});
/* background drops */
(function(){var b=$("#bgfx");for(var i=0;i<14;i++){var d=document.createElement("div");d.className="bgdrop";d.style.left=(Math.random()*100)+"%";d.style.animationDuration=(7+Math.random()*9)+"s";d.style.animationDelay=(-Math.random()*12)+"s";d.style.transform="scale("+(.6+Math.random())+")";b.appendChild(d)}})();
var start=parseInt((location.hash||"").replace("#",""),10);
go(start>=1&&start<=SLIDES.length?start-1:0);
window.__go=go;
})();
