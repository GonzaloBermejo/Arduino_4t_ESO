
const files=["documentos/Examen_Arduino_4t_ESO.pdf", "documentos/Examen_Digi_Proj_3.pdf", "documentos/Examen_Digi_Proj_4.pdf", "documentos/Resolucio_1_2.pdf", "documentos/Resolucio_3.pdf", "documentos/Resolucio_4.pdf", "documentos/Preguntas_Arduino_Tercer_Proyecto.pdf"];
const [codes,imgs,pseudo]=[[[], ["void setup() {\n  pinMode(13, OUTPUT);\n}\n\nvoid loop() {\n  digitalWrite(13, HIGH);\n  delay(300);\n  digitalWrite(13, LOW);\n  delay(300);\n}"], ["void setup() {\n  pinMode(2, INPUT);\n  pinMode(3, OUTPUT);\n}\n\nvoid loop() {\n  if (digitalRead(2) == HIGH) {\n    digitalWrite(3, HIGH);\n  } else {\n    digitalWrite(3, LOW);\n  }\n}"], ["int LED = 3;\nint BRILLO;\nint POT = A0;\n\n\nvoid setup(){\n  pinMode (LED, OUTPUT);\n}\n\nvoid loop (){\n  BRILLO = analogRead(POT)/ 4;\n  analogWrite(LED, BRILLO); \n  \n}", "int LED = 3;\nint BRILLO;\n\nvoid setup() {\n  pinMode(LED, OUTPUT);\n}\n\nvoid loop() {\n  for (BRILLO = 0; BRILLO < 256; BRILLO++) {\n    analogWrite(LED, BRILLO);\n    delay(15);\n  }\n  for (BRILLO = 255; BRILLO >= 0; BRILLO--) {\n    analogWrite(LED, BRILLO);\n    delay(15);\n  }\n}"], ["// Declaramos las variables que vamos a utilizar\nint TRIG = 10;\nint ECO = 9;\nunsigned long DURACION;\nint DISTANCIA;\n\n\n// Aquí le decimos al Arduino qué componente hay conectado en cada pin\n\nvoid setup()\n{\n  pinMode(TRIG, OUTPUT);\n  pinMode(ECO, INPUT);\n\n  // Iniciamos la comunicación con el ordenador\n\n  Serial.begin(9600);\n}\n\n\n// Aquí escribimos las instrucciones que Arduino repetirá continuamente\n\nvoid loop()\n{\n  // Enviamos una señal ultrasónica desde el sensor\n  digitalWrite(TRIG, LOW);\n  delayMicroseconds(2);\n\n  digitalWrite(TRIG, HIGH);\n  delayMicroseconds(10);\n  digitalWrite(TRIG, LOW);\n\n  // Medimos el tiempo que tarda en regresar el eco\n  DURACION = pulseIn(ECO, HIGH);\n\n  // Calculamos la distancia a la que se encuentra el objeto\n  DISTANCIA = DURACION / 58.2;\n\n  // Mostramos la distancia medida en el monitor serie\n  Serial.print(\"Distancia: \");\n  Serial.print(DISTANCIA);\n  Serial.println(\" cm\");\n\n  // Esperamos un poco antes de realizar otra medición\n  delay(200);\n}", "// Declaramos las variables que vamos a utilizar\nint TRIG = 10;\nint ECO = 9;\nint LED = 3;\n\nunsigned long DURACION;\nint DISTANCIA;\n\n\n// Configuramos los pines y la comunicación con el ordenador\nvoid setup()\n{\n  pinMode(TRIG, OUTPUT);\n  pinMode(ECO, INPUT);\n  pinMode(LED, OUTPUT);\n\n  Serial.begin(9600);\n}\n\n\n// Aquí escribimos las instrucciones que Arduino repetirá continuamente\nvoid loop()\n{\n  // Enviamos una señal ultrasónica y medimos el tiempo que tarda en regresar\n  digitalWrite(TRIG, LOW);\n  delayMicroseconds(2);\n  digitalWrite(TRIG, HIGH);\n  delayMicroseconds(10);\n  digitalWrite(TRIG, LOW);\n\n  DURACION = pulseIn(ECO, HIGH, 30000);\n\n\n  // Calculamos la distancia y la mostramos en el monitor serie\n  if (DURACION > 0) {\n    DISTANCIA = DURACION / 58.2;\n\n    Serial.print(\"Distancia: \");\n    Serial.print(DISTANCIA);\n    Serial.println(\" cm\");\n\n\n    // Si el objeto está a menos de 100 cm, el LED parpadea cada vez más rápido cuanto más cerca está\n    if (DISTANCIA <= 100) {\n      digitalWrite(LED, HIGH);\n      delay(DISTANCIA * 5);\n      digitalWrite(LED, LOW);\n      delay(DISTANCIA * 5);\n    }\n    else {\n      digitalWrite(LED, LOW);\n    }\n  }\n  else {\n    // Si no recibimos ningún eco, mantenemos el LED apagado\n    digitalWrite(LED, LOW);\n    Serial.println(\"No se detecta ningun objeto\");\n  }\n\n  delay(50);\n}", "// Declaramos las variables que vamos a utilizar\nint TRIG = 10;\nint ECO = 9;\nint BUZZER = 8;\n\nunsigned long DURACION;\nint DISTANCIA;\n\n\n// Configuramos los pines y la comunicación con el ordenador\nvoid setup()\n{\n  pinMode(TRIG, OUTPUT);\n  pinMode(ECO, INPUT);\n\n  Serial.begin(9600);\n}\n\n\n// Aquí escribimos las instrucciones que Arduino repetirá continuamente\nvoid loop()\n{\n  // Enviamos una señal ultrasónica y medimos el tiempo que tarda en regresar\n  digitalWrite(TRIG, LOW);\n  delayMicroseconds(2);\n  digitalWrite(TRIG, HIGH);\n  delayMicroseconds(10);\n  digitalWrite(TRIG, LOW);\n\n  DURACION = pulseIn(ECO, HIGH, 30000);\n\n\n  // Calculamos la distancia y la mostramos en el monitor serie\n  if (DURACION > 0) {\n    DISTANCIA = DURACION / 58.2;\n\n    Serial.print(\"Distancia: \");\n    Serial.print(DISTANCIA);\n    Serial.println(\" cm\");\n\n\n    // Si el objeto está a menos de 100 cm, el buzzer emite pitidos cada vez más rápidos cuanto más cerca está\n    if (DISTANCIA <= 100) {\n      tone(BUZZER, 1000);\n      delay(DISTANCIA * 5);\n      noTone(BUZZER);\n      delay(DISTANCIA * 5);\n    }\n    else {\n      noTone(BUZZER);\n    }\n  }\n  else {\n    // Si no recibimos ningún eco, mantenemos el buzzer apagado\n    noTone(BUZZER);\n    Serial.println(\"No se detecta ningun objeto\");\n  }\n\n  delay(50);\n}", "// Declaramos las variables que vamos a utilizar\nint TRIG = 10;\nint ECO = 9;\nint LED = 3;\nint BUZZER = 8;\n\nunsigned long DURACION;\nint DISTANCIA;\n\n\n// Configuramos los pines y la comunicación con el ordenador\nvoid setup()\n{\n  pinMode(TRIG, OUTPUT);\n  pinMode(ECO, INPUT);\n  pinMode(LED, OUTPUT);\n\n  Serial.begin(9600);\n}\n\n\n// Aquí escribimos las instrucciones que Arduino repetirá continuamente\nvoid loop()\n{\n  // Enviamos una señal ultrasónica y medimos el tiempo que tarda en regresar\n  digitalWrite(TRIG, LOW);\n  delayMicroseconds(2);\n  digitalWrite(TRIG, HIGH);\n  delayMicroseconds(10);\n  digitalWrite(TRIG, LOW);\n\n  DURACION = pulseIn(ECO, HIGH, 30000);\n\n\n  // Calculamos la distancia y la mostramos en el monitor serie\n  if (DURACION > 0) {\n    DISTANCIA = DURACION / 58.2;\n\n    Serial.print(\"Distancia: \");\n    Serial.print(DISTANCIA);\n    Serial.println(\" cm\");\n\n\n    // Si el objeto está a menos de 100 cm, el LED parpadea y el buzzer emite pitidos cada vez más rápidos cuanto más cerca está\n    if (DISTANCIA <= 100) {\n      digitalWrite(LED, HIGH);\n      tone(BUZZER, 1000);\n\n      delay(DISTANCIA * 5);\n\n      digitalWrite(LED, LOW);\n      noTone(BUZZER);\n\n      delay(DISTANCIA * 5);\n    }\n    else {\n      digitalWrite(LED, LOW);\n      noTone(BUZZER);\n    }\n  }\n  else {\n    // Si no recibimos ningún eco, mantenemos el LED y el buzzer apagados\n    digitalWrite(LED, LOW);\n    noTone(BUZZER);\n\n    Serial.println(\"No se detecta ningun objeto\");\n  }\n\n  delay(50);\n}"], ["int ROJO = 8;\nint AMARILLO = 9;\nint VERDE = 10;\n\nint ROJO_PEATON = 11;\nint VERDE_PEATON = 12;\n\nvoid setup() {\n\n  pinMode(ROJO, OUTPUT);\n  pinMode(AMARILLO, OUTPUT);\n  pinMode(VERDE, OUTPUT);\n\n  pinMode(ROJO_PEATON, OUTPUT);\n  pinMode(VERDE_PEATON, OUTPUT);\n\n  digitalWrite(ROJO_PEATON, HIGH);\n\n}\n\nvoid loop() {\n\n  // FASE 1: Vehiculos en verde\n  digitalWrite(ROJO, LOW);\n  digitalWrite(VERDE, HIGH);\n  delay(10000);\n\n  // FASE 2: Vehiculos en amarillo\n  digitalWrite(VERDE, LOW);\n  digitalWrite(AMARILLO, HIGH);\n  delay(3000);\n\n  // FASE 3: Ambos semaforos en rojo\n  digitalWrite(AMARILLO, LOW);\n  digitalWrite(ROJO, HIGH);\n  delay(3000);\n\n  // FASE 4: Peatones en verde\n  digitalWrite(ROJO_PEATON, LOW);\n  digitalWrite(VERDE_PEATON, HIGH);\n  delay(10000);\n\n  // FASE 5: Verde intermitente para peatones\n  for (int i = 0; i < 10; i++) {\n\n    digitalWrite(VERDE_PEATON, LOW);\n    delay(250);\n\n    digitalWrite(VERDE_PEATON, HIGH);\n    delay(250);\n\n  }\n\n  // FASE 6: Ambos semaforos en rojo\n  digitalWrite(VERDE_PEATON, LOW);\n  digitalWrite(ROJO_PEATON, HIGH);\n  delay(3000);\n\n}"]], {"6-0": "imagenes/6-0.webp", "6-1": "imagenes/6-1.webp", "1-0": "imagenes/1-0.webp", "3-0": "imagenes/3-0.webp", "5-0": "imagenes/5-0.webp", "6-2": "imagenes/6-2.webp", "4-3": "imagenes/4-3.webp", "8-0": "imagenes/8-0.webp", "7-0": "imagenes/7-0.webp", "8-1": "imagenes/8-1.webp", "6-3": "imagenes/6-3.webp", "4-0": "imagenes/4-0.webp", "4-2": "imagenes/4-2.webp", "8-2": "imagenes/8-2.webp", "4-4": "imagenes/4-4.webp", "2-0": "imagenes/2-0.webp", "4-1": "imagenes/4-1.webp", "real0": "imagenes/real0.gif", "real1": "imagenes/real1.webp", "real2": "imagenes/real2.webp", "real3": "imagenes/real3.webp", "real4": "imagenes/real4.webp", "real5": "imagenes/real5.webp", "real6": "imagenes/real6.webp"}, ["INICIO DEL PROGRAMA\n\nDefinimos que el LED está conectado al pin 3.\nCreamos una variable llamada BRILLO.\n\nConfiguramos el pin 3 como SALIDA,\nporque Arduino enviará señales eléctricas al LED.\n\n\nBUCLE PRINCIPAL (se repite indefinidamente):\n\n\n    PRIMER BUCLE FOR: AUMENTAR EL BRILLO\n\n    Empezamos asignando el valor 0 a BRILLO.\n\n    Mientras BRILLO sea menor que 256,\n    repetimos las siguientes instrucciones:\n\n        1. Establecemos el brillo del LED\n           utilizando el valor de BRILLO.\n\n        2. Esperamos 15 milisegundos.\n\n        3. Aumentamos BRILLO en una unidad.\n\n        4. Volvemos a comprobar si BRILLO\n           sigue siendo menor que 256.\n\n    Cuando BRILLO llega a 256, la condición\n    deja de cumplirse y salimos de este bucle.\n\n\n    SEGUNDO BUCLE FOR: DISMINUIR EL BRILLO\n\n    Empezamos asignando el valor 255 a BRILLO.\n\n    Mientras BRILLO sea mayor o igual que 0,\n    repetimos las siguientes instrucciones:\n\n        1. Establecemos el brillo del LED\n           utilizando el valor de BRILLO.\n\n        2. Esperamos 15 milisegundos.\n\n        3. Disminuimos BRILLO en una unidad.\n\n        4. Volvemos a comprobar si BRILLO\n           sigue siendo mayor o igual que 0.\n\n    Cuando BRILLO llega a -1, la condición\n    deja de cumplirse y salimos de este bucle.\n\n\n    Como estamos dentro del bucle principal,\n    volvemos a empezar desde el primer FOR.\n\n    El LED volverá a aumentar progresivamente\n    su brillo y después volverá a disminuirlo.\n\n\nEL PROGRAMA SE REPITE INDEFINIDAMENTE.", "INICIO DEL PROGRAMA\n\nDefinimos que el LED está conectado al pin 3.\nCreamos una variable llamada BRILLO.\nDefinimos que el potenciómetro está conectado a la entrada analógica A0.\n\nConfiguramos el pin 3 como SALIDA,\nporque Arduino enviará señales eléctricas al LED.\n\n\nBUCLE PRINCIPAL (se repite indefinidamente):\n\n\n    PRIMER PASO: LEER EL POTENCIÓMETRO\n\n    Arduino lee el valor que recibe del potenciómetro a través de la entrada A0.\n\n    Este valor puede estar comprendido entre 0 y 1023.\n\n    El valor depende de la posición en la que se encuentre el potenciómetro.\n\n\n    SEGUNDO PASO: CALCULAR EL BRILLO\n\n    Dividimos entre 4 el valor obtenido del potenciómetro.\n\n    Guardamos el resultado en la variable BRILLO.\n\n    ¿Por qué dividimos entre 4?\n\n    Porque el potenciómetro proporciona valores entre 0 y 1023, mientras que la instrucción\n    que controla el brillo del LED utiliza valores entre 0 y 255.\n\n    Como BRILLO es una variable de tipo entero, se descarta la parte decimal del resultado.\n\n\n    TERCER PASO: ESTABLECER EL BRILLO DEL LED\n\n    Arduino utiliza el valor almacenado en BRILLO para controlar el LED.\n\n    Si BRILLO vale 0, el LED estará apagado.\n\n    Si BRILLO vale 255, el LED tendrá su brillo máximo.\n\n    Si BRILLO tiene un valor intermedio, el LED tendrá un brillo intermedio.\n\n\n    CUARTO PASO: VOLVER A EMPEZAR\n\n    Como estamos dentro del bucle principal, volvemos al primer paso.\n\n    Arduino vuelve a leer el potenciómetro, calcula el nuevo valor de BRILLO \n    y actualiza el brillo    del LED.\n\n    Si hemos girado el potenciómetro, el brillo del LED cambiará.\n\n\nEL PROGRAMA SE REPITE INDEFINIDAMENTE."]];
const $=id=>document.getElementById(id),app=$('app') ;
let lang=0,timer,i,v=0
try{lang=Number(localStorage.arduinoLang)||0}catch{}
const T=x=>x.split('|')[lang]??x.split('|')[0]
const lines=x=>x.trim().split('\n').map(T)
const fold=(q,a)=>`<details><summary>${q}</summary><p>${a}</p></details>`
const board=`<svg viewBox="0 0 360 245" aria-label="Il·lustració d’una placa Arduino Uno"><path fill="#009b99" stroke="#57c6b8" stroke-width="3" d="M37 9H302L321 28H344V213L325 235H37Z"/><g fill="#12363a">${[20,206].map(y=>'<rect x="101" y="'+y+'" width="216" height="17" rx="3"/>'+Array.from({length:18},(_,i)=>'<rect fill="#889b90" x="'+(106+i*12)+'" y="'+(y+5)+'" width="6" height="6"/>').join('')).join('')}<rect x="8" y="160" width="79" height="48" rx="6"/><rect x="140" y="145" width="164" height="39" rx="4" stroke="#adc4b7" stroke-width="5" stroke-dasharray="6 5"/><rect x="0" y="48" width="87" height="66" rx="5" fill="#cedcd9"/><rect y="53" width="14" height="56" fill="#87999a"/><circle cx="67" cy="27" r="11" fill="#ff795d"/><circle cx="106" cy="169" r="13" fill="#bedbd6"/><circle cx="106" cy="198" r="13" fill="#bedbd6"/></g><g fill="white" font-family="monospace" font-weight="bold"><text x="129" y="116" font-size="94">∞</text><text x="234" y="101" font-size="34">UNO</text><text x="188" y="53" font-size="11">DIGITAL</text><text x="229" y="201" font-size="10">ANALOG IN</text></g><path stroke="#e3fb89" stroke-width="9" d="M109 76h14m-14 17h14m173 27h14"/></svg>`
const art=['','<path d="M33 51V74M48 51V69M20 20l-7-6M40 11V2M60 20l7-6"/><path fill="#ff7456" d="M20 54v-5h4V34a16 16 0 0132 0v15h4v5Z"/>','<path d="M16 45v24m48-24v24"/><rect x="10" y="30" width="60" height="30" rx="5" fill="#527577"/><rect x="24" y="13" width="32" height="22" rx="6" fill="#ffba52"/>','<path d="M26 50v24M40 50v24M54 50v24"/><circle cx="40" cy="34" r="28" fill="#77c4fa"/><circle cx="40" cy="34" r="17" fill="#fff"/><path d="M40 34l11-12"/>','<path d="M25 51v19m10-19v19m10-19v19m10-19v19"/><rect x="2" y="15" width="76" height="42" rx="5" fill="#5ac6b9"/><circle cx="22" cy="36" r="15"/><circle cx="58" cy="36" r="15"/><path stroke-width="14" d="M22 36h.1M58 36h.1"/>','<rect x="21" y="3" width="38" height="74" rx="9" fill="#24424a"/>'+['#ff7359','#ffcd57','#65e8a9'].map((c,i)=>`<circle cx="40" cy="${18+i*22}" r="10" fill="${c}"/>`).join(''),'','','<rect x="14" y="11" width="52" height="63" rx="6" fill="#e1ed95"/><path d="M25 39l10 10 20-21M26 61h28"/>']
function lab(){if(i===4){clearInterval(timer);parkingLab();return}if(i===3){clearInterval(timer);lightLab();return}
clearInterval(timer)
const options=i==3?[T("Potenciòmetre|Potenciómetro|Potentiometer"),T("Bucle for|Bucle for|For loop")]:i==4?[T("Només sensor|Solo sensor|Sensor only"),T("Sensor + LED|Sensor + LED|Sensor + LED"),T("Sensor + piezo|Sensor + piezo|Sensor + piezo"),T("LED i piezo|LED y piezo|LED and piezo")]:null
$('code').textContent=codes[i][v];$('copy').textContent=T("Copia el codi|Copiar código|Copy code");$('version').textContent=options?options[v]:''
if(i==3)$('ps').textContent=pseudo[v]
const slider=(label,min,max,val)=>`<label>${label}<input type="range" id="r" min="${min}" max="${max}" value="${val}"></label>`
$('lab').innerHTML=(options?`<label>${T("Versió del codi|Versión del código|Code version")} <select id="mode">${options.map((a,b)=>`<option ${v==b?'selected':''}>${a}</option>`).join('')}</select></label><p></p>`:'')+['',slider(T("Temps de cada pausa (ms)|Tiempo de cada pausa (ms)|Each delay (ms)"),100,1500,300),`<button id="push">${T('Prem el polsador|Pulsa el botón|Press the button')}</button>`,v?slider(T("Pausa per pas (ms)|Pausa por paso (ms)|Delay per step (ms)"),5,60,15):slider(T("Lectura del potenciòmetre|Lectura del potenciómetro|Potentiometer reading"),0,1023,512),slider(T("Distància a l’objecte (cm)|Distancia al objeto (cm)|Distance to object (cm)"),2,400,70)+`<label><input id="echo" type="checkbox"> ${T('Sense eco|Sin eco|No echo')}</label>`,slider(T("Instant del cicle (s)|Instante del ciclo (s)|Time in cycle (s)"),0,33.75,0)][i]+`<p></p><div id="lights"></div><div class="screen" id="out"></div><div class="row"><button id="run"> ${T('Pausa|Pausa|Pause')}</button><button id="reset">${T("Reinicia|Reiniciar|Reset")}</button></div><p style="margin-top:16px">`+['',T("Canvia la pausa i observa el ritme. Per reproduir-lo a la placa, modifica els dos delay del codi.|Cambia la pausa y observa el ritmo. Para reproducirlo en la placa, modifica los dos delay del código.|Change the delay and watch the rhythm. Edit both delays in the code to reproduce it on the board."),T("Un clic manté el botó premut. Un altre el deixa anar.|Un clic mantiene pulsado el botón. Otro lo suelta.|Click once to hold the button down. Click again to release it."),v?T("Canvia el temps de cada pas i compara la durada del cicle. El codi original utilitza 15 ms.|Cambia el tiempo de cada paso y compara la duración del ciclo. El código original usa 15 ms.|Change the delay per step and compare cycle times. The original code uses 15 ms."):T("Prova 511, 512 i 515. Quan canvia la sortida?|Prueba 511, 512 y 515. ¿Cuándo cambia la salida?|Try 511, 512 and 515. When does the output change?"),T("Compara 100 i 101 cm. El piezo es representa visualment. El ritme és aproximat.|Compara 100 y 101 cm. El piezo se representa visualmente. El ritmo es aproximado.|Compare 100 and 101 cm. The piezo is shown visually. Timing is approximate."),T("Arrossega el cursor per aturar el temps i inspeccionar cada fase.|Arrastra el cursor para detener el tiempo e inspeccionar cada fase.|Drag the slider to pause and inspect each phase.")][i]+'</p>'
if(options)$('mode').onchange=e=>{modes[i]=v=e.target.selectedIndex;$('choose').selectedIndex=v;lab()}
let t=0,last=performance.now(),run=i==1||i==5||i==3&&v||i==4&&v,pressed=false,r=$('r')
$('run').hidden=!run
if(i==5)r.step=.25
if(i==2)$('push').onclick=()=>{pressed=!pressed;$('push').textContent=pressed?T("Deixa anar|Soltar|Release"):T("Prem el polsador|Pulsa el botón|Press the button");draw()}
if(i==4)$('echo').onchange=draw
$('run').onclick=()=>{run=!run;draw()}
$('reset').onclick=lab
if(r)r.oninput=()=>{if(i==5){run=false;t=r.value*1000}else t=0;draw()}
const lamp=(b,c='#ff5944')=>`<i class="lamp" style="color:${c};opacity:${.12+.88*b}"></i>`
function draw(){
let x=r?+r.value:0,s='',l='',b
$('run').textContent=run?T("Pausa|Pausa|Pause"):T("Continua|Continuar|Resume")
if(i==1){b=t%(2*x)<x;l=lamp(+b);s='D13 → '+(b?'HIGH':'LOW')+'\n'+x+' + '+x+' = '+2*x+T(" ms per cicle| ms por ciclo| ms per cycle")}
if(i==2){l=lamp(+pressed);s=pressed?T("D2 HIGH → D3 HIGH · Encès|D2 HIGH → D3 HIGH · Encendido|D2 HIGH → D3 HIGH · On"):T("D2 LOW → D3 LOW · Apagat|D2 LOW → D3 LOW · Apagado|D2 LOW → D3 LOW · Off")}
if(i==3){let a=Math.floor(t/x)%512;b=v?(a<256?a:511-a):Math.floor(x/4);l=lamp(b/255);s=(v?(a<256?T("↑ Pujada|↑ Subida|↑ Rising"):T("↓ Baixada|↓ Bajada|↓ Falling"))+' · '+x+T(" ms/pas · | ms/paso · | ms/step · ")+512*x+T(" ms/cicle| ms/ciclo| ms/cycle"):'A0 = '+x+T(" → divisió entera per 4| → división entera entre 4| → integer division by 4"))+'\nBRILLO = '+b+' / 255'}
if(i==4){let ok=!$('echo').checked,alerta=ok&&x<=100&&v>0,on=alerta&&t%(10*x+50)<5*x;s=ok?x+T(" cm · eco ≈ | cm · eco ≈ | cm · echo ≈ ")+Math.round(x*58.2)+' µs':v?T("Sense eco · sortides apagades|Sin eco · salidas apagadas|No echo · outputs off"):T("Sense eco · el primer codi mostra 0 cm|Sin eco · el primer código muestra 0 cm|No echo · first sketch shows 0 cm");if(v)s+=alerta?T("\nAvís actiu · cada espera = |\nAviso activo · cada espera = |\nAlert active · each delay = ")+5*x+' ms':T("\nSense avís|\nSin aviso|\nNo alert");l=(v%2?lamp(+on)+' LED ':'')+(v>=2?lamp(+on,'#20a19a')+' Piezo':'')}
if(i==5){let a=t%34000/1000,f=[10,13,16,26,31,34].findIndex(y=>a<y);r.value=Math.floor(a*4)/4
let light=(c,on)=>`<i class="lamp ${on?'on':''}" style="color:${c}"></i>`
l=T('Vehicles|Vehículos|Vehicles')+'<br><span class="case">'+light('#ff5246',f>=2)+light('#ffc334',f==1)+light('#4bef92',f==0)+'</span><br>'+T('Vianants|Peatones|Pedestrians')+'<br><span class="case">'+light('#ff5246',f<3||f==5)+light('#4bef92',f==3||f==4&&a%.5>=.25)+'</span>'
s=a.toFixed(2)+T(" / 34 s · Fase | / 34 s · Fase | / 34 s · Phase ")+(f+1)+'\n'+[T("Pas de vehicles|Paso de vehículos|Vehicles crossing"),T("Ambre|Ámbar|Amber"),T("Tots dos en vermell|Ambos en rojo|Both red"),T("Pas de vianants|Paso de peatones|Pedestrians crossing"),T("Verd intermitent|Verde intermitente|Flashing green"),T("Tots dos en vermell|Ambos en rojo|Both red")][f]}
$('lights').innerHTML=l;$('out').textContent=s}
draw();if(run)timer=setInterval(()=>{let now=performance.now();if(run){t+=now-last;draw()}last=now},35)}
const parkSettings={limit:100,hz:1000,factor:5}
function parkTry(limit=100,hz=1000,factor=5,cm=80){
Object.assign(parkSettings,{limit,hz,factor});parkCm=cm
modes[4]=v=3;lab();$('part6').scrollIntoView?.({behavior:'smooth'})
}
function parkChallenge(){
const cases=lines(`Que el LED i el brunzidor només avisin a 50 cm o menys.|Que el LED y el zumbador solo avisen a 50 cm o menos.|Make the LED and buzzer activate only at 50 cm or less.
Que comencin a avisar a 150 cm o menys.|Que empiecen a avisar a 150 cm o menos.|Start the alert at 150 cm or less.
Que els xiulets siguin més aguts, sense canviar-ne el ritme.|Que los pitidos sean más agudos sin cambiar el ritmo.|Make the beeps higher in pitch without changing the rhythm.
Que els xiulets siguin més greus, sense canviar-ne el ritme.|Que los pitidos sean más graves sin cambiar el ritmo.|Make the beeps lower in pitch without changing the rhythm.
Que el LED parpellegi i el brunzidor soni més sovint, sense canviar el to ni la distància d’activació.|Que el LED parpadee y el zumbador pite más a menudo, sin cambiar el tono ni la distancia de activación.|Make the LED flash and the buzzer beep more often without changing pitch or the trigger distance.`)
const demo=(a,b,c,d)=>`<button onclick="parkTry(${a},${b},${c},${d})">${T('Prova|Probar|Try')} · ${a!==100?a+' cm':b!==1000?b+' Hz':'× '+c} ↑</button>`
return `<p>${T('Imagina que programes l’avisador d’aparcament d’un cotxe. Amb el programa original, el LED i el brunzidor avisen quan l’obstacle és a 100 cm o menys. Què canviaries al codi en cada cas?|Imagina que programas el avisador de aparcamiento de un coche. Con el programa original, el LED y el zumbador avisan cuando el obstáculo está a 100 cm o menos. ¿Qué cambiarías en el código en cada caso?|Imagine programming a car parking aid. The original LED and buzzer warn you at 100 cm or less. What would you change in the code for each case?')}</p>
<ol>${cases.map(x=>'<li>'+x+'</li>').join('')}</ol>
<p>${T('Prova cada canvi per separat. Activa el so per comparar els tons.|Prueba cada cambio por separado. Activa el sonido para comparar los tonos.|Try each change separately. Enable sound to compare pitches.')}</p>
<button onclick="parkTry()">${T('Obre el simulador amb els valors originals|Abrir simulador con los valores originales|Open simulator with original settings')} ↑</button>
<details><summary>${T('Veure les solucions|Ver soluciones|Show solutions')}</summary>
<h3 style="margin-top:16px">1–2 · ${T('Distància d’activació|Distancia de activación|Trigger distance')}</h3>
<p>${T('Canvia el 100 de la condició per 50 o 150. El signe &lt;= inclou el límit. A 80 cm el primer programa no avisa i el segon sí.|Cambia el 100 de la condición por 50 o 150. El signo &lt;= incluye el límite. A 80 cm el primer programa no avisa y el segundo sí.|Replace 100 in the condition with 50 or 150. The &lt;= operator includes the limit. At 80 cm only the second setting triggers the alert.')}</p>
<pre>1.  if (DISTANCIA &lt;= 50)
2.  if (DISTANCIA &lt;= 150)</pre><div class="row">${demo(50,1000,5,80)}${demo(150,1000,5,80)}</div>
<h3 style="margin-top:20px">3–4 · ${T('To del so|Tono del sonido|Pitch')}</h3>
<p>${T('El segon argument de tone indica la freqüència en hertzs. Partim de 1000 Hz. Per a un so més agut podem triar 2000 Hz i per a un de més greu, 500 Hz.|El segundo argumento de tone indica la frecuencia en hercios. Partimos de 1000 Hz. Para un sonido más agudo podemos elegir 2000 Hz y para uno más grave, 500 Hz.|The second argument of tone sets the frequency in hertz. Start at 1000 Hz. Try 2000 Hz for a higher pitch or 500 Hz for a lower one.')}</p>
<pre>3.  tone(BUZZER, 2000);
4.  tone(BUZZER, 500);</pre><div class="row">${demo(100,2000,5,80)}${demo(100,500,5,80)}</div>
<h3 style="margin-top:20px">5 · ${T('Ritme dels avisos|Ritmo de los avisos|Alert rhythm')}</h3>
<p>${T('Canvia el 5 per un 2 als dos delay que depenen de la distància. A 80 cm, cada espera passa de 400 ms a 160 ms. Conserva la pausa final de 50 ms.|Cambia el 5 por un 2 en los dos delay que dependen de la distancia. A 80 cm, cada espera pasa de 400 ms a 160 ms. Conserva la pausa final de 50 ms.|Replace 5 with 2 in both distance-dependent delays. At 80 cm each delay drops from 400 ms to 160 ms. Keep the final 50 ms delay.')}</p>
<pre>delay(DISTANCIA * 2);</pre>${demo(100,1000,2,80)}</details>`
}
let soundCtx=null,endParking=()=>{},parkCm=41
function parkingLab(){
endParking()
const names=lines(`Només sensor|Solo sensor|Sensor only
Sensor + LED
Sensor + piezo
LED i piezo|LED y piezo|LED and piezo`)
const piezo=v>=2,led=v===1||v===3
$('choose').selectedIndex=v;$('version').textContent=names[v];$('code').textContent=codes[4][v];$('copy').textContent=T('Copia el codi|Copiar código|Copy code')
const cfg=parkSettings
const control=(key,label,min,max,step,suffix)=>`<label class="read" for="adjust${key}">${label}<output id="num${key}">${cfg[key]}${suffix}</output></label><input id="adjust${key}" type="range" min="${min}" max="${max}" step="${step}" value="${cfg[key]}">`
const settings=v===0?`<p style="margin-top:14px"><button id="all4">${T('Prova el repte amb LED i piezo|Probar el reto con LED y piezo|Try the LED and piezo challenge')}</button></p>`:`<div class="meter" style="margin:14px 0"><small>${T('Ajustos del programa|Ajustes del programa|Program settings')}</small>
${control('limit',T('Distància d’activació|Distancia de activación|Trigger distance'),20,200,1,' cm')}
${piezo?control('hz',T('Freqüència del so|Frecuencia del sonido|Sound frequency'),200,3000,50,' Hz'):''}
${control('factor',T('Multiplicador del temps d’espera|Multiplicador del tiempo de espera|Delay multiplier'),1,10,1,'')}
<pre id="snippet4" style="white-space:pre-wrap"></pre><p>${T('Aquests ajustos també canvien el codi que pots copiar a l’apartat 04.|Estos ajustes también cambian el código que puedes copiar en el apartado 04.|These settings also update the code you can copy in section 04.')}</p></div>`
function syncPark(){
$('code').textContent=codes[4][v].replaceAll('DISTANCIA <= 100','DISTANCIA <= '+cfg.limit).replaceAll('DISTANCIA * 5','DISTANCIA * '+cfg.factor).replaceAll('tone(BUZZER, 1000)','tone(BUZZER, '+cfg.hz+')').replaceAll('a menos de 100 cm','a '+cfg.limit+' cm o menos')
$('copy').textContent=T('Copia el codi|Copiar código|Copy code')
if(!v)return
$('numlimit').textContent=cfg.limit+' cm';$('numfactor').textContent=cfg.factor
if(piezo){$('numhz').textContent=cfg.hz+' Hz';$('pitch4').textContent=cfg.hz+' Hz'}
$('snippet4').textContent='if (DISTANCIA <= '+cfg.limit+')\n'+(piezo?'tone(BUZZER, '+cfg.hz+');\n':'')+'delay(DISTANCIA * '+cfg.factor+');'
}
const words=lines(`Distància a l’objecte|Distancia al objeto|Distance to object
Anada|Ida|Outgoing
Eco|Eco|Echo
Animació a càmera lenta. El so real torna en mil·lisegons.|Animación a cámara lenta. El sonido real vuelve en milisegundos.|Slow-motion animation. The actual echo returns in milliseconds.
Monitor sèrie|Monitor serie|Serial monitor
Pausa|Pausa|Pause
Continua|Continuar|Resume
Neteja el monitor|Limpiar monitor|Clear monitor
Activa el so|Activar sonido|Enable sound
Silencia|Silenciar|Mute
Volum|Volumen|Volume
Per saber-ne més · Com calculem la distància?|Para saber más · ¿Cómo calculamos la distancia?|Learn more · How do we calculate distance?
El so fa dos trajectes. Si l’obstacle és a 1 cm, el so recorre 2 cm. A temperatura ambient triga uns 58,2 microsegons a fer aquest recorregut. Per això dividim el temps de l’eco en microsegons entre 58,2.|El sonido hace dos trayectos. Si el obstáculo está a 1 cm, el sonido recorre 2 cm. A temperatura ambiente tarda unos 58,2 microsegundos en hacer ese recorrido. Por eso dividimos el tiempo del eco en microsegundos entre 58,2.|Sound travels both ways. For an obstacle 1 cm away, it travels 2 cm. At room temperature that takes about 58.2 microseconds. That is why we divide the round-trip time in microseconds by 58.2.
Temps d’anada i tornada|Tiempo de ida y vuelta|Round-trip time
Distància calculada|Distancia calculada|Calculated distance
El sensor mesura el temps. Al simulador triem la distància i estimem el temps corresponent.|El sensor mide el tiempo. En el simulador elegimos la distancia y estimamos el tiempo correspondiente.|The sensor measures time. In the simulator we select a distance and estimate the corresponding time.
Mou l’objecte i observa com s’afegeix una línia per mesura.|Mueve el objeto y observa cómo se añade una línea por medida.|Move the object and watch each reading appear on a new line.
Prova 101 cm, 100 cm i 20 cm. Què canvia?|Prueba 101 cm, 100 cm y 20 cm. ¿Qué cambia?|Try 101 cm, 100 cm and 20 cm. What changes?
Fora del llindar · avís desactivat|Fuera del umbral · aviso desactivado|Outside the threshold · alert off
Avís actiu|Aviso activo|Alert active
Reinicia|Reiniciar|Reset
No s’ha pogut activar el so. Prova-ho en una pestanya del navegador.|No se ha podido activar el sonido. Prueba en una pestaña del navegador.|Could not enable sound. Try opening the file in a browser tab.
Versió del codi|Versión del código|Code version
Cada pausa variable|Cada pausa variable|Each variable delay
La pausa final afegeix 50 ms a cada cicle.|La pausa final añade 50 ms a cada ciclo.|The final delay adds 50 ms to each cycle.`)
$('lab').innerHTML=`<style>#parking .row{margin:12px 0}#parking .read{display:flex;align-items:center;justify-content:space-between;font-weight:bold;margin:16px 0 0}#cm4{font-size:24px;color:#006c64}#parking svg{width:100%;display:block;background:#10383e;border-radius:14px}#parking .screen{height:164px;overflow:auto;line-height:24px;margin:6px 0;padding:10px 16px}#parking .meters{display:grid;grid-template-columns:1fr 1fr;gap:14px}#parking .meter{background:white;padding:14px;border-radius:12px}#parking #vol{max-width:145px}#parking .indicator{display:inline-block;width:25px;height:25px;vertical-align:middle;border-radius:50%;margin-right:8px;background:#4b6061}#parking .lit{background:#ff4c34;box-shadow:0 0 12px #fb6340}#parking #beep.lit{background:#ffb530;box-shadow:0 0 10px #e8ab00}#parking code{white-space:normal}#parking button{background:#f9fffc;color:#114d45}#parking button:hover,#parking #sound{background:#006c64;color:white}@media(max-width:700px){#parking .meters{grid-template-columns:1fr}}</style>
<div id="parking"><label>${words[22]} <select id="mode">${names.map((z,j)=>'<option '+(j===v?'selected':'')+'>'+z+'</option>').join('')}</select></label>
<label class="read" for="cmRange">${words[0]} <output id="cm4"></output></label><input id="cmRange" type="range" min="2" max="400" value="${parkCm}">
<div class="row">${[20,41,80,100,101,200,400].map(n=>'<button id="at'+n+'">'+n+' cm</button>').join('')}</div>
<svg viewBox="0 0 720 160" aria-label="HC-SR04"><rect x="14" y="21" width="72" height="118" fill="#227c99" rx="8" stroke="#abd9dc" stroke-width="2"/>${[52,107].map(y=>'<circle cx="50" cy="'+y+'" r="22" fill="#102c33" stroke="#c3d6d8" stroke-width="7"/>').join('')}<path id="ray" stroke="#8eb7b5" stroke-dasharray="6 6" d="M92 80H400"/><rect id="wall" width="21" height="126" y="17" rx="5" fill="#e1fa89"/><g id="wave" fill="none" stroke-width="4" stroke-linecap="round"><path d="M-20 -21 Q-6 0 -20 21 M-10 -28 Q7 0 -10 28 M0 -35 Q20 0 0 35"/></g><text x="390" y="28" font-size="21" text-anchor="middle" fill="#fff" id="route"></text><text x="390" y="143" text-anchor="middle" font-size="23" fill="white" id="distText"></text></svg><p style="font-size:14px">${words[3]}</p>
${settings}<div class="meters"><div><strong>${words[4]} · Serial Monitor · 9600</strong><div class="screen" id="serial4" tabindex="0"></div><button id="clear4">${words[7]}</button></div><div class="meter"><b>${names[v]}</b><div class="row">${led?'<span><i class="indicator" id="led4"></i>LED</span>':''}${piezo?'<span><i class="indicator" id="beep"></i>Piezo · <span id="pitch4"></span></span>':''}</div><p id="alert4"></p>${piezo?`<button id="sound" aria-pressed="false">${words[8]}</button><div class="row"><label for="vol">${words[10]}</label><input type="range" id="vol" min="0" max="100" value="15"></div><div id="audioNote"></div>`:''}</div></div>
<div class="row"><button id="pause4">${words[5]}</button><button id="reset4">${words[20]}</button></div>
<details><summary>💡 ${words[11]}</summary><p>${words[12]}</p><p>${words[15]}</p><div class="screen" style="height:auto" id="calculation"></div><code>DISTANCIA = DURACION / 58.2;</code></details></div>`
let active=true,playing=true,enabled=false,osc=null,gain=null,volume=15,lit=false,last=-1,phase=0,stamp=performance.now(),waveTime=0,log=[]
function level(){if(gain)gain.gain.setTargetAtTime(enabled&&playing&&lit?volume*.001:0,soundCtx.currentTime,.002)}
function flash(val){
if(led)$('led4').className='indicator'+(val?' lit':'')
if(piezo)$('beep').className='indicator'+(val?' lit':'')
if(lit!==val){lit=val;level()}
}
function cleanup(){
active=false;clearInterval(timer);enabled=false;level()
if(osc){osc.stop(soundCtx.currentTime+.015);osc=null}
document.removeEventListener?.('visibilitychange',hide)
window.removeEventListener?.('pagehide',hide)
}
endParking=cleanup
function pause(){playing=!playing;stamp=performance.now();$('pause4').textContent=playing?words[5]:words[6];if(!playing)flash(false);level()}
function hide(){if(playing)pause()}
document.addEventListener('visibilitychange',hide);window.addEventListener('pagehide',hide)
if(piezo){
$('sound').onclick=async()=>{
try{
if(!enabled){
const AC=window.AudioContext||window.webkitAudioContext
if(!soundCtx)soundCtx=new AC()
await soundCtx.resume()
if(!active)return
if(!osc){osc=soundCtx.createOscillator();osc.frequency.value=cfg.hz;osc.type='sine';gain=soundCtx.createGain();gain.gain.value=0;osc.connect(gain);gain.connect(soundCtx.destination);osc.start()}
}
enabled=!enabled;level();$('sound').textContent=words[enabled?9:8];$('sound').setAttribute('aria-pressed',String(enabled))
}catch(e){$('audioNote').textContent=words[21]}
}
$('vol').oninput=e=>{volume=+e.target.value;level()}
}
function append(){log.push('Distancia: '+parkCm+' cm');if(log.length>60)log.shift();$('serial4').textContent=log.join('\n');$('serial4').scrollTop=$('serial4').scrollHeight}
function animate(){
let duration=420+parkCm*5,f=waveTime/duration%2,back=f>=1,wall=163+parkCm*1.27
let x=111+(wall-126)*(back?2-f:f)
$('wave').setAttribute('transform','translate('+x+' 80) scale('+(back?-1:1)+' 1)')
$('wave').setAttribute('stroke',back?'#ff9b7c':'#f3ffff')
$('route').textContent=back?'← '+words[2]:words[1]+' →'
}
function selectCm(n){
parkCm=n;$('cmRange').value=n;$('cm4').textContent=$('distText').textContent=n+' cm'
$('wall').setAttribute('x',163+n*1.27);$('ray').setAttribute('d','M92 80H'+(163+n*1.27))
const fmt=x=>String(x).replace('.',lang===2?'.':',')
let t=fmt(Math.round(n*582)/10),c=fmt(58.2)
$('calculation').textContent=words[13]+' ≈ '+t+' µs\n'+words[14]+' ≈ '+t+' ÷ '+c+' = '+n+' cm'
$('alert4').textContent=!v?words[16]:n>cfg.limit?words[18]+' · '+cfg.limit+' cm':words[19]+' · '+words[23]+' = '+n+' × '+cfg.factor+' = '+cfg.factor*n+' ms. '+words[24]
waveTime=0;animate()
if(!v||n>cfg.limit)flash(false)
last=-1;phase=0;stamp=performance.now()
}
function tick(){
if(!active||!playing)return
let now=performance.now(),delta=now-stamp;stamp=now;waveTime+=delta;animate()
const alert=v>0&&parkCm<=cfg.limit,period=(v===0?200:50)+(alert?2*cfg.factor*parkCm:0)+parkCm*.0582
phase+=delta
if(last<0||phase>=period){if(last<0)phase=0;else phase%=period;last=now;append()}
flash(alert&&phase<cfg.factor*parkCm)
}
$('clear4').onclick=()=>{log=[];$('serial4').textContent=''}
$('pause4').onclick=pause
$('reset4').onclick=()=>{Object.assign(cfg,{limit:100,hz:1000,factor:5});parkCm=41;lab()}
if(!v)$('all4').onclick=()=>{modes[4]=v=3;lab()}
else for(let key of piezo?['limit','hz','factor']:['limit','factor']){
$('adjust'+key).oninput=e=>{cfg[key]=+e.target.value;syncPark()
if(key==='hz'){if(osc)osc.frequency.value=cfg.hz}
else{selectCm(parkCm);tick()}}
}
syncPark()
$('mode').onchange=e=>{modes[4]=v=e.target.selectedIndex;$('choose').selectedIndex=v;lab()}
$('cmRange').oninput=e=>selectCm(+e.target.value)
for(let n of [20,41,80,100,101,200,400])$('at'+n).onclick=()=>selectCm(n)
selectCm(parkCm);tick();timer=setInterval(tick,16)
}

const lightState={up:15,down:15,input:572}
function lightNames(){return [T('1. Automàtic · dos bucles for|1. Automático · dos bucles for|1. Automatic · two for loops'),T('2. Manual · potenciòmetre|2. Manual · potenciómetro|2. Manual · potentiometer')]}
function sensorVideo(){
const url='https://drive.google.com/file/d/1T6DtOBkJHGXRv0H1g1v_IpNVZ7JLoZe1/'
return `<section style="background:#103e40;color:white"><small style="color:#adebdc">Arduino · 04</small><h2>${T('Videotutorial · Sensor de distància|Videotutorial · Sensor de distancia|Video tutorial · Distance sensor')}</h2><iframe title="Arduino · 04" loading="lazy" src="${url}preview" style="border:0;width:100%;aspect-ratio:16/9;border-radius:12px;background:#092d30" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe><a target="_blank" rel="noopener" href="${url}view">${T('Obre el vídeo a Drive|Abrir el vídeo en Drive|Open video in Drive')} ↗</a></section>`
}
function lightResources(){
const url='https://drive.google.com/file/d/1FQWSj9f3e7szgT2Hg_JQzZFvdrrViwcy/'
return `<section style="background:#103e40;color:white"><small style="color:#adebdc">Arduino · 03</small><h2>${T('Videotutorial del tercer projecte i examen|Videotutorial del tercer proyecto y examen|Project 3 video and exam review')}</h2><iframe title="Arduino · 03" loading="lazy" src="${url}preview" style="border:0;width:100%;aspect-ratio:16/9;border-radius:12px;background:#092d30" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe><a target="_blank" rel="noopener" href="${url}view">${T('Obre el vídeo a Drive|Abrir el vídeo en Drive|Open video in Drive')} ↗</a></section>`
}
function lightSheet(){return `<section><small>PDF · Español</small><h2>${T('Preguntes de comprensió|Preguntas de comprensión|Comprehension questions')}</h2><p>${T('1–5 · Brillantor automàtica &nbsp; / &nbsp; 6–8 · Potenciòmetre &nbsp; / &nbsp; 9–10 · Muntatge|1–5 · Brillo automático &nbsp; / &nbsp; 6–8 · Potenciómetro &nbsp; / &nbsp; 9–10 · Montaje|1–5 · Automatic fading &nbsp; / &nbsp; 6–8 · Potentiometer &nbsp; / &nbsp; 9–10 · Wiring')}</p><div class="row"><button class="primary" onclick="openPDF(6)">${T('Obre el PDF|Abrir PDF|Open PDF')} ↗</button><button onclick="openPDF(6,true)">↓ ${T('Descarrega|Descargar|Download')}</button></div></section>`}
function lightChallenge(){
const cases=lines(`Ritme inicial|Ritmo inicial|Original speed
Tots dos més ràpids|Ambos más rápidos|Both faster
Tots dos més lents|Ambos más lentos|Both slower
Encès ràpid i apagat lent|Encendido rápido y apagado lento|Fast rise, slow fall
Encès lent i apagat ràpid|Encendido lento y apagado rápido|Slow rise, fast fall`)
return `<p>${T('Com modificaries els dos bucles for per aconseguir cadascun d’aquests efectes?|¿Cómo modificarías los dos bucles for para conseguir cada uno de estos efectos?|How would you change the two for loops to achieve each of these effects?')}</p><ol>${cases.slice(1).map(z=>'<li>'+z+'</li>').join('')}</ol><button onclick="tryFade(15,15)">${T('Prova-ho al simulador|Probar en el simulador|Try in the simulator')} ↑</button><details><summary>${T('Veure la solució|Ver solución|Show solution')}</summary><p>${T('El primer delay controla la pausa entre passos de pujada i el segon la de baixada. Redueix la pausa per anar més de pressa o augmenta-la per anar més a poc a poc. Aquests valors són exemples.|El primer delay controla la pausa entre pasos de subida y el segundo la de bajada. Reduce la pausa para ir más rápido o auméntala para ir más despacio. Estos valores son ejemplos.|The first delay controls the pause between rising steps and the second controls falling steps. Shorter delays speed up the fade. Longer ones slow it down. These are sample settings.')}</p><div style="overflow:auto"><table style="width:100%;border-spacing:8px;text-align:left"><thead><tr><th>${T('Efecte|Efecto|Effect')}</th><th>1.º delay</th><th>2.º delay</th><th></th></tr></thead><tbody>${[[15,15],[5,5],[30,30],[5,30],[30,5]].map(([a,b],k)=>`<tr><td>${cases[k]}</td><td>${a} ms</td><td>${b} ms</td><td><button onclick="tryFade(${a},${b})">${T('Prova|Probar|Try')}</button></td></tr>`).join('')}</tbody></table></div></details>`
}
function tryFade(a,b){
lightState.up=a;lightState.down=b;modes[3]=v=0;lab();$('part6').scrollIntoView({behavior:'smooth'})
}
function fadeStep(ms,up,down){
const t=ms%(256*(up+down)),rising=t<256*up
return [rising?Math.floor(t/up):255-Math.floor((t-256*up)/down),rising]
}
function lightLab(){
const st=lightState,manual=v===1,fmt=x=>String(x).replace('.',lang===2?'.':','),names=lightNames()
$('choose').selectedIndex=v
$('version').textContent=names[v]
$('lightText').innerHTML=manual?T('<p>El cursor del potenciòmetre envia a A0 una tensió que varia quan el gires. <code>analogRead(POT)</code> dona un enter de 0 a 1023.</p><p>Tenim 1024 lectures possibles i 256 nivells de brillantor. Com que 1024 ÷ 256 = 4, dividim entre quatre. La divisió entera descarta els decimals. <code>analogWrite(LED, BRILLO)</code> aplica el valor de 0 a 255 a D3.</p>|<p>El cursor del potenciómetro envía a A0 una tensión que varía al girarlo. <code>analogRead(POT)</code> devuelve un entero de 0 a 1023.</p><p>Tenemos 1024 lecturas posibles y 256 niveles de brillo. Como 1024 ÷ 256 = 4, dividimos entre cuatro. La división entera descarta los decimales. <code>analogWrite(LED, BRILLO)</code> aplica el valor de 0 a 255 a D3.</p>|<p>The potentiometer wiper sends a changing voltage to A0 as you turn it. <code>analogRead(POT)</code> returns an integer from 0 to 1023.</p><p>There are 1024 readings and 256 brightness settings. Since 1024 ÷ 256 = 4, divide by four. Integer division drops the decimal part. <code>analogWrite(LED, BRILLO)</code> applies the value from 0 to 255 to D3.</p>'):T('<p>En aquesta part ignorem el potenciòmetre. <code>LED</code> identifica D3 i <code>BRILLO</code> desa el nivell de llum.</p><ol><li>El primer <code>for</code> comença a 0. Cada volta escriu la brillantor, espera i suma una unitat amb <code>BRILLO++</code>. L’últim valor escrit és 255.</li><li>El segon comença a 255 i utilitza <code>BRILLO--</code> per baixar fins a 0. Després, <code>loop()</code> torna a començar.</li></ol>|<p>En esta parte ignoramos el potenciómetro. <code>LED</code> identifica D3 y <code>BRILLO</code> guarda el nivel de luz.</p><ol><li>El primer <code>for</code> empieza en 0. En cada vuelta escribe el brillo, espera y suma una unidad con <code>BRILLO++</code>. El último valor que escribe es 255.</li><li>El segundo empieza en 255 y utiliza <code>BRILLO--</code> para bajar hasta 0. Después, <code>loop()</code> vuelve a empezar.</li></ol>|<p>This part ignores the potentiometer. <code>LED</code> identifies D3 and <code>BRILLO</code> stores the brightness level.</p><ol><li>The first <code>for</code> starts at 0. Each step sets brightness, waits and adds one with <code>BRILLO++</code>. The last value written is 255.</li><li>The second starts at 255 and uses <code>BRILLO--</code> to count down to 0. Then <code>loop()</code> starts again.</li></ol>')
function sync(){
let k=0
$('code').textContent=manual?codes[3][0].replace('POT)/ 4','POT) / 4'):codes[3][1].replace(/delay\(15\)/g,()=> 'delay('+[st.up,st.down][k++]+')')
k=0;$('ps').textContent=manual?pseudo[1]:pseudo[0].replace(/15 milisegundos/g,()=>[st.up,st.down][k++]+' milisegundos')
$('copy').textContent=T('Copia el codi|Copiar código|Copy code')
}
sync()
const up=T('Encès progressiu|Encendido progresivo|Fade in'),down=T('Apagat progressiu|Apagado progresivo|Fade out')
const slider=(key,title,max,min=1)=>`<label for="fade${key}">${title} <b id="val${key}"></b></label><input id="fade${key}" type="range" min="${min}" max="${max}" value="${st[key]}"><div class="row" style="justify-content:space-between"><span>${min}</span><span>${max}</span></div>`
$('lab').innerHTML=`<select id="mode" aria-label="LED">${names.map((z,j)=>'<option '+(j===v?'selected':'')+'>'+z+'</option>').join('')}</select><p></p>${manual?slider('input',T('Lectura del potenciòmetre|Lectura del potenciómetro|Potentiometer reading')+' · A0 = ',1023,0)+'<div class="screen" id="math3" style="text-align:center;font-size:19px"></div>':slider('up','1. '+up+' · delay ',100)+slider('down','2. '+down+' · delay ',100)}<div class="row" style="margin-top:16px"><span id="bulb3" class="lamp" style="width:42px;height:42px"></span><strong id="level3"></strong></div><div style="height:14px;background:#bed7cf;border-radius:12px;overflow:hidden;margin-top:12px"><div style="height:100%;background:#c64e34" id="meter3"></div></div><div class="row" style="justify-content:space-between"><span>0</span><span>255</span></div><p id="out3"></p><div class="row">${manual?[0,256,512,515,572,768,1023].map(n=>'<button id="sample'+n+'">'+n+'</button>').join(''):'<button id="hold3"></button>'}<button id="reset3">${T('Reinicia|Reiniciar|Reset')}</button></div><p style="margin-top:14px">${manual?T('Compara 512 i 515. Què passa quan arribes a 516?|Compara 512 y 515. ¿Qué ocurre al llegar a 516?|Compare 512 with 515. What happens at 516?'):T('Cada fase té 256 passos. Les pauses que triïs també s’actualitzen al codi de l’apartat 04.|Cada fase tiene 256 pasos. Las pausas que elijas también se actualizan en el código del apartado 04.|Each phase has 256 steps. Your delay settings also update the code in section 04.')}</p>`
$('mode').onchange=e=>{modes[3]=v=e.target.selectedIndex;lab()}
$('reset3').onclick=()=>{if(manual)st.input=572;else st.up=st.down=15;lab()}
function paint(n,phase=''){
$('level3').textContent=phase+'BRILLO = '+n
$('meter3').style.width=n/255*100+'%'
$('bulb3').style.color='rgb('+Math.round(58+197*n/255)+',55,44)'
$('bulb3').style.boxShadow='0 0 '+Math.round(n/10)+'px rgba(255,60,22,'+(n/255)+')'
}
if(manual){
function read(x){
st.input=x;$('fadeinput').value=x;$('valinput').textContent=x
let b=Math.floor(x/4);paint(b)
$('math3').textContent=x+' ÷ 4 = '+fmt(x/4)+(x%4?' → '+b:'')
$('out3').textContent=T('Divisió entera · Es descarten els decimals.|División entera · Se descartan los decimales.|Integer division · Drop the decimal part.')+' '+[0,1,2,3].map(j=>4*b+j).join(', ')+' → '+b
}
$('fadeinput').oninput=e=>read(+e.target.value)
for(let n of [0,256,512,515,572,768,1023])$('sample'+n).onclick=()=>read(n)
read(st.input)
}else{
let t=0,last=performance.now(),playing=true
function draw(){const [b,rise]=fadeStep(t,st.up,st.down);paint(b,(rise?'↑ '+up:'↓ '+down)+' · ')}
function setTimes(){
for(let key of ['up','down'])$('val'+key).textContent=st[key]+' ms'
$('out3').textContent='↑ '+fmt(st.up*256/1000)+' s + ↓ '+fmt(st.down*256/1000)+' s = '+fmt((st.up+st.down)*256/1000)+' s '+T('per cicle|por ciclo|per cycle')
sync();draw()
}
for(let key of ['up','down'])$('fade'+key).oninput=e=>{let [b,r]=fadeStep(t,st.up,st.down);st[key]=+e.target.value;t=r?b*st.up:256*st.up+(255-b)*st.down;setTimes()}
$('hold3').textContent=T('Pausa|Pausa|Pause')
$('hold3').onclick=()=>{playing=!playing;last=performance.now();$('hold3').textContent=playing?T('Pausa|Pausa|Pause'):T('Continua|Continuar|Resume')}
setTimes();timer=setInterval(()=>{let now=performance.now();if(playing){t+=now-last;draw()}last=now},25)
}
}

let chosenFilm=0
let slidesURL
function localSlides(){
if(!slidesURL)slidesURL='documentos/Proyecto_4.pdf'
return slidesURL
}
const debugRuns={},modes={}
const ioGlossaryImage="data:image/webp;base64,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";
function ioGlossaryGraphic(term){
 if(term!=='INPUT'&&term!=='OUTPUT')return '';
 const input=term==='INPUT';
 const label=input?T('Exemple d’entrada · El teclat envia informació a l’ordinador.|Ejemplo de entrada · El teclado envía información al ordenador.|Input example · The keyboard sends information to the computer.'):T('Exemple de sortida · L’ordinador envia informació a la impressora.|Ejemplo de salida · El ordenador envía información a la impresora.|Output example · The computer sends information to the printer.');
 const alt=input?T('Fletxa del teclat cap a l’ordinador.|Flecha del teclado hacia el ordenador.|Arrow from the keyboard to the computer.'):T('Fletxa de l’ordinador cap a la impressora.|Flecha del ordenador hacia la impresora.|Arrow from the computer to the printer.');
 return `<span style="display:block;margin:12px 0;max-width:530px;background:white;border:1px solid #dce3dd;border-radius:10px;overflow:hidden"><span style="display:block;position:relative;overflow:hidden;aspect-ratio:3/1"><img src="${ioGlossaryImage}" alt="${alt}" loading="lazy" decoding="async" style="position:absolute;display:block;width:100%;height:auto;max-width:none;left:0;top:${input?'0':'-100%'};border-radius:0;margin:0"></span><span style="display:block;padding:8px 10px;font-size:13px;font-weight:600;line-height:1.4;color:#164d49;text-align:center;background:#edf5f2">${label}</span></span>`
}
function renderIfLab(titles) {
  const tr = T;
  const yes = tr('CERT|VERDADERO|TRUE'), no = tr('FALS|FALSO|FALSE');
  const enc = tr('Encès|Encendido|On'), apa = tr('Apagat|Apagado|Off');
  const codeTitle = tr('Veure l’equivalent en Arduino|Ver su equivalente en código Arduino|See the Arduino code equivalent');
  const copy = tr('Copia el codi|Copiar código|Copy code');
  const answer = tr('Comprova la teva predicció|Comprueba tu predicción|Check your prediction');
  const options = (id,values) => '<div class="if-choices" id="'+id+'">'+values.map((v,j)=>'<button type="button" data-choice="'+j+'" aria-pressed="false">'+v+'</button>').join('')+'</div><p class="if-feedback" id="'+id+'Result" aria-live="polite"></p>';
  const codePanel = (id,context) => '<details class="if-code"><summary>'+codeTitle+'</summary><p>'+context+'</p><pre id="'+id+'Code"></pre><button type="button" id="'+id+'Copy">'+copy+'</button></details>';
  app.innerHTML = `
<style>
.iflab{--ink:#142f32;--teal:#006c64;--line:#dce7e1;--muted:#52666b}
.iflab .if-nav{display:flex;gap:8px;flex-wrap:wrap}
.iflab .if-nav a{background:#edf2ed;padding:8px 13px;border-radius:9px}
.iflab .if-nav a[aria-current]{background:var(--teal);color:white}
 .iflab .if-video{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);align-items:center;gap:22px;background:#103e40;border-color:#103e40;color:#fff;padding:22px}
.iflab .if-video>div{min-width:0}
.iflab .if-video iframe{display:block;width:100%;aspect-ratio:16/9;height:auto;border:0;border-radius:12px;background:#092d30}
.iflab .if-video h2{color:#fff;font-size:25px;margin:0 0 10px}
.iflab .if-video p{color:#d4ede8;margin:0 0 12px}
.iflab .if-video a{display:inline-block;color:#d4ede8;text-decoration:underline;font-size:14px}
.iflab .if-video .if-video-lang{margin:8px 0 0;color:#d4ede8;font-size:13px}
@media(max-width:730px){.iflab .if-video{grid-template-columns:1fr;gap:14px;padding:17px}}
.iflab .if-intro{max-width:780px;font-size:18px;color:var(--muted)}
.iflab section.if-lesson{margin:22px 0;padding:24px;border:1px solid #d5e0da;border-radius:18px}
.iflab .if-cardhead{display:flex;align-items:baseline;gap:14px;flex-wrap:wrap;margin-bottom:8px}
.iflab .if-cardhead h2{margin:0;font:700 26px/1.2 system-ui,sans-serif;letter-spacing:-.03em}
.iflab .if-cardhead code{font:700 15px/1.2 monospace;color:#006c64;background:#e6f4ec;padding:7px 10px;border-radius:7px}
.iflab .if-split{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);gap:22px;align-items:start}
.iflab .if-control{background:#f3f7f4;padding:18px;border-radius:12px;min-width:0}
.iflab .if-control label{display:block;font-weight:650}
.iflab .if-value{display:flex;align-items:baseline;justify-content:space-between;gap:8px;flex-wrap:wrap}
.iflab .if-value output{font-size:30px;font-weight:750;font-variant-numeric:tabular-nums;color:#006c64}
.iflab .if-scale{display:flex;justify-content:space-between;gap:4px;color:var(--muted);font-size:13px;font-variant-numeric:tabular-nums}
.iflab .if-example{margin:10px 0 0;font-size:14px;color:var(--muted)}
.iflab .if-quick{display:flex;gap:6px;flex-wrap:wrap;margin:12px 0 0}
.iflab .if-quick button{font-size:14px;padding:7px 10px}
.iflab .if-question{background:#e5f1ee;border:1px solid #cce3da;border-radius:12px;padding:12px 15px;text-align:center}
.iflab .if-question strong{display:block;font-size:19px}
.iflab .if-question .if-eval{font:700 16px/1.5 monospace;margin:5px 0}
.iflab .if-badge{display:inline-block;font:750 11px/1.2 system-ui,sans-serif;letter-spacing:.04em;border-radius:100px;padding:6px 9px;background:#e9eeeb;color:#45574f;white-space:normal;max-width:100%}
.iflab .if-badge[data-state=true]{background:#c6efd7;color:#145333}
.iflab .if-badge[data-state=false]{background:#ffe5dc;color:#813723}
.iflab .if-badge[data-state=skip]{background:#edf0ee;color:#52666b}
.iflab .if-down{text-align:center;font-size:23px;line-height:1.3;color:#78958a}
.iflab .if-branches{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:9px}
.iflab .if-branch{border:2px solid #e0e7e2;border-radius:12px;padding:13px;min-width:0;background:white;display:flex;flex-direction:column;align-items:center;text-align:center;gap:5px}
.iflab .if-branch.active{border-color:#00867e;background:#f0faf4;box-shadow:0 0 0 1px #00867e1c}
.iflab .if-branch strong{font-size:15px}
.iflab .if-branch .if-emoji{font-size:36px;line-height:1.3}
 .iflab .if-speedometer{background:#19393d;color:#e5f7ef;border-radius:14px;padding:18px;margin-bottom:15px}
.iflab .if-speed-track{height:11px;background:#486467;border-radius:9px;position:relative;margin:8px 0}
.iflab .if-speed-fill{height:100%;width:55.56%;background:#7de0b0;border-radius:9px;transition:width .1s}
.iflab .if-speedometer.over .if-speed-fill{background:#ff977c}
.iflab .if-speed-limit{background:#f1d275;position:absolute;left:66.6667%;top:-4px;bottom:-4px;width:3px;border-radius:3px}
.iflab .if-speedometer .if-scale{display:grid;grid-template-columns:2fr 1fr 0.01fr;color:#d0e6df;font-size:12px}
.iflab .if-speedometer .if-scale span:last-child{white-space:nowrap;justify-self:end}
.iflab .if-speed-reading{display:flex;align-items:baseline;justify-content:center;gap:7px;margin:8px 0 0}
.iflab .if-speed-reading output{font-size:clamp(42px,8vw,60px);font-weight:750;line-height:1.15;font-variant-numeric:tabular-nums}
.iflab .if-speedometer.over .if-speed-reading{color:#ffb19b}
.iflab .if-speed-limit-label{text-align:center;font-size:13px;color:#c0d8cf}
.iflab .if-signal{display:flex;align-items:center;justify-content:center;gap:8px;border:1px solid #d5e0dc;background:#e8eeea;color:#637871;padding:10px;border-radius:9px;margin:12px 0;font-size:14px}
.iflab .if-signal span{font-size:21px;font-weight:700}
.iflab .if-signal.pulse{animation:iflabbeep .25s ease-out}
@keyframes iflabbeep{0%,85%{background:#ffb69e;color:#702318;border-color:#da7556}100%{background:#e8eeea;color:#637871;border-color:#d5e0dc}}
.iflab .if-sound-row{display:flex;gap:7px;flex-wrap:wrap}
.iflab .if-sound-row button{font-size:14px}
.iflab .if-sound-row button[aria-pressed=true]{background:#006c64;color:white}
.iflab .if-checkrow{display:flex;align-items:center;gap:8px;font-size:14px;margin-top:12px}
.iflab .if-checkdot{display:block;width:11px;height:11px;border-radius:50%;background:#9eafaa;flex:none}
.iflab .if-checkdot.pulse{animation:iflabtick .3s ease-out}
@keyframes iflabtick{0%,70%{background:#00867e;box-shadow:0 0 0 4px #c5eadd}100%{background:#9eafaa;box-shadow:none}}
@media(prefers-reduced-motion:reduce){.iflab .if-speed-fill{transition:none}}
.iflab .if-message{margin:12px 0 0;font-size:15px;line-height:1.5}
.iflab .if-weather{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.iflab .if-weather button{border:2px solid transparent;background:#e6ede8;color:var(--ink);white-space:normal;display:grid;justify-items:center;gap:6px;padding:11px 6px}
.iflab .if-weather button[aria-pressed=true]{border-color:#00867e;background:#d6f1e4;color:#123c33}
.iflab .if-weather .if-emoji{font-size:31px;line-height:1.2}
.iflab .if-weather-scene{margin-top:15px;border-radius:12px;text-align:center;padding:15px;background:#e5f0e2}
.iflab .if-weather-scene.rain{background:#dce9ef}
.iflab .if-weather-scene .if-emoji{font-size:44px;line-height:1.2}
.iflab .if-weather-scene p{margin:6px 0 0;font-weight:700}
.iflab .if-bar{display:flex;height:15px;border-radius:100px;position:relative;margin:19px 0 8px;background:linear-gradient(to right,#cf4447 0 12.16%,#e0ad36 12.16% 66.22%,#209670 66.22% 100%)}
.iflab .if-pointer{position:absolute;top:-5px;height:25px;width:3px;border-radius:2px;background:#112e33;transform:translateX(-1px);outline:2px solid white}
.iflab .if-zones{display:flex;gap:12px;flex-wrap:wrap;font-size:13px;color:var(--muted);margin:8px 0}
.iflab .if-zone-dot{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:5px}
.iflab .if-lights{margin:14px 0;background:#173c40;padding:13px;border-radius:13px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;color:#e3f5ef;text-align:center}
.iflab .if-light{display:flex;flex-direction:column;align-items:center;gap:6px;font-size:12px}
.iflab .if-light .bulb{display:block;width:40px;height:40px;border-radius:50%;border:3px solid #0e292c;background:var(--lamp);opacity:.28;box-shadow:inset 0 -7px 9px #0005}
.iflab .if-light.active .bulb{opacity:1;box-shadow:0 0 16px var(--lamp),inset 0 -7px 9px #0002}
.iflab .if-light small{color:#e3f5ef;font:650 11px system-ui,sans-serif;letter-spacing:0;text-transform:none}
.iflab .if-chain{display:grid;gap:8px}
.iflab .if-chain-row{padding:10px 12px;border:2px solid #e2e8e4;border-radius:12px;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:5px 8px;align-items:center}
.iflab .if-chain-row.active{border-color:#00867e;background:#edf9f1}
.iflab .if-chain-row strong{display:block;font-size:15px}
.iflab .if-chain-row .if-test{font:13px/1.5 monospace;color:var(--muted);margin-top:3px;overflow-wrap:anywhere}
.iflab .if-chain-row .if-result{font-size:13px;grid-column:1/-1;color:var(--muted)}
.iflab .if-chain-row.active .if-result{font-weight:700;color:#205d44}
.iflab .if-challenge{border-top:1px solid var(--line);margin-top:20px;padding-top:16px}
.iflab .if-challenge h3{margin:0 0 8px;font-size:17px}
.iflab .if-challenge p{margin-bottom:8px}
.iflab .if-choices{display:flex;gap:8px;flex-wrap:wrap}
.iflab .if-choices button{font-size:14px;border:1px solid #d8e2db;text-align:left;white-space:normal}
.iflab .if-choices button.good{background:#c6efd7;color:#164b30;border-color:#7fc89d}
.iflab .if-choices button.bad{background:#ffe5dc;color:#813723;border-color:#e8a68d}
.iflab .if-feedback{margin:8px 0 0;font-size:14px;color:#3d5a50}
.iflab .if-feedback:empty{display:none}
.iflab .if-code{margin:17px 0 0;border-radius:10px;background:#f5f8f5;padding:13px 15px}
.iflab .if-code summary{color:#006c64;font-size:15px}
.iflab .if-code p{font-size:14px;color:var(--muted);margin:10px 0}
.iflab .if-code pre{margin:12px 0;font-size:14px;white-space:pre;overflow-x:auto;max-height:none}
.iflab button:focus-visible,.iflab input:focus-visible,.iflab a:focus-visible,.iflab summary:focus-visible{outline:3px solid #1c9989;outline-offset:3px}
@media(max-width:730px){.iflab .if-split{grid-template-columns:1fr;gap:14px}.iflab section.if-lesson{padding:17px}.iflab .if-cardhead h2{font-size:22px}}
@media(max-width:370px){.iflab .if-branch{padding:7px}.iflab .if-chain-row{grid-template-columns:minmax(0,1fr)}}
</style>
<div class="iflab">
  <div class="if-nav"><a href="#14">${titles[14]}</a><a href="#15" aria-current="page">${titles[15]}</a></div>
  <h1>${tr('Prendre decisions amb IF|Tomar decisiones con IF|Making decisions with IF')}</h1>
  <p class="if-intro">${tr('Una condició és una pregunta que es pot respondre amb cert o fals. Prova tres situacions i observa quan s’executa una acció.|Una condición es una pregunta que puede responderse con verdadero o falso. Prueba tres situaciones y observa cuándo se ejecuta una acción.|A condition is a question that can be answered true or false. Try three situations and see when an action is executed.')}</p>

  <section class="if-lesson if-video">
    <div>
      <iframe src="https://www.youtube-nocookie.com/embed/bHb-9dQgH-U" title="Alarma todo va como Dios manda | Los Simpson" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
      <a href="https://www.youtube.com/watch?v=bHb-9dQgH-U" target="_blank" rel="noopener noreferrer">${tr('Obre el vídeo a YouTube|Abrir el vídeo en YouTube|Watch on YouTube')} ↗</a>
    </div>
    <div>
      <h2>${tr('Un IF amb humor: Els Simpson|Un IF con humor: Los Simpson|An IF with humour: The Simpsons')}</h2>
      <p>${tr('«Alarma todo va como Dios manda»|«Alarma todo va como Dios manda»|“Alarma todo va como Dios manda” (All-is-well alarm)')}</p>
      <p><strong>${tr('Quina condició ha de complir-se perquè soni l’alarma? Què passa quan deixa de complir-se?|¿Qué condición tiene que cumplirse para que suene la alarma? ¿Qué ocurre cuando deja de cumplirse?|What condition must be true for the alarm to sound? What happens when it is no longer true?')}</strong></p>
      <p class="if-video-lang">${tr('Vídeo en castellà.|Vídeo en castellano.|Video in Spanish.')}</p>
    </div>
  </section>
  <section class="if-lesson">
    <div class="if-cardhead"><code>IF</code><h2>${tr('Una condició, una acció|Una condición, una acción|One condition, one action')}</h2></div>
    <p>${tr('Si el vehicle supera els 120 km/h, emet un avís sonor breu. El velocímetre comprova la velocitat cada segon.|Si el vehículo supera los 120 km/h, emite un aviso sonoro breve. El velocímetro comprueba la velocidad cada segundo.|If the vehicle exceeds 120 km/h, it gives a short audible warning. The speedometer checks the speed every second.')}</p>
    <div class="if-split">
      <div class="if-control">
        <div class="if-speedometer" id="ifSpeedGauge">
          <div class="if-speed-track"><div id="ifSpeedFill" class="if-speed-fill"></div><i class="if-speed-limit" aria-hidden="true"></i></div>
          <div class="if-scale"><span>0</span><span>120</span><span>180 km/h</span></div>
          <div class="if-speed-reading"><output id="ifSpeedValue" for="ifSpeed">100</output><span>km/h</span></div>
          <div class="if-speed-limit-label">${tr('Límit de l’exemple|Límite del ejemplo|Example limit')} · 120 km/h</div>
        </div>
        <label for="ifSpeed">${tr('Canvia la velocitat|Cambia la velocidad|Change the speed')}</label>
        <input type="range" min="0" max="180" value="100" step="1" id="ifSpeed">
        <div class="if-quick">${[119,120,121,130].map(v=>'<button type="button" data-speed="'+v+'">'+v+' km/h</button>').join('')}</div>
        <div class="if-signal" id="ifSpeedSignal" aria-hidden="true"><span>◖))</span> <b>${tr('AVÍS|AVISO|WARNING')}</b></div>
        <div class="if-sound-row"><button type="button" id="ifSpeedSound" aria-pressed="false">${tr('Activa el so|Activar sonido|Enable sound')}</button><button type="button" id="ifResetSpeed">${tr('Reinicia|Reiniciar|Reset')}</button></div>
        <p class="if-example" id="ifSpeedSoundNote">${tr('L’avís visual funciona encara que el so estigui desactivat.|El aviso visual funciona aunque el sonido esté desactivado.|The visual warning works even when sound is disabled.')}</p>
      </div>
      <div>
        <div class="if-question"><strong>${tr('La velocitat supera els 120 km/h?|¿La velocidad supera los 120 km/h?|Is the speed above 120 km/h?')}</strong><div class="if-eval" id="ifSpeedEval"></div><span class="if-badge" id="ifSpeedTruth"></span></div>
        <div class="if-down" aria-hidden="true">↓</div>
        <div class="if-branches">
          <div class="if-branch" id="ifSpeedYes"><span class="if-badge" data-state="true">${yes}</span><strong>IF</strong><span>${tr('Emetre un xiulet breu|Emitir un pitido breve|Give a short beep')}</span><span id="ifSpeedYesNote" class="if-badge"></span></div>
          <div class="if-branch" id="ifSpeedNo"><span class="if-badge" data-state="false">${no}</span><strong>${tr('Cap acció|Ninguna acción|No action')}</strong><span>${tr('No emet cap xiulet|No emite ningún pitido|No beep')}</span><span id="ifSpeedNoNote" class="if-badge"></span></div>
        </div>
        <div class="if-checkrow"><span class="if-checkdot" id="ifCheckDot" aria-hidden="true"></span><strong>${tr('Comprovació automàtica cada 1 s|Comprobación automática cada 1 s|Automatic check every 1 s')}</strong></div>
        <p class="if-example" id="ifCheckCount"></p>
        <p id="ifSpeedMessage" class="if-message" aria-live="polite"></p>
        <p class="if-example">${tr('Prova 121 km/h, espera uns segons i baixa a 120 km/h. El programa torna a comprovar la condició a cada volta del bucle.|Prueba 121 km/h, espera unos segundos y baja a 120 km/h. El programa vuelve a comprobar la condición en cada vuelta del bucle.|Try 121 km/h, wait a few seconds and lower it to 120 km/h. The program checks the condition again on every iteration of the loop.')}</p>
      </div>
    </div>
    <div class="if-challenge"><h3>${answer}</h3><p>${tr('En tres comprovacions consecutives, la velocitat és de 125, 120 i 130 km/h. Quants avisos s’emeten?|En tres comprobaciones consecutivas, la velocidad es de 125, 120 y 130 km/h. ¿Cuántos avisos se emiten?|In three consecutive checks, the speed is 125, 120 and 130 km/h. How many warnings are emitted?')}</p>${options('ifQuiz1',[tr('Un|Uno|One'),tr('Dos|Dos|Two'),tr('Tres|Tres|Three')])}</div>
    ${codePanel('ifSpeed',tr('La velocitat és una dada de prova. Un brunzidor passiu compatible al pin 8 emet un xiulet de 200 ms. delay(1000) fa que es comprovi la condició aproximadament cada segon.|La velocidad es un dato de prueba. Un buzzer pasivo compatible en el pin 8 emite un pitido de 200 ms. delay(1000) hace que se compruebe la condición aproximadamente cada segundo.|The speed is a test value. A compatible passive buzzer on pin 8 emits a 200 ms beep. delay(1000) causes the condition to be checked approximately every second.'))}
  </section>
  <section class="if-lesson">
    <div class="if-cardhead"><code>IF / ELSE</code><h2>${tr('Dues alternatives|Dos alternativas|Two alternatives')}</h2></div>
    <p>${tr('Si plou, agafem el paraigua. Si no plou, sortim sense paraigua.|Si llueve, cogemos el paraguas. Si no llueve, salimos sin paraguas.|If it rains, take an umbrella. Otherwise, go out without one.')}</p>
    <div class="if-split">
      <div class="if-control">
        <p><strong>${tr('Quin temps fa?|¿Qué tiempo hace?|What is the weather like?')}</strong></p>
        <div class="if-weather">
          <button type="button" id="ifSun" aria-pressed="true"><span class="if-emoji" aria-hidden="true">☀️</span>${tr('No plou|No llueve|No rain')}</button>
          <button type="button" id="ifRain" aria-pressed="false"><span class="if-emoji" aria-hidden="true">🌧️</span>${tr('Plou|Llueve|Raining')}</button>
        </div>
        <div class="if-weather-scene" id="ifWeatherScene"><span class="if-emoji" id="ifWeatherIcon" aria-hidden="true"></span><p id="ifWeatherAction" aria-live="polite"></p></div>
      </div>
      <div>
        <div class="if-question"><strong>${tr('Plou?|¿Llueve?|Is it raining?')}</strong><span class="if-badge" id="ifWeatherTruth"></span></div>
        <div class="if-down" aria-hidden="true">↓</div>
        <div class="if-branches">
          <div class="if-branch" id="ifRainBranch"><span class="if-badge" data-state="true">${yes}</span><strong>IF</strong><span class="if-emoji" aria-hidden="true">☂️</span><span>${tr('Agafar el paraigua|Coger el paraguas|Take an umbrella')}</span><span class="if-badge" id="ifRainNote"></span></div>
          <div class="if-branch" id="ifSunBranch"><span class="if-badge" data-state="false">${no}</span><strong>ELSE</strong><span class="if-emoji" aria-hidden="true">🚶</span><span>${tr('Sortir sense paraigua|Salir sin paraguas|Go out without an umbrella')}</span><span class="if-badge" id="ifSunNote"></span></div>
        </div>
        <p class="if-message" id="ifWeatherMessage" aria-live="polite"></p>
      </div>
    </div>
    <div class="if-challenge"><h3>${answer}</h3><p>${tr('Si la condició de l’if és falsa, quin bloc s’executa?|Si la condición del if es falsa, ¿qué bloque se ejecuta?|If the if condition is false, which block runs?')}</p>${options('ifQuiz2',['if','else',tr('Cap dels dos|Ninguno de los dos|Neither')])}</div>
    ${codePanel('ifRain',tr('Al projecte 2 substituïm la pregunta «Plou?» per «El polsador està premut?». Amb la resistència pull-down, el pin 2 llegeix HIGH si premem el polsador i LOW si no. El LED del pin 3 representa l’acció escollida.|En el proyecto 2 sustituimos la pregunta «¿Llueve?» por «¿Está pulsado el botón?». Con la resistencia pull-down, el pin 2 lee HIGH si pulsamos el botón y LOW si no. El LED del pin 3 representa la acción elegida.|In project 2 we replace “Is it raining?” with “Is the button pressed?”. With the pull-down resistor, pin 2 reads HIGH when pressed and LOW otherwise. The LED on pin 3 represents the chosen action.'))}
  </section>
  <section class="if-lesson">
    <div class="if-cardhead"><code>IF / ELSE IF / ELSE</code><h2>${tr('Diverses alternatives|Varias alternativas|Several alternatives')}</h2></div>
    <p>${tr('Triem una llum d’avís segons la distància d’un obstacle. Les condicions es comproven de dalt a baix.|Elegimos una luz de aviso según la distancia de un obstáculo. Las condiciones se comprueban de arriba abajo.|Choose a warning light based on the distance to an obstacle. Conditions are checked from top to bottom.')}</p>
    <div class="if-split">
      <div class="if-control">
        <div class="if-value"><label for="ifDistance">${tr('Distància a l’obstacle|Distancia al obstáculo|Distance to obstacle')}</label><output id="ifDistanceValue" for="ifDistance">35 cm</output></div>
        <input type="range" min="2" max="150" value="35" step="1" id="ifDistance">
        <div class="if-scale"><span>2 cm</span><span>150 cm</span></div>
        <div class="if-bar" aria-hidden="true"><span class="if-pointer" id="ifDistancePointer"></span></div>
        <div class="if-zones">
          <span><i class="if-zone-dot" style="background:#cf4447"></i>≤ 20 cm</span><span><i class="if-zone-dot" style="background:#e0ad36"></i>21–100 cm</span><span><i class="if-zone-dot" style="background:#209670"></i>&gt; 100 cm</span>
        </div>
        <div class="if-quick">${[15,20,21,100,101].map(v=>'<button type="button" data-distance="'+v+'">'+v+' cm</button>').join('')}</div>
        <div class="if-lights">
          ${[tr('Vermell|Rojo|Red'),tr('Ambre|Ámbar|Amber'),tr('Verd|Verde|Green')].map((name,j)=>'<div class="if-light" id="ifLight'+j+'" style="--lamp:'+['#ff5545','#ffbf30','#16bd79'][j]+'"><i class="bulb" aria-hidden="true"></i><strong>'+name+'</strong><span id="ifLightState'+j+'"></span></div>').join('')}
        </div>
      </div>
      <div>
        <div class="if-chain">
          <div class="if-chain-row" id="ifChain0"><div><strong>IF · ${tr('Distància ≤ 20 cm|Distancia ≤ 20 cm|Distance ≤ 20 cm')}</strong><div class="if-test" id="ifChainTest0"></div></div><span class="if-badge" id="ifChainBadge0"></span><div class="if-result" id="ifChainResult0"></div></div>
          <div class="if-chain-row" id="ifChain1"><div><strong>ELSE IF · ${tr('Distància ≤ 100 cm|Distancia ≤ 100 cm|Distance ≤ 100 cm')}</strong><div class="if-test" id="ifChainTest1"></div></div><span class="if-badge" id="ifChainBadge1"></span><div class="if-result" id="ifChainResult1"></div></div>
          <div class="if-chain-row" id="ifChain2"><div><strong>ELSE · ${tr('En els altres casos|En los demás casos|All other cases')}</strong></div><span class="if-badge" id="ifChainBadge2"></span><div class="if-result" id="ifChainResult2"></div></div>
        </div>
        <p class="if-message" id="ifDistanceMessage" aria-live="polite"></p>
        <p class="if-example">${tr('Només s’executa la primera branca que compleix la condició. Si totes són falses, s’executa l’else.|Solo se ejecuta la primera rama cuya condición se cumple. Si todas son falsas, se ejecuta el else.|Only the first branch whose condition is true runs. If all conditions are false, the else branch runs.')}</p>
      </div>
    </div>
    <div class="if-challenge"><h3>${answer}</h3><p>${tr('L’obstacle és a 15 cm. Tot i que 15 també és menor que 100, quin LED s’encén?|El obstáculo está a 15 cm. Aunque 15 también es menor que 100, ¿qué LED se enciende?|The obstacle is 15 cm away. Although 15 is also less than 100, which LED turns on?')}</p>${options('ifQuiz3',[tr('Només el vermell|Solo el rojo|Only red'),tr('Només l’ambre|Solo el ámbar|Only amber'),tr('Vermell i ambre|Rojo y ámbar|Red and amber')])}</div>
    ${codePanel('ifDist',tr('Tres LED externs amb les seves resistències, als pins 3, 4 i 5. Fem servir la distància seleccionada com a dada de prova; en un muntatge real, el sensor del projecte 4 proporcionaria aquesta dada.|Tres LED externos con sus resistencias, en los pines 3, 4 y 5. Usamos la distancia seleccionada como dato de prueba; en un montaje real, el sensor del proyecto 4 proporcionaría ese dato.|Three external LEDs with their resistors on pins 3, 4 and 5. We use the selected distance as a test value; in a real circuit, the project 4 sensor would provide this reading.'))}
  </section>
</div>`;
  const run = tr('S’executa|Se ejecuta|Runs'), notRun = tr('No s’executa|No se ejecuta|Does not run'), skip = tr('No es comprova|No se comprueba|Not checked'), none = tr('Sense acció|Sin acción|No action');
  function badge(id, label, state) { $(id).textContent=label; $(id).dataset.state=state; }
  function branch(id, note, active, empty=false) {
    $(id).classList.toggle('active',active);
    badge(note,active?(empty?none:run):notRun,active?'true':'skip');
  }
  let checks=0,lastCondition=null,speedAudio=null, soundOn=false;
  function showSpeed(){
    const v=Number($('ifSpeed').value);
    $('ifSpeedValue').textContent=v;
    $('ifSpeedFill').style.width=(v/180*100)+'%';
    $('ifSpeedGauge').classList.toggle('over',v>120);
    $('ifSpeedCode').textContent='int VELOCIDAD = '+v+';\n\nvoid setup() {\n  pinMode(8, OUTPUT);\n}\n\nvoid loop() {\n  if (VELOCIDAD > 120) {\n    tone(8, 1000, 200);\n  }\n  delay(1000);\n}';
    $('ifSpeedCopy').textContent=copy;
  }
  function beep(){
    if(!soundOn||!speedAudio||speedAudio.state!=='running')return;
    try {
      const o=speedAudio.createOscillator(),g=speedAudio.createGain(),now=speedAudio.currentTime;
      o.type='sine';o.frequency.value=1000;g.gain.setValueAtTime(0.06,now);
      g.gain.exponentialRampToValueAtTime(0.001,now+0.19);
      o.connect(g);g.connect(speedAudio.destination);o.start(now);o.stop(now+0.2);
    } catch(e){}
  }
  function pulse(id){
    const el=$(id);el.classList.remove('pulse');void el.offsetWidth;el.classList.add('pulse');
  }
  function checkSpeed(){
    const v=Number($('ifSpeed').value), cond=v>120;
    checks++;
    $('ifSpeedEval').textContent=v+' > 120';
    badge('ifSpeedTruth',cond?yes:no,String(cond));
    branch('ifSpeedYes','ifSpeedYesNote',cond);
    branch('ifSpeedNo','ifSpeedNoNote',!cond,true);
    if(lastCondition!==cond){
      $('ifSpeedMessage').textContent=cond?tr('La condició és certa: s’emet un avís a cada comprovació.|La condición es verdadera: se emite un aviso en cada comprobación.|The condition is true: a warning is emitted on each check.'):tr('La condició és falsa: no s’emet cap avís, però el programa continua comprovant-la.|La condición es falsa: no se emite ningún aviso, pero el programa sigue comprobándola.|The condition is false: no warning is emitted, but the program keeps checking.');
      lastCondition=cond;
    }
    $('ifCheckCount').textContent=tr('Comprovacions|Comprobaciones|Checks')+': '+checks+' · '+tr('Última velocitat llegida|Última velocidad leída|Last speed checked')+': '+v+' km/h';
    pulse('ifCheckDot');
    $('ifSpeedSignal').classList.remove('pulse');
    if(cond){pulse('ifSpeedSignal');beep()}
  }
  $('ifSpeed').oninput=showSpeed;
  app.querySelectorAll('[data-speed]').forEach(b=>b.onclick=()=>{$('ifSpeed').value=b.dataset.speed;showSpeed()});
  $('ifResetSpeed').onclick=()=>{$('ifSpeed').value=100;checks=0;lastCondition=null;showSpeed();checkSpeed()};
  $('ifSpeedSound').onclick=async()=>{
    if(soundOn){soundOn=false;$('ifSpeedSound').setAttribute('aria-pressed','false');$('ifSpeedSound').textContent=tr('Activa el so|Activar sonido|Enable sound');$('ifSpeedSoundNote').textContent=tr('L’avís visual funciona encara que el so estigui desactivat.|El aviso visual funciona aunque el sonido esté desactivado.|The visual warning works even when sound is disabled.');return}
    try {
      const AC=window.AudioContext||window.webkitAudioContext;
      if(!AC)throw Error('audio');
      if(!speedAudio)speedAudio=new AC();
      await speedAudio.resume();
      if(!$('ifSpeedSound'))return;
      soundOn=true;$('ifSpeedSound').setAttribute('aria-pressed','true');$('ifSpeedSound').textContent=tr('Desactiva el so|Desactivar sonido|Disable sound');
      $('ifSpeedSoundNote').textContent=tr('L’avís visual i el so coincideixen en cada comprovació.|El aviso visual y el sonido coinciden en cada comprobación.|The visual warning and sound occur together on each check.');
    }catch(e){if($('ifSpeedSoundNote'))$('ifSpeedSoundNote').textContent=tr('El navegador no ha pogut activar el so. L’avís visual continua funcionant.|El navegador no ha podido activar el sonido. El aviso visual sigue funcionando.|The browser could not enable sound. The visual warning still works.')}
  };
  endParking=()=>{clearInterval(timer);soundOn=false;if(speedAudio)try{speedAudio.close().catch(()=>{})}catch(e){}};
  function drawWeather(rain){
    $('ifSun').setAttribute('aria-pressed',String(!rain));$('ifRain').setAttribute('aria-pressed',String(rain));
    $('ifWeatherScene').classList.toggle('rain',rain);
    $('ifWeatherIcon').textContent=rain?'☂️':'🚶';
    $('ifWeatherAction').textContent=rain?tr('Sortim amb paraigua|Salimos con paraguas|We go out with an umbrella'):tr('Sortim sense paraigua|Salimos sin paraguas|We go out without an umbrella');
    badge('ifWeatherTruth',rain?yes:no,String(rain));
    branch('ifRainBranch','ifRainNote',rain);branch('ifSunBranch','ifSunNote',!rain);
    $('ifWeatherMessage').textContent=rain?tr('Plou: la condició és certa. S’executa l’if i no l’else.|Llueve: la condición es verdadera. Se ejecuta el if y no el else.|It is raining: the condition is true. The if branch runs, not the else.'):tr('No plou: la condició és falsa. S’executa l’else en lloc de l’if.|No llueve: la condición es falsa. Se ejecuta el else en lugar del if.|It is not raining: the condition is false. The else branch runs instead of the if.');
  }
  $('ifRain').onclick=()=>drawWeather(true);$('ifSun').onclick=()=>drawWeather(false);
  $('ifRainCode').textContent='void setup() {\n  pinMode(2, INPUT);\n  pinMode(3, OUTPUT);\n}\n\nvoid loop() {\n  if (digitalRead(2) == HIGH) {\n    digitalWrite(3, HIGH);\n  } else {\n    digitalWrite(3, LOW);\n  }\n}';
  const displayNames=[tr('LED vermell|LED rojo|Red LED'),tr('LED ambre|LED ámbar|Amber LED'),tr('LED verd|LED verde|Green LED')];
  function drawDistance(){
    const d=Number($('ifDistance').value), j=d<=20?0:d<=100?1:2;
    $('ifDistanceValue').textContent=d+' cm';$('ifDistancePointer').style.left=((d-2)/148*100)+'%';
    for(let k=0;k<3;k++){
      const active=k===j;
      $('ifLight'+k).classList.toggle('active',active);
      $('ifLightState'+k).textContent=active?enc:apa;
      $('ifChain'+k).classList.toggle('active',active);
      if(k<2) {
        const skipped=k>j;
        $('ifChainTest'+k).textContent=skipped?'—':d+' ≤ '+(k===0?20:100);
        badge('ifChainBadge'+k,skipped?skip:active?yes:no,skipped?'skip':String(active));
      } else badge('ifChainBadge2',active?run:notRun,active?'true':'skip');
      $('ifChainResult'+k).textContent=active?run+' · '+displayNames[k]:notRun;
    }
    $('ifDistanceMessage').textContent=j===0?tr('La primera condició és certa. Encara que la segona també seria certa, ja no es comprova.|La primera condición es verdadera. Aunque la segunda también sería verdadera, ya no se comprueba.|The first condition is true. Although the second would also be true, it is not checked.'):j===1?tr('La primera condició és falsa i la segona és certa: només s’encén el LED ambre.|La primera condición es falsa y la segunda es verdadera: solo se enciende el LED ámbar.|The first condition is false and the second is true: only the amber LED turns on.'):tr('Les dues condicions són falses: s’executa l’else i s’encén el LED verd.|Las dos condiciones son falsas: se ejecuta el else y se enciende el LED verde.|Both conditions are false: the else branch runs and the green LED turns on.');
    const write=k=>[3,4,5].map((p,l)=>'    digitalWrite('+p+', '+(l===k?'HIGH':'LOW')+');').join('\n');
    $('ifDistCode').textContent='int DISTANCIA = '+d+';\n\nvoid setup() {\n  pinMode(3, OUTPUT);\n  pinMode(4, OUTPUT);\n  pinMode(5, OUTPUT);\n}\n\nvoid loop() {\n  if (DISTANCIA <= 20) {\n'+write(0)+'\n  } else if (DISTANCIA <= 100) {\n'+write(1)+'\n  } else {\n'+write(2)+'\n  }\n}';
    $('ifDistCopy').textContent=copy;
  }
  $('ifDistance').oninput=drawDistance;
  app.querySelectorAll('[data-distance]').forEach(b=>b.onclick=()=>{$('ifDistance').value=b.dataset.distance;drawDistance()});
  function quiz(id,correct,feedback){
    const btns=$(id).querySelectorAll('button[data-choice]');
    btns.forEach((b,k)=>b.onclick=()=>{
      btns.forEach(o=>{o.classList.remove('good','bad');o.setAttribute('aria-pressed','false')});
      b.classList.add(k===correct?'good':'bad');b.setAttribute('aria-pressed','true');
      $(id+'Result').textContent=(k===correct?tr('Correcte!|¡Correcto!|Correct!'):tr('Revisa la condició.|Revisa la condición.|Check the condition.'))+' '+feedback;
    });
  }
  quiz('ifQuiz1',1,tr('125 > 120 i 130 > 120 són certes. 120 > 120 és falsa. Dos avisos, un a cada comprovació certa.|125 > 120 y 130 > 120 son verdaderas. 120 > 120 es falsa. Dos avisos, uno en cada comprobación verdadera.|125 > 120 and 130 > 120 are true. 120 > 120 is false. Two warnings, one on each true check.'));
  quiz('ifQuiz2',1,tr('L’else s’executa quan la condició de l’if és falsa.|El else se ejecuta cuando la condición del if es falsa.|The else branch runs when the if condition is false.'));
  quiz('ifQuiz3',0,tr('15 ≤ 20 és cert. No es comprova l’else if.|15 ≤ 20 es verdadero. No se comprueba el else if.|15 ≤ 20 is true. The else if is not checked.'));
  ['ifSpeed','ifRain','ifDist'].forEach(id=>$(id+'Copy').onclick=async()=>{
    let ok=false;
    try{await navigator.clipboard.writeText($(id+'Code').textContent);ok=true}
    catch(e){const r=document.createRange();r.selectNodeContents($(id+'Code'));const s=getSelection();s.removeAllRanges();s.addRange(r);try{ok=document.execCommand('copy')}catch(e){}}
    $(id+'Copy').textContent=ok?tr('Copiat ✓|Copiado ✓|Copied ✓'):'Ctrl + C';
  });
  showSpeed();checkSpeed();timer=setInterval(checkSpeed,1000);drawWeather(false);drawDistance();
}

function renderForLab(titles) {
  const tr=T;
  const students=["Lucía","Marc","Alejandro","Júlia","Daniel","Emma","Hugo","Martina","Pau","Sofía","Adrián","Laia","David","Claudia","Nil","Sara","Eric","Alba","Álex","Nora"].map((name,k)=>({num:k+1,name}));
  const players=[[1,"Joan Garcia"],[2,"João Cancelo"],[3,"Alejandro Balde"],[4,"Brian Fariñas"],[5,"Pau Cubarsí"],[6,"Gavi"],[7,"Fermín López"],[8,"Pedri"],[9,"Gabriel Jesus"],[10,"Lamine Yamal"],[11,"Raphinha"],[12,"Xavi Espart"],[13,"Wojciech Szczęsny"],[14,"Karim Adeyemi"],[15,"Andreas Christensen"],[16,"Rodri"],[17,"Anthony Gordon"],[18,"Gerard Martín"],[19,"Roony Bardghji"],[20,"Dani Olmo"],[21,"Frenkie de Jong"],[22,"Marc Bernal"],[23,"Jules Koundé"],[24,"Eric Garcia"],[25,"Dominik Livaković"],[27,"Jesse Bisiwu"],[29,"Hamza Abdelkarim"]].map(([num,name])=>({num,name}));
  const labels=[tr('Inicialització|Inicialización|Initialisation'),tr('Comprova la condició|Comprueba la condición|Check the condition'),tr('Executa l’acció|Ejecuta la acción|Run the action'),tr('Incrementa i|Incrementa i|Increment i')];
  const next=tr('Següent nom|Siguiente nombre|Next name'), one=tr('Pas següent|Paso siguiente|Next step'), play=tr('Automàtic|Automático|Automatic'), pause=tr('Pausa|Pausa|Pause'), reset=tr('Reinicia|Reiniciar|Reset'), speak=tr('Activa la veu|Activar voz|Enable voice'), mute=tr('Desactiva la veu|Desactivar voz|Disable voice');
  let active=null, voice=false;
  const voiceAvailable=typeof window!=='undefined'&&'speechSynthesis' in window&&typeof SpeechSynthesisUtterance!=='undefined';
  function card(id,data,football){
    const n=data.length;
    return `
    <section class="for-lesson ${football?'for-football':''}" id="${id}Section">
      <div class="for-head">
        <h2>${football?tr('Presentació de la plantilla al Camp Nou|Presentación de la plantilla en el Camp Nou|Squad presentation at Camp Nou'):tr('Passem llista|Pasamos lista|Calling the roll')}</h2>
        <p>${football?tr('Imaginem el locutor que presenta els jugadors un darrere l’altre. Anirà recorrent la llista de la plantilla i anunciarà el dorsal i el nom de cadascun.|Imagina al speaker presentando a los jugadores uno tras otro. Irá recorriendo la lista de la plantilla y anunciando el dorsal y el nombre de cada uno.|Imagine the stadium announcer introducing the players one after another. They go through the squad list announcing each player’s shirt number and name.'):tr('Tenim una classe de 20 alumnes amb noms ficticis. Comencem pel número 1, diem el seu nom i passem al següent.|Tenemos una clase de 20 alumnos con nombres ficticios. Empezamos por el número 1, decimos su nombre y pasamos al siguiente.|We have a class of 20 students with fictional names. Start at number 1, call their name, and go to the next student.')}</p>
        ${football?'<p class="for-source">'+tr('Plantilla 2026/27, dorsals confirmats el 2/9/2026. |Plantilla 2026/27, dorsales confirmados el 2/9/2026. |2026/27 squad, shirt numbers confirmed on 2 Sep 2026. ')+'<a href="https://www.fcbarcelona.es/es/futbol/primer-equipo/noticias/4570894/los-dorsales-del-primer-equipo-202627-confirmados" target="_blank" rel="noopener noreferrer">'+tr('Font oficial del FC Barcelona|Fuente oficial del FC Barcelona|Official FC Barcelona source')+' ↗</a></p>':''}
      </div>
      <div class="for-layout">
        <div class="for-roster">
          <div class="for-statushead"><span>${football?tr('Jugadors presentats|Jugadores presentados|Players announced'):tr('Alumnes cridats|Alumnos llamados|Students called')}</span><strong id="${id}Count">0 / ${n}</strong></div>
          <div class="for-progress" role="progressbar" aria-label="${tr('Progrés del bucle|Progreso del bucle|Loop progress')}" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="0" id="${id}Progress"><span id="${id}Fill"></span></div>
          <div class="for-now" aria-live="polite">
            <span id="${id}NowLabel"></span>
            <strong id="${id}NowName">—</strong>
          </div>
          <ol class="for-list">
            ${data.map((r,j)=>'<li id="'+id+'Row'+j+'"><span class="for-number">'+r.num+'</span><span class="for-person">'+r.name+'</span><b class="for-mark" id="'+id+'Mark'+j+'" aria-hidden="true"></b><span class="for-sr" id="'+id+'Sr'+j+'"></span></li>').join('')}
          </ol>
          ${football?'<p class="for-note">'+tr('El comptador i indica la posició a la llista, no el dorsal. No hi ha cap jugador amb el 26 ni el 28.|El contador i indica la posición en la lista, no el dorsal. No hay jugadores con el 26 ni el 28.|The counter i is the position in the list, not the shirt number. No players wear 26 or 28.')+'</p>':''}
        </div>
        <div class="for-trace">
          <div class="for-codebox">
            <div class="for-codecap"><span>FOR</span><span>${tr('Estructura del bucle|Estructura del bucle|Loop structure')}</span></div>
            <div class="for-code"><span>for (</span><span id="${id}Code0" class="for-piece">int i = 1</span><span>; </span><span id="${id}Code1" class="for-piece">i &lt;= ${n}</span><span>; </span><span id="${id}Code3" class="for-piece">i++</span><span>) {</span><div class="for-codebody"><span id="${id}Code2" class="for-piece">// ${football?tr('Anuncia el dorsal i el nom|Anunciar dorsal y nombre|Announce number and name'):tr('Digues el nom de l’alumne|Decir el nombre del alumno|Call the student’s name')}</span></div><span>}</span></div>
          </div>
          <div class="for-counters">
            <div><span>${tr('Comptador|Contador|Counter')}</span><strong id="${id}I">i = —</strong></div>
            <div><span>${tr('Condició|Condición|Condition')}</span><strong id="${id}Cond">—</strong></div>
          </div>
          <p class="for-note">${tr('El pas ressaltat és el següent que s’executarà.|El paso resaltado es el siguiente que se ejecutará.|The highlighted step is the next one to run.')}</p>
          <div class="for-flow" aria-label="${tr('Recorregut del bucle|Recorrido del bucle|Loop sequence')}">
            <div class="for-stage" id="${id}Step0"><b>1</b><div><strong>${labels[0]}</strong><span>i = 1 · ${tr('Una sola vegada|Una sola vez|Only once')}</span></div></div>
            <div class="for-arrow" aria-hidden="true">↓</div>
            <div class="for-stage" id="${id}Step1"><b>2</b><div><strong>${labels[1]}</strong><span id="${id}TestLine">i ≤ ${n}</span></div></div>
            <div class="for-exit" id="${id}Exit">${tr('Si és falsa → Fi del bucle|Si es falsa → Fin del bucle|If false → End of loop')}</div>
            <div class="for-arrow" aria-hidden="true">↓ ${tr('Si és certa|Si es verdadera|If true')}</div>
            <div class="for-stage" id="${id}Step2"><b>3</b><div><strong>${labels[2]}</strong><span>${football?tr('Anunciem el jugador|Anunciamos al jugador|Announce the player'):tr('Diem el nom|Decimos el nombre|Call the name')}</span></div></div>
            <div class="for-arrow" aria-hidden="true">↓</div>
            <div class="for-stage" id="${id}Step3"><b>4</b><div><strong>${labels[3]}</strong><span>i++ · ${tr('Sumem 1|Sumamos 1|Add 1')}</span></div></div>
            <div class="for-return">↶ ${tr('Torna al pas 2: comprova la condició|Vuelve al paso 2: comprueba la condición|Return to step 2: check the condition')}</div>
          </div>
          <p class="for-message" id="${id}Msg" aria-live="polite"></p>
          <div class="for-actions">
            <button type="button" class="primary" id="${id}Next">${next}</button><button type="button" id="${id}Step">${one}</button><button type="button" id="${id}Play">${play}</button><button type="button" id="${id}Reset">${reset}</button>
          </div>
          <p class="for-note">${tr('«Següent nom» completa una volta del bucle. «Pas següent» permet seguir cada part del for.|«Siguiente nombre» completa una vuelta del bucle. «Paso siguiente» permite seguir cada parte del for.|“Next name” completes one loop iteration. “Next step” lets you follow each part of the for.')}</p>
        </div>
      </div>
    </section>`;
  }
  app.innerHTML=`
<style>
.forlab{--ink:#142f32;--teal:#006c64;--muted:#52666b;--line:#dce7e1}
.forlab .for-nav{display:flex;gap:8px;flex-wrap:wrap}
.forlab .for-nav a{background:#edf2ed;padding:8px 13px;border-radius:9px}
.forlab .for-nav a[aria-current]{background:var(--teal);color:white}
.forlab .for-intro{font-size:18px;color:var(--muted);max-width:830px}
.forlab .for-lesson{margin:22px 0;padding:24px;border:1px solid #d5e0da;border-radius:18px}
.forlab .for-head h2{margin:0 0 8px;font-size:26px}
.forlab .for-head p{margin:0 0 15px}
.forlab .for-head .for-source{font-size:13px;color:var(--muted)}
.forlab .for-source a,.forlab .for-link{color:#006c64;text-decoration:underline}
.forlab .for-layout{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);gap:22px;align-items:start}
.forlab .for-roster{min-width:0;background:#f3f7f4;padding:16px;border:1px solid #e0e9e3;border-radius:12px}
.forlab .for-statushead{display:flex;justify-content:space-between;align-items:baseline;gap:6px;flex-wrap:wrap;font-size:14px}
.forlab .for-statushead strong{font:700 19px/1.3 monospace}
.forlab .for-progress{margin:9px 0 13px;border-radius:10px;height:7px;background:#d9e7df;overflow:hidden}
.forlab .for-progress span{display:block;width:0;height:100%;background:#00867e;border-radius:10px;transition:width .2s}
.forlab .for-now{min-height:84px;border-radius:11px;background:#e1eee7;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:11px;margin:12px 0}
.forlab .for-now span{font-size:13px;color:var(--muted)}
.forlab .for-now strong{font-size:22px;line-height:1.28;overflow-wrap:anywhere}
.forlab .for-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;margin:0;padding:0;list-style:none}
.forlab .for-list li{display:flex;align-items:center;gap:6px;margin:0;padding:7px 8px;border:1px solid #dfe7df;border-radius:6px;min-width:0;background:#fff;font-size:14px;min-height:38px;line-height:1.25}
.forlab .for-number{min-width:25px;font:700 13px/1.2 monospace;color:#52666b}
.forlab .for-person{flex:1;min-width:0;overflow-wrap:anywhere}
.forlab .for-mark{font-size:14px;min-width:11px;color:#00867e}
.forlab .for-list li.called{background:#e2eee6;color:#356451;border-color:#d6e7dc}
.forlab .for-list li.current{background:#c9eedb;border-color:#00867e;outline:1px solid #00867e;font-weight:650;color:#123e34}
.forlab .for-list li.current .for-mark{color:#005d50}
.forlab .for-football .for-roster{background:#f3f5fa;border-color:#e0e2ee}
.forlab .for-football .for-now{background:#173049;color:#fff;border-bottom:4px solid #ad3656}
.forlab .for-football .for-now span{color:#d8e6f4}
.forlab .for-football .for-number{border-radius:4px;background:#233e67;color:#fff;padding:5px;text-align:center;border-bottom:2px solid #b63a58}
.forlab .for-football .for-progress span{background:#a13358}
.forlab .for-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.forlab .for-trace{min-width:0}
.forlab .for-codebox{background:#102e33;border-radius:12px;padding:13px 15px;color:#d7f6ec}
.forlab .for-codecap{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;color:#a6d9ce;margin-bottom:9px;font-size:12px}
.forlab .for-codecap span:first-child{font:bold 12px monospace;border:1px solid #4f7772;padding:3px 6px;border-radius:4px}
.forlab .for-code{font:15px/1.9 monospace;overflow-wrap:anywhere}
.forlab .for-codebody{padding-left:12px}
.forlab .for-piece{border-radius:3px;padding:2px}
.forlab .for-piece.active{background:#e2fa8c;color:#163936}
.forlab .for-piece.false{background:#ffd7ca;color:#70281d}
.forlab .for-counters{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:12px 0}
.forlab .for-counters>div{border:1px solid #dbe5df;background:#f3f7f4;border-radius:8px;padding:9px 12px;min-width:0}
.forlab .for-counters span{display:block;font-size:12px;color:#52666b}
.forlab .for-counters strong{display:block;font:700 17px/1.4 monospace;margin-top:3px;overflow-wrap:anywhere}
.forlab .for-flow{padding:10px 0;display:grid;grid-template-columns:minmax(0,1fr);gap:3px}
.forlab .for-stage{display:flex;gap:10px;align-items:center;padding:9px 10px;border:1px solid #dce5df;border-radius:9px;background:#fff;min-width:0}
.forlab .for-stage>b{width:24px;height:24px;display:grid;place-items:center;border-radius:50%;background:#e9efeb;color:#51665c;flex-shrink:0;font:700 14px monospace}
.forlab .for-stage>div{min-width:0}
.forlab .for-stage strong{display:block;font-size:14px;line-height:1.25}
.forlab .for-stage span{display:block;margin-top:3px;font-size:12px;color:var(--muted)}
.forlab .for-stage.active{border:2px solid #00867e;padding:8px 9px;background:#e4f5ea}
.forlab .for-stage.active>b{background:#00867e;color:#fff}
.forlab .for-arrow{font-size:12px;font-weight:650;text-align:center;line-height:1.05;color:#69877d}
.forlab .for-return{border:1px dashed #7fa79b;font-size:12px;color:#366f60;border-radius:8px;padding:6px 9px;text-align:center}
.forlab .for-exit{font-size:12px;color:#637871;padding:2px 6px;text-align:right}
.forlab .for-exit.active{background:#ffe5dc;color:#813723;border-radius:5px;font-weight:700}
.forlab .for-message{font-size:14px;min-height:42px;margin:8px 0 10px}
.forlab .for-actions{display:flex;flex-wrap:wrap;gap:7px}
.forlab .for-actions button{font-size:14px;padding:8px 11px}
.forlab .for-actions button:disabled{opacity:.45}
.forlab .for-note{font-size:13px;color:var(--muted);margin:9px 0 0}
.forlab .for-voice{display:flex;gap:9px;align-items:center;flex-wrap:wrap;margin:15px 0}
.forlab .for-voice button[aria-pressed=true]{background:var(--teal);color:white}
.forlab .for-voice button{font-size:14px}
.forlab .for-quiz{border-top:1px solid #dce7e1;padding-top:15px;margin-top:20px}
.forlab .for-quiz button{margin:3px 4px 3px 0;font-size:14px}
.forlab .for-quiz button.good{background:#c6efd7;color:#164b30}
.forlab .for-quiz button.bad{background:#ffe5dc;color:#813723}
.forlab .for-feedback{font-size:14px;color:#3d5a50;margin:8px 0 0}
.forlab .for-feedback:empty{display:none}
.forlab .for-lesson details{margin:16px 0 0;background:#f5f8f5}
.forlab .for-lesson details summary{color:#006c64;font-size:15px}
.forlab .for-lesson details pre{white-space:pre;max-height:none;overflow-x:auto;font-size:14px;margin-bottom:12px}
.forlab button:focus-visible,.forlab a:focus-visible,.forlab summary:focus-visible{outline:3px solid #1c9989;outline-offset:3px}
@media(max-width:820px){.forlab .for-layout{grid-template-columns:1fr}.forlab .for-lesson{padding:17px}.forlab .for-head h2{font-size:23px}}
@media(max-width:380px){.forlab .for-list li{padding:6px;gap:3px;font-size:12px}.forlab .for-roster{padding:10px}.forlab .for-number{min-width:18px;font-size:11px}}
</style>
<div class="forlab">
  <div class="for-nav"><a href="#14" aria-current="page">${titles[14]}</a><a href="#15">${titles[15]}</a></div>
  <h1>${tr('Què és un bucle for?|¿Qué es un bucle for?|What is a for loop?')}</h1>
  <p class="for-intro">${tr('Un bucle for permet repetir un conjunt d’instruccions mentre es compleix una condició. Normalment utilitza un comptador que canvia a cada volta. Ho veurem amb dues situacions que coneixem bé.|Un bucle for permite repetir un conjunto de instrucciones mientras se cumple una condición. Normalmente utiliza un contador que cambia en cada vuelta. Vamos a verlo con dos situaciones que conocemos bien.|A for loop repeats a set of instructions while a condition is true. It typically uses a counter that changes on each iteration. Let’s see two familiar situations.')}</p>
  <div class="for-voice"><button type="button" id="forVoice" aria-pressed="false">${speak}</button><span class="for-note" id="forVoiceNote">${tr('Opcional: escolta els noms amb la veu del navegador.|Opcional: escucha los nombres con la voz del navegador.|Optional: hear the names with your browser’s voice.')}</span></div>
  ${card('forClass',students,false)}
  ${card('forBarca',players,true)}
  <section class="for-lesson">
    <h2>${tr('Què hem après?|¿Qué hemos aprendido?|What have we learned?')}</h2>
    <div class="for-quiz">
      <p><strong>${tr('Quan el comptador arriba a 21 al bucle de la classe, què passa?|Cuando el contador llega a 21 en el bucle de la clase, ¿qué ocurre?|When the counter reaches 21 in the classroom loop, what happens?')}</strong></p>
      <button type="button" id="forQuiz0">${tr('Cridem l’alumne 21|Llamamos al alumno 21|Call student 21')}</button><button type="button" id="forQuiz1">${tr('El bucle acaba|El bucle termina|The loop ends')}</button><button type="button" id="forQuiz2">${tr('El comptador torna a 1|El contador vuelve a 1|The counter goes back to 1')}</button>
      <p class="for-feedback" id="forQuizResult" aria-live="polite"></p>
    </div>
    <div class="for-quiz">
      <p><strong>${tr('Quants jugadors s’han anunciat quan i arriba a 28 en l’exemple del Camp Nou?|¿Cuántos jugadores se han anunciado cuando i llega a 28 en el ejemplo del Camp Nou?|How many players have been announced when i reaches 28 in the Camp Nou example?')}</strong></p>
      <button type="button" id="forQuizB0">29</button><button type="button" id="forQuizB1">27</button><button type="button" id="forQuizB2">28</button>
      <p class="for-feedback" id="forQuizBResult" aria-live="polite"></p>
    </div>
    <details>
      <summary>${tr('Del bucle for al projecte 3 d’Arduino|Del bucle for al proyecto 3 de Arduino|From the for loop to Arduino project 3')}</summary>
      <p>${tr('Al projecte 3, el comptador no indica un alumne, sinó la brillantor del LED. A cada volta s’actualitza el LED i s’incrementa BRILLO en 1.|En el proyecto 3, el contador no indica un alumno, sino el brillo del LED. En cada vuelta se actualiza el LED y se incrementa BRILLO en 1.|In project 3, the counter is not a student number but the LED brightness. On each iteration the LED is updated and BRILLO increases by 1.')}</p>
      <pre id="forArduinoCode"></pre><a class="for-link" href="#3">${tr('Anar al projecte 3|Ir al proyecto 3|Go to project 3')} →</a>
    </details>
  </section>
</div>`;
  $('forArduinoCode').textContent='int LED = 3;\nint BRILLO;\n\nvoid setup() {\n  pinMode(LED, OUTPUT);\n}\n\nvoid loop() {\n  for (BRILLO = 0; BRILLO < 256; BRILLO++) {\n    analogWrite(LED, BRILLO);\n    delay(15);\n  }\n  for (BRILLO = 255; BRILLO >= 0; BRILLO--) {\n    analogWrite(LED, BRILLO);\n    delay(15);\n  }\n}';
  function say(text){
    if(!voice||!voiceAvailable)return;
    try{const u=new SpeechSynthesisUtterance(text);u.lang=['ca-ES','es-ES','en-GB'][lang];u.rate=0.98;window.speechSynthesis.speak(u)}catch(e){}
  }
  function stop(){
    clearInterval(timer);
    if(active){$(active.id+'Play').textContent=play;active=null}
    if(voiceAvailable)try{window.speechSynthesis.cancel()}catch(e){}
  }
  $('forVoice').disabled=!voiceAvailable;
  if(!voiceAvailable)$('forVoiceNote').textContent=tr('La veu no està disponible en aquest navegador. La simulació visual continua funcionant.|La voz no está disponible en este navegador. La simulación visual sigue funcionando.|Voice is not available in this browser. The visual simulation still works.');
  $('forVoice').onclick=()=>{voice=!voice;$('forVoice').textContent=voice?mute:speak;$('forVoice').setAttribute('aria-pressed',String(voice));if(!voice&&voiceAvailable)window.speechSynthesis.cancel()};
  function sim(id,data,football){
    const n=data.length;
    let i=0,called=0,stage=0,last=-1,truth=null,finished=false,msg='';
    const state={id,advance,draw};
    const pick=()=>data[i-1];
    const label=row=>football?tr('Amb el dorsal |Con el dorsal |Wearing number ')+row.num+'… '+row.name:row.name;
    function draw(){
      $(id+'I').textContent='i = '+(i||'—');
      $(id+'Cond').textContent=truth===null?'—':truth?tr('CERT|VERDADERO|TRUE'):tr('FALS|FALSO|FALSE');
      $(id+'TestLine').textContent=(i||'i')+' ≤ '+n;
      $(id+'Count').textContent=called+' / '+n;
      $(id+'Fill').style.width=(called/n*100)+'%';
      $(id+'Progress').setAttribute('aria-valuenow',String(called));
      $(id+'Msg').textContent=msg;
      $(id+'Exit').classList.toggle('active',finished);
      for(let j=0;j<4;j++){
        $(id+'Step'+j).classList.toggle('active',!finished&&stage===j);
        $(id+'Code'+j).classList.toggle('active',!finished&&stage===j);
        $(id+'Code'+j).classList.toggle('false',finished&&j===1);
      }
      for(let j=0;j<n;j++){
        const current=!finished&&i===j+1,done=j<called;
        $(id+'Row'+j).classList.toggle('current',current);
        $(id+'Row'+j).classList.toggle('called',done);
        $(id+'Mark'+j).textContent=current?'←':done?'✓':'';
        $(id+'Sr'+j).textContent=current?tr('Seleccionat|Seleccionado|Selected'):done?tr('Ja anunciat|Ya anunciado|Already announced'):'';
      }
      const row=pick();
      if(finished){$(id+'NowLabel').textContent=tr('Fi del bucle|Fin del bucle|End of loop');$(id+'NowName').textContent=tr('Llista completada!|¡Lista completada!|List completed!')}
      else if(stage===3&&last>=0){$(id+'NowLabel').textContent=football?tr('Presentant el jugador|Presentando al jugador|Introducing player'):tr('Dient el nom|Diciendo el nombre|Calling the name');$(id+'NowName').textContent=label(data[last])}
      else {$(id+'NowLabel').textContent=tr('Següent de la llista|Siguiente de la lista|Next on the list');$(id+'NowName').textContent=row?label(row):i===0?label(data[0]):'—'}
      for (const type of ['Next','Step','Play'])$(id+type).disabled=finished;
    }
    function advance(speech=true){
      if(finished)return;
      if(stage===0){i=1;stage=1;truth=null;msg=tr('Assignem 1 al comptador i. Això només passa al principi.|Asignamos 1 al contador i. Esto solo ocurre al principio.|Set counter i to 1. This happens only at the beginning.')}
      else if(stage===1){
        truth=i<=n;
        if(truth){stage=2;msg=i+' ≤ '+n+' → '+tr('Cert: executem el bloc del for.|Verdadero: ejecutamos el bloque del for.|True: run the for loop body.')}
        else{finished=true;msg=i+' > '+n+' → '+tr('La condició és falsa; sortim del for.|La condición es falsa; salimos del for.|The condition is false; exit the for loop.');if(active===state)stop()}
      }else if(stage===2){
        const row=pick();last=i-1;called++;
        stage=3;msg=(football?tr('Anunciem: |Anunciamos: |Announce: '):tr('Diem: |Decimos: |Call: '))+label(row);
        if(speech)say(label(row));
      }else{
        const prev=i;i++;stage=1;truth=null;
        msg=prev+' + 1 = '+i+'. '+tr('Tornem a comprovar la condició.|Volvemos a comprobar la condición.|Check the condition again.');
      }
      draw();
    }
    function whole(){
      stop();
      if(finished)return;
      let limit=5;
      if(stage===3){advance(false)}
      while(!finished&&stage!==3&&limit-->0)advance();
      // Complete the iteration by incrementing i, then exit immediately if the final test fails.
      if(stage===3){advance(false);if(called===n)advance(false)}
    }
    function restart(){
      stop();i=0;called=0;stage=0;last=-1;truth=null;finished=false;
      msg=tr('Comencem inicialitzant el comptador a 1.|Empezamos inicializando el contador a 1.|Start by setting the counter to 1.');
      draw();
    }
    $(id+'Next').onclick=whole;
    $(id+'Step').onclick=()=>{stop();advance()};
    $(id+'Play').onclick=()=>{
      if(active===state){stop();return}
      if(finished)return;
      stop();active=state;$(id+'Play').textContent=pause;
      timer=setInterval(()=>{if(voice&&voiceAvailable&&window.speechSynthesis.speaking)return;advance()},460);
    };
    $(id+'Reset').onclick=restart;
    restart();
    return state;
  }
  sim('forClass',students,false);sim('forBarca',players,true);
  endParking=stop;
  function quiz(prefix,correct,feedback){
    for(let i=0;i<3;i++)$(prefix+i).onclick=()=>{
      for(let j=0;j<3;j++){const b=$(prefix+j);b.classList.remove('good','bad');b.setAttribute('aria-pressed','false')}
      $(prefix+i).classList.add(i===correct?'good':'bad');$(prefix+i).setAttribute('aria-pressed','true');
      $(prefix+'Result').textContent=(i===correct?tr('Correcte!|¡Correcto!|Correct!'):tr('Revisa el comptador.|Revisa el contador.|Check the counter.'))+' '+feedback;
    };
  }
  quiz('forQuiz',1,tr('21 ≤ 20 és fals: no es crida cap alumne amb el número 21.|21 ≤ 20 es falso: no se llama a ningún alumno con el número 21.|21 ≤ 20 is false: no student numbered 21 is called.'));
  quiz('forQuizB',1,tr('Hi ha 27 posicions a la llista. Els dorsals no coincideixen necessàriament amb aquestes posicions.|Hay 27 posiciones en la lista. Los dorsales no coinciden necesariamente con esas posiciones.|There are 27 positions in the list. Shirt numbers do not necessarily match those positions.'));
}

function content(){
const titles=lines(`Inici|Inicio|Home
Llum intermitent|Luz intermitente|Blinking LED
El polsador|El pulsador|Push button
Brillantor del LED|Brillo del LED|LED brightness
Sensor de distància|Sensor de distancia|Distance sensor
Semàfors|Semáforos|Traffic lights
The basics
FAQs
Repàs|Repaso|Review
Errors freqüents|Errores frecuentes|Common mistakes
Exàmens|Exámenes|Exams
Diccionari|Diccionario|Dictionary
Resistències|Resistencias|Resistors
Troba l’error|Encuentra el error|Find the bug
Simulador for|Simulador for|For simulator
Simulador if|Simulador if|If simulator`)
const desc=lines(`Arduino
Controla el ritme amb dues pauses.|Controla el ritmo con dos pausas.|Control the rhythm with two delays.
Llegeix una entrada i pren una decisió.|Lee una entrada y toma una decisión.|Read an input and make a decision.
Regula la llum a mà o amb bucles.|Regula la luz a mano o con bucles.|Control light manually or with loops.
Construeix un avisador d’aparcament.|Construye un avisador de aparcamiento.|Build a parking sensor.
Coordina vehicles i vianants.|Coordina vehículos y peatones.|Coordinate vehicles and pedestrians.
-
-
Practica per projecte o barreja els cinc temes.|Practica por proyecto o mezcla los cinco temas.|Practise one project or mix all five topics.`)
const lessons=lines(`Localitza el LED marcat amb la lletra <b>L</b> a la teva placa Arduino. En el model Arduino Uno, aquest LED està connectat internament al pin digital 13 (D13).|Localiza el LED identificado con la letra <b>L</b> en tu placa Arduino. En el modelo Arduino Uno, este LED está conectado internamente al pin digital 13 (D13).|Find the LED labelled <b>L</b> on your Arduino board. On the Arduino Uno, this LED is wired internally to digital pin 13 (D13).
Configura D13 com a OUTPUT. Escriu HIGH, espera 300 ms, escriu LOW i espera 300 ms més.|Configura D13 como OUTPUT. Escribe HIGH, espera 300 ms, escribe LOW y espera otros 300 ms.|Set D13 to OUTPUT. Write HIGH, wait 300 ms, write LOW and wait another 300 ms.
Suma les dues pauses per obtenir la durada del cicle. loop el torna a començar.|Suma ambas pausas para obtener la duración del ciclo. loop lo reinicia.|Add both delays to find the cycle time. The loop function starts it again.
Fes dos cicles per segon amb pauses iguals.|Haz dos ciclos por segundo con pausas iguales.|Make two cycles per second with equal delays.
Cada cicle dura 500 ms. Utilitza delay(250) dues vegades.|Cada ciclo dura 500 ms. Usa delay(250) dos veces.|Each cycle lasts 500 ms. Use delay(250) twice.
Uneix els carrils a 5 V i GND. Munta el botó sobre la ranura central. Connecta un contacte a 5 V i l’altre a D2.|Une los carriles a 5 V y GND. Monta el botón sobre la ranura central. Conecta un contacto a 5 V y el otro a D2.|Wire the rails to 5 V and GND. Place the button across the centre gap. Connect one contact to 5 V and the other to D2.
Connecta D2 a GND amb 10 kΩ. Aquesta resistència pull-down fixa LOW en repòs. En prémer, D2 rep HIGH.|Conecta D2 a GND con 10 kΩ. Esta resistencia pull-down fija LOW en reposo. Al pulsar, D2 recibe HIGH.|Connect D2 to GND through 10 kΩ. This pull-down holds D2 LOW at rest. Pressing the button makes it HIGH.
De D3 passa per 330 Ω fins a la pota llarga del LED. Uneix la curta a GND. El LED segueix l’estat del botó.|Desde D3 pasa por 330 Ω hasta la pata larga del LED. Une la corta a GND. El LED sigue el estado del botón.|Wire D3 through 330 Ω to the long LED leg. Connect the short leg to GND. The LED follows the button state.
Com apagaràs el LED només mentre prems?|¿Cómo apagarías el LED solo mientras pulsas?|How can you turn the LED off only while pressing?
Canvia la condició a digitalRead(2) == LOW.|Cambia la condición a digitalRead(2) == LOW.|Change the condition to digitalRead(2) == LOW.
Connecta D3 al LED amb 330 Ω en sèrie i el càtode a GND. El símbol ~ indica que el pin admet PWM.|Conecta D3 al LED con 330 Ω en serie y el cátodo a GND. El símbolo ~ indica que el pin admite PWM.|Wire D3 to the LED through 330 Ω and its cathode to GND. The ~ symbol marks a PWM pin.
Extrems del potenciòmetre a 5 V i GND, centre a A0.|Extremos del potenciómetro a 5 V y GND, centro a A0.|Wire the outer terminals to 5 V and GND, the middle to A0.
En mode automàtic, dos for substitueixen el potenciòmetre. BRILLO puja de 0 a 255 i baixa fins a 0 amb pauses de 15 ms.|En modo automático, dos for sustituyen al potenciómetro. BRILLO sube de 0 a 255 y baja hasta 0 con pausas de 15 ms.|In automatic mode two for loops replace the knob. BRILLO rises from 0 to 255 and falls to 0 with 15 ms delays.
Quines lectures donen 128? Quant dura la pujada automàtica?|¿Qué lecturas dan 128? ¿Cuánto dura la subida automática?|Which readings give 128? How long does the automatic rise take?
De 512 a 515 per divisió entera. La pujada dura 256 × 15 = 3840 ms.|De 512 a 515 por división entera. La subida dura 256 × 15 = 3840 ms.|512 to 515 by integer division. The rise takes 256 × 15 = 3840 ms.
HC-SR04 a la placa Arduino Uno. VCC a 5 V, GND a terra, TRIG a D10 i ECHO a D9. Obre el monitor sèrie a 9600 bauds.|HC-SR04 en la placa Arduino Uno. VCC a 5 V, GND a tierra, TRIG a D10 y ECHO a D9. Abre el monitor serie a 9600 baudios.|Connect HC-SR04 VCC to 5 V, GND to ground, TRIG to D10 and ECHO to D9. Open the serial monitor at 9600 baud.
Un pols de 10 µs a TRIG inicia la mesura. pulseIn mesura l’eco. El so recorre 2 cm per cada cm de distància, uns 58,2 µs. Divideix la durada per 58,2.|Un pulso de 10 µs en TRIG inicia la medida. pulseIn mide el eco. El sonido recorre 2 cm por cada cm de distancia, unos 58,2 µs. Divide la duración entre 58,2.|A 10 µs pulse on TRIG starts the measurement. pulseIn times the echo. Sound travels 2 cm per cm of distance in about 58.2 µs. Divide the duration by 58.2.
Prova el LED a D3 amb 330 Ω i un piezo passiu compatible entre D8 i GND. Fins a 100 cm, cada espera dura DISTANCIA × 5 ms. El to es manté a 1000 Hz.|Prueba el LED en D3 con 330 Ω y un piezo pasivo compatible entre D8 y GND. Hasta 100 cm, cada espera dura DISTANCIA × 5 ms. El tono se mantiene a 1000 Hz.|Try an LED on D3 with 330 Ω and a compatible passive piezo between D8 and GND. Up to 100 cm each delay lasts DISTANCIA × 5 ms. Pitch stays at 1000 Hz.
Limita l’avís a 60 cm. Què passa a 40 cm?|Limita el aviso a 60 cm. ¿Qué ocurre a 40 cm?|Limit the alert to 60 cm. What happens at 40 cm?
DISTANCIA <= 60. A 40 cm hi ha dues pauses de 200 ms, 50 ms finals i el temps de mesura.|DISTANCIA <= 60. A 40 cm hay dos pausas de 200 ms, 50 ms finales y el tiempo de medida.|DISTANCIA <= 60. At 40 cm allow two 200 ms delays, another 50 ms and measurement time.
Uneix els cinc càtodes a GND. Cada ànode necessita una resistència pròpia de 470 Ω en sèrie amb el seu pin.|Une los cinco cátodos a GND. Cada ánodo necesita su propia resistencia de 470 Ω en serie con su pin.|Connect all five cathodes to GND. Each anode needs its own 470 Ω resistor in series with its pin.
Vehicles · vermell D8, ambre D9, verd D10. Vianants · vermell D11, verd D12. A setup encén el vermell dels vianants.|Vehículos · rojo D8, ámbar D9, verde D10. Peatones · rojo D11, verde D12. En setup enciende el rojo peatonal.|Vehicles · red D8, amber D9, green D10. Pedestrians · red D11, green D12. Start with pedestrian red in setup.
Segueix les sis fases. En cada canvi hi ha 3 s amb tots dos en vermell. El verd fa deu repeticions de 250 ms apagat i 250 ms encès.|Sigue las seis fases. En cada cambio hay 3 s con ambos en rojo. El verde hace diez repeticiones de 250 ms apagado y 250 ms encendido.|Follow the six phases. Each transition includes 3 s with both lights red. Green flashes ten times, 250 ms off and 250 ms on.
Quant dura una volta? I amb sis repeticions?|¿Cuánto dura una vuelta? ¿Y con seis repeticiones?|How long is one cycle? What if there are six flashes?
10 + 3 + 3 + 10 + 10 × 0,5 + 3 = 34 s. Amb sis, 32 s.|10 + 3 + 3 + 10 + 10 × 0,5 + 3 = 34 s. Con seis, 32 s.|10 + 3 + 3 + 10 + 10 × 0.5 + 3 = 34 s. With six, 32 s.`)
const bank=`Quina funció es repeteix?|¿Qué función se repite?|Which function repeats?;loop();setup();pinMode();setup prepara la placa una vegada.|setup prepara la placa una vez.|setup runs once at startup.
Quin pin controla el LED integrat de la placa Arduino Uno?|¿Qué pin controla el LED integrado de la placa Arduino Uno?|Which pin controls the built-in LED on the Arduino Uno board?;D13;D3;A0;El LED L està connectat a D13.|El LED L está conectado a D13.|The L LED is wired to D13.
300 ms HIGH + 300 ms LOW. Quant dura el cicle?|300 ms HIGH + 300 ms LOW. ¿Cuánto dura el ciclo?|300 ms HIGH + 300 ms LOW. How long is the cycle?;600 ms;300 ms;900 ms;Cal sumar les dues pauses.|Hay que sumar las dos pausas.|Add both delays.
Quina ordre configura la sortida?|¿Qué orden configura la salida?|Which command configures the output?;pinMode(13, OUTPUT);digitalWrite(13, HIGH);delay(13);pinMode defineix la funció del pin.|pinMode define la función del pin.|pinMode sets the pin mode.
Quantes voltes per segon amb dues pauses de 100 ms?|¿Cuántas vueltas por segundo con dos pausas de 100 ms?|How many cycles per second with two 100 ms delays?;5;10;2;1000 / (100 + 100) = 5.
Com llegim el botó?|¿Cómo leemos el botón?|How do we read the button?;digitalRead(2);digitalWrite(2,HIGH);pinMode(2,INPUT);D2 és l’entrada digital.|D2 es la entrada digital.|D2 is the digital input.
Quina resistència fixa LOW en repòs?|¿Qué resistencia fija LOW en reposo?|Which resistor holds LOW at rest?;10 kΩ;330 Ω;10 Ω;La pull-down uneix D2 a GND.|La pull-down une D2 a GND.|The pull-down connects D2 to GND.
Què llegim en prémer?|¿Qué leemos al pulsar?|What do we read when pressed?;HIGH;LOW;512;El botó connecta D2 a 5 V.|El botón conecta D2 a 5 V.|The button connects D2 to 5 V.
Volem que el LED estigui encès quan no premem el polsador. Quina condició hem d’escriure dins de l’if que encén el LED?|Queremos que el LED esté encendido cuando no pulsamos el botón. ¿Qué condición debemos escribir en el if que enciende el LED?|We want the LED to be on when the button is not pressed. What condition should we write in the if statement that turns on the LED?;digitalRead(2) == LOW;digitalRead(2) == HIGH;digitalRead(2) == 5;En el muntatge del projecte 2, quan no premem el polsador, el pin 2 té un valor LOW. Per tant, hem de comprovar aquesta condició per encendre el LED.|En el montaje del proyecto 2, cuando no pulsamos el botón, el pin 2 tiene un valor LOW. Por tanto, debemos comprobar esa condición para encender el LED.|In the project 2 circuit, when the button is not pressed, pin 2 is LOW. Therefore, we must check for this condition to turn on the LED.
Quin pin envia el senyal al LED extern?|¿Qué pin envía la señal al LED externo?|Which pin drives the external LED?;D3;D2;A0;D3 es configura com a OUTPUT.|D3 se configura como OUTPUT.|D3 is set to OUTPUT.
803 / 4 amb enters?|803 / 4 con enteros?|803 / 4 with integers?;200;201;200.75;803 = 4 × 200 + 3. El residu es descarta.|803 = 4 × 200 + 3. Se descarta el resto.|803 = 4 × 200 + 3. Drop the remainder.
Quants valors hi ha de 0 a 255 inclosos?|¿Cuántos valores hay de 0 a 255 incluidos?|How many values from 0 to 255 inclusive?;256;255;254;També comptem el zero.|También contamos el cero.|Count zero too.
Quin és el màxim d’analogRead a la placa Arduino Uno clàssica?|¿Cuál es el máximo de analogRead en la placa Arduino Uno clásica?|What is the maximum analogRead value on a classic Arduino Uno board?;1023;1024;255;10 bits → 2¹⁰ = 1024 → 0…1023.
Quant dura la pujada amb 15 ms per pas?|¿Cuánto dura la subida con 15 ms por paso?|How long is the rise at 15 ms per step?;3840 ms;3825 ms;7680 ms;256 × 15 = 3840 ms.
Quin canvi fa baixar BRILLO a cada volta?|¿Qué cambio reduce BRILLO en cada vuelta?|Which change decreases BRILLO at each step?;BRILLO--;BRILLO++;BRILLO == 0;-- resta una unitat.|-- resta una unidad.|-- subtracts one.
Quin pin rep l’eco?|¿Qué pin recibe el eco?|Which pin receives the echo?;D9;D10;D8;ECHO → D9 · TRIG → D10.
Quin temps mesura pulseIn en aquest programa?|¿Qué tiempo mide pulseIn en este programa?|What does pulseIn time in this sketch?;Anada i tornada|Ida y vuelta|Round trip;Només anada|Solo ida|Outward trip only;Pausa del LED|Pausa del LED|LED delay;El so rebota i torna al sensor.|El sonido rebota y vuelve al sensor.|Sound reflects back to the sensor.
A 30 cm, quant dura cada espera variable?|A 30 cm, ¿cuánto dura cada espera variable?|At 30 cm, how long is each variable delay?;150 ms;30 ms;300 ms;30 × 5 = 150 ms.
A 100 cm amb la versió LED, què passa?|A 100 cm con la versión LED, ¿qué sucede?|At 100 cm in LED mode, what happens?;Parpelleja|Parpadea|It flashes;Apagat|Apagado|Off;Encès fix|Encendido fijo|Steady on;DISTANCIA <= 100 inclou el límit.|DISTANCIA <= 100 incluye el límite.|DISTANCIA <= 100 includes the boundary.
Què varia quan ens apropem de 80 a 20 cm?|¿Qué varía al acercarnos de 80 a 20 cm?|What changes as we move from 80 to 20 cm?;Ritme|Ritmo|Beep rate;To|Tono|Pitch;Pin;El to es manté a 1000 Hz i les pauses s’escurcen.|El tono sigue a 1000 Hz y las pausas se acortan.|Pitch stays at 1000 Hz and delays get shorter.
Quant dura el verd intermitent?|¿Cuánto dura el verde intermitente?|How long does flashing green last?;5 s;2.5 s;10 s;10 × (250 + 250) = 5000 ms.
Què veiem al segon 14?|¿Qué vemos en el segundo 14?|What do we see at 14 seconds?;Dos vermells|Dos rojos|Both red;Ambre|Ámbar|Amber;Verd de vianants|Verde peatonal|Pedestrian green;La tercera fase va de 13 a 16 s.|La tercera fase va de 13 a 16 s.|Phase three runs from 13 to 16 s.
Quin pin controla el verd dels vianants?|¿Qué pin controla el verde peatonal?|Which pin controls pedestrian green?;D12;D10;D11;VERDE_PEATON = 12.
Quantes resistències de 470 Ω necessitem?|¿Cuántas resistencias de 470 Ω necesitamos?|How many 470 Ω resistors do we need?;5;2;1;Una per LED.|Una por LED.|One per LED.
Quant dura el cicle complet?|¿Cuánto dura el ciclo completo?|How long is a full cycle?;34 s;31 s;29 s;10 + 3 + 3 + 10 + 5 + 3 = 34 s.`.split('\n').map(l=>l.split(';').map(T))
const help=`Arduino Uno · IDE;El microcontrolador executa el programa. Connecta la placa amb un USB de dades. A l’IDE escriu, verifica, selecciona placa i port i carrega el codi. A Tinkercad tria Circuits, codi de text i inicia la simulació.|El microcontrolador ejecuta el programa. Conecta la placa por USB de datos. En el IDE escribe, verifica, selecciona placa y puerto y carga el código. En Tinkercad elige Circuits, código de texto e inicia la simulación.|The microcontroller runs your program. Use a USB data cable. In the IDE write, verify, select board and port and upload. In Tinkercad choose Circuits, text code and start the simulation.
Breadboard · 5 V · GND;Desconnecta la placa abans de cablejar. Cada grup central de cinc forats comparteix connexió. La ranura separa els costats. Comprova els talls dels carrils. No uneixis directament 5 V i GND.|Desconecta la placa antes de cablear. Cada grupo central de cinco agujeros comparte conexión. La ranura separa los lados. Comprueba los cortes de los carriles. Evita unir directamente 5 V y GND.|Disconnect power before wiring. Each central group of five holes is linked. The gap separates the two sides. Check for breaks in the rails. Never directly join 5 V and GND.
LED · INPUT · OUTPUT;Una entrada llegeix un sensor. Una sortida controla un actuador. Per al LED segueix pin → resistència → ànode llarg → càtode curt → GND. La resistència limita el corrent.|Una entrada lee un sensor. Una salida controla un actuador. Para el LED sigue pin → resistencia → ánodo largo → cátodo corto → GND. La resistencia limita la corriente.|An input reads a sensor. An output drives an actuator. Follow pin → resistor → long anode → short cathode → GND. The resistor limits current.
C++ · setup() · loop();setup s’executa una vegada en arrencar. loop es repeteix. Les claus delimiten blocs. Les instruccions acaben amb punt i coma. // introdueix comentaris.|setup se ejecuta una vez al arrancar. loop se repite. Las llaves delimitan bloques. Las instrucciones terminan en punto y coma. // introduce comentarios.|setup runs once at startup. loop repeats. Braces mark blocks. Statements end with a semicolon. // starts a comment.
int · if · else · for;int desa un enter. = assigna i == compara. if tria el bloc si la condició és certa i else cobreix l’altre cas. Un for inicialitza, comprova, executa i actualitza el comptador.|int guarda un entero. = asigna y == compara. if elige el bloque si la condición es cierta y else cubre el otro caso. Un for inicializa, comprueba, ejecuta y actualiza el contador.|int stores an integer. = assigns and == compares. if runs its block when true and else handles the other case. A for loop initialises, checks, runs and updates its counter.
Per què dividim per 4?|¿Por qué dividimos entre 4?|Why divide by 4?;Les lectures de 1020 a 1023 donen 255 per divisió entera. Cada quatre lectures comparteixen sortida.|Las lecturas de 1020 a 1023 dan 255 por división entera. Cada cuatro lecturas comparten salida.|Readings 1020 to 1023 all give 255 by integer division. Four readings share each output.
Què és PWM?|¿Qué es PWM?|What is PWM?;La sortida alterna HIGH i LOW ràpidament. analogWrite determina la fracció del temps que està en HIGH.|La salida alterna HIGH y LOW rápidamente. analogWrite determina la fracción de tiempo en HIGH.|The output switches rapidly between HIGH and LOW. analogWrite sets the fraction of time spent HIGH.
Serial.print o Serial.println?|¿Serial.print o Serial.println?|Serial.print or Serial.println?;Tots dos envien dades. println també acaba la línia.|Ambos envían datos. println también termina la línea.|Both send data. println also ends the line.
Puc utilitzar qualsevol brunzidor?|¿Puedo usar cualquier zumbador?|Can I use any buzzer?;Utilitza un piezo passiu compatible. Consulta el professor abans de connectar un altaveu de baixa impedància.|Usa un piezo pasivo compatible. Consulta al profesor antes de conectar un altavoz de baja impedancia.|Use a compatible passive piezo. Ask your teacher before connecting a low impedance speaker.
La resistència pot anar després del LED?|¿La resistencia puede ir después del LED?|Can the resistor go after the LED?;Sí, si està en sèrie circula el mateix corrent.|Sí, si está en serie circula la misma corriente.|Yes. Components in series carry the same current.
delay o delayMicroseconds?|¿delay o delayMicroseconds?|delay or delayMicroseconds?;delay compta mil·lisegons. delayMicroseconds compta microsegons. Durant la pausa no es torna a llegir el botó.|delay cuenta milisegundos. delayMicroseconds cuenta microsegundos. Durante la pausa no se vuelve a leer el botón.|delay counts milliseconds. delayMicroseconds counts microseconds. The sketch does not read the button again during the delay.
El LED extern no s’encén|El LED externo no se enciende|The external LED stays off;Comprova la polaritat, GND, la resistència i el pin. Prova D13 amb el projecte 1.|Comprueba polaridad, GND, resistencia y pin. Prueba D13 con el proyecto 1.|Check polarity, GND, resistor and pin. Test D13 with project 1.
El botó canvia sol|El botón cambia solo|Random button readings;L’entrada flota. Revisa la pull-down de 10 kΩ entre D2 i GND.|La entrada flota. Revisa la pull-down de 10 kΩ entre D2 y GND.|The input may float. Check the 10 kΩ pull-down between D2 and GND.
El botó sempre marca HIGH|El botón siempre marca HIGH|Button always HIGH;Dues potes poden estar unides internament. Tria contactes que només s’uneixin en prémer.|Dos patas pueden estar unidas internamente. Elige contactos que solo se unan al pulsar.|Two legs may already be linked. Pick contacts that connect only when pressed.
La brillantor no varia|El brillo no cambia|Brightness does not change;Comprova el terminal central a A0, el LED a D3 amb ~ i la divisió per 4 abans d’analogWrite.|Comprueba el terminal central en A0, el LED en D3 con ~ y la división entre 4 antes de analogWrite.|Check the middle terminal on A0, the LED on PWM pin D3 and division by 4 before analogWrite.
El sensor marca 0 cm|El sensor marca 0 cm|Sensor shows 0 cm;Si no arriba l’eco, pulseIn retorna 0. Revisa TRIG i ECHO i orienta el sensor cap a una superfície plana.|Si no llega el eco, pulseIn devuelve 0. Revisa TRIG y ECHO y orienta el sensor hacia una superficie plana.|Without a complete echo pulseIn returns 0. Check TRIG and ECHO and aim at a flat surface.
Monitor sèrie il·legible|Monitor serie ilegible|Unreadable serial monitor;Iguala la velocitat del monitor a Serial.begin(9600).|Iguala la velocidad del monitor a Serial.begin(9600).|Match the monitor speed to Serial.begin(9600).
Dos verds alhora|Dos verdes a la vez|Both lights green;Cada sortida conserva el seu estat. Apaga el verd anterior amb LOW abans d’encendre el següent. Revisa D10 i D12.|Cada salida conserva su estado. Apaga el verde anterior con LOW antes de encender el siguiente. Revisa D10 y D12.|Outputs retain their state. Set the previous green LOW before turning on the next. Check D10 and D12.
El codi no compila|El código no compila|Code will not compile;Llegeix el primer error. Revisa la línia anterior, claus, majúscules i punts i comes. Deixa un sol setup i un sol loop.|Lee el primer error. Revisa la línea anterior, llaves, mayúsculas y puntos y coma. Deja un solo setup y un solo loop.|Read the first error. Check the previous line, braces, case and semicolons. Keep one setup and one loop.`.split('\n').map(l=>l.split(';').map(T))
const project=T('Projecte|Proyecto|Project'),projects=T('Projectes|Proyectos|Projects'),test=T('Test|Test|Quiz'),pdfName=['Examen_Arduino_4t_ESO.pdf','Examen_Digi_Proj_3.pdf','Examen_Digi_Proj_4.pdf']
const pdfCard=n=>`<section><small>PDF · Català · ${n?3:4} ${T('pàgines|páginas|pages')}</small><h3>${n?project+' '+(n+2)+' · '+titles[n+2]:projects+' 1 + 2 · '+titles[1]+' / '+titles[2]}</h3><div class="row"><button class="primary" onclick="openPDF(${n})">${T('Obre el PDF|Abrir PDF|Open PDF')} ↗</button><button onclick="openPDF(${n},true)">↓ ${T('Descarrega|Descargar|Download')}</button><button onclick="openPDF(${n+3})">${T('Resolució|Solución|Answer key')} · PDF ↗</button><button onclick="openPDF(${n+3},true)">↓ ${T('Resolució|Solución|Answer key')}</button>${(n?[n+2]:[1,2]).map(j=>`<a href="#test${j}">${test} ${j} →</a>`).join('')}</div></section>`
const videoPath='https://drive.google.com/file/d/1adLRWc-JC62haLysD5TZwANuu9FFjHYq/'
const introTitle=T('Introducció a Arduino|Introducción a Arduino|Introduction to Arduino')
function boardGuide(){
const rows=[
['L',431,147,316,81,'#ffec70',T('LED integrat|LED integrado|Built-in LED'),T('El controles amb el pin digital 13. És el LED que faràs parpellejar al projecte 1.|Lo controlas con el pin digital 13. Es el LED que harás parpadear en el proyecto 1.|You control it with digital pin 13. This is the LED you will blink in project 1.')],
['ON',799,214,717,309,'#a4faab',T('Alimentació|Alimentación|Power'),T('Indica que la placa rep alimentació. Pot continuar encès mentre el LED L parpelleja.|Indica que la placa recibe alimentación. Puede seguir encendido mientras el LED L parpadea.|Shows that the board has power. It can stay on while the L LED blinks.')],
['TX',431,215,574,169,'#ffd3a0',T('Transmissió|Transmisión|Transmit'),T('Parpelleja quan la placa envia dades a l’ordinador per USB, per exemple amb Serial.println().|Parpadea cuando la placa envía datos al ordenador por USB, por ejemplo con Serial.println().|Flashes when the board sends data to the computer over USB, for example with Serial.println().')],
['RX',431,242,544,312,'#b4e6ff',T('Recepció|Recepción|Receive'),T('Parpelleja quan la placa rep dades de l’ordinador per USB, per exemple quan envies un missatge des del monitor sèrie.|Parpadea cuando la placa recibe datos del ordenador por USB, por ejemplo cuando envías un mensaje desde el monitor serie.|Flashes when the board receives data from the computer over USB, for example when you send a message from the serial monitor.')]]
return `<section id="ledGuide"><style>#ledGuide table{width:100%;border-collapse:collapse;text-align:left}#ledGuide th,#ledGuide td{padding:12px 9px;border-bottom:1px solid #dae4dc}#ledGuide th{color:#10665e}#ledGuide button{color:#142f32;padding:6px 10px}#ledGuide svg{display:block;width:100%;max-width:920px;margin:auto}#ledGuide g[data-pin]{cursor:pointer}#ledGuide tr.chosen{background:#edf6ee}#ledGuide .faded{opacity:.17}@media(max-width:600px){#ledGuide{padding:12px}#ledGuide table{font-size:14px}#ledGuide th,#ledGuide td{padding:8px 4px}}</style>
<small>Arduino Uno</small><h2>${T('Què indiquen els quatre LED?|¿Qué indican los cuatro LED?|What do the four LEDs tell you?')}</h2>
<p>${T('Localitza el LED L de la teva placa Arduino. Quan carreguis el primer programa, observa quin LED parpelleja i quin es queda encès.|Localiza el LED L de tu placa Arduino. Cuando cargues el primer programa, observa qué LED parpadea y cuál se queda encendido.|Find the L LED on your Arduino board. When you upload your first sketch, watch which LED blinks and which one stays on.')}</p>
<svg viewBox="0 0 927 662" role="img" aria-label="Arduino Uno · L, ON, TX, RX"><image href="imagenes/arduino-uno.png" width="927" height="662"/>
${rows.map(([label,x,y,a,b,c])=>{let angle=Math.atan2(y-b,x-a)*180/Math.PI,len=Math.hypot(y-b,x-a)-26;return `<g data-pin="${label}" onclick="focusLed('${label}')"><g transform="translate(${a} ${b}) rotate(${angle})"><path d="M0 -4H${len-18}V-12L${len} 0L${len-18} 12V4H0Z" fill="${c}" stroke="#0a222a" stroke-width="2.5"/></g><ellipse cx="${x}" cy="${y}" rx="23" ry="10" stroke="#092934" stroke-width="6" fill="none"/><ellipse cx="${x}" cy="${y}" rx="23" ry="10" stroke="${c}" stroke-width="3" fill="none"/><rect x="${a-39}" y="${b-24}" width="78" height="48" rx="12" fill="${c}" stroke="#0a222a" stroke-width="3"/><text x="${a}" y="${b+11}" text-anchor="middle" fill="#102e33" font-family="sans-serif" font-size="32" font-weight="bold">${label}</text></g>`}).join('')}</svg>
<p>${T('Prem una etiqueta per ressaltar el LED. Torna a prémer-la per veure’ls tots.|Pulsa una etiqueta para destacar ese LED. Vuelve a pulsarla para verlos todos.|Select a label to highlight its LED. Select it again to show all four.')}</p>
<table><thead><tr><th>LED</th><th>${T('Significat|Significado|Meaning')}</th><th>${T('Funció|Función|Function')}</th></tr></thead><tbody>${rows.map(([l,x,y,a,b,c,name,info])=>`<tr data-row="${l}"><td><button aria-pressed="false" style="background:${c}" onclick="focusLed('${l}')">${l}</button></td><td>${name}</td><td>${info}</td></tr>`).join('')}</tbody></table></section>`
}
const tutorials=[
['1Gxn379dZ18t1pGZysO-DIom1uUjDxoqH',T('Introducció al segon projecte|Introducción al segundo proyecto|Introduction to project 2')],
['1mMuca4y7f6nqSHUhbYylfQkAzoMuBxLs',T('Muntatge i simulació amb Tinkercad|Montaje y simulación con Tinkercad|Wiring and simulation in Tinkercad')],
['1fp60aN7Lhcur0xaYdqtUUzOb7TZ0FjpS',T('Explicació del muntatge|Explicación del montaje|Wiring walkthrough')]]
function tutorialPanel(){
return `<style>.unit .films{background:#113d40;color:white;border:0;padding:24px}.films .picker{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;margin:14px 0}.picker button{display:flex;align-items:center;text-align:left;gap:10px;background:#245256;color:#fff;font-size:15px;line-height:1.35}.picker button:hover{background:#326467}.picker button[aria-pressed=true]{background:#e2fa8c;color:#163936}.picker b{font:700 15px monospace}.films iframe{width:100%;aspect-ratio:16/9;border:0;display:block;background:#092d30;border-radius:12px}.films .row{justify-content:space-between;font-size:14px;margin-top:12px}.films a{color:#d4ede8;text-decoration:underline}@media(max-width:720px){.films .picker{grid-template-columns:1fr}.unit .films{padding:14px}}</style>
<section class="films" id="videos"><h2>${T('Videotutorials|Videotutoriales|Video tutorials')}</h2>
<div class="picker">${tutorials.map(([id,label],j)=>`<button id="film${j}" aria-pressed="${j===chosenFilm}" aria-controls="filmPlayer"><b>0${j+1}</b>${label}</button>`).join('')}</div>
<iframe id="filmPlayer" loading="lazy" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>
<div class="row"><span id="filmLabel" aria-live="polite"></span><a id="openFilm" target="_blank" rel="noopener">${T('Obre el vídeo a Drive|Abrir el vídeo en Drive|Open video in Drive')} ↗</a></div></section>`
}
function mountTutorials(){
function choose(j){
chosenFilm=j
let [id,title]=tutorials[j],base='https://drive.google.com/file/d/'+id+'/'
$('filmPlayer').title=title
$('filmPlayer').src=base+'preview'
$('openFilm').href=base+'view'
$('filmLabel').textContent=(j+1)+' / 3 · '+title
tutorials.forEach((_,k)=>$('film'+k).setAttribute('aria-pressed',String(j===k)))
}
tutorials.forEach((_,j)=>$('film'+j).onclick=()=>{if(j!==chosenFilm)choose(j)})
choose(chosenFilm)
}
function mediaPanel(){
const pdfLink=location.protocol==='file:'?localSlides():'./intro_a_arduino.pdf'
return `<style>.introMedia{display:grid;grid-template-columns:1.75fr 1fr;align-items:center;gap:26px;background:#103e40;color:white;padding:24px}.introMedia small{color:#adebdc}.introMedia h2{margin:8px 0 12px;font-size:30px;line-height:1.14}.introMedia iframe{display:block;width:100%;aspect-ratio:16/9;border:0;border-radius:12px;background:#092d30}.introMedia .drive{display:inline-block;font-size:14px;color:#d4ede8;text-decoration:underline;margin-top:12px}.introMedia p{color:#d4ede8}.introMedia .cta{font-size:15px}.introMedia>div{min-width:0}@media(max-width:780px){.introMedia{grid-template-columns:1fr;padding:16px;gap:16px}}</style>
<section class="introMedia"><div><iframe title="Arduino I · ${introTitle}" src="${videoPath}preview" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe><a class="drive" href="${videoPath}view" target="_blank" rel="noopener">${T('Si el vídeo no es reprodueix, obre’l a Drive|Si el vídeo no se reproduce, ábrelo en Drive|If the video does not play, open it in Drive')} ↗</a></div>
<div><small>Arduino I · ${T('Vídeo i presentació|Vídeo y presentación|Video and slides')}</small><h2>${introTitle}</h2><p>${T('Mira el vídeo i segueix l’explicació amb les diapositives. Quines instruccions fan que el LED parpellegi?|Mira el vídeo y sigue la explicación con las diapositivas. ¿Qué instrucciones hacen que el LED parpadee?|Watch the video and follow along with the slides. Which instructions make the LED blink?')}</p><a class="cta" target="_blank" rel="noopener" href="${pdfLink}">${T('Obre la presentació|Abrir presentación|Open slides')} · PDF ↗</a><p style="font-size:14px;margin:9px 0 0">21 ${T('diapositives|diapositivas|slides')} · CA / ES</p></div></section><h2>${T('Conceptes bàsics|Conceptos básicos|Key concepts')}</h2>`
}
const links=`<div class="links">${[14,15,11,12].map(k=>`<a href="#${k}">${titles[k]} →</a>`).join('')}<a target="_blank" rel="noopener" href="https://app.arduino.cc/sketches">Arduino Cloud Editor ↗</a><a target="_blank" rel="noopener" href="https://www.tinkercad.com/circuits">Tinkercad Circuits ↗</a><a target="_blank" rel="noopener" href="https://classroom.google.com/">Google Classroom ↗</a></div>`
const hash=location.hash.slice(1)||'0'
i=parseInt(hash)||0;if(i===9||hash==='13')i=0
document.documentElement.lang=['ca','es','en'][lang]
document.title='Arduino Lab · '+(hash.startsWith('test')?test:titles[i])
$('nav').innerHTML='<a class="brand" href="#0"><b>∞</b> Arduino Lab</a>'+[0,6,1,7,8,10,11,12,14,15].map(j=>`<a href="#${j==1?'0-projectes':j}" class="${(hash.startsWith('test')?8:hash.includes('projectes')||i>0&&i<6?1:i)==j?'active':''}">${j==1?projects:titles[j]}</a>`).join('')+`<div style="position:relative;margin-left:auto" id="langs"></div>`
const flag=j=>`<svg width="22" height="15" viewBox="0 0 27 18" style="vertical-align:middle">${['<rect width="27" height="18" fill="#ffda30"/><path stroke="#cd2433" stroke-width="2" d="M0 3H27M0 7H27M0 11H27M0 15H27"/>','<rect width="27" height="18" fill="#ba122b"/><rect y="4.5" width="27" height="9" fill="#ffce28"/>','<rect width="27" height="18" fill="#24417a"/><path stroke="white" stroke-width="4" d="M0 0L27 18M0 18L27 0"/><path stroke="#cb1938" stroke-width="1.5" d="M0 0L27 18M0 18L27 0"/><path stroke="white" stroke-width="6" d="M0 9H27M13.5 0V18"/><path stroke="#cb1938" stroke-width="3" d="M0 9H27M13.5 0V18"/>'][j]}</svg> ${['Català','Castellano','English'][j]}`
$('langs').innerHTML=`<button id="lang" aria-expanded="false">${flag(lang)} ▾</button><div hidden id="menu" style="position:absolute;right:0;top:100%;padding:6px;z-index:5;background:white;box-shadow:0 6px 24px #1233;border-radius:12px">${[0,1,2].map(j=>`<button style="width:100%;white-space:nowrap;text-align:left;margin:2px;background:#edf2ed;color:#153a34" onclick="changeLang(${j})">${flag(j)}</button>`).join('')}</div>`
$('lang').onclick=()=>{$('menu').hidden=!$('menu').hidden;$('lang').setAttribute('aria-expanded',!$('menu').hidden)}
$('foot').textContent=T('Digitalització · 4t d’ESO · Web dissenyada per |Digitalización · 4.º de ESO · Web diseñada por |Digital Technology · 4th ESO · Website designed by ')+'Gonzalo Bermejo Miranda'
if(i===15){renderIfLab(titles);return}
if(i===14){renderForLab(titles);return}

if(i===11){
const entries=`setup()@void setup() {~  pinMode(13, OUTPUT);~}@S’executa una sola vegada en encendre o reiniciar la placa. En aquest cas, configurem el pin 13 com a sortida.|Se ejecuta una sola vez al encender o reiniciar la placa. En este caso, configuramos el pin 13 como salida.|Runs once when the board is powered on or reset. In this example, we configure pin 13 as an output.
loop()@void loop() {~  digitalWrite(13, HIGH);~  delay(300);~  digitalWrite(13, LOW);~  delay(300);~}@Executa repetidament les instruccions que hi ha entre les claus. En aquest cas, encén el LED, espera 300 mil·lisegons, apaga el LED i espera 300 mil·lisegons més. Quan acaba, torna a començar.|Ejecuta repetidamente las instrucciones que hay entre las llaves. En este caso, enciende el LED, espera 300 milisegundos, apaga el LED y espera otros 300 milisegundos. Cuando termina, vuelve a empezar.|Repeatedly runs the instructions inside the braces. In this example, it turns the LED on, waits 300 milliseconds, turns it off and waits another 300 milliseconds. When it finishes, it starts again.
int@int LED = 3;@Desa un enter. Aquí identifica el pin del LED.|Guarda un entero. Aquí identifica el pin del LED.|Stores an integer. Here it identifies the LED pin.
unsigned long@unsigned long durada = pulseIn(9, HIGH);@Desa enters grans sense signe, útils per mesurar temps.|Guarda enteros grandes sin signo, útiles para medir tiempos.|Stores large non-negative integers, useful for timing.
pinMode()@pinMode(2, INPUT);@Configura un pin. INPUT rep dades i OUTPUT envia senyals.|Configura un pin. INPUT recibe datos y OUTPUT envía señales.|Sets pin mode. INPUT receives data and OUTPUT sends signals.
INPUT@pinMode(2, INPUT);@Entrada. Un dispositiu rep informació de l’exterior. Per exemple, un ordinador rep les tecles que premem al teclat. Amb Arduino, un pin configurat com a INPUT permet llegir un senyal, com el d’un polsador o un sensor.|Entrada. Un dispositivo recibe información del exterior. Por ejemplo, un ordenador recibe las teclas que pulsamos en el teclado. Con Arduino, un pin configurado como INPUT permite leer una señal, como la de un pulsador o un sensor.|Input. A device receives information from outside. For example, a computer receives the keystrokes from its keyboard. On Arduino, a pin configured as INPUT can read a signal from a push button or a sensor.
OUTPUT@pinMode(13, OUTPUT);@Sortida. Un dispositiu envia informació o un senyal a l’exterior. Per exemple, un ordinador envia dades a una impressora. Amb Arduino, un pin configurat com a OUTPUT permet enviar un senyal a un component.|Salida. Un dispositivo envía información o una señal al exterior. Por ejemplo, un ordenador envía datos a una impresora. Con Arduino, un pin configurado como OUTPUT permite enviar una señal a un componente.|Output. A device sends information or a signal to the outside. For example, a computer sends data to a printer. On Arduino, a pin configured as OUTPUT can send a signal to a component.
digitalRead()@digitalRead(2)@Llegeix HIGH o LOW al pin digital del polsador.|Lee HIGH o LOW en el pin digital del pulsador.|Reads HIGH or LOW from the digital button pin.
digitalWrite()@digitalWrite(13, HIGH);@Fixa el nivell de sortida. El LED integrat queda encès fins al següent canvi.|Fija el nivel de salida. El LED integrado queda encendido hasta el siguiente cambio.|Sets an output level. The built-in LED stays on until the next change.
delay()@digitalWrite(13, HIGH);~delay(1000);@Atura temporalment l’avanç del programa durant el temps indicat en mil·lisegons. Durant la pausa, les sortides digitals configurades amb digitalWrite mantenen el nivell que tenien. En aquest exemple, el pin 13 continua en HIGH durant 1000 ms (1 segon) abans d’executar la instrucció següent.|Detiene temporalmente el avance del programa durante el tiempo indicado en milisegundos. Durante la pausa, las salidas digitales establecidas con digitalWrite conservan su nivel. En este ejemplo, el pin 13 permanece en HIGH durante 1000 ms (1 segundo) antes de ejecutar la siguiente instrucción.|Temporarily pauses the program for the specified number of milliseconds. During the pause, digital outputs set by digitalWrite keep their previous level. In this example, pin 13 remains HIGH for 1000 ms (1 second) before the next instruction runs.
{ }@void setup() {~  pinMode(13, OUTPUT);~}@Les claus delimiten un bloc d’instruccions. La clau d’obertura { indica on comença el bloc i la de tancament } indica on acaba. Aquí delimiten les instruccions de setup().|Las llaves delimitan un bloque de instrucciones. La llave de apertura { indica dónde empieza el bloque y la de cierre } indica dónde termina. Aquí delimitan las instrucciones de setup().|Braces mark out a block of instructions. The opening brace { marks the start of the block and the closing brace } marks the end. Here, they enclose the instructions in setup().
delayMicroseconds()@delayMicroseconds(10);@Espera en microsegons. TRIG necessita un pols de 10 µs.|Espera en microsegundos. TRIG necesita un pulso de 10 µs.|Waits in microseconds. TRIG needs a 10 µs pulse.
analogRead()@int valor = analogRead(A0);@Converteix la tensió a A0 en un enter de 0 a 1023 a la placa Arduino Uno.|Convierte la tensión en A0 en un entero de 0 a 1023 en la placa Arduino Uno.|Converts the A0 voltage to an integer from 0 to 1023 on the Arduino Uno board.
analogWrite()@analogWrite(3, 128);@Regula una sortida PWM de 0 a 255. Amb 128 passa prop de la meitat del temps a HIGH.|Regula una salida PWM de 0 a 255. Con 128 pasa cerca de la mitad del tiempo en HIGH.|Controls PWM from 0 to 255. At 128 it spends about half the time HIGH.
if / else@if (digitalRead(2) == HIGH) {~  digitalWrite(3, HIGH);~} else {~  digitalWrite(3, LOW);~}@Tria un bloc segons si la condició és certa o falsa. == compara i = assigna.|Elige un bloque según si la condición es verdadera o falsa. == compara y = asigna.|Selects a block based on a condition. == compares and = assigns.
for@for (int i = 0; i < 10; i++) {~  Serial.println(i);~}@Inicialitza, comprova i actualitza el comptador. Escriu del 0 al 9.|Inicializa, comprueba y actualiza el contador. Escribe del 0 al 9.|Initialises, checks and updates a counter. Prints 0 through 9.
pulseIn()@unsigned long t = pulseIn(9, HIGH, 30000);@Mesura el pols alt en µs. Retorna 0 si no arriba un pols complet dins del límit.|Mide el pulso alto en µs. Devuelve 0 si no llega un pulso completo dentro del límite.|Measures a HIGH pulse in µs. Returns 0 if no complete pulse arrives before timeout.
Serial.begin()@Serial.begin(9600);@Inicia la comunicació sèrie. Selecciona la mateixa velocitat al monitor.|Inicia la comunicación serie. Selecciona la misma velocidad en el monitor.|Starts serial communication. Set the monitor to the same baud rate.
Serial.print()@Serial.print(DISTANCIA);@Mostra dades al monitor sèrie sense canviar de línia.|Muestra los datos en el monitor serie (Serial Monitor) sin cambiar de línea.|Displays data in the Serial Monitor without moving to a new line.
Serial.println()@Serial.println(" cm");@Mostra dades al monitor sèrie i després canvia de línia.|Muestra los datos en el monitor serie (Serial Monitor) y después cambia de línea.|Displays data in the Serial Monitor and then moves to a new line.
tone()@tone(8, 1000);@Envia un senyal de 1000 Hz al piezo del pin 8.|Envía una señal de 1000 Hz al piezo del pin 8.|Sends a 1000 Hz signal to the piezo on pin 8.
noTone()@noTone(8);@Atura el senyal sonor del pin 8.|Detiene la señal sonora del pin 8.|Stops the tone on pin 8.`.split('\n').map(l=>l.split('@'))
app.innerHTML=`<h1>${titles[i]}</h1><input style="width:100%;padding:16px;font:inherit;border:1px solid #afc8bf;border-radius:12px" id="lookup" type="search" placeholder="${T('Cerca una instrucció o un concepte|Busca una instrucción o un concepto|Search for a command or concept')}"><div id="results"></div>`
$('lookup').oninput=()=>{let q=($('lookup').value||'').toString().toLowerCase().trim();$('results').innerHTML=entries.filter(a=>a.join(' ').toLowerCase().includes(q)).map(([key,code,info])=>fold(key,T(info)+ioGlossaryGraphic(key)+'<pre style="white-space:pre-wrap">'+code.replaceAll('~','\n').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')+'</pre>')).join('')||T('Cap resultat|Sin resultados|No matches')};$('lookup').value='';$('lookup').oninput();return}
if(i===12){
const names=lines(`Negre|Negro|Black
Marró|Marrón|Brown
Vermell|Rojo|Red
Taronja|Naranja|Orange
Groc|Amarillo|Yellow
Verd|Verde|Green
Blau|Azul|Blue
Violeta|Violeta|Violet
Gris|Gris|Grey
Blanc|Blanco|White
Daurat|Dorado|Gold
Platejat|Plateado|Silver`),colors=['#171717','#804021','#e32d27','#ff891d','#ffdf1a','#24944b','#1f5acc','#834eb7','#888','#fff','#c69b33','#c2c8ce'],tol={1:1,2:2,5:0.5,6:0.25,7:0.1,8:0.05,10:5,11:10}
let fmt=n=>n.toLocaleString(['ca-ES','es-ES','en-GB'][lang],{maximumFractionDigits:7}),ohm=n=>fmt(n>=1e9?n/1e9:n>=1e6?n/1e6:n>=1e3?n/1e3:n)+(n>=1e9?' GΩ':n>=1e6?' MΩ':n>=1e3?' kΩ':' Ω')
let labels=lines(`Primera xifra|Primera cifra|First digit
Segona xifra|Segunda cifra|Second digit
Multiplicador|Multiplicador|Multiplier
Tolerància|Tolerancia|Tolerance`)
const mult=n=>n===10?.1:n===11?.01:10**n
app.innerHTML=`<h1>${titles[i]}</h1><p>${T('Quatre bandes. Deixa la banda més separada a la dreta i llegeix les altres d’esquerra a dreta.|Cuatro bandas. Deja la banda más separada a la derecha y lee las demás de izquierda a derecha.|Four bands. Place the separated band on the right and read the rest from left to right.')}</p><section><svg viewBox="0 0 640 148" style="display:block;width:100%;max-width:740px;margin:auto"><path stroke="#829293" stroke-width="10" d="M5 74H635"/><path fill="#eed1a1" stroke="#ad8051" stroke-width="2" d="M100 48Q100 20 130 20H195L230 31H410L445 20H510Q540 20 540 48V100Q540 128 510 128H445L410 117H230L195 128H130Q100 128 100 100Z"/>${[158,242,316,465].map((x,j)=>`<rect id="stripe${j}" x="${x}" y="${j==0||j==3?20:31}" width="27" height="${j==0||j==3?108:86}"/>`).join('')}<path stroke="white" opacity=".27" stroke-width="12" d="M110 49H530"/></svg><div class="row">${labels.map((l,j)=>`<label style="flex:1 1 175px;min-width:0">${l}<br><select style="width:100%" id="band${j}">${names.map((n,k)=>j==0&&(k==0||k>9)||j==1&&k>9||j==3&&!tol[k]?'':`<option value="${k}">${n} · ${j<2?k:j==2?'× '+fmt(mult(k)):'±'+fmt(tol[k])+'%'}</option>`).join('')}</select></label>`).join('')}</div><div class="screen" aria-live="polite" id="res"></div><div class="row">${['100 Ω','220 Ω','330 Ω','470 Ω','1 kΩ','10 kΩ'].map((l,j)=>`<button id="preset${j}">${l}</button>`).join('')}</div></section><section><h3>${T('Repte de taller|Reto de taller|Workshop challenge')}</h3>${T('Configura 560 Ω amb una tolerància del 5 %.|Configura 560 Ω con una tolerancia del 5 %.|Set 560 Ω with a 5% tolerance.')} <button id="verify">${T('Comprova|Comprobar|Check')}</button><p id="feedback" aria-live="polite"></p></section>`
let bands=labels.map((_,j)=>$('band'+j))
function calc(){let nums=bands.map(b=>+b.value);nums.forEach((n,j)=>$('stripe'+j).setAttribute('fill',colors[n]));let [a,b,c,d]=nums,x=a*10+b,r=x*mult(c),p=tol[d];$('res').textContent=x+' × '+fmt(mult(c))+' Ω = '+ohm(r)+' ± '+fmt(p)+'%\n'+T('Interval|Intervalo|Range')+' · '+ohm(r*(1-p/100))+' — '+ohm(r*(1+p/100));$('feedback').textContent='';return [r,p]}
bands.forEach(b=>b.onchange=calc);['101','221','331','471','102','103'].forEach((s,j)=>$('preset'+j).onclick=()=>{[...s,10].forEach((n,k)=>bands[k].value=n);calc()});$('preset2').onclick()
$('verify').onclick=()=>{let [r,p]=calc();$('feedback').textContent=r==560&&p==5?T('Correcte! 56 × 10 = 560 Ω.|¡Correcto! 56 × 10 = 560 Ω.|Correct! 56 × 10 = 560 Ω.'):T('Pista · Forma el 56 i multiplica per 10. Revisa la quarta banda.|Pista · Forma el 56 y multiplica por 10. Revisa la cuarta banda.|Hint · Form 56 and multiply by 10. Check the fourth band.')};return}

const oldBugs=`Encén el LED integrat durant 1 segon.|Enciende el LED integrado durante 1 segundo.|Light the built-in LED for 1 second.@digitalWrite(13, HIGH);~delay(1);~digitalWrite(13, LOW);@1@delay(1000);@delay utilitza mil·lisegons.|delay utiliza milisegundos.|delay uses milliseconds.
Configura D13 per encendre el LED.|Configura D13 para encender el LED.|Configure D13 to light the LED.@pinMode(13, INPUT);~digitalWrite(13, HIGH);~delay(300);@0@pinMode(13, OUTPUT);@Cal enviar un senyal al LED.|Hay que enviar una señal al LED.|The pin must drive the LED.
D2@void setup() {~  pinMode(2, INPUT);~  pinMode(3, OUTPUT);~}~~void loop() {~  if (digitalRead(3) == HIGH) {~    digitalWrite(3, HIGH);~  } else {~    digitalWrite(3, LOW);~  }~}@6@if (digitalRead(2) == HIGH) {@D2
Encén el LED en prémer el botó amb pull-down.|Enciende el LED al pulsar el botón con pull-down.|Turn on the LED when the pull-down button is pressed.@if (digitalRead(2) == LOW) {~  digitalWrite(3, HIGH);~} else {~  digitalWrite(3, LOW);~}@0@if (digitalRead(2) == HIGH) {@En prémer llegim HIGH.|Al pulsar leemos HIGH.|Pressing gives HIGH.
Adapta tot el rang del potenciòmetre.|Adapta todo el rango del potenciómetro.|Map the full potentiometer range.@int valor = analogRead(A0);~int BRILLO = valor / 2;~analogWrite(3, BRILLO);@1@int BRILLO = valor / 4;@1023 dividit per 2 dona 511, fora del rang 0–255.|1023 dividido entre 2 da 511, fuera del rango 0–255.|1023 divided by 2 gives 511, outside 0–255.
Fes baixar la brillantor de 255 a 0.|Baja el brillo de 255 a 0.|Fade from 255 to 0.@for (int b = 255; b >= 0; b++) {~  analogWrite(3, b);~  delay(15);~}@0@for (int b = 255; b >= 0; b--) {@El comptador ha de disminuir.|El contador debe disminuir.|The counter must decrease.
Envia un pols de 10 µs a TRIG.|Envía un pulso de 10 µs a TRIG.|Send a 10 µs trigger pulse.@digitalWrite(10, HIGH);~delay(10);~digitalWrite(10, LOW);@1@delayMicroseconds(10);@10 ms = 10000 µs.
Avisa també a 100 cm amb una mesura vàlida.|Avisa también a 100 cm con una medida válida.|Include a valid reading of 100 cm in the alert.@if (DISTANCIA < 100) {~  tone(8, 1000);~} else {~  noTone(8);~}@0@if (DISTANCIA <= 100) {@Cal incloure la igualtat.|Hay que incluir la igualdad.|Include equality at the threshold.
Fes exactament deu parpelleigs.|Haz exactamente diez parpadeos.|Flash exactly ten times.@for (int i = 0; i <= 10; i++) {~  digitalWrite(12, LOW);~  delay(250);~  digitalWrite(12, HIGH);~  delay(250);~}@0@for (int i = 0; i < 10; i++) {@De 0 a 10 hi ha onze valors.|De 0 a 10 hay once valores.|Zero through ten gives eleven values.
Apaga el verd dels vehicles abans de passar a l’ambre.|Apaga el verde de vehículos antes de pasar al ámbar.|Turn vehicle green off before amber.@digitalWrite(10, HIGH);~digitalWrite(9, HIGH);~delay(3000);@0@digitalWrite(10, LOW);@D10 és el verd i D9 és l’ambre.|D10 es el verde y D9 es el ámbar.|D10 is green and D9 is amber.`.split('\n').map(l=>l.split('@'))
const oldStories=(`Vull que el LED integrat de D13 s’encengui durant un segon i després s’apagui.|Quiero que el LED integrado de D13 se encienda durante un segundo y después se apague.|I want the built-in LED on D13 to light up for one second and then turn off.
El flaix és tan curt que gairebé no el veig.|El destello es tan breve que apenas lo veo.|The flash is so brief I can barely see it.
La pausa dura un mil·lisegon.|La pausa dura un milisegundo.|The delay lasts one millisecond.
HIGH apaga el LED.|HIGH apaga el LED.|HIGH turns the LED off.
El 13 indica quants segons dura el flaix.|El 13 indica cuántos segundos dura el destello.|13 sets the flash duration in seconds.
La pausa entre encendre i apagar el LED dura només un mil·lisegon. Per això gairebé no veiem el flaix.|La pausa entre encender y apagar el LED dura solo un milisegundo. Por eso apenas vemos el destello.|The LED stays on for just one millisecond. That is why the flash is so hard to see.@Canviem 1 per 1000 perquè un segon té 1000 mil·lisegons.|Cambiamos 1 por 1000 porque un segundo tiene 1000 milisegundos.|Change 1 to 1000 because one second is 1000 milliseconds.
Vull utilitzar D13 com a sortida per encendre el LED.|Quiero usar D13 como salida para encender el LED.|I want to use D13 as an output to light the LED.
El programa envia HIGH, però D13 continua configurat com a entrada.|El programa envía HIGH, pero D13 sigue configurado como entrada.|The program writes HIGH, but D13 is still configured as an input.
He configurat el pin com a entrada.|He configurado el pin como entrada.|I set the pin as an input.
La pausa hauria d’anar abans de HIGH.|La pausa debería ir antes de HIGH.|The delay should come before HIGH.
Falta llegir D13 amb digitalRead.|Falta leer D13 con digitalRead.|I need to read D13 with digitalRead.
Amb INPUT, D13 queda configurat per llegir un senyal. Escriure HIGH en aquest pin no el converteix en una sortida.|Con INPUT, D13 queda configurado para leer una señal. Escribir HIGH en ese pin no lo convierte en una salida.|INPUT configures D13 to read a signal. Writing HIGH to the pin does not turn it into an output.@Substituïm INPUT per OUTPUT perquè D13 pugui enviar el senyal que encén el LED.|Sustituimos INPUT por OUTPUT para que D13 pueda enviar la señal que enciende el LED.|Replace INPUT with OUTPUT so D13 can send the signal that lights the LED.
Vull encendre el LED de D3 quan premo el polsador connectat a D2.|Quiero encender el LED de D3 cuando pulso el botón conectado a D2.|I want the LED on D3 to light when I press the button on D2.
El LED comença apagat i no s’encén quan premo el botó.|El LED empieza apagado y no se enciende al pulsar el botón.|The LED starts off and stays off when I press the button.
Estic llegint el pin del LED en lloc del pin del polsador.|Estoy leyendo el pin del LED en lugar del pin del pulsador.|I’m reading the LED pin instead of the button pin.
Hauria de configurar el polsador com a sortida.|Debería configurar el pulsador como salida.|I should configure the button as an output.
Hauria de llegir el polsador amb digitalWrite().|Debería leer el pulsador con digitalWrite().|I should read the button with digitalWrite().
digitalRead(3) consulta la sortida del LED. Quan premem, el senyal que canvia és el de D2, però el programa no el llegeix.|digitalRead(3) consulta la salida del LED. Al pulsar, la señal que cambia es la de D2, pero el programa no la lee.|digitalRead(3) reads the LED output. Pressing the button changes D2, which the program never reads.@Canviem el 3 per un 2 només a digitalRead(). Mantenim el 3 a digitalWrite() perquè el LED és a D3.|Cambiamos el 3 por un 2 solo en digitalRead(). Mantenemos el 3 en digitalWrite() porque el LED está en D3.|Change 3 to 2 only in digitalRead(). Keep 3 in digitalWrite() because the LED is on D3.
Vull que el LED de D3 només s’encengui mentre premo el botó de D2 amb pull-down.|Quiero que el LED de D3 solo se encienda mientras pulso el botón de D2 con pull-down.|I want the LED on D3 to light only while I press the pull-down button on D2.
El LED està encès en repòs i s’apaga quan premo.|El LED está encendido en reposo y se apaga al pulsar.|The LED is on at rest and goes off when pressed.
La condició es compleix quan deixo anar el botó.|La condición se cumple cuando suelto el botón.|The condition is true when the button is released.
La pull-down manté D2 a HIGH en repòs.|La pull-down mantiene D2 en HIGH en reposo.|The pull-down holds D2 HIGH at rest.
Els blocs if i else sempre s’executen tots dos.|Los bloques if y else siempre se ejecutan los dos.|Both if and else always run.
En el programa original, la condició de l’if es compleix quan el polsador no està premut (LOW). Per això el LED està encès quan no premem el polsador.|En el programa original, la condición del if se cumple cuando el pulsador está suelto (LOW). Por eso el LED está encendido cuando no pulsamos el botón.|In the original program, the if condition is true when the button is released (LOW). That is why the LED is on when the button is released.@Com que volem que el LED s’encengui quan premem el polsador, hem de substituir LOW per HIGH en la condició de l’if.|Como queremos que el LED se encienda al pulsar el botón, debemos sustituir LOW por HIGH en la condición del if.|We want the LED to light up when we press the button, so we replace LOW with HIGH in the if condition.
Vull que el potenciòmetre reguli el LED de 0 a 255 en tot el recorregut.|Quiero que el potenciómetro regule el LED de 0 a 255 en todo su recorrido.|I want the full turn of the knob to control the LED from 0 to 255.
Al màxim, A0 dona 1023 i BRILLO arriba a 511.|Al máximo, A0 da 1023 y BRILLO llega a 511.|At maximum, A0 reads 1023 and BRILLO reaches 511.
Dividir per dos encara deixa valors massa grans.|Dividir entre dos todavía deja valores demasiado grandes.|Dividing by two still leaves values too large.
A0 només hauria de donar 255 com a màxim.|A0 solo debería dar 255 como máximo.|A0 should only read up to 255.
Cal multiplicar la lectura per quatre.|Hay que multiplicar la lectura por cuatro.|I need to multiply the reading by four.
Quan girem el potenciòmetre fins al màxim, analogRead(A0) retorna 1023. Si dividim 1023 entre 2, obtenim 511,5. Com que dividim dos nombres enters, l’Arduino descarta els decimals i desa 511 a BRILLO. Però el valor màxim que podem passar a analogWrite per regular la brillantor del LED és 255.|Al girar el potenciómetro al máximo, analogRead(A0) devuelve 1023. Si dividimos 1023 entre 2, obtenemos 511,5. Como dividimos dos números enteros, Arduino descarta los decimales y guarda 511 en BRILLO. Pero el valor máximo que podemos pasar a analogWrite para regular el brillo del LED es 255.|When we turn the knob all the way up, analogRead(A0) returns 1023. Dividing 1023 by 2 gives 511.5. Since both numbers are integers, Arduino drops the decimal part and stores 511 in BRILLO. But the highest value we can pass to analogWrite to control LED brightness is 255.@El potenciòmetre ens dona 1024 lectures possibles (del 0 al 1023) i tenim 256 nivells de brillantor (del 0 al 255). Comptem també el zero. Com que 1024 ÷ 256 = 4, agrupem les lectures de quatre en quatre dividint entre 4.|El potenciómetro nos da 1024 lecturas posibles (del 0 al 1023) y tenemos 256 niveles de brillo (del 0 al 255). Contamos también el cero. Como 1024 ÷ 256 = 4, agrupamos las lecturas de cuatro en cuatro dividiendo entre 4.|The knob gives us 1024 possible readings (0 to 1023) and we have 256 brightness levels (0 to 255). We count zero too. Since 1024 ÷ 256 = 4, dividing by 4 groups four consecutive readings into each brightness level.
Vull que la brillantor baixi de 255 a 0, pas a pas.|Quiero que el brillo baje de 255 a 0, paso a paso.|I want brightness to fall from 255 to 0 one step at a time.
Els primers valors de b són 255, 256 i 257.|Los primeros valores de b son 255, 256 y 257.|The first values of b are 255, 256 and 257.
El comptador suma una unitat a cada volta.|El contador suma una unidad en cada vuelta.|The counter adds one each time.
La pausa de 15 ms incrementa b.|La pausa de 15 ms incrementa b.|The 15 ms delay increases b.
La condició b >= 0 impedeix arribar a 0.|La condición b >= 0 impide llegar a 0.|The condition b >= 0 prevents reaching 0.
El comptador comença a 255 i b++ hi suma una unitat a cada volta. Per això el valor puja a 256 en lloc de baixar a 254.|El contador empieza en 255 y b++ suma una unidad en cada vuelta. Por eso el valor sube a 256 en lugar de bajar a 254.|The counter starts at 255 and b++ adds one each time. The value rises to 256 instead of falling to 254.@Substituïm b++ per b--. La brillantor baixa de 255 a 0. Quan b arriba a −1, el bucle acaba.|Sustituimos b++ por b--. El brillo baja de 255 a 0. Cuando b llega a −1, el bucle termina.|Replace b++ with b--. Brightness falls from 255 to 0. When b reaches −1, the loop ends.
Vull enviar un pols de 10 microsegons a TRIG, connectat a D10.|Quiero enviar un pulso de 10 microsegundos a TRIG, conectado a D10.|I want to send a 10 microsecond pulse to TRIG on D10.
El pin es manté a HIGH durant 10 000 microsegons.|El pin permanece en HIGH durante 10 000 microsegundos.|The pin stays HIGH for 10,000 microseconds.
La funció de pausa treballa en mil·lisegons.|La función de pausa trabaja en milisegundos.|The delay function uses milliseconds.
El número del pin multiplica el temps per deu.|El número del pin multiplica el tiempo por diez.|The pin number multiplies the time by ten.
LOW afegeix una altra pausa.|LOW añade otra pausa.|LOW adds another delay.
delay(10) manté TRIG a HIGH durant 10 mil·lisegons. Això equival a 10 000 microsegons, mil vegades més del que volem.|delay(10) mantiene TRIG en HIGH durante 10 milisegundos. Eso equivale a 10 000 microsegundos, mil veces más de lo que queremos.|delay(10) holds TRIG HIGH for 10 milliseconds. That is 10,000 microseconds, a thousand times longer than intended.@Mantenim el 10 i canviem la funció a delayMicroseconds perquè el pols duri 10 microsegons.|Mantenemos el 10 y cambiamos la función a delayMicroseconds para que el pulso dure 10 microsegundos.|Keep the 10 and use delayMicroseconds so the pulse lasts 10 microseconds.
Vull que el brunzidor soni quan la distància sigui de 100 cm o menys.|Quiero que el zumbador suene cuando la distancia sea de 100 cm o menos.|I want the buzzer to sound at 100 cm or less.
A 99 cm sona. A 100 cm exactes deixa de sonar.|A 99 cm suena. A 100 cm exactos deja de sonar.|It sounds at 99 cm but falls silent at exactly 100 cm.
La comparació exclou el valor límit.|La comparación excluye el valor límite.|The comparison excludes the boundary.
El 1000 de tone indica la distància mínima.|El 1000 de tone indica la distancia mínima.|The 1000 in tone sets the minimum distance.
noTone s’executa després de cada tone encara que la condició sigui certa.|noTone se ejecuta después de cada tone aunque la condición sea verdadera.|noTone runs after every tone even when the condition is true.
A 100 cm, la condició 100 < 100 és falsa. S’executa l’else i el brunzidor deixa de sonar.|A 100 cm, la condición 100 < 100 es falsa. Se ejecuta el else y el zumbador deja de sonar.|At 100 cm, 100 < 100 is false. The else block runs and the buzzer stops.@Canviem < per <= perquè el brunzidor soni també quan l’objecte és exactament a 100 cm.|Cambiamos < por <= para que el zumbador suene también cuando el objeto esté exactamente a 100 cm.|Change < to <= so the buzzer also sounds at exactly 100 cm.
Vull que el verd dels vianants parpellegi deu vegades.|Quiero que el verde de peatones parpadee diez veces.|I want the pedestrian green light to flash ten times.
Compto onze parpelleigs abans que acabi el bucle.|Cuento once parpadeos antes de que termine el bucle.|I count eleven flashes before the loop ends.
El comptador inclou tant el 0 com el 10.|El contador incluye tanto el 0 como el 10.|The counter includes both 0 and 10.
Cada delay afegeix una volta al bucle.|Cada delay añade una vuelta al bucle.|Each delay adds one iteration.
El pin 12 fixa el nombre de parpelleigs.|El pin 12 fija el número de parpadeos.|Pin 12 sets the number of flashes.
El comptador comença a 0 i inclou el 10. En comptar els dos extrems, el LED parpelleja onze vegades.|El contador empieza en 0 e incluye el 10. Al contar ambos extremos, el LED parpadea once veces.|The counter starts at 0 and includes 10. Counting both endpoints gives eleven flashes.@Canviem la condició a i < 10. El bloc s’executa per als valors del 0 al 9, exactament deu vegades.|Cambiamos la condición a i < 10. El bloque se ejecuta para los valores del 0 al 9, exactamente diez veces.|Use i < 10. The block runs for values 0 through 9, exactly ten times.
Vull apagar el verd de D10 i encendre l’ambre de D9 durant tres segons.|Quiero apagar el verde de D10 y encender el ámbar de D9 durante tres segundos.|I want to turn off green on D10 and light amber on D9 for three seconds.
El verd i l’ambre queden encesos alhora durant la pausa.|El verde y el ámbar se quedan encendidos a la vez durante la pausa.|Green and amber stay on together during the delay.
Deixo tots dos pins a HIGH.|Dejo los dos pines en HIGH.|I leave both pins HIGH.
La pausa de 3000 ms dura tres minuts.|La pausa de 3000 ms dura tres minutos.|The 3000 ms delay lasts three minutes.
Els pins 9 i 10 sempre canvien junts.|Los pines 9 y 10 siempre cambian juntos.|Pins 9 and 10 always change together.
La primera instrucció manté encès el verd de D10. La segona encén l’ambre de D9 i tots dos queden encesos durant la pausa.|La primera instrucción mantiene encendido el verde de D10. La segunda enciende el ámbar de D9 y ambos quedan encendidos durante la pausa.|The first instruction keeps the green light on D10 lit. The second turns on amber on D9, so both lights stay on during the delay.@Posem D10 a LOW abans d’encendre l’ambre. Així, durant els tres segons de pausa, només queda encès l’ambre.|Ponemos D10 en LOW antes de encender el ámbar. Así, durante los tres segundos de pausa, solo queda encendido el ámbar.|Set D10 LOW before turning on amber. Only amber stays on during the three-second delay.`).split('\n').map((x,j)=>j%6===5?x.split('@').map(T):T(x))
const topic=i===13?Number(hash.split('-p')[1])||1:i
const added=[[["digitalWrite(13, HIGH);~delay(500);~digitalWrite(13, HIGH);~delay(500);", "2", "digitalWrite(13, LOW);"], ["Vull alternar mig segon de llum i mig segon de foscor.|Quiero alternar medio segundo de luz y medio de oscuridad.|I want half a second on and half a second off.", "El LED queda encès.|El LED se queda encendido.|The LED stays on.", "Escric HIGH dues vegades.|Escribo HIGH dos veces.|I write HIGH twice.", "500 ms és massa poc per veure el canvi.|500 ms es demasiado poco para ver el cambio.|500 ms is too short to see.", "delay bloqueja el LED per sempre.|delay bloquea el LED para siempre.|delay freezes the LED forever.", "La pausa conserva el nivell anterior. Cap ordre apaga el LED.|La pausa conserva el nivel anterior. Ninguna orden apaga el LED.|A delay keeps the previous state. Nothing turns the LED off.", "Escriu LOW abans de la segona pausa.|Escribe LOW antes de la segunda pausa.|Write LOW before the second delay."]], [["pinMode(13, OUTPUT);~digitalWrite(12, HIGH);~delay(1000);", "1", "digitalWrite(13, HIGH);"], ["Vull encendre el LED integrat de la placa Arduino Uno.|Quiero encender el LED integrado de la placa Arduino Uno.|I want to light the built-in LED on the Arduino Uno board.", "El LED L no s’encén.|El LED L no se enciende.|The L LED stays off.", "Configuro D13 però escric a D12.|Configuro D13 pero escribo en D12.|I set up D13 but write to D12.", "Em falta un LED extern.|Me falta un LED externo.|I need an external LED.", "HIGH significa apagat.|HIGH significa apagado.|HIGH means off.", "D12 i D13 són pins diferents. El LED L està connectat a D13.|D12 y D13 son pines distintos. El LED L está conectado a D13.|D12 and D13 are separate pins. L is wired to D13.", "Envia HIGH al mateix pin que has configurat.|Envía HIGH al mismo pin que has configurado.|Send HIGH to the pin you configured."]], [["digitalWrite(13, HIGH)~delay(300);~digitalWrite(13, LOW);", "0", "digitalWrite(13, HIGH);"], ["Vull compilar aquest programa.|Quiero compilar este programa.|I want to compile this program.", "El compilador assenyala un error abans de delay.|El compilador señala un error antes de delay.|The compiler reports an error before delay.", "Falta el punt i coma anterior.|Falta el punto y coma anterior.|The previous semicolon is missing.", "HIGH ha d’anar entre cometes.|HIGH debe ir entre comillas.|HIGH needs quotation marks.", "delay només accepta 1000.|delay solo acepta 1000.|delay only accepts 1000.", "El compilador arriba a delay sense haver trobat el final de la primera instrucció.|El compilador llega a delay sin encontrar el final de la primera instrucción.|The compiler reaches delay before finding the end of the first statement.", "Afegeix un punt i coma després del primer parèntesi de tancament.|Añade un punto y coma tras el primer paréntesis de cierre.|Add a semicolon after the first closing parenthesis."]], [["pinMode(2, INPUT);~pinMode(3, INPUT);~digitalWrite(3, digitalRead(2));", "1", "pinMode(3, OUTPUT);"], ["Vull controlar el LED de D3 amb el botó de D2.|Quiero controlar el LED de D3 con el botón de D2.|I want the D2 button to control the D3 LED.", "La lectura canvia però el LED no s’encén amb normalitat.|La lectura cambia pero el LED no se enciende con normalidad.|The reading changes but the LED does not light normally.", "He configurat el pin del LED com a entrada.|He configurado el pin del LED como entrada.|I set the LED pin as an input.", "El botó necessita una sortida.|El botón necesita una salida.|The button needs an output.", "Els dos pins han de ser iguals.|Los dos pines deben ser iguales.|Both pins must have the same number.", "Amb INPUT, D3 no funciona com a sortida per alimentar el LED.|Con INPUT, D3 no funciona como salida para alimentar el LED.|With INPUT, D3 cannot drive the LED as an output.", "Mantén D2 com a entrada i configura D3 com a sortida.|Mantén D2 como entrada y configura D3 como salida.|Keep D2 as input and set D3 to output."]], [["if (digitalRead(2) == HIGH) {~  digitalWrite(3, HIGH);~} else {~  digitalWrite(3, HIGH);~}", "3", "digitalWrite(3, LOW);"], ["Vull apagar el LED en deixar anar el botó amb pull-down.|Quiero apagar el LED al soltar el botón con pull-down.|I want the LED off when I release the pull-down button.", "El LED està encès en tots dos casos.|El LED está encendido en ambos casos.|The LED is on in both cases.", "Les dues branques fan el mateix.|Las dos ramas hacen lo mismo.|Both branches do the same thing.", "Falta una pausa entre if i else.|Falta una pausa entre if y else.|A delay is needed between if and else.", "El polsador s’ha de llegir amb analogWrite.|El pulsador se debe leer con analogWrite.|The button must be read with analogWrite.", "Quan deixes anar el botó, s’executa l’else i torna a enviar HIGH.|Al soltar el botón se ejecuta el else y vuelve a enviar HIGH.|Releasing the button runs else, which sends HIGH again.", "Escriu LOW dins de l’else.|Escribe LOW dentro del else.|Write LOW inside else."]], [["void loop() {~  digitalWrite(3, digitalRead(2));~  delay(5000);~}", "2", "delay(10);"], ["Vull detectar pulsacions de mig segon.|Quiero detectar pulsaciones de medio segundo.|I want to detect half-second presses.", "El programa es perd moltes pulsacions.|El programa se pierde muchas pulsaciones.|The sketch misses many presses.", "Espero cinc segons entre lectures.|Espero cinco segundos entre lecturas.|I wait five seconds between readings.", "D2 ha de ser OUTPUT.|D2 debe ser OUTPUT.|D2 must be OUTPUT.", "loop només s’executa una vegada.|loop solo se ejecuta una vez.|loop runs only once.", "Durant els 5000 ms de pausa el botó es pot prémer i deixar anar sense que es llegeixi.|Durante los 5000 ms de pausa se puede pulsar y soltar el botón sin que se lea.|A whole press can happen during the 5000 ms delay.", "Redueix la pausa a 10 ms per consultar sovint el botó.|Reduce la pausa a 10 ms para consultar el botón con frecuencia.|Reduce the delay to 10 ms to check the button frequently."]], [["int valor = analogRead(A1);~int BRILLO = valor / 4;~analogWrite(3, BRILLO);", "0", "int valor = analogRead(A0);"], ["Vull llegir el potenciòmetre connectat a A0.|Quiero leer el potenciómetro conectado a A0.|I want to read the knob on A0.", "El LED no segueix el gir del comandament.|El LED no sigue el giro del mando.|The LED does not follow the knob.", "Llegeixo una entrada diferent.|Leo una entrada distinta.|I read a different input.", "La divisió per quatre sempre dona zero.|La división entre cuatro siempre da cero.|Dividing by four always gives zero.", "D3 no admet PWM a la placa Arduino Uno.|D3 no admite PWM en la placa Arduino Uno.|D3 does not support PWM on the Arduino Uno board.", "A1 no està connectada al cursor i pot donar lectures inestables.|A1 no está conectada al cursor y puede dar lecturas inestables.|A1 is not connected to the wiper and can give unstable readings.", "Llegeix A0, el pin del terminal central.|Lee A0, el pin del terminal central.|Read A0, where the middle terminal connects."]], [["int BRILLO = analogRead(A0) / 4;~digitalWrite(3, BRILLO);", "1", "analogWrite(3, BRILLO);"], ["Vull regular la brillantor de manera progressiva.|Quiero regular el brillo de forma progresiva.|I want smooth brightness control.", "El LED només sembla encès o apagat.|El LED solo parece encendido o apagado.|The LED only looks on or off.", "Utilitzo una escriptura de dos estats.|Uso una escritura de dos estados.|I use a two-state output command.", "A0 només llegeix HIGH o LOW.|A0 solo lee HIGH o LOW.|A0 can only read HIGH or LOW.", "El valor ha de ser sempre 255.|El valor debe ser siempre 255.|The value must always be 255.", "digitalWrite no distingeix els nivells intermedis de brillantor.|digitalWrite no distingue los niveles intermedios de brillo.|digitalWrite cannot set intermediate brightness levels.", "Utilitza analogWrite a D3 amb valors de 0 a 255.|Usa analogWrite en D3 con valores de 0 a 255.|Use analogWrite on D3 with values from 0 to 255."]], [["for (int b = 0; b < 255; b++) {~  analogWrite(3, b);~  delay(15);~}", "0", "for (int b = 0; b <= 255; b++) {"], ["Vull arribar al nivell màxim de brillantor.|Quiero alcanzar el nivel máximo de brillo.|I want to reach maximum brightness.", "L’últim valor escrit és 254.|El último valor escrito es 254.|The last value written is 254.", "La condició exclou el 255.|La condición excluye el 255.|The condition excludes 255.", "La pausa resta una unitat.|La pausa resta una unidad.|The delay subtracts one.", "El màxim de la placa Arduino Uno és 254.|El máximo de la placa Arduino Uno es 254.|The maximum on the Arduino Uno board is 254.", "Quan b val 255, la comparació 255 < 255 és falsa.|Cuando b vale 255, la comparación 255 < 255 es falsa.|When b reaches 255, the test 255 < 255 is false.", "Inclou la igualtat perquè el darrer pas escrigui 255.|Incluye la igualdad para que el último paso escriba 255.|Include equality so the last step writes 255."]], [["int TRIG = 10;~int ECO = 9;~unsigned long t = pulseIn(TRIG, HIGH, 30000);", "2", "unsigned long t = pulseIn(ECO, HIGH, 30000);"], ["Vull mesurar l’eco després d’enviar el pols.|Quiero medir el eco después de enviar el pulso.|I want to measure the echo after sending the pulse.", "Amb un objecte al davant i el cablejat correcte, t val 0.|Con un objeto delante y el cableado correcto, t vale 0.|With correct wiring and an object in front, t is 0.", "Espero el retorn al pin emissor.|Espero el retorno en el pin emisor.|I wait for the return on the trigger pin.", "El temps s’ha de llegir amb digitalWrite.|El tiempo se debe leer con digitalWrite.|I must read time with digitalWrite.", "30000 és la distància mínima.|30000 es la distancia mínima.|30000 is the minimum distance.", "TRIG inicia la mesura. El sensor envia el pols de resposta per ECHO.|TRIG inicia la medida. El sensor envía el pulso de respuesta por ECHO.|TRIG starts the measurement. The sensor returns a pulse on ECHO.", "Mesura la durada del pols al pin ECO, que és D9.|Mide la duración del pulso en el pin ECO, que es D9.|Time the pulse on ECO, which is D9."]], [["Serial.begin(9600);~Serial.print(\"Distancia: \");~Serial.print(\"DISTANCIA\");~Serial.println(\" cm\");", "2", "Serial.print(DISTANCIA);"], ["Vull mostrar la distància calculada al monitor.|Quiero mostrar la distancia calculada en el monitor.|I want to print the calculated distance.", "Hi veig la paraula DISTANCIA en lloc del número.|Veo la palabra DISTANCIA en lugar del número.|I see the word DISTANCIA instead of the number.", "Les cometes converteixen el nom en text literal.|Las comillas convierten el nombre en texto literal.|The quotes make the name literal text.", "print no admet números.|print no admite números.|print cannot display numbers.", "Cal canviar la velocitat del monitor.|Hay que cambiar la velocidad del monitor.|I must change the baud rate.", "Arduino imprimeix exactament el que hi ha entre cometes.|Arduino imprime exactamente lo que hay entre comillas.|Arduino prints exactly what is inside the quotes.", "Treu les cometes de la variable i mantén les de les unitats.|Quita las comillas de la variable y conserva las de las unidades.|Remove the quotes around the variable but keep them around the units."]], [["tone(8, 1000);~delay(200);~noTone(9);~delay(200);", "2", "noTone(8);"], ["Vull alternar so i silenci al piezo de D8.|Quiero alternar sonido y silencio en el piezo de D8.|I want alternating sound and silence on D8.", "El piezo continua sonant durant la segona pausa.|El piezo sigue sonando durante la segunda pausa.|The piezo keeps sounding during the second delay.", "Aturo el so al pin equivocat.|Detengo el sonido en el pin equivocado.|I stop the wrong pin.", "1000 indica la durada del silenci.|1000 indica la duración del silencio.|1000 sets the length of silence.", "200 ms equivalen a 2 segons.|200 ms equivalen a 2 segundos.|200 ms equals 2 seconds.", "El so comença a D8 però noTone actua sobre D9.|El sonido empieza en D8 pero noTone actúa sobre D9.|The sound starts on D8 but noTone targets D9.", "Atura el senyal al mateix pin que utilitza tone.|Detén la señal en el mismo pin que usa tone.|Stop the signal on the same pin used by tone."]], [["digitalWrite(9, LOW);~digitalWrite(8, HIGH);~delay(3);~digitalWrite(11, LOW);~digitalWrite(12, HIGH);", "2", "delay(3000);"], ["Vull tres segons amb tots dos semàfors en vermell. D11 ja està encès.|Quiero tres segundos con ambos semáforos en rojo. D11 ya está encendido.|I want three seconds of all red. D11 is already on.", "El verd dels vianants apareix gairebé immediatament.|El verde de peatones aparece casi de inmediato.|Pedestrian green appears almost immediately.", "La pausa és de només 3 ms.|La pausa es de solo 3 ms.|The pause is only 3 ms.", "El verd dels vianants és D8.|El verde de peatones es D8.|Pedestrian green is D8.", "LOW encén l’ambre.|LOW enciende el ámbar.|LOW lights amber.", "delay compta mil·lisegons. Els dos vermells només coincideixen 0,003 s.|delay cuenta milisegundos. Los dos rojos solo coinciden 0,003 s.|delay counts milliseconds. Both lights are red for only 0.003 s.", "Multiplica els tres segons per 1000 abans de donar pas als vianants.|Multiplica los tres segundos por 1000 antes de dar paso a los peatones.|Multiply three seconds by 1000 before giving pedestrians the green light."]], [["digitalWrite(8, HIGH);~digitalWrite(11, HIGH);~digitalWrite(12, HIGH);~delay(10000);", "1", "digitalWrite(11, LOW);"], ["Vull donar pas als vianants amb els vehicles aturats.|Quiero dar paso a los peatones con los coches parados.|I want pedestrians to cross while cars are stopped.", "Els dos LED dels vianants estan encesos alhora.|Los dos LED de peatones están encendidos a la vez.|Both pedestrian lights are on.", "Mantinc encès el vermell dels vianants.|Mantengo encendido el rojo de peatones.|I leave pedestrian red on.", "Cal apagar el vermell dels vehicles.|Hay que apagar el rojo de los vehículos.|I must turn off vehicle red.", "El problema és la durada de la pausa.|El problema es la duración de la pausa.|The delay is too long.", "D11 i D12 reben HIGH. Cada sortida és independent.|D11 y D12 reciben HIGH. Cada salida es independiente.|D11 and D12 are both HIGH. The outputs are independent.", "Apaga D11 abans d’encendre D12 i mantén D8 en vermell.|Apaga D11 antes de encender D12 y mantén D8 en rojo.|Turn off D11 before lighting D12 and keep D8 red."]], [["for (int i = 0; i < 10; i++) {~  digitalWrite(12, LOW);~  delay(250);~  digitalWrite(12, HIGH);~  delay(750);~}", "4", "delay(250);"], ["Vull deu parpelleigs iguals amb el mateix temps encès i apagat en cinc segons.|Quiero diez parpadeos con el mismo tiempo encendido y apagado en cinco segundos.|I want ten flashes with equal on and off times in five seconds.", "La fase dura deu segons i el LED passa més temps encès que apagat.|La fase dura diez segundos y el LED pasa más tiempo encendido que apagado.|The phase lasts ten seconds and the LED stays on longer than off.", "Les dues pauses sumen un segon per volta.|Las dos pausas suman un segundo por vuelta.|The two delays add up to one second per cycle.", "El bucle fa vint voltes.|El bucle da veinte vueltas.|The loop runs twenty times.", "D12 no pot parpellejar.|D12 no puede parpadear.|D12 cannot blink.", "250 ms apagat i 750 ms encès sumen 1000 ms per volta.|250 ms apagado y 750 ms encendido suman 1000 ms por vuelta.|250 ms off plus 750 ms on gives 1000 ms per cycle.", "Fes dues pauses de 250 ms. Deu voltes de 500 ms duren cinc segons.|Usa dos pausas de 250 ms. Diez vueltas de 500 ms duran cinco segundos.|Use two 250 ms delays. Ten 500 ms cycles take five seconds."]]]
const bugs=oldBugs.slice(2*topic-2,2*topic),stories=[0,1].map(k=>oldStories.slice(12*(topic-1)+k*6,12*(topic-1)+k*6+6))
for(let [spec,story] of added.slice((topic-1)*3,topic*3)){
bugs.push(['',...spec]);stories.push([...story.slice(0,5).map(T),story.slice(5).map(T)])}
if(topic>=1&&topic<=5&&i===13){
bugs.forEach((item,k)=>{
let [,text,idx]=item
let rows=text.split('~'),bad=rows[Number(idx)],setup=[],body=rows.slice(),globals=[]
if(topic===1){
 setup=[k===1||k===3?body.shift():'pinMode(13, OUTPUT);']
 if(k===0)body.push('delay(1000);')
 if(k===4)body.push('delay(300);')
}
if(topic===2){
 if(k===0)return
 setup=k===2?body.splice(0,2):['pinMode(2, INPUT);','pinMode(3, OUTPUT);']
 if(k===4)body=['if (digitalRead(2) == HIGH) {','  digitalWrite(3, HIGH);','} else {','  digitalWrite(3, LOW);','}', 'delay(5000);']
}
if(topic===3){
 setup=['pinMode(3, OUTPUT);']
 if(k===1||k===4)body.push('delay(500);')
}
if(topic===4){
 const pulse=['digitalWrite(TRIG, LOW);','delayMicroseconds(2);','digitalWrite(TRIG, HIGH);','delayMicroseconds(10);','digitalWrite(TRIG, LOW);']
 if(k===0){
 setup=['pinMode(10, OUTPUT);']
 body=['digitalWrite(10, LOW);','delayMicroseconds(2);',...body,'delay(100);']
 }else if(k===4)setup=['pinMode(8, OUTPUT);']
 else{
 globals=['int TRIG = 10;','int ECO = 9;','']
 setup=['pinMode(TRIG, OUTPUT);','pinMode(ECO, INPUT);']
 if(k===1)setup.push('pinMode(8, OUTPUT);')
 else setup.push('Serial.begin(9600);')
 if(k===2)body=[...pulse,body[2],'Serial.println(t);','delay(100);']
 else{
 if(k===3)body.shift()
 body=[...pulse,'unsigned long t = pulseIn(ECO, HIGH, 30000);','if (t > 0) {','  int DISTANCIA = t / 58.2;',...body.map(z=>'  '+z),...(k===1?['} else {','  noTone(8);']:[]),'}','delay(100);']
 }
 }
}
if(topic===5){
 if(k===0||k===4){
 setup=['pinMode(12, OUTPUT);','digitalWrite(12, HIGH);']
 body=['delay(1000);',...body,'digitalWrite(12, LOW);','delay(2000);']
 }else if(k===1){
 setup=['pinMode(10, OUTPUT);','pinMode(9, OUTPUT);']
 body=['digitalWrite(10, HIGH);','delay(10000);',...body,'digitalWrite(9, LOW);']
 }else if(k===2){
 setup=[8,9,11,12].map(pin=>'pinMode('+pin+', OUTPUT);')
 body=['digitalWrite(12, LOW);','digitalWrite(11, HIGH);','digitalWrite(8, LOW);','digitalWrite(9, HIGH);','delay(3000);',...body,'delay(10000);']
 }else{
 setup=[8,11,12].map(pin=>'pinMode('+pin+', OUTPUT);')
 body=['digitalWrite(12, LOW);','digitalWrite(11, HIGH);','delay(3000);',...body]
 }
}
const indent=z=>'  '+z
let listing=[...globals,'void setup() {',...setup.map(indent),'}','','void loop() {',...body.map(indent),'}']
item[1]=listing.join('~')
item[2]=listing.map(z=>z.trim()).lastIndexOf(bad.trim())
if(topic===1&&k===1)item[2]=1
})
}
if(i===13){
if(!debugRuns[topic])debugRuns[topic]={at:0,orders:bugs.map(()=>shuffle([2,3,4])),attempts:bugs.map(()=>[])}
const run=debugRuns[topic],esc=z=>String(z).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
function show(){
let n=run.at,[,src,line,fix]=bugs[n],story=stories[n],tried=run.attempts[n],ok=tried.includes(2),done=run.attempts.filter(a=>a.includes(2)).length,code=src.split('~')
app.innerHTML=`<style>.debug{max-width:920px;margin:auto}.debug h1{font-size:clamp(28px,4vw,42px)}.debug section{margin:10px 0}.debug pre{font-size:15px;margin:10px 0;white-space:pre-wrap;overflow-wrap:anywhere}.debug pre span{display:block;padding:2px 6px}.debug pre em{display:inline-block;width:2em;color:#aac6c4;font-style:normal}.debug .fault{background:#71392b;color:#fff4ed;border-radius:4px}.debug .diff{background:#e2f5e6;border-radius:12px;padding:15px;margin:15px 0}.debug code{display:block;white-space:pre-wrap;overflow-wrap:anywhere;padding:8px;font-size:15px}.debug .row{justify-content:space-between}.debug .sym{border-left:4px solid #d88a26;padding:9px 14px;background:#fff6e5}.debug button:disabled{opacity:1}.debug button:disabled:not(.good,.bad){background:#edf2ed;color:#516469}.debug h3{margin:12px 0}</style><div class="debug"><a href="#${topic}-s8">← ${project} ${topic} · ${titles[topic]}</a><div class="row"><h1>${titles[13]}</h1><b>${done}/5 ${T('resolts|resueltos|solved')}</b></div><div class="row">${bugs.map((_,j)=>`<button id="jump${j}" class="${j===n?'primary':''}">${j+1}${run.attempts[j].includes(2)?' ✓':''}</button>`).join('')}</div>
<section class="quiz"><small>${project} ${topic} · ${n+1}/5</small><h2 style="margin-top:8px;font-size:22px">${esc(story[0])}</h2><p class="sym"><b>${T('Què passa?|¿Qué ocurre?|What happens?')}</b> ${esc(story[1])}</p>
<pre>${code.map((z,j)=>`<span class="${ok&&j==line?'fault':''}"><em>${j+1}</em>${esc(z)}</span>`).join('')}</pre>
<h3>${T('Per què aquest codi no fa el que vull?|¿Por qué este código no hace lo que quiero?|Why doesn’t this code do what I want?')}</h3>
${run.orders[n].map((k,j)=>`<button id="reason${j}" ${ok||tried.includes(k)?'disabled':''} class="${tried.includes(k)?k==2?'good':'bad':''}">${'ABC'[j]}. ${esc(story[k])} ${tried.includes(k)?k==2?'✓':'×':''}</button>`).join('')}
<div id="feedbackBug" role="status">${ok?`<div class="diff"><b>${T('Correcte! Línia|¡Correcto! Línea|Correct! Line')} ${+line+1}</b><h3>${T('Quin és l’error?|¿Cuál es el error?|What is the mistake?')}</h3><p>${esc(story[5][0])}</p><code style="background:#fff1ec;color:#873826">${esc(code[line].trim())}</code><h3>${T('Com ho solucionem?|¿Cómo lo solucionamos?|How do we fix it?')}</h3><p>${esc(story[5][1])}</p><code style="background:white;color:#005c50">${esc(fix)}</code>${topic===3&&n===0?`<table style="width:100%;text-align:left;margin:16px 0;border-spacing:6px"><thead><tr><th>${T('Lectures del potenciòmetre|Lecturas del potenciómetro|Potentiometer readings')}</th><th>BRILLO</th></tr></thead><tbody><tr><td>0, 1, 2, 3</td><td>0</td></tr><tr><td>4, 5, 6, 7</td><td>1</td></tr><tr><td>512, 513, 514, 515</td><td>128</td></tr><tr><td>1020, 1021, 1022, 1023</td><td>255</td></tr></tbody></table><p>${T('Ara, amb el potenciòmetre al màxim, 1023 ÷ 4 dona 255,75. La divisió entera descarta els decimals i ens queda 255, just el valor de brillantor màxima.|Ahora, con el potenciómetro al máximo, 1023 ÷ 4 da 255,75. La división entera descarta los decimales y nos queda 255, justo el valor de brillo máximo.|Now, with the knob all the way up, 1023 ÷ 4 gives 255.75. Integer division drops the decimal part, leaving 255, exactly the maximum brightness setting.')}</p>`:''}</div>`:tried.length?T('Torna a llegir el que passa i prova una altra causa.|Vuelve a leer lo que ocurre y prueba otra causa.|Read the symptom again and try another cause.') :''}</div></section>
<div class="row"><button id="startOver">${T('Reinicia|Reiniciar|Reset')}</button><button class="primary" id="goBug">${done===5?test+' · '+titles[topic]:ok?T('Següent cas|Siguiente caso|Next case'):T('Passa al següent|Pasar al siguiente|Skip for now')} →</button></div></div>`
function go(j){run.at=j;show();scrollTo(0,0)}
bugs.forEach((_,j)=>$('jump'+j).onclick=()=>go(j))
run.orders[n].forEach((k,j)=>$('reason'+j).onclick=()=>{if(ok||tried.includes(k))return;tried.push(k);show();$('feedbackBug').scrollIntoView?.({block:'nearest'})})
$('startOver').onclick=()=>{debugRuns[topic]=null;render()}
$('goBug').onclick=()=>{if(done===5){location.hash='#test'+topic;return}let j=(n+1)%5;while(run.attempts[j].includes(2))j=(j+1)%5;go(j)}
}
show();return}
if(hash.startsWith('test')){
const id=+hash.slice(4)||0
if(!session||session.id!==id)session={id,ids:shuffle(id?Array.from({length:5},(_,k)=>(id-1)*5+k):Array.from({length:25},(_,k)=>k)),order:bank.map(()=>shuffle([1,2,3])),answers:{}}
let {ids,order,answers}=session
app.innerHTML=`<a href="#${id?id+'-s9':8}">← ${titles[id||8]}</a><h1>${id?titles[id]:T('Test global|Test global|Mixed quiz')}</h1><p>${T('Tria una opció. Després de respondre veuràs el raonament.|Elige una opción. Tras responder verás el razonamiento.|Choose an option to see the explanation.')}</p><div id="questions"></div><section><h3 id="score" aria-live="polite"></h3><div class="row"><button id="again">${T('Torna a començar|Repetir test|Try again')}</button><a href="#${id||8}">← ${titles[id||8]}</a>${id?`<a class="cta" href="#${id}-s10">${T('Repte|Reto|Challenge')} →</a>`:''}</div></section>`
function score(){let n=Object.keys(answers).length,c=Object.values(answers).filter(x=>x===1).length;$('score').textContent=n+'/'+ids.length+' · '+c+T(' encerts| aciertos| correct')+(n==ids.length?' · '+(10*c/n).toFixed(1)+'/10':'')}
ids.forEach((k,j)=>{let q=bank[k],el=document.createElement('section');el.className='quiz';el.innerHTML=`<small>${j+1} / ${ids.length} · ${project} ${1+Math.floor(k/5)}</small><h3>${q[0]}</h3><output aria-live="polite"></output>`
let out=el.querySelector('output')
let bs=order[k].map(opt=>{let b=document.createElement('button');b.textContent=q[opt];b.onclick=()=>{answers[k]=opt;mark();score()};el.insertBefore(b,out);return b})
function mark(){bs.forEach((b,m)=>{b.disabled=true;b.className=order[k][m]===1?'good':order[k][m]===answers[k]?'bad':''});out.textContent=(answers[k]==1?T('Correcte! |¡Correcto! |Correct! '):T('Resposta correcta → |Respuesta correcta → |Correct answer → ')+q[1]+'. ')+q[4]}
if(answers[k])mark();$('questions').append(el)})
score();$('again').onclick=()=>{session=null;render()};return}
if(i==0){app.innerHTML=links+`<article><div><small>${T('Digitalització · 4t d’ESO|Digitalización · 4.º de ESO|Digital Technology · 4th ESO')}</small><h1>${T('Taller d’Arduino|Taller de Arduino|Arduino Workshop')}</h1><p>${T('Com sap un cotxe que s’acosta a una paret? Comença amb un LED i aprèn a llegir sensors, prendre decisions i controlar un circuit.|¿Cómo sabe un coche que se acerca a una pared? Empieza con un LED y aprende a leer sensores, tomar decisiones y controlar un circuito.|How does a car know it is approaching a wall? Start with an LED and learn to read sensors, make decisions and control a circuit.')}</p><a class="cta" href="#6">The basics · ${T('Vídeo i PDF|Vídeo y PDF|Video & PDF')} →</a></div>${board}</article><h2 id="projectes">${projects}</h2><div class="grid">${[1,2,3,4,5,8].map(j=>`<a class="tile" href="#${j}"><span class="arrow">↗</span><svg viewBox="0 0 80 80" fill="white" stroke="#193b41" stroke-linecap="round" stroke-width="3">${art[j]}</svg><small>${j==8?'25 '+T('preguntes|preguntas|questions'):project+' 0'+j}</small><h3>${titles[j]}</h3><p>${desc[j]}</p></a>`).join('')}</div>`;return}
if(i==8){app.innerHTML=`<h1>${titles[8]}</h1><p>${desc[8]}</p><div class="grid">${[1,2,3,4,5,0].map(j=>`<a class="tile" href="#test${j}"><small>${test} ${j||'+'}</small><h3>${j?titles[j]:T('Test global|Test global|Mixed quiz')}</h3>${j?5:25} ${T('preguntes|preguntas|questions')} →</a>`).join('')}</div>`;return}
if(i==10){app.innerHTML='<h1>'+titles[10]+'</h1>'+[0,1,2].map(pdfCard).join('');return}
if(i==6||i==7){app.innerHTML='<h1>'+titles[i]+'</h1>'+(i==6?links+mediaPanel()+boardGuide():'')+(i==6?help.slice(0,5):help.slice(5,11)).map(a=>fold(...a)).join('')+(i==6?`<section><pre>pinMode(13, OUTPUT);
digitalWrite(13, HIGH);
delay(300);
digitalWrite(13, LOW);</pre>${T('Què hi falta per veure el LED apagat abans de repetir el cicle?|¿Qué falta para ver el LED apagado antes de repetir el ciclo?|What is missing to keep the LED off briefly before repeating?')}<br><a class="cta" href="#1">${project} 1 →</a></section>`:'');app.querySelector('details').open=true;return}
const steps=lessons.slice(5*i-5,5*i),refs=[[],[1],[8,1],[3,2,5],[6],[4]],refNames=lines(`Muntatge del polsador|Montaje del pulsador|Button wiring
Codis 1 i 2|Códigos 1 y 2|Sketches 1 and 2
Divisió per quatre|División entre cuatro|Division by four
Potenciòmetre|Potenciómetro|Potentiometer
Tinkercad
Bucles for|Bucles for|For loops
HC-SR04
Pull-down
Guia del polsador|Guía del pulsador|Button guide`)
function glossary(){
const entries=[[[["void setup()", "S’executa una sola vegada en encendre o reiniciar la placa. En aquest cas, configurem el pin 13 com a sortida.|Se ejecuta una sola vez al encender o reiniciar la placa. En este caso, configuramos el pin 13 como salida.|Runs once when the board is powered on or reset. In this example, we configure pin 13 as an output.", "void setup() {\n  pinMode(13, OUTPUT);\n}"], ["void loop()", "Executa repetidament les instruccions que hi ha entre les claus. En aquest cas, encén el LED, espera 300 mil·lisegons, apaga el LED i espera 300 mil·lisegons més. Quan acaba, torna a començar.|Ejecuta repetidamente las instrucciones que hay entre las llaves. En este caso, enciende el LED, espera 300 milisegundos, apaga el LED y espera otros 300 milisegundos. Cuando termina, vuelve a empezar.|Repeatedly runs the instructions inside the braces. In this example, it turns the LED on, waits 300 milliseconds, turns it off and waits another 300 milliseconds. When it finishes, it starts again.", "void loop() {\n  digitalWrite(13, HIGH);\n  delay(300);\n  digitalWrite(13, LOW);\n  delay(300);\n}"], ["pinMode()", "Indica com utilitzarem un pin.|Indica cómo usaremos un pin.|Sets how a pin will be used.", "pinMode(13, OUTPUT);"], ["INPUT", "Entrada. Un dispositiu rep informació de l’exterior. Per exemple, un ordinador rep les tecles que premem al teclat. Amb Arduino, un pin configurat com a INPUT permet llegir un senyal, com el d’un polsador o un sensor. Utilitzarem aquesta configuració al projecte 2.|Entrada. Un dispositivo recibe información del exterior. Por ejemplo, un ordenador recibe las teclas que pulsamos en el teclado. Con Arduino, un pin configurado como INPUT permite leer una señal, como la de un pulsador o un sensor. Utilizaremos esta configuración en el proyecto 2.|Input. A device receives information from outside. For example, a computer receives the keystrokes from its keyboard. On Arduino, a pin configured as INPUT can read a signal from a push button or a sensor. We will use this setting in Project 2.", "pinMode(2, INPUT);"], ["OUTPUT", "Sortida. Un dispositiu envia informació o un senyal a l’exterior. Per exemple, un ordinador envia dades a una impressora. Amb Arduino, un pin configurat com a OUTPUT permet enviar un senyal a un component. En aquest projecte, configurem D13 com a sortida per controlar el LED integrat.|Salida. Un dispositivo envía información o una señal al exterior. Por ejemplo, un ordenador envía datos a una impresora. Con Arduino, un pin configurado como OUTPUT permite enviar una señal a un componente. En este proyecto, configuramos D13 como salida para controlar el LED integrado.|Output. A device sends information or a signal to the outside. For example, a computer sends data to a printer. On Arduino, a pin configured as OUTPUT can send a signal to a component. In this project, we configure D13 as an output to control the built-in LED.", "pinMode(13, OUTPUT);"], ["digitalWrite()", "Posa la sortida a nivell alt o baix.|Pone la salida a nivel alto o bajo.|Sets an output HIGH or LOW.", "digitalWrite(13, HIGH);"], ["HIGH", "Nivell alt. En aquest muntatge encén el LED.|Nivel alto. En este montaje enciende el LED.|High level. In this circuit it lights the LED.", "digitalWrite(13, HIGH);"], ["LOW", "Nivell baix. En aquest muntatge apaga el LED.|Nivel bajo. En este montaje apaga el LED.|Low level. In this circuit it turns the LED off.", "digitalWrite(13, LOW);"], ["delay()", "Atura temporalment l’avanç del programa durant el temps indicat en mil·lisegons. Durant la pausa, les sortides digitals configurades amb digitalWrite mantenen el nivell que tenien. En aquest exemple, el pin 13 continua en HIGH durant 1000 ms (1 segon) abans d’executar la instrucció següent.|Detiene temporalmente el avance del programa durante el tiempo indicado en milisegundos. Durante la pausa, las salidas digitales establecidas con digitalWrite conservan su nivel. En este ejemplo, el pin 13 permanece en HIGH durante 1000 ms (1 segundo) antes de ejecutar la siguiente instrucción.|Temporarily pauses the program for the specified number of milliseconds. During the pause, digital outputs set by digitalWrite keep their previous level. In this example, pin 13 remains HIGH for 1000 ms (1 second) before the next instruction runs.", "digitalWrite(13, HIGH);\ndelay(1000);"], ["{ }", "Les claus delimiten un bloc d’instruccions. La clau d’obertura { indica on comença el bloc i la de tancament } indica on acaba. Aquí delimiten les instruccions de setup().|Las llaves delimitan un bloque de instrucciones. La llave de apertura { indica dónde empieza el bloque y la de cierre } indica dónde termina. Aquí delimitan las instrucciones de setup().|Braces mark out a block of instructions. The opening brace { marks the start of the block and the closing brace } marks the end. Here, they enclose the instructions in setup().", "void setup() {\n  pinMode(13, OUTPUT);\n}"], [";", "El punt i coma marca el final d’una instrucció com aquesta.|El punto y coma marca el final de una instrucción como esta.|A semicolon ends a statement like this one.", "delay(300);"]], [["LED L", "LED integrat que controlem des de D13 a la placa Arduino Uno.|LED integrado que controlamos desde D13 en la placa Arduino Uno.|Built-in LED controlled by D13 on the Arduino Uno board."], ["D13", "Pin digital número 13. En el codi escrivim 13.|Pin digital número 13. En el código escribimos 13.|Digital pin number 13. Use 13 in the code."], ["ms", "Un mil·lisegon és una mil·lèsima de segon.|Un milisegundo es una milésima de segundo.|One millisecond is one thousandth of a second.", "1000 ms = 1 s"]]], [[["INPUT", "Entrada. Un dispositiu rep informació de l’exterior. Per exemple, un ordinador rep les tecles que premem al teclat. Amb Arduino, un pin configurat com a INPUT permet llegir un senyal, com el d’un polsador o un sensor. En aquest projecte, configurem D2 com a entrada per llegir el polsador.|Entrada. Un dispositivo recibe información del exterior. Por ejemplo, un ordenador recibe las teclas que pulsamos en el teclado. Con Arduino, un pin configurado como INPUT permite leer una señal, como la de un pulsador o un sensor. En este proyecto, configuramos D2 como entrada para leer el pulsador.|Input. A device receives information from outside. For example, a computer receives the keystrokes from its keyboard. On Arduino, a pin configured as INPUT can read a signal from a push button or a sensor. In this project, we configure D2 as an input to read the push button.", "pinMode(2, INPUT);"], ["digitalRead()", "Llegeix si el nivell del pin és HIGH o LOW.|Lee si el nivel del pin es HIGH o LOW.|Reads whether the pin is HIGH or LOW.", "digitalRead(2)"], ["if", "Executa el bloc si la condició és certa.|Ejecuta el bloque si la condición es verdadera.|Runs the block if the condition is true.", "if (digitalRead(2) == HIGH) {\n  digitalWrite(3, HIGH);\n}"], ["else", "Executa el bloc alternatiu si la condició és falsa.|Ejecuta el bloque alternativo si la condición es falsa.|Runs the alternative block when the condition is false.", "else {\n  digitalWrite(3, LOW);\n}"], ["==", "Compara dos valors per saber si són iguals.|Compara dos valores para saber si son iguales.|Tests two values for equality.", "digitalRead(2) == HIGH"]], [["Polsador|Pulsador|Push button", "Quan el premem, uneix els dos parells de contactes.|Al pulsarlo, une los dos pares de contactos.|Pressing it connects the two pairs of contacts."], ["Ànode|Ánodo|Anode", "Pota llarga del LED. Va a D3 a través de 330 Ω.|Pata larga del LED. Va a D3 a través de 330 Ω.|Long LED leg. Connect to D3 through 330 Ω."], ["Càtode|Cátodo|Cathode", "Pota curta del LED. En aquest circuit va a GND.|Pata corta del LED. En este circuito va a GND.|Short LED leg. In this circuit it goes to GND."], ["GND", "Referència comuna de 0 V del circuit.|Referencia común de 0 V del circuito.|The common 0 V reference of the circuit."], ["Resistència|Resistencia|Resistor", "La de 330 Ω limita el corrent del LED.|La de 330 Ω limita la corriente del LED.|The 330 Ω resistor limits LED current."], ["Pull-down", "La de 10 kΩ manté D2 a LOW quan deixem anar el botó.|La de 10 kΩ mantiene D2 en LOW al soltar el botón.|The 10 kΩ resistor holds D2 LOW when the button is released."]]], [[["Variable", "Espai amb nom on desem un valor que pot canviar.|Espacio con nombre donde guardamos un valor que puede cambiar.|Named storage for a value that can change.", "BRILLO"], ["int", "Tipus de dada per desar nombres enters.|Tipo de dato para guardar números enteros.|A data type for integers.", "int BRILLO;"], ["Declaració|Declaración|Declaration", "Indica el tipus i el nom de la variable. També podem donar-li un valor inicial.|Indica el tipo y el nombre de la variable. También podemos darle un valor inicial.|Specifies the type and name. It can also set an initial value.", "int LED = 3;"], ["= · Assignació|= · Asignación|= · Assignment", "Desa el resultat de la dreta a la variable de l’esquerra.|Guarda el resultado de la derecha en la variable de la izquierda.|Stores the result on the right in the variable on the left.", "BRILLO = analogRead(POT) / 4;"], ["analogRead()", "Llegeix la tensió del cursor com un valor entre 0 i 1023.|Lee la tensión del cursor como un valor entre 0 y 1023.|Reads the wiper voltage as a value from 0 to 1023.", "analogRead(POT)"], ["analogWrite()", "Controla la brillantor a D3 amb un valor de 0 a 255.|Controla el brillo en D3 con un valor de 0 a 255.|Controls brightness on D3 with a value from 0 to 255.", "analogWrite(LED, BRILLO);"], ["for", "Fixa l’inici, comprova la condició abans de cada volta i actualitza el comptador al final.|Fija el inicio, comprueba la condición antes de cada vuelta y actualiza el contador al final.|Sets the start, checks the condition before each iteration and updates the counter afterwards.", "for (BRILLO = 0; BRILLO < 256; BRILLO++)"], ["++", "Suma una unitat.|Suma una unidad.|Adds one.", "BRILLO++"], ["--", "Resta una unitat.|Resta una unidad.|Subtracts one.", "BRILLO--"], [">=", "Major o igual que. Inclou el zero en la baixada.|Mayor o igual que. Incluye el cero en la bajada.|Greater than or equal to. Includes zero on the way down.", "BRILLO >= 0"], ["<", "Menor que. El darrer valor escrit és 255.|Menor que. El último valor escrito es 255.|Less than. The last value written is 255.", "BRILLO < 256"]], [["Potenciòmetre|Potenciómetro|Potentiometer", "En girar-lo varia la tensió del terminal central connectat a A0.|Al girarlo cambia la tensión del terminal central conectado a A0.|Turning the knob changes the voltage at the middle terminal connected to A0."], ["PWM", "La sortida alterna HIGH i LOW ràpidament. Com més temps passa a HIGH, més llum fa el LED.|La salida alterna HIGH y LOW rápidamente. Cuanto más tiempo pasa en HIGH, más luz da el LED.|The output switches rapidly between HIGH and LOW. More time HIGH makes the LED brighter."]]], [[["Serial.begin()", "Inicia la comunicació amb el monitor sèrie a la velocitat indicada.|Inicia la comunicación con el monitor serie a la velocidad indicada.|Starts serial communication at the specified rate.", "Serial.begin(9600);"], ["Serial.print()", "Mostra dades al monitor sèrie sense canviar de línia.|Muestra los datos en el monitor serie (Serial Monitor) sin cambiar de línea.|Displays data in the Serial Monitor without moving to a new line.", "Serial.print(DISTANCIA);"], ["Serial.println()", "Mostra dades al monitor sèrie i després canvia de línia.|Muestra los datos en el monitor serie (Serial Monitor) y después cambia de línea.|Displays data in the Serial Monitor and then moves to a new line.", "Serial.println(\" cm\");"], ["pulseIn()", "Mesura en microsegons la durada del pols. Si no rep un pols complet dins del temps límit, retorna 0.|Mide en microsegundos la duración del pulso. Si no recibe un pulso completo dentro del tiempo límite, devuelve 0.|Times a pulse in microseconds. Returns 0 if no complete pulse arrives before timeout.", "pulseIn(ECO, HIGH, 30000)"], ["delayMicroseconds()", "Espera en microsegons. Un mil·lisegon conté 1000 microsegons.|Espera en microsegundos. Un milisegundo contiene 1000 microsegundos.|Waits in microseconds. One millisecond contains 1000 microseconds.", "delayMicroseconds(10);"], ["tone()", "Genera el senyal del brunzidor. El segon valor indica la freqüència en Hz.|Genera la señal del zumbador. El segundo valor indica la frecuencia en Hz.|Generates the buzzer signal. The second value is the frequency in Hz.", "tone(BUZZER, 1000);"], ["noTone()", "Atura el senyal sonor.|Detiene la señal sonora.|Stops the tone.", "noTone(BUZZER);"], ["<=", "Menor o igual que. També avisa a 100 cm.|Menor o igual que. También avisa a 100 cm.|Less than or equal to. Includes 100 cm.", "DISTANCIA <= 100"]], [["TRIG", "Rep el pols de D10 per iniciar la mesura.|Recibe el pulso de D10 para iniciar la medida.|Receives the D10 trigger pulse to start a measurement."], ["ECHO", "Envia a D9 un pols que indica el temps d’anada i tornada.|Envía a D9 un pulso que indica el tiempo de ida y vuelta.|Sends D9 a pulse representing the round-trip time."], ["Freqüència|Frecuencia|Frequency", "Cicles per segon. Els 1000 Hz determinen el to i les pauses determinen el ritme.|Ciclos por segundo. Los 1000 Hz determinan el tono y las pausas determinan el ritmo.|Cycles per second. The 1000 Hz signal sets pitch and the delays set the beep rate."], ["Ultrasons|Ultrasonidos|Ultrasound", "So per sobre del límit auditiu humà. El sensor en detecta l’eco.|Sonido por encima del límite auditivo humano. El sensor detecta su eco.|Sound above the range of human hearing. The sensor detects its echo."]]], [[["Variables", "Donem a cada pin un nom que identifica el LED corresponent.|Damos a cada pin un nombre que identifica el LED correspondiente.|We give each pin a name that identifies its LED.", "int ROJO_PEATON = 11;"], ["Seqüència|Secuencia|Sequence", "Ordre en què s’executen les instruccions. Apaguem el verd abans d’encendre l’ambre.|Orden en que se ejecutan las instrucciones. Apagamos el verde antes de encender el ámbar.|The order of instructions. Switch green off before switching amber on.", "digitalWrite(VERDE, LOW); digitalWrite(AMARILLO, HIGH);"], ["Condició|Condición|Condition", "Decideix si el bucle farà una altra volta.|Decide si el bucle dará otra vuelta.|Decides whether the loop runs again.", "i < 10"], ["Bucle|Bucle|Loop", "Repeteix el parpelleig deu vegades, del 0 al 9.|Repite el parpadeo diez veces, del 0 al 9.|Repeats the flash ten times, counting from 0 to 9.", "for (int i = 0; i < 10; i++)"], ["Temporització|Temporización|Timing", "Temps que assignem a cada estat. 3000 ms són 3 s.|Tiempo que asignamos a cada estado. 3000 ms son 3 s.|Time assigned to each state. 3000 ms is 3 s.", "delay(3000);"]], [["Fase|Fase|Phase", "Etapa del cicle. A la fase 3 tots dos semàfors estan en vermell.|Etapa del ciclo. En la fase 3 ambos semáforos están en rojo.|Part of the cycle. Both lights are red in phase 3."], ["Sincronització|Sincronización|Synchronisation", "Coordinem les sortides perquè els vehicles i els vianants no tinguin el verd alhora.|Coordinamos las salidas para que los vehículos y peatones no tengan verde a la vez.|We coordinate the outputs so vehicles and pedestrians never both have green."]]]][i-1]
const safe=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
return '<div class="cols">'+entries.map((group,k)=>'<div><h3>'+[T('Programació|Programación|Programming'),T('Electrònica|Electrónica|Electronics')][k]+'</h3>'+group.map(([name,meaning,sample])=>fold(safe(T(name)),safe(T(meaning))+ioGlossaryGraphic(name)+(sample?'<code style="display:block;padding:10px;background:#edf5f2;margin-top:8px;overflow-wrap:anywhere;white-space:pre-wrap;line-height:1.55">'+safe(sample)+'</code>':''))).join('')+'</div>').join('')+'</div>'
}
function structure(){
let a=lines(`En aquests projectes programarem la placa Arduino en <b>C++</b> amb les funcions que ens ofereix Arduino. Potser ja coneixes altres llenguatges com <b>Scratch</b> (programació per blocs), <b>JavaScript</b> o <b>Python</b>.|En estos proyectos programaremos la placa Arduino en <b>C++</b> con las funciones que nos ofrece Arduino. Quizás ya conozcas otros lenguajes como <b>Scratch</b> (programación por bloques), <b>JavaScript</b> o <b>Python</b>.|In these projects we’ll program the board in <b>C++</b> using Arduino functions. You may already know other languages such as <b>Scratch</b> (block-based programming), <b>JavaScript</b> or <b>Python</b>.
Quina estructura té un programa d’Arduino?|¿Qué estructura tiene un programa de Arduino?|How is an Arduino program structured?
Els programes del curs tenen dues funcions fonamentals, <code>void setup()</code> i <code>void loop()</code>. Quan necessitem variables globals, les declararem al principi, abans de <code>setup()</code>, perquè les puguem utilitzar en totes dues funcions.|Los programas del curso tienen dos funciones fundamentales, <code>void setup()</code> y <code>void loop()</code>. Cuando necesitemos variables globales, las declararemos al principio, antes de <code>setup()</code>, para poder utilizarlas en ambas funciones.|Our sketches have two main functions, <code>void setup()</code> and <code>void loop()</code>. When we need global variables, we’ll declare them at the start, before <code>setup()</code>, so both functions can use them.
Variables globals, si calen|Variables globales, si hacen falta|Global variables, if needed
Instruccions que s’executen una sola vegada|Instrucciones que se ejecutan una sola vez|Instructions that run once
Instruccions que es repeteixen indefinidament|Instrucciones que se repiten indefinidamente|Instructions that repeat indefinitely
En aquest primer projecte no ens cal declarar cap variable. Les línies que comencen per // són comentaris per a qui llegeix el codi.|En este primer proyecto no necesitamos declarar ninguna variable. Las líneas que empiezan por // son comentarios para quien lee el código.|We don’t need any variables in this first project. Lines starting with // are comments for the reader.`)
return `<p>${a[0]}</p><h3>${a[1]}</h3><p>${a[2]}</p><pre style="white-space:pre-wrap">// ${a[3]}

void setup() {
  // ${a[4]}
}

void loop() {
  // ${a[5]}
}</pre><p>${a[6]}</p>`
}
function buttonGuide(){
const a=lines(`Amb la placa desconnectada, uneix el pin de 5 V al carril positiu i GND al negatiu. Uneix els dos carrils positius entre si i fes el mateix amb els negatius.|Con la placa desconectada, une el pin de 5 V al carril positivo y GND al negativo. Une los dos carriles positivos entre sí y haz lo mismo con los negativos.|With the board unplugged, wire 5 V to the positive rail and GND to the negative rail. Link the two positive rails together and do the same for the negative rails.
Per què utilitzem cables de colors diferents?|¿Por qué utilizamos cables de distintos colores?|Why use different wire colours?
En aquest muntatge fem servir el vermell per als 5 V, el negre per a GND i el verd per a la resta de connexions. És una convenció, no una obligació. Amb cables equivalents d’un sol color el circuit funcionaria igual. Mantenir el mateix criteri facilita el muntatge i ajuda a trobar errors de cablejat.|En este montaje usamos rojo para los 5 V, negro para GND y verde para las demás conexiones. Es una convención, no una obligación. El circuito funcionaría igual con cables equivalentes de un solo color. Mantener el mismo criterio facilita el montaje y ayuda a localizar errores de cableado.|Here we use red for 5 V, black for GND and green for other connections. This is a convention, not a requirement. Equivalent wires of a single colour would work just as well. Consistent colours make wiring and troubleshooting easier.
1. Connexió del LED|1. Conexión del LED|1. Connect the LED
Pota curta (càtode) → carril negatiu (GND).|Pata corta (cátodo) → carril negativo (GND).|Short leg (cathode) → negative rail (GND).
Pota llarga (ànode) → resistència de 330 Ω → pin digital 3.|Pata larga (ánodo) → resistencia de 330 Ω → pin digital 3.|Long leg (anode) → 330 Ω resistor → digital pin 3.
Per què D3? Per a què serveix la resistència?|¿Por qué D3? ¿Para qué sirve la resistencia?|Why D3? What does the resistor do?
Hem triat D3, però podríem utilitzar un altre pin digital disponible si també el canviéssim al programa. La resistència limita el corrent i protegeix tant el LED com el pin de sortida de la placa.|Hemos elegido D3, pero podríamos usar otro pin digital disponible si también lo cambiáramos en el programa. La resistencia limita la corriente y protege tanto el LED como el pin de salida de la placa.|We chose D3. Another available digital pin would work if we also changed the code. The resistor limits current to protect both the LED and the output pin.
Quan s’encendrà?|¿Cuándo se encenderá?|When will it light up?
Quan premem el polsador, el programa posa D3 a HIGH. Circula corrent pel LED i s’encén. Quan el deixem anar, el programa posa D3 a LOW i el LED s’apaga.|Cuando pulsamos el botón, el programa pone D3 en HIGH. Circula corriente por el LED y se enciende. Al soltarlo, el programa pone D3 en LOW y el LED se apaga.|Pressing the button makes the program set D3 HIGH. Current flows through the LED and it lights up. Releasing the button makes the program set D3 LOW and the LED turns off.
2. Connexió del polsador|2. Conexión del botón o pulsador|2. Connect the push button
Col·loca el polsador de classe a cavall de la ranura central de la breadboard, amb dues potes a cada costat. La ranura separa elèctricament les dues meitats. Les quatre potes estan connectades internament per parelles. En prémer el botó, s’uneixen les dues parelles.|Coloca el pulsador de clase a caballo entre las dos mitades de la breadboard, con dos patas a cada lado de la ranura central. La ranura separa eléctricamente ambas mitades. Las cuatro patas están conectadas internamente por parejas. Al pulsar el botón, se unen las dos parejas.|Place the class push button across the breadboard’s centre gap with two legs on each side. The gap electrically separates the two halves. The four legs are connected internally in pairs. Pressing the button joins the pairs.
Connecta una pota a 5 V i una de l’altre parell a D2. Fixa’t en les dues cantonades oposades del dibuix. Podem triar un altre pin digital lliure si també l’indiquem al codi.|Conecta una pata a 5 V y una del otro par a D2. Fíjate en las dos esquinas opuestas del dibujo. Podemos elegir otro pin digital libre si también lo indicamos en el código.|Connect one leg to 5 V and a leg from the other pair to D2. Notice the opposite corners in the diagram. You can choose a different free digital pin if you also change the code.
Com sap Arduino que hem premut el botó?|¿Cómo sabe Arduino que hemos pulsado el botón?|How does Arduino detect a press?
En prémer, el polsador connecta els 5 V amb D2 i Arduino llegeix HIGH. En deixar-lo anar, la resistència del pas següent manté D2 a LOW.|Al pulsar, el botón conecta los 5 V con D2 y Arduino lee HIGH. Al soltarlo, la resistencia del siguiente paso mantiene D2 en LOW.|Pressing connects 5 V to D2, so Arduino reads HIGH. When released, the resistor in the next step holds D2 LOW.
3. Connexió de la resistència pull-down|3. Conexión de la resistencia pull-down|3. Connect the pull-down resistor
Connecta una resistència de <b>10 kΩ</b> entre el punt del polsador que va a D2 i el carril GND. Revisa les connexions abans de connectar el cable USB.|Conecta una resistencia de <b>10 kΩ</b> entre el punto del pulsador que va a D2 y el carril GND. Revisa las conexiones antes de conectar el cable USB.|Connect a <b>10 kΩ</b> resistor between the button contact wired to D2 and the GND rail. Check the wiring before plugging in USB.
Per saber-ne més · Per què cal la pull-down?|Para saber más · ¿Por qué necesitamos la pull-down?|Learn more · Why do we need a pull-down?
Quan deixem anar el polsador, D2 es desconnecta dels 5 V. Això no garanteix que estigui a 0 V. Sense la resistència, l’entrada quedaria flotant i podria captar interferències. Arduino podria interpretar una pulsació sense que toquéssim el botó.|Al soltar el botón, D2 se desconecta de los 5 V. Eso no garantiza que esté a 0 V. Sin la resistencia, la entrada quedaría flotante y podría captar interferencias. Arduino podría detectar una pulsación sin que tocáramos el botón.|When released, D2 disconnects from 5 V. That does not guarantee 0 V. Without the resistor, the input floats and can pick up interference. Arduino could detect a press even if nobody touched the button.
En repòs, la resistència manté D2 a 0 V (LOW). En prémer, D2 rep 5 V (HIGH).|En reposo, la resistencia mantiene D2 a 0 V (LOW). Al pulsar, D2 recibe 5 V (HIGH).|At rest, the resistor holds D2 at 0 V (LOW). When pressed, D2 receives 5 V (HIGH).
Per què no connectem D2 directament a GND?|¿Por qué no conectamos D2 directamente a GND?|Why not connect D2 directly to GND?
En prémer, uniríem 5 V i GND directament i provocaríem un curtcircuit. La resistència limita el corrent. Ho podem calcular amb la llei d’Ohm.|Al pulsar, uniríamos directamente 5 V y GND y provocaríamos un cortocircuito. La resistencia limita la corriente. Podemos calcularlo con la ley de Ohm.|Pressing would connect 5 V directly to GND, causing a short circuit. The resistor limits the current. We can calculate it with Ohm’s law.`)
return `<style>.guide2 h3{margin:22px 0 8px;color:#006c64}.guide2 figure{margin:0 auto 18px;max-width:740px}.guide2 aside{background:#edf5f2;border-radius:12px;padding:14px}.guide2 aside p{margin-bottom:0}</style><div class="guide2"><figure><a href="#drawing" onclick="event.preventDefault();document.getElementById('zoom2').showModal()"><img src="${imgs['8-1']}" alt="${refNames[0]}"><center>⤢ ${T('Amplia l’esquema|Ampliar esquema|Enlarge diagram')}</center></a></figure><dialog id="zoom2" style="border:0;border-radius:16px;max-width:96vw;padding:12px"><form method="dialog"><button>${T('Tanca|Cerrar|Close')} ×</button></form><img style="max-height:80vh;object-fit:contain" src="${imgs['8-1']}" alt="${refNames[0]}"></dialog>
<p>${a[0]}</p><aside><b>${a[1]}</b><p>${a[2]}</p></aside><h3>${a[3]}</h3><ul><li>${a[4]}</li><li>${a[5]}</li></ul>
<b>${a[6]}</b><p>${a[7]}</p><b>${a[8]}</b><p>${a[9]}</p><h3>${a[10]}</h3><p>${a[11]}</p><p>${a[12]}</p><b>${a[13]}</b><p>${a[14]}</p><h3>${a[15]}</h3><p>${a[16]}</p>
<details><summary>💡 ${a[17]}</summary><p>${a[18]}</p><p>${a[19]}</p><img loading="lazy" src="${imgs['7-0']}" alt="Pull-down · 10 kΩ"><h3>${a[20]}</h3><p>${a[21]}</p><p><strong>I = V / R = 5 V / 10 000 Ω = ${T('0,0005 A = 0,5 mA|0,0005 A = 0,5 mA|0.0005 A = 0.5 mA')}</strong></p></details></div>`
}
const sameCircuit=T('Farem servir el mateix muntatge per als dos objectius. Deixa el potenciòmetre connectat. El primer programa no el llegeix i regula la llum amb dos bucles for. Per a la segona part només cal canviar el programa. Llavors podràs controlar la brillantor girant el potenciòmetre.|Usaremos el mismo montaje para los dos objetivos. Deja conectado el potenciómetro. El primer programa no lo utiliza y regula el brillo automáticamente con dos bucles for. Para la segunda parte solo hay que cambiar el programa. Entonces podrás controlar el brillo girando el potenciómetro.|Use the same circuit for both goals. Leave the potentiometer connected. The first sketch ignores it and controls brightness automatically with two for loops. For the second part, change only the sketch. You can then turn the knob to control brightness.')
function realLife(){
if(i>4)return ''
const names=lines(`Intermitent d’un cotxe|Intermitente de un coche|Car turn signal
Polsador d’un ascensor|Pulsador de un ascensor|Lift button
Amplificador de guitarra|Amplificador de guitarra|Guitar amplifier
Sensor de marxa enrere|Sensor de marcha atrás|Reversing sensor
Detecció d’obstacles|Detección de obstáculos|Obstacle detection
Daredevil · Marvel
Ecolocalització|Ecolocalización|Echolocation`)
const pic=k=>`<img loading="lazy" alt="${names[k]}" src="${imgs['real'+k]}">`
const style=`<style>.life{padding:clamp(16px,3vw,30px)}.life img{object-fit:contain;max-height:300px;border-radius:12px;margin:0 auto}.life .feature{display:grid;grid-template-columns:30% 1fr;align-items:center;gap:26px}.life h2{margin:8px 0 15px}.life p:last-child{margin-bottom:0}.life table{width:100%;text-align:left;border-spacing:0;font-size:15px}.life td,.life th{padding:9px;border-bottom:1px solid #dfe8df}.life th{background:#e8f4ec}.life .cars{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:16px}.life .cars img{max-height:270px}.life .feature+.feature{border-top:1px solid #dfe8df;margin-top:22px;padding-top:22px}@media(max-width:640px){.life .feature,.life .cars{grid-template-columns:1fr;gap:15px}.life img{max-height:230px}}</style>`
const tag='<small>'+T('Del món real a Arduino|Del mundo real a Arduino|From everyday life to Arduino')+'</small>'
if(i<4){
let h=lines(`Per què parpelleja l’intermitent?|¿Por qué parpadea el intermitente?|What makes a turn signal blink?
Què passa quan prems el botó de l’ascensor?|¿Qué pasa cuando pulsas el botón del ascensor?|What happens when you press the lift button?
Què tenen en comú un amplificador i el nostre LED?|¿Qué tienen en común un amplificador y nuestro LED?|What do an amplifier and our LED have in common?`)
let text=lines(`Observa el llum del cotxe. S’encén, espera, s’apaga i torna a esperar. El programa que escriuràs repetirà aquesta mateixa seqüència amb el LED de la placa.|Observa la luz del coche. Se enciende, espera, se apaga y vuelve a esperar. El programa que escribirás repetirá esa misma secuencia con el LED de la placa.|Watch the car light. It turns on, waits, turns off and waits again. Your program will repeat the same sequence with the board’s LED.
Quina de les dues pauses canviaries perquè el llum es quedés encès més temps?|¿Cuál de las dos pausas cambiarías para que la luz se quedara encendida más tiempo?|Which delay would you change to keep the light on longer?
Quan prems el polsador, l’ascensor rep una petició. El llum et confirma que l’ha registrada. Aquí també tindrem una entrada, el polsador, i una sortida, el LED.|Al pulsar el botón, el ascensor recibe una petición. La luz te confirma que la ha registrado. Aquí también tendremos una entrada, el pulsador, y una salida, el LED.|When you press the button, the lift receives a request. The light confirms it. Here too we have an input, the button, and an output, the LED.
En molts ascensors el llum continua encès quan deixes anar el botó. En aquest projecte només s’encendrà mentre el premis.|En muchos ascensores la luz sigue encendida al soltar el botón. En este proyecto solo se encenderá mientras lo mantengas pulsado.|Many lift buttons stay lit after you release them. Our LED will light only while you hold the button down.
Fixa’t en el comandament VOLUME. En molts amplificadors, darrere del comandament hi ha un potenciòmetre. En girar-lo regulem el volum. A la segona part del projecte, farem servir un potenciòmetre per regular la brillantor.|Fíjate en el mando VOLUME. En muchos amplificadores hay un potenciómetro detrás de ese mando. Al girarlo regulamos el volumen. En la segunda parte del proyecto, usaremos un potenciómetro para regular el brillo.|Look at the VOLUME knob. Many amplifiers have a potentiometer behind it. Turning it adjusts the volume. In the second part of this project we’ll use a potentiometer to control brightness.
També pots trobar potenciòmetres en guitarres elèctriques, taules de mescles, ràdios analògiques i alguns reguladors de llum.|También puedes encontrar potenciómetros en guitarras eléctricas, mesas de mezclas, radios analógicas y algunos reguladores de luz.|You can also find potentiometers in electric guitars, mixing consoles, analogue radios and some light dimmers.`)
let compare=i===3?`<table><tr><th>${names[2]}</th><th>Arduino</th></tr><tr><td>${T('Girem el comandament de volum.|Giramos el mando de volumen.|Turn the volume knob.')}</td><td>${T('Girem el potenciòmetre.|Giramos el potenciómetro.|Turn the potentiometer.')}</td></tr><tr><td>${T('El so puja o baixa.|El sonido sube o baja.|The sound gets louder or quieter.')}</td><td>${T('El LED fa més o menys llum.|El LED brilla más o menos.|The LED gets brighter or dimmer.')}</td></tr></table>`:''
return style+`<section class="life"><div class="feature">${pic(i-1)}<div>${tag}<h2>${h[i-1]}</h2><p>${text[2*i-2]}</p>${compare}<p style="margin-top:14px">${text[2*i-1]}</p></div></div></section>`
}
let p=lines(`Què tenen en comú un cotxe, un ratpenat i Daredevil?|¿Qué tienen en común un coche, un murciélago y Daredevil?|What do a car, a bat and Daredevil have in common?
Com podem saber on hi ha un obstacle sense veure’l? Quan aparquem, molts cotxes ens avisen amb uns xiulets que sonen més sovint a mesura que ens acostem a un obstacle.|¿Cómo podemos saber dónde hay un obstáculo sin verlo? Al aparcar, muchos coches nos avisan con pitidos cada vez más frecuentes a medida que nos acercamos a un obstáculo.|How can we locate an obstacle without seeing it? When we park, many cars warn us with beeps that come closer together as we approach an obstacle.
El nostre avisador tindrà un sol sensor orientat cap a l’obstacle. Prova’l al simulador amb un objecte a 100 cm i després a 20 cm.|Nuestro avisador tendrá un único sensor orientado hacia el obstáculo. Pruébalo en el simulador con un objeto a 100 cm y después a 20 cm.|Our parking aid uses one sensor facing the obstacle. Try it in the simulator at 100 cm and then at 20 cm.
Per saber-ne més · Radar o sonar?|Para saber más · ¿Radar o sonar?|Learn more · Radar or sonar?
La segona imatge parla de radar. El radar utilitza ones electromagnètiques. El sonar actiu emet so i en detecta l’eco. El nostre HC-SR04 utilitza ultrasons a l’aire i funciona amb aquest segon principi.|La segunda imagen habla de radar. El radar utiliza ondas electromagnéticas. El sonar activo emite sonido y detecta su eco. Nuestro HC-SR04 utiliza ultrasonidos en el aire y funciona según este segundo principio.|The second picture mentions radar. Radar uses electromagnetic waves. Active sonar sends out sound and detects its echo. Our HC-SR04 uses ultrasound in air and works on this second principle.
L’ecolocalització a la natura|La ecolocalización en la naturaleza|Echolocation in nature
Molts ratpenats i alguns cetacis, com els dofins, emeten sons i escolten l’eco per orientar-se i localitzar preses. Les ones blanques representen el so emès i les vermelles, el so que torna.|Muchos murciélagos y algunos cetáceos, como los delfines, emiten sonidos y escuchan el eco para orientarse y localizar presas. Las ondas blancas representan el sonido emitido y las rojas, el sonido que regresa.|Many bats and some cetaceans, such as dolphins, send out sounds and listen for echoes to navigate and locate prey. White waves show the outgoing sound and red waves show the echo.
I Daredevil?|¿Y Daredevil?|What about Daredevil?
Aquest superheroi cec de Marvel percep l’entorn gràcies a un sentit fictici que els còmics anomenen «sentit de radar». Imagina que només poguessis escoltar un eco. Què et diria el temps que triga a tornar?|Este superhéroe ciego de Marvel percibe su entorno gracias a un sentido ficticio que los cómics llaman «sentido de radar». Imagina que solo pudieras escuchar un eco. ¿Qué te diría el tiempo que tarda en volver?|This blind Marvel superhero perceives his surroundings through a fictional “radar sense”. Imagine you could only listen to an echo. What would its return time tell you?
Com ho fa l’Arduino?|¿Cómo lo hace Arduino?|How does Arduino do it?
El sensor HC-SR04 emet ultrasons.|El sensor HC-SR04 emite ultrasonidos.|The HC-SR04 sends out ultrasound.
El so rebota contra l’obstacle.|El sonido rebota en el obstáculo.|Sound reflects off the obstacle.
El sensor rep el so de retorn, l’eco.|El sensor recibe el sonido de vuelta, el eco.|The sensor receives the returning sound, the echo.
Arduino calcula la distància a partir del temps d’anada i tornada.|Arduino calcula la distancia a partir del tiempo de ida y vuelta.|Arduino calculates distance from the round-trip time.`)
return style+`<section class="life">${tag}<h2>${p[0]}</h2><p>${p[1]}</p><div class="cars">${pic(3)}${pic(4)}</div><p>${p[2]}</p>${fold(p[3],p[4])}<div class="feature">${pic(6)}<div><h3>${p[5]}</h3><p>${p[6]}</p></div></div><div class="feature">${pic(5)}<div><h3>${p[7]}</h3><p>${p[8]}</p></div></div><h2>${p[9]}</h2><ol>${p.slice(10).map(t=>'<li>'+t+'</li>').join('')}</ol></section>`
}
const sections=lines(`Objectiu del projecte|Objetivo del proyecto|Project goal
Components necessaris|Componentes necesarios|Components
Muntatge i connexions|Montaje y conexiones|Wiring
Codi i explicació|Código y explicación|Code and explanation
Diccionari del projecte|Diccionario del proyecto|Project dictionary
Simulador interactiu|Simulador interactivo|Interactive simulator
Errors freqüents|Errores frecuentes|Common mistakes
Troba l’error|Encuentra el error|Find the bug
Test del projecte|Test del proyecto|Project quiz
Repte|Reto|Challenge`)
function components(){
const items=[
['Arduino Uno R3','Arduino Uno R3 ATmega328P'],
['Cable USB de dades|Cable USB de datos|USB data cable','cable USB A a B datos Arduino Uno R3'],
['Breadboard','breadboard 400 puntos sin soldadura'],
['Cables Dupont mascle-mascle|Cables Dupont macho-macho|Male-to-male Dupont wires','cables Dupont macho macho breadboard'],
['Polsador de 4 potes|Pulsador de 4 patas|4-pin push button','pulsador 6x6 mm 4 patas breadboard Arduino'],
['LED','LED 5 mm rojo patas Arduino'],
['Resistència de 330 Ω|Resistencia de 330 Ω|330 Ω resistor','resistencia 330 ohm 1/4 W axial'],
['Resistència de 10 kΩ|Resistencia de 10 kΩ|10 kΩ resistor','resistencia 10k ohm 1/4 W axial'],
['Potenciòmetre de 10 kΩ|Potenciómetro de 10 kΩ|10 kΩ potentiometer','potenciometro lineal B10K 3 pines breadboard'],
['HC-SR04','sensor ultrasonidos HC-SR04 Arduino'],
['Piezo passiu|Piezo pasivo|Passive piezo','piezo pasivo 5V 2 pines Arduino'],
['2 LED vermells|2 LED rojos|2 red LEDs','LED rojo 5mm Arduino'],
['2 LED verds|2 LED verdes|2 green LEDs','LED verde 5mm Arduino'],
['1 LED ambre|1 LED ámbar|1 amber LED','LED ambar 5mm Arduino'],
['5 resistències de 470 Ω|5 resistencias de 470 Ω|5 × 470 Ω resistors','resistencia 470 ohm 1/4 W axial']]
const keys=[[],[],[4,5,6,7],[5,6,8],[9,5,6,10],[11,12,13,14]][i]
const selected=i===1?[0,1]:[0,1,2,3,...keys]
const note=['',T('El LED L ja està integrat a la placa.|El LED L ya está integrado en la placa.|The L LED is built into the board.'),'',T('El potenciòmetre només cal per al control manual.|El potenciómetro solo hace falta para el control manual.|The potentiometer is only needed for manual control.'),T('Per a l’avís sonor, comprova que el piezo sigui compatible amb la sortida D8.|Para el aviso sonoro, comprueba que el piezo sea compatible con la salida D8.|For the sound alert, check that the piezo is compatible with D8.'),''][i]
return `<style>.componentList{display:flex;flex-wrap:wrap;gap:7px;margin:12px 0}.componentList a{background:#edf5f2;color:#075e56;font-size:14px;padding:7px 10px;border-radius:8px;overflow-wrap:anywhere}.componentList a:is(:hover,:focus-visible){color:white;background:#006c64}.shopHint{font-size:14px;color:#425b5a;margin:0}</style><div class="componentList">${selected.map(k=>`<a href="https://www.amazon.es/s?k=${encodeURIComponent(items[k][1])}" target="_blank" rel="noopener">${T(items[k][0])} ↗</a>`).join('')}</div>${note?'<p>'+note+'</p>':''}<p class="shopHint">${T('Selecciona un component per veure models i preus a Amazon.es.|Selecciona un componente para ver modelos y precios en Amazon.es.|Select a component to see models and prices on Amazon.es.')}</p>`
}
function challenge2(){
const program=(condition,first,second)=>`<pre>void setup() {
  pinMode(2, INPUT);
  pinMode(3, OUTPUT);
}

void loop() {
  if (digitalRead(2) == ${condition}) {
    digitalWrite(3, ${first});
  } else {
    digitalWrite(3, ${second});
  }
}</pre>`
return `<p>${T('Com faries que el LED es mantingués encès en repòs i s’apagués només mentre prems el polsador?|¿Cómo harías que el LED se mantuviera encendido en reposo y se apagara solo mientras pulsas el botón?|How would you keep the LED on at rest and turn it off only while the button is pressed?')}</p>
<details><summary>${T('Veure les dues solucions|Ver las dos soluciones|Show both solutions')}</summary>
<h3 style="margin-top:16px">${T('A. Canvia la condició de l’if|A. Cambia la condición del if|A. Change the if condition')}</h3>
<p>${T('Substitueix HIGH per LOW a la condició. En repòs, D2 val LOW i el primer bloc encén el LED. En prémer el polsador, D2 passa a HIGH i l’else apaga el LED.|Sustituye HIGH por LOW en la condición. En reposo, D2 vale LOW y el primer bloque enciende el LED. Al pulsar el botón, D2 pasa a HIGH y el else apaga el LED.|Change HIGH to LOW in the condition. At rest D2 is LOW, so the first block turns the LED on. Pressing the button makes D2 HIGH and the else block turns the LED off.')}</p>
${program('LOW','HIGH','LOW')}
<h3>${T('B. Intercanvia HIGH i LOW als dos digitalWrite()|B. Intercambia HIGH y LOW en los dos digitalWrite()|B. Swap HIGH and LOW in the two digitalWrite() calls')}</h3>
<p>${T('Mantén la condició original. Quan premem el polsador, D2 val HIGH i ara el primer bloc envia LOW a D3. Quan el deixem anar, l’else envia HIGH a D3 i el LED es torna a encendre.|Mantén la condición original. Cuando pulsamos el botón, D2 vale HIGH y ahora el primer bloque envía LOW a D3. Al soltarlo, el else envía HIGH a D3 y el LED vuelve a encenderse.|Keep the original condition. Pressing the button makes D2 HIGH and the first block now sets D3 LOW. When you release the button, the else block sets D3 HIGH and the LED lights up again.')}</p>
${program('HIGH','LOW','HIGH')}
<b>${T('Tria una de les dues solucions. Si apliques tots dos canvis alhora, el LED tornarà a funcionar com al principi.|Elige una de las dos soluciones. Si aplicas ambos cambios a la vez, el LED volverá a funcionar como al principio.|Choose one solution. Applying both changes at once restores the original behaviour.')}</b></details>`
}
const goals=lines(`Aconseguir que el LED integrat a la teva placa Arduino parpellegi i que puguis modificar la velocitat del parpelleig.|Conseguir que el LED integrado en tu placa Arduino parpadee y que puedas modificar la velocidad del parpadeo.|Make the built-in LED on your Arduino board blink and learn how to change the blink rate.
Encendre un LED amb un polsador|Encender un LED con un pulsador|Turn on an LED with a push button
<ol><li>Augmentar i disminuir progressivament la brillantor d’un LED de manera automàtica.</li><li>Regular la brillantor del LED amb un potenciòmetre (resistència regulable).</li></ol>|<ol><li>Aumentar y disminuir progresivamente el brillo de un LED de manera automática.</li><li>Regular el brillo del LED con un potenciómetro (resistencia regulable).</li></ol>|<ol><li>Automatically fade an LED in and out.</li><li>Adjust LED brightness with a potentiometer (variable resistor).</li></ol>
Mesura la distància i activa un avís a 100 cm o menys. Compara el ritme a 80 i a 20 cm.|Mide la distancia y activa un aviso a 100 cm o menos. Compara el ritmo a 80 y a 20 cm.|Measure distance and trigger an alert at 100 cm or less. Compare its rate at 80 and 20 cm.
Coordina els cinc LED sense encendre mai els dos verds alhora. Comprova els dos intervals amb tots dos semàfors en vermell.|Coordina los cinco LED sin encender nunca ambos verdes a la vez. Comprueba los dos intervalos con ambos semáforos en rojo.|Coordinate five LEDs without lighting both greens together. Check both all-red intervals.`)
const heading=n=>`<h2><small>${String(n).padStart(2,'0')}</small> ${sections[n-1]}</h2>`
const start=(n,cl='')=>`<section class="${cl}" id="part${n}">${heading(n)}`
const errors=(i===1?fold(T('El LED L no parpelleja|El LED L no parpadea|The L LED does not blink'),T('Comprova que mires el LED L. El LED ON indica que la placa rep alimentació. Revisa la placa i el port seleccionats i comprova que el programa s’ha carregat. A Tinkercad, inicia la simulació. Revisa que el pin 13 sigui OUTPUT i que hi hagi una pausa després de HIGH i una altra després de LOW.|Comprueba que estás mirando el LED L. El LED ON indica que la placa recibe alimentación. Revisa la placa y el puerto seleccionados y comprueba que el programa se ha cargado. En Tinkercad, inicia la simulación. Comprueba que el pin 13 sea OUTPUT y que haya una pausa después de HIGH y otra después de LOW.|Look for the L LED. The ON LED indicates power. Check the selected board and port and confirm the upload succeeded. In Tinkercad, start the simulation. Check that pin 13 is set to OUTPUT and that both HIGH and LOW are followed by a delay.')):'')+[[],[18],[11,12,13],[14],[15,16],[17]][i].map(j=>fold(...help[j])).join('')+stories.map(st=>fold(st[1],st[5].map(s=>s.replaceAll('<','&lt;')).join(' '))).join('')
const data=debugRuns[i],solved=data?data.attempts.filter(x=>x.includes(2)).length:0
const intro=lines(`En aquests projectes escriurem els programes en <b>C++</b> amb les funcions que ens ofereix Arduino. El nostre primer programa té dues parts.|En estos proyectos escribiremos los programas en <b>C++</b> con las funciones que nos ofrece Arduino. Nuestro primer programa tiene dos partes.|In these projects we’ll write programs in <b>C++</b> using Arduino functions. Our first program has two parts.
Què preparem al principi?|¿Qué preparamos al principio?|What do we set up first?
Quan engegues o reinicies la placa, <code>setup()</code> s’executa una sola vegada. Aquí podem indicar amb <code>pinMode()</code> quins pins seran entrades (INPUT) i quins seran sortides (OUTPUT).|Cuando enciendes o reinicias la placa, <code>setup()</code> se ejecuta una sola vez. Aquí podemos indicar con <code>pinMode()</code> qué pines serán entradas (INPUT) y cuáles serán salidas (OUTPUT).|When you power up or reset the board, <code>setup()</code> runs once. Here we can use <code>pinMode()</code> to set pins as inputs (INPUT) or outputs (OUTPUT).
En aquest projecte només utilitzem el pin 13. El configurem com a sortida perquè la placa hi envia el senyal que controla el LED.|En este proyecto solo utilizamos el pin 13. Lo configuramos como salida porque la placa envía por él la señal que controla el LED.|We only use pin 13 in this project. We set it as an output because the board sends a signal through it to control the LED.
Què es repeteix?|¿Qué se repite?|What repeats?
Després de <code>setup()</code>, la placa executa les quatre instruccions de <code>loop()</code> en ordre. Quan arriba al final, torna a la primera i repeteix el cicle mentre la placa estigui en funcionament.|Después de <code>setup()</code>, la placa ejecuta las cuatro instrucciones de <code>loop()</code> en orden. Al llegar al final, vuelve a la primera y repite el ciclo mientras la placa esté en funcionamiento.|After <code>setup()</code>, the board runs the four instructions in <code>loop()</code> in order. When it reaches the end, it goes back to the first instruction and repeats the cycle while the board is running.
Encén el LED.|Enciende el LED.|Turn the LED on.
Espera 300 mil·lisegons amb el LED encès.|Espera 300 milisegundos con el LED encendido.|Wait 300 milliseconds with the LED on.
Apaga el LED.|Apaga el LED.|Turn the LED off.
Espera 300 mil·lisegons amb el LED apagat.|Espera 300 milisegundos con el LED apagado.|Wait 300 milliseconds with the LED off.
Com pots canviar la velocitat del parpelleig?|¿Cómo puedes cambiar la velocidad del parpadeo?|How can you change the blink rate?
Canvia el nombre entre parèntesis a les dues instruccions <code>delay()</code>. Amb 1000, el LED passa un segon encès i un segon apagat. Amb 100, només passa una dècima de segon en cada estat. Com més curta és la pausa, més de pressa parpelleja.|Cambia el número entre paréntesis en las dos instrucciones <code>delay()</code>. Con 1000, el LED pasa un segundo encendido y otro apagado. Con 100, solo pasa una décima de segundo en cada estado. Cuanto más corta es la pausa, más rápido parpadea.|Change the number in both <code>delay()</code> instructions. At 1000, the LED stays on for one second and off for one second. At 100, each state lasts just a tenth of a second. Shorter delays make the LED blink faster.
La paraula void indica que la funció no retorna cap valor. Les claus { } delimiten les instruccions de cada funció.|La palabra void indica que la función no devuelve ningún valor. Las llaves { } delimitan las instrucciones de cada función.|The word void means that the function returns no value. Braces { } enclose the instructions in each function.`)
const firstLesson=`${structure()}<h3><code>void setup()</code> · ${intro[1]}</h3><p>${intro[2]}</p><p><code>pinMode(13, OUTPUT);</code> — ${intro[3]}</p><h3><code>void loop()</code> · ${intro[4]}</h3><p>${intro[5]}</p><ol>${['digitalWrite(13, HIGH);','delay(300);','digitalWrite(13, LOW);','delay(300);'].map((c,k)=>'<li><code>'+c+'</code> — '+intro[6+k]+'</li>').join('')}</ol><p style="background:#edf5f2;padding:12px;border-radius:10px">${intro[12]}</p><h3>${T('Programa complet|Programa completo|Complete program')}</h3>`
const ex=i===1?[]:i===2?[T('digitalRead(2) consulta el botó. Si llegeix HIGH, el bloc if encén D3. Si llegeix LOW, l’else apaga D3.|digitalRead(2) consulta el botón. Si lee HIGH, el bloque if enciende D3. Si lee LOW, el else apaga D3.|digitalRead(2) checks the button. HIGH runs the if block to turn on D3. LOW runs else to turn it off.')]:i===3?[T('analogRead llegeix A0. La divisió entera per 4 transforma el rang 0–1023 en 0–255 per a analogWrite.|analogRead lee A0. La división entera entre 4 convierte el rango 0–1023 en 0–255 para analogWrite.|analogRead reads A0. Integer division by 4 converts 0–1023 to 0–255 for analogWrite.'),steps[2]]:i===4?[T('Arduino envia un pols de 10 µs a TRIG. El sensor emet ultrasons i rep l’eco. pulseIn mesura el temps que ECHO es manté a HIGH. Com més lluny és l’objecte, més triga el so a tornar.|Arduino envía un pulso de 10 µs a TRIG. El sensor emite ultrasonidos y recibe el eco. pulseIn mide cuánto tiempo permanece ECHO en HIGH. Cuanto más lejos está el objeto, más tarda el sonido en volver.|Arduino sends a 10 µs pulse to TRIG. The sensor emits ultrasound and receives the echo. pulseIn measures how long ECHO stays HIGH. The farther away the object is, the longer the sound takes to return.'),T('Comença amb el sensor sol. Prova després el LED, el piezo i tots dos alhora. Amb els valors originals, a 100 cm o menys cada pausa dura DISTANCIA × 5 ms. El to es manté a 1000 Hz.|Empieza con el sensor solo. Prueba después el LED, el piezo y ambos a la vez. Con los valores originales, a 100 cm o menos cada pausa dura DISTANCIA × 5 ms. El tono se mantiene en 1000 Hz.|Start with the sensor alone. Then try the LED, the piezo and both together. With the original settings, at 100 cm or less each delay lasts DISTANCIA × 5 ms. Pitch stays at 1000 Hz.')]:[steps[2]]
const wiring=i===1?[steps[0],T('Connecta la placa a l’ordinador amb un cable USB de dades. No cal fer cap altra connexió.|Conecta la placa al ordenador con un cable USB de datos. No necesitas realizar ninguna otra conexión.|Connect the board to your computer with a USB data cable. No other connections are needed.')]:i===4?[steps[0],T('Per a les versions amb avís, connecta el LED a D3 amb 330 Ω en sèrie i el càtode a GND. Connecta el piezo passiu compatible entre D8 i GND.|Para las versiones con aviso, conecta el LED a D3 con 330 Ω en serie y el cátodo a GND. Conecta el piezo pasivo compatible entre D8 y GND.|For the alert versions, connect the LED to D3 through 330 Ω with its cathode at GND. Connect a compatible passive piezo between D8 and GND.')]:steps.slice(0,i===2?3:2)
const variants=i===3?lightNames().join(" / "):i===4?T('Sensor · LED · Piezo · LED i piezo|Sensor · LED · Piezo · LED y piezo|Sensor · LED · Piezo · LED and piezo'):''
app.innerHTML=`<style>.journey{display:grid;grid-template-columns:repeat(2,1fr);gap:6px;margin:12px 0 22px}.journey a{padding:9px 13px;background:#e4eeea;border-radius:8px;font-size:14px}.journey a:hover{background:#d0e7dc}.unit{max-width:970px;margin:auto}.unit h2 small{vertical-align:middle;border-radius:8px;padding:7px;background:#e6f4f1}.unit section{scroll-margin:12px}.unit .cols section{margin:0}.unit details{margin:8px 0}.unit .cta{margin-right:8px}.unit .primary{background:#006c64;color:white}.unit h1{font-size:clamp(34px,4vw,48px)}.unit .cols{display:grid;grid-template-columns:1fr 1fr}.unit h2{font-size:23px}@media(max-width:680px){.journey{grid-template-columns:1fr 1fr}.unit .cols{grid-template-columns:1fr}.journey a{font-size:13px;padding:7px}}</style><div class="unit"><div class="row"><a href="#0-projectes">← ${projects}</a><small>${project} 0${i} / 05</small></div><h1>${titles[i]}</h1>
${realLife()}<div class="journey">${sections.map((s,j)=>`<a href="#${i}-s${j+1}"><small>${String(j+1).padStart(2,'0')}</small> ${s}</a>`).join('')}</div>
<div class="cols">${start(1,'lab')}${goals[i-1]}</section>${start(2)}${components()}</section></div>
${i===2?tutorialPanel():i===3?lightResources():i===4?sensorVideo():''}
${start(3)}${i===3?'<p style="background:#e2f4ec;padding:16px;border-radius:12px"><b>'+T('Important|Importante|Important')+'</b> · '+sameCircuit+'</p>':''}${i===2?buttonGuide():'<ol>'+wiring.map(s=>'<li>'+s+'</li>').join('')+'</ol>'}${refs[i].filter(r=>r!==1||i===2).map(r=>fold(refNames[r],Object.keys(imgs).filter(k=>k.startsWith(r+'-')).sort().map(k=>`<img loading="lazy" alt="${refNames[r]}" src="${imgs[k]}">`).join(''))).join('')}<div class="links"><a target="_blank" rel="noopener" href="https://www.tinkercad.com/circuits">Tinkercad ↗</a>${i===1?'<a href="#6-led">L · ON · TX · RX →</a>':''}${i===1?'':'<a href="#12">'+titles[12]+' →</a>'}</div></section>
${start(4)}${i===1?firstLesson:''}${i===3?'':ex.map(t=>'<p>'+t+'</p>').join('')}${variants?'<select id="choose" aria-label="Arduino">'+(i===3?lightNames():variants.split(' · ')).map(s=>'<option>'+s+'</option>').join('')+'</select>':''}
<div class="row"><a href="https://app.arduino.cc/sketches" rel="noopener" target="_blank">Arduino Cloud Editor ↗</a><a href="#11">${titles[11]}</a><button id="copy"></button></div><b id="version"></b>${i===3?'<div id="lightText" style="margin-top:14px"></div>':''}<pre id="code"></pre>${i===1?'<h3>'+intro[10]+'</h3><p>'+intro[11]+'</p>':''}${i===3?'<details><summary>'+T('Pseudocodi original|Pseudocódigo original|Original pseudocode')+' · ES</summary><pre style="white-space:pre-wrap" id="ps"></pre></details>':''}</section>
${start(5)}${i===4?`<h3>Serial.print() + Serial.println()</h3><p>${T('Les dues primeres instruccions escriuen a la mateixa línia. La tercera hi afegeix les unitats i passa a la línia següent.|Las dos primeras instrucciones escriben en la misma línea. La tercera añade las unidades y pasa a la línea siguiente.|The first two instructions write on the same line. The third adds the units and starts a new line.')}</p><pre>Serial.print("Distancia: ");
Serial.print(DISTANCIA);
Serial.println(" cm");</pre><b>Serial Monitor · DISTANCIA = 41</b><div class="screen">Distancia: 41 cm</div>`:''}${glossary()}</section>
${start(6,'lab')}<div id="lab"></div>${i>1?`<a href="#${i===2||i===4?15:14}">${titles[i===2||i===4?15:14]} →</a>`:''}</section>
${i===3?lightSheet():''}
${start(7)}${errors}</section>
<div class="cols">${start(8)}<p>${T('Llegeix el símptoma i tria la causa.|Lee el síntoma y elige la causa.|Read the symptom and choose the cause.')}</p><a class="cta primary" href="#13-p${i}">${titles[13]} · ${solved}/5 →</a></section>
${start(9)}<p>${T('Cinc preguntes amb respostes raonades.|Cinco preguntas con respuestas razonadas.|Five questions with explanations.')}</p><a class="cta primary" href="#test${i}">${test} · ${titles[i]} →</a></section></div>
${start(10,'lab')}${i===4?parkChallenge():i===3?lightChallenge():i===2?challenge2():steps[3]+fold(T('Veure la solució|Ver solución|Show solution'),steps[4])}</section>
<div class="row"><a href="#${i===1?6:i-1}">← ${titles[i===1?6:i-1]}</a><a class="cta primary" style="margin-left:auto" href="#${i===5?8:i+1}">${i===5?T('Repàs global|Repaso global|Mixed review'):project+' '+(i+1)+' · '+titles[i+1]} →</a></div>
${i>=2&&i<=4?fold(titles[10],pdfCard(i-2)):''}</div>`
$('copy').onclick=async()=>{let ok=true;try{await navigator.clipboard.writeText($('code').textContent)}catch{let r=document.createRange();r.selectNodeContents($('code'));let s=getSelection();s.removeAllRanges();s.addRange(r);ok=document.execCommand('copy')}$('copy').textContent=ok?T('Copiat ✓|Copiado ✓|Copied ✓'):'Ctrl + C'}
if(i===2)mountTutorials();v=modes[i]||0;lab();if(variants){$('choose').selectedIndex=v;$('choose').onchange=e=>{modes[i]=v=e.target.selectedIndex;lab()}}}
let session=null
function shuffle(a){for(let j=a.length-1;j>0;j--){let k=Math.floor(Math.random()*(j+1));[a[j],a[k]]=[a[k],a[j]]}return a}
function openPDF(n,download=false){let url=files[n];let a=document.createElement('a');a.href=url;if(download)a.download=['Examen_Arduino_4t_ESO.pdf','Examen_Digi_Proj_3.pdf','Examen_Digi_Proj_4.pdf','Resolucio_1_2.pdf','Resolucio_3.pdf','Resolucio_4.pdf','Preguntas_Arduino_Tercer_Proyecto.pdf'][n];else{a.target='_blank';a.rel='noopener'}document.body.append(a);a.click();a.remove()}
function focusLed(label){
const box=$('ledGuide'),active=box.dataset.active===label?'':label
box.dataset.active=active
box.querySelectorAll('[data-pin]').forEach(g=>g.classList.toggle('faded',!!active&&g.dataset.pin!==active))
box.querySelectorAll('[data-row]').forEach(r=>{let on=r.dataset.row===active;r.classList.toggle('chosen',on);r.querySelector('button').setAttribute('aria-pressed',String(on))})
}
function render(){endParking();endParking=()=>{};clearInterval(timer);content();scrollTo(0,0);if(location.hash==="#6-led")$("ledGuide").scrollIntoView();if(location.hash.match(/^#[1-5]-s(?:[1-9]|10)$/))$('part'+location.hash.split('-s')[1])?.scrollIntoView?.();if(location.hash.includes('projectes'))$('projectes')?.scrollIntoView()}
onhashchange=render;render()

function changeLang(j){const y=scrollY,mode=v;lang=j;try{localStorage.arduinoLang=lang}catch{}render();if(i===3||i===4){v=mode;lab()}scrollTo(0,y)}
document.addEventListener('click',e=>{if(!e.target.closest('#langs')){$('menu').hidden=true;$('lang').setAttribute('aria-expanded','false')}})
document.addEventListener('keydown',e=>{if(e.key==='Escape'){$('menu').hidden=true;$('lang').setAttribute('aria-expanded','false')}})
