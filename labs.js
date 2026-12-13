window.LABS={
 camera:["Plany filmowe","Zmieniaj odległość kamery, obserwując rozmiar produktu w kadrze. Stała ogniskowa; uproszczony model.","distance"],
 composition:["Kompozycja i trójpodział","Przesuń produkt i włącz siatkę. Zwróć uwagę na przestrzeń dla napisów.","position"],
 perspective:["Perspektywa","Zmień umowną wysokość kamery. Zwróć uwagę na widoczną górę produktu. Schemat, nie pełna optyka 3D.","height"],
 lens:["Ogniskowa","Zmień umowną ogniskową przy stałej pozycji i formacie matrycy. Węższy kąt oznacza mniej tła.","lens"],
 focus:["Głębia ostrości","Zmień rozmycie tła. To demonstracja wizualna, nie fizyczne obliczenie przysłony.","blur"],
 motion:["Ruch kamery i animacja","Wybierz ruch, przesuwaj czas lub odtwórz animację. Schemat 2D; pokazuje intencję ujęcia, nie pełną paralaksę 3D.","motion"],
 light:["Światło filmowe","Zmieniaj stronę i siłę światła. Obserwuj rozłożenie jasnych i ciemnych partii flakonu.","light"],
 color:["Kolor i kontrast","Zmieniaj temperaturę barw i kontrast. Oceniaj, czy produkt pozostaje czytelny.","color"],
 frame:["Proporcje kadru","Wybierz proporcje. Linie pokazują ograniczenia pola widzenia; zmiana formatu może wymagać ponownej kompozycji.","frame"],
 fps:["Klatki na sekundę","Porównaj ruch próbkowany z różną częstotliwością. Częstotliwość monitora wpływa na odczucie płynności.","fps"],
 timeline:["Montaż na osi czasu","Ustaw czasy trzech ujęć, zmień kolejność i odtwórz. Niebieskie bloki to obraz, zielony to audio.","timeline"],
 resolve:["Makieta DaVinci Resolve","Klikaj przestrzenie robocze, aby poznać ich rolę. Makieta poglądowa, nie zrzut programu.","resolve"],
 generator:["Makieta generatora wideo","Wybierz typ wejścia, czas i koszt próby. To ćwiczenie nie łączy się z API i nie wydaje kredytów.","generator"],
 audio:["Rytm i dźwięk","Wybierz tempo i obserwuj akcenty. Opcjonalny dźwięk to krótki syntetyczny metronom, nie muzyka.","audio"],
 particles:["Cząsteczki","Zmniejsz i zwiększ intensywność efektu. Sprawdź, kiedy efekt zaczyna zasłaniać produkt.","particles"],
 nodes:["Węzły i przepływ obrazu","Włącz węzeł Transform, a potem Glow. Przetwarzanie przebiega od wejścia do wyjścia.","nodes"],
 idea:["Warsztat kreatywny","Wybierz produkt, emocję i metodę. Zbuduj własną koncepcję w jednym zdaniu.","idea"],
 prompt:["Kreator promptu","Uzupełnij pola. Połączymy je w polską instrukcję, którą możesz zmienić i skopiować.","prompt"],
 budget:["Koszt generowania","Wprowadź rzeczywistą cenę pojedynczej próby. Wynik nie pobiera cen z serwisów.","budget"]
};
window.mountLab=function(host,type){
 if(!host||!LABS[type])return;
 const [name,guide,mode]=LABS[type];let raf=0,timer=0,ctx=null;
 host.innerHTML='<section class="labbox"><div class="kicker">STUDIO PRÓB · 0 ZŁ</div><h3>'+name+'</h3><p class="muted small">'+guide+'</p><div class="labvisual" data-visual></div><div class="controls" data-controls></div><div class="result" aria-live="polite"></div></section>';
 const vis=host.querySelector('[data-visual]'),controls=host.querySelector('[data-controls]'),result=host.querySelector('.result');
 const state={distance:3,position:0,height:0,lens:50,blur:2,light:65,side:1,temp:0,contrast:1,grid:true,frame:"16:9",motion:"dolly",time:0,fps:24,particles:25,playing:false};
 function range(key,label,min,max,step=1){let l=document.createElement('label');l.textContent=label+' ';let out=document.createElement('b');l.append(out);let i=document.createElement('input');i.type='range';i.min=min;i.max=max;i.step=step;i.value=state[key];out.textContent=i.value;i.addEventListener('input',()=>{state[key]=Number(i.value);out.textContent=i.value;draw()});l.append(i);controls.append(l);return i}
 function select(key,label,opts){let l=document.createElement('label');l.textContent=label;let s=document.createElement('select');opts.forEach(o=>s.add(new Option(o[1],o[0])));s.value=state[key];s.onchange=()=>{state[key]=s.value;draw()};l.append(s);controls.append(l);return s}
 function button(label,fn){let b=document.createElement('button');b.className='secondary';b.textContent=label;b.onclick=fn;controls.append(b);return b}
 function field(label,val="",type="text"){let l=document.createElement('label');l.textContent=label;let i=document.createElement('input');i.type=type;i.value=val;l.append(i);controls.append(l);return i}
 function play(){if(state.playing){state.playing=false;cancelAnimationFrame(raf);return}state.playing=true;let start=performance.now();function loop(now){if(!host.isConnected||!state.playing){state.playing=false;return}state.time=((now-start)%4000)/4000;draw();raf=requestAnimationFrame(loop)}raf=requestAnimationFrame(loop)}
 function bottle(){let t=state.time,x=300+state.position,y=160,scale=3/state.distance*state.lens/50,skew=0,top=6+state.height*.15,blur=state.blur,angle=0;
 if(mode==="motion"){if(state.motion==="dolly")scale*=.8+t*.6;if(state.motion==="truck")x+=(-70+t*140);if(state.motion==="orbit"){skew=Math.sin(t*Math.PI*2)*14;angle=Math.sin(t*Math.PI*2)*6}if(state.motion==="crane")y+=35-t*70;}
 if(mode==="fps"){let f=Number(state.fps);x=110+Math.floor(t*f*4)/(f*4)*380;scale=.65;}
 let bg=state.temp>0?"#563b25":state.temp<0?"#243c60":"#313b49",glow=state.side===1?100:0,w=state.light/100,fw=state.frame==="9:16"?157.5:state.frame==="1:1"?280:state.frame==="4:5"?224:497.78;
 let dots="";if(mode==="particles")for(let i=0;i<state.particles;i++){let px=(i*71)%570+15,py=(i*43+Math.sin(i)*15)%270+12;dots+='<circle cx="'+px+'" cy="'+Math.abs(py)+'" r="'+(1+i%4)+'" fill="#eac080" opacity=".55"/>'}
 let grid=mode==="composition"&&state.grid?'<path d="M206.7 20V300 M393.3 20V300 M20 113.3H580 M20 206.7H580" stroke="#f4f4f7" stroke-dasharray="6 5" opacity=".7"/>':'';
 vis.innerHTML='<svg viewBox="0 0 600 320" role="img" aria-label="Poglądowa scena z flakonem"><defs><linearGradient id="background" x2="0" y2="1"><stop stop-color="#11151d"/><stop offset="1" stop-color="'+bg+'"/></linearGradient><linearGradient id="glass" x1="'+glow+'%" x2="'+(100-glow)+'%"><stop stop-color="#eac080" stop-opacity="'+w+'"/><stop offset=".35" stop-color="#353034"/><stop offset="1" stop-color="#121319"/></linearGradient><filter id="soft"><feGaussianBlur stdDeviation="'+blur+'"/></filter></defs><rect width="600" height="320" fill="url(#background)"/><g filter="url(#soft)"><circle cx="465" cy="90" r="44" fill="#c69a68" opacity=".6"/><path d="M0 225L110 115 205 210 310 120 470 210 600 145V320H0Z" fill="#1b2633"/><rect y="245" width="600" height="75" fill="#181c25"/></g><g transform="translate('+x+' '+y+') scale('+scale+') skewX('+skew+') rotate('+angle+')"><ellipse cx="0" cy="91" rx="60" ry="12" fill="#000" opacity=".5"/><rect x="-47" y="-35" width="94" height="118" rx="9" fill="url(#glass)" stroke="#ae9668" stroke-opacity="'+w+'"/><ellipse cx="0" cy="-35" rx="43" ry="'+Math.max(1,top)+'" fill="#6c5a48"/><rect x="-22" y="-70" width="44" height="35" rx="4" fill="#baa075"/><rect x="-34" y="2" width="68" height="38" rx="2" fill="#c7b38b"/><text x="0" y="18" font-family="serif" font-size="12" text-anchor="middle" fill="#171717" letter-spacing="3">NOIR</text><text x="0" y="30" text-anchor="middle" font-size="6" fill="#333">PARFUM</text></g>'+dots+grid+(mode==="frame"?'<rect width="'+(600-fw)/2+'" height="320" fill="#05070c" opacity=".85"/><rect x="'+(600+fw)/2+'" width="'+(600-fw)/2+'" height="320" fill="#05070c" opacity=".85"/><rect x="'+(600-fw)/2+'" width="'+fw+'" height="20" fill="#05070c" opacity=".85"/><rect x="'+(600-fw)/2+'" y="300" width="'+fw+'" height="20" fill="#05070c" opacity=".85"/><rect x="'+(600-fw)/2+'" y="20" width="'+fw+'" height="280" fill="none" stroke="#a7e6cb" stroke-width="2"/>':'')+'<text x="20" y="18" font-size="10" fill="#eee">SCHEMAT EDUKACYJNY</text></svg>';
 vis.querySelector('svg').style.filter='contrast('+state.contrast+')';
 }
 let draw=function(){bottle();const msgs={distance:state.distance<2.5?"Zbliżenie: produkt dominuje, otoczenie znika.":state.distance>4?"Plan szeroki: otoczenie staje się ważniejsze.":"Plan produktowy: cały flakon jest czytelny.",position:state.position===0?"Symetria kieruje uwagę na środek.":state.position<0?"Po prawej zostaje przestrzeń na hasło.":"Po lewej zostaje przestrzeń na hasło.",height:state.height>0?"Wyższy punkt widzenia odsłania górę produktu.":"Niższy punkt widzenia ogranicza widok górnej powierzchni.",lens:state.lens<35?"Krótka ogniskowa: szerszy kąt widzenia.":"Dłuższa ogniskowa: węższy kadr. Pozycja kamery bez zmian.",blur:state.blur>4?"Rozmyte tło mniej konkuruje z produktem.":"Ostre tło pokazuje więcej kontekstu.",motion:{dolly:"Najazd: kamera zbliża się, produkt rośnie w kadrze.",truck:"Przesunięcie boczne: zmienia się położenie produktu na ekranie.",orbit:"Obieg: oglądamy produkt pod zmieniającym się kątem.",crane:"Ruch pionowy: odsłaniamy scenę z innej wysokości."}[state.motion],light:"Zmieniasz kierunek i intensywność refleksu. Zbyt mało światła ukrywa kształt.",color:"Temperatura tworzy nastrój; nadmierny kontrast może ukryć szczegóły.",frame:"Obszar w obramowaniu pokazuje orientacyjny wycinek. Przeprojektuj kadr zamiast przypadkowo obcinać obiekt.",fps:state.fps+" kl./s – niższa liczba klatek daje bardziej skokowy ruch.",particles:state.particles+" cząsteczek. Im więcej, tym większe ryzyko odwrócenia uwagi od flakonu."};result.textContent=msgs[mode]||""};
 if(mode==="distance")range("distance","Odległość (m, umowna)",1.5,7,.1);
 else if(mode==="position"){range("position","Pozycja produktu",-100,100,100);button("Pokaż / ukryj siatkę",()=>{state.grid=!state.grid;draw()})}
 else if(mode==="height")range("height","Wysokość kamery (umowna)",-30,50);
 else if(mode==="lens")range("lens","Ogniskowa (mm)",24,85);
 else if(mode==="blur")range("blur","Rozmycie tła",0,12);
 else if(mode==="motion"){select("motion","Rodzaj ruchu",[["dolly","Najazd"],["truck","Ruch boczny"],["orbit","Obieg"],["crane","Ruch pionowy"]]);range("time","Czas ujęcia",0,1,.01);button("Odtwórz / zatrzymaj",play)}
 else if(mode==="light"){range("light","Intensywność",0,100);button("Zmień stronę światła",()=>{state.side*=-1;draw()})}
 else if(mode==="color"){range("temp","Temperatura",-1,1,1);range("contrast","Kontrast",.5,1.8,.1)}
 else if(mode==="frame")select("frame","Proporcje",[["16:9","16:9 poziomo"],["9:16","9:16 pionowo"],["1:1","1:1 kwadrat"],["4:5","4:5"]]);
 else if(mode==="fps"){select("fps","Klatki na sekundę",[["6","6 FPS"],["12","12 FPS"],["24","24 FPS"],["60","60 FPS"]]);button("Odtwórz / zatrzymaj",play)}
 else if(mode==="particles")range("particles","Liczba cząsteczek",0,100);
 else if(mode==="timeline"){
 let order=["Detal","Najazd","Produkt"],dur=[3,4,3],time=0;vis.style.padding="16px";
 draw=()=>{let total=dur.reduce((a,b)=>a+b,0),i=0,n=time;while(i<2&&n>=dur[i]){n-=dur[i];i++}
 vis.innerHTML='<div class="clipview">'+order[i]+' · '+time.toFixed(1)+' s</div><div class="timeline-head"><span>0 s</span><span>'+total+' s</span></div><div class="track">'+order.map((v,j)=>'<div style="flex:'+dur[j]+'">'+v+'<br>'+dur[j]+' s</div>').join("")+'</div><div class="track audio"><div style="flex:1">A1 · ścieżka audio (schemat)</div></div><div class="bar"><span style="width:'+Math.min(100,time/total*100)+'%"></span></div>';result.textContent="Czas filmu: "+total+" s. Każda zmiana długości wpływa na rytm."};
 dur.forEach((v,i)=>{let l=document.createElement('label');l.textContent="Ujęcie "+(i+1)+" (s)";let inp=document.createElement('input');inp.type="number";inp.min=1;inp.max=10;inp.value=v;inp.oninput=()=>{dur[i]=Math.max(1,Math.min(10,Number(inp.value)||1));draw()};l.append(inp);controls.append(l)});
 button("Zamień pierwsze i ostatnie",()=>{[order[0],order[2]]=[order[2],order[0]];draw()});
 button("Odtwórz / zatrzymaj",()=>{if(timer){clearInterval(timer);timer=0;return}time=0;timer=setInterval(()=>{if(!host.isConnected||time>=dur.reduce((a,b)=>a+b,0)){clearInterval(timer);timer=0;return}time+=.1;draw()},100)});
 }
 else if(mode==="resolve"){
 let tabs={Media:"Importuj i porządkuj pliki.",Cut:"Szybko układaj klipy.",Edit:"Montuj obraz, audio i tekst.",Fusion:"Łącz węzły efektów.",Color:"Koryguj jasność, kontrast i barwy.",Fairlight:"Miksuj ścieżki audio.",Deliver:"Renderuj gotowy plik."},current="Edit";
 vis.style.padding="16px";draw=()=>{vis.innerHTML='<div class="frame-strip"><div>MEDIA POOL<br><span>▣ ▣</span>Źródła</div><div>VIEWER<br><span>▶</span>Podgląd</div><div>INSPECTOR<br><span>≡</span>Parametry</div></div><div class="track"><div style="flex:2">V1 · Klip 01</div><div style="flex:1">Klip 02</div><div style="flex:2">Klip 03</div></div><div class="track audio"><div style="flex:1">A1 · Audio</div></div><p class="note">Schemat przestrzeni Edit – kliknij zakładkę, aby poznać jej funkcję.</p>';result.textContent=current+" – "+tabs[current]};
 Object.keys(tabs).forEach(t=>button(t,()=>{current=t;draw()}));
 }
 else if(mode==="generator"){
 let kind=field("Tryb (przykładowy)","Obraz → wideo"),seconds=field("Czas klipu (s)","5","number"),price=field("Koszt próby (zł)","0","number"),prompt=field("Opis ruchu","Kamera powoli zbliża się do flakonu.");
 draw=()=>{vis.style.padding="18px";vis.innerHTML='<div class="video-preview">▶ &nbsp; Podgląd symulowany</div><p class="note">Pole obrazu / opisu → model → długość → koszt → wynik</p>';result.textContent="Symulacja: "+kind.value+", "+Math.max(1,Number(seconds.value)||1)+" s, koszt "+Math.max(0,Number(price.value)||0).toFixed(2)+" zł. Nie wykonano generacji."};button("Sprawdź ustawienia",draw);[kind,seconds,price,prompt].forEach(i=>i.oninput=draw);
 }
 else if(mode==="audio"){
 let bpm=90,beat=0,beep=false;let inp=field("Tempo BPM","90","number");inp.oninput=()=>{bpm=Math.max(40,Math.min(180,Number(inp.value)||90));draw()};draw=()=>{vis.style.padding="15px";vis.innerHTML='<div class="frame-strip">'+[0,1,2].map((v)=>'<div style="background:'+(v===beat%3?"#315c4d":"#10141b")+'"><span>'+(v+1)+'</span>Akcent</div>').join("")+'</div>';result.textContent=bpm+" BPM: akcent co "+(60/bpm).toFixed(2)+" s. Cięcie na akcencie może zwiększyć dynamikę."};
 button("Odtwórz rytm / stop",()=>{if(timer){clearTimeout(timer);timer=0;return}function tick(){if(!host.isConnected){timer=0;return}beat++;draw();if(beep&&ctx){let o=ctx.createOscillator(),g=ctx.createGain();o.connect(g);g.connect(ctx.destination);o.frequency.value=440;g.gain.setValueAtTime(.035,ctx.currentTime);g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.07);o.start();o.stop(ctx.currentTime+.08)}timer=setTimeout(tick,60000/bpm)}tick()});
 button("Włącz / wyłącz cichy dźwięk",()=>{beep=!beep;if(beep){try{ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();ctx.resume()}catch(e){beep=false}}});
 }
 else if(mode==="nodes"){
 let transform=false,glow=false;draw=()=>{vis.innerHTML='<div class="nodeflow"><div class="node active">MediaIn</div>→<div class="node '+(transform?"active":"")+'">Transform</div>→<div class="node '+(glow?"active":"")+'">Glow</div>→<div class="node active">MediaOut</div></div><div style="text-align:center;padding:35px"><span style="display:inline-block;background:#c9ab7a;color:#161616;padding:16px;border-radius:4px;transform:scale('+(transform?1.3:1)+');box-shadow:'+(glow?"0 0 25px #ffe6a3":"none")+'">NOIR</span></div>';result.textContent="Transform: "+(transform?"włączony":"wyłączony")+". Glow: "+(glow?"włączony":"wyłączony")+". Wynik przechodzi przez węzły w kolejności."};button("Transform",()=>{transform=!transform;draw()});button("Glow",()=>{glow=!glow;draw()});
 }
 else if(mode==="idea"){
 let product=field("Produkt","Perfumy"),emotion=field("Emocja","Tajemnica"),method=document.createElement("select");["Metafora wizualna","Zmiana skali","Kontrast","Transformacja","Nieoczywiste połączenie","Historia bohatera"].forEach(x=>method.add(new Option(x)));controls.append(method);draw=()=>{vis.style.padding="18px";vis.textContent=product.value+" × "+emotion.value+" × "+method.value;result.textContent="Zapisz trzy możliwe sceny łączące te elementy. Wybierz tę, która pokazuje korzyść produktu, nie sam efekt."};[product,emotion,method].forEach(i=>i.oninput=draw);button("Losuj metodę",()=>{method.selectedIndex=Math.floor(Math.random()*method.length);draw()});
 }
 else if(mode==="prompt"){
 let inputs=[field("Obiekt","Czarny flakon perfum"),field("Kadr","Zbliżenie"),field("Ruch","Powolny najazd kamery"),field("Światło","Złote światło konturowe"),field("Ograniczenia","Produkt zachowuje kształt, bez przypadkowych napisów")];draw=()=>{vis.style.padding="18px";vis.textContent=inputs.map(i=>i.value.trim()).filter(Boolean).join(". ")+". ";result.textContent="Obiekt → kadr → ruch → światło → ograniczenia. Sprawdź, czy polecenia nie są sprzeczne."};inputs.forEach(i=>i.oninput=draw);button("Kopiuj prompt",()=>{if(navigator.clipboard)navigator.clipboard.writeText(vis.textContent).then(()=>result.textContent="Skopiowano prompt.").catch(()=>result.textContent="Zaznacz tekst i skopiuj ręcznie.");else result.textContent="Zaznacz tekst i skopiuj ręcznie."});
 }
 else if(mode==="budget"){
 let a=field("Liczba ujęć","5","number"),b=field("Próby na ujęcie","2","number"),c=field("Cena próby (zł)","0","number");draw=()=>{let n=Math.max(0,Number(a.value)||0)*Math.max(0,Number(b.value)||0),cost=n*Math.max(0,Number(c.value)||0);vis.style.padding="20px";vis.textContent=n+" generacji · "+cost.toFixed(2)+" zł";result.textContent="To koszt samych prób; nie obejmuje subskrypcji ani podatków. Przy limicie 0 zł użyj bezpłatnych kadrów i montażu."};[a,b,c].forEach(i=>i.oninput=draw)
 }
 draw();
};
