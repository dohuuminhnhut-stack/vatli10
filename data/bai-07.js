/* Bài 7 · Gia tốc – Chuyển động thẳng biến đổi đều (Vật lí 10) */
(function(){
var F=function(x,d){return window.fmtNum(x,d)};
function nice(span,maxn){var c=[1,2,5,10,20,25,50,100,200,500];for(var i=0;i<c.length;i++){if(span/c[i]<=maxn)return c[i]}return 1000}
function T(x,y,s,o){o=o||{};return '<text x="'+x+'" y="'+y+'" font-size="'+(o.fs||13)+'" fill="'+(o.fill||'#111827')+'" text-anchor="'+(o.anchor||'middle')+'" style="paint-order:stroke;stroke:#FFFFFF;stroke-width:3.5px;stroke-linejoin:round"'+(o.w?' font-weight="700"':'')+'>'+s+'</text>'}
function arrow(x1,y,x2,col){
  if(Math.abs(x2-x1)<3)return '<circle cx="'+x1+'" cy="'+y+'" r="4" fill="'+col+'"/>';
  var d=x2>x1?1:-1;
  return '<line x1="'+x1+'" y1="'+y+'" x2="'+(x2-d*8)+'" y2="'+y+'" stroke="'+col+'" stroke-width="4" stroke-linecap="round"/><path d="M'+x2+' '+y+' l'+(-d*12)+' -7 q'+(d*3)+' 7 0 14z" fill="'+col+'" stroke="'+col+'" stroke-width="1.5" stroke-linejoin="round"/>'}
var VC='#0369A1',AC='#D97706';

window.LESSON={
 id:'VL10-07', total:10, MINTH:9,
 chapter:'Chương 2 · Động học',
 title:'Bài 7. Gia tốc – Chuyển động thẳng biến đổi đều',
 intro:'Xe tăng tốc, xe phanh, xe quay đầu: gia tốc nói gì về chúng? Em sẽ đoán, thí nghiệm, rồi tự kiểm tra. Mỗi bài tối đa 10 sao.',
 END:'Gia tốc không cho biết xe đang nhanh hay chậm. Nó cho biết vận tốc đang đổi nhanh hay chậm, và đổi theo chiều nào.',

 Q:[
  {t:'Một xe có gia tốc 2 m/s². Câu nào mô tả đúng điều đó?',
   o:['Mỗi giây xe đi thêm được 2 m','Mỗi giây vận tốc của xe tăng thêm 2 m/s','Xe đang chạy với vận tốc 2 m/s','Xe chạy được 2 m sau mỗi giây²'],c:1,tr:[0,-1,0,0],
   h:'Đơn vị m/s² đọc là "mét trên giây, trên giây": cái gì đổi bao nhiêu sau mỗi giây?',
   e:'a = Δv/Δt. Đơn vị m/s² nghĩa là vận tốc (m/s) thay đổi bao nhiêu sau mỗi giây. Gia tốc 2 m/s² là mỗi giây vận tốc tăng thêm 2 m/s.'},
  {t:'Xe đang chạy 36 km/h thì tăng tốc, sau 5 s đạt 72 km/h. Gia tốc trung bình của xe là bao nhiêu?',
   o:['2 m/s²','7,2 m/s²','4 m/s²','10 m/s²'],c:0,tr:[-1,3,0,0],
   h:'Đổi km/h sang m/s trước (chia 3,6). Rồi lấy độ tăng vận tốc chia cho thời gian.',
   e:'36 km/h = 10 m/s, 72 km/h = 20 m/s. a = (20 − 10)/5 = 2 m/s². Con số 7,2 là do quên đổi đơn vị; 4 là lấy v chia t thay vì Δv chia t; 10 là quên chia cho thời gian.'},
  {t:'Xe xuất phát từ nghỉ, gia tốc không đổi. Trong 2 s đầu xe đi được 6 m. Trong 4 s đầu xe đi được bao nhiêu?',
   o:['12 m','24 m','16 m','8 m'],c:1,tr:[2,-1,-1,-1],
   h:'Xuất phát từ nghỉ thì d = ½at². Thời gian gấp đôi thì d gấp mấy lần?',
   e:'Với v_0 = 0, d = ½at², nên d tỉ lệ với t². Thời gian gấp đôi thì quãng đường gấp bốn: 6 × 4 = 24 m.',
   r:{t:'Vì sao?',o:['Vì d = ½at² nên d tỉ lệ với t²','Vì vận tốc không đổi nên d tỉ lệ với t','Vì gia tốc tăng dần theo thời gian','Vì xe đi được 6 m mỗi 2 s'],c:0}},
  {t:'Một vật có vận tốc v = −4 m/s và gia tốc a = −2 m/s² (chọn một chiều dương cố định). Lúc này vật đang:',
   o:['chuyển động chậm dần vì a < 0','chuyển động nhanh dần','chuyển động đều','đứng yên'],c:1,tr:[1,-1,-1,-1],
   h:'Đừng nhìn dấu của a một mình. So dấu của v với dấu của a.',
   e:'v và a cùng âm, tức cùng chiều nhau, nên tốc độ |v| tăng: vật chuyển động nhanh dần (theo chiều âm). Nhanh dần hay chậm dần phụ thuộc a cùng hay ngược chiều v, không phụ thuộc a dương hay âm.',
   r:{t:'Vì sao?',o:['Vì v và a cùng dấu nên tốc độ tăng','Vì a âm luôn làm vật chậm lại','Vì v âm nên vật không chuyển động','Vì gia tốc không ảnh hưởng đến tốc độ'],c:0}}
 ],

 retest:function(){
  for(var tries=0;tries<50;tries++){
   var v0=2+Math.floor(Math.random()*7),a=2+Math.floor(Math.random()*3),t=3+Math.floor(Math.random()*4);
   var good=v0+a*t,w1=a*t,w2=v0+a,w3=v0*t+a*t*t/2;
   var vals=[good,w1,w2,w3];
   if(new Set(vals).size<4)continue;
   var opts=[good,w1,w2,w3].map(function(x){return F(x,1)+' m/s'});
   var trs=[-1,0,0,-1];
   var idx=[0,1,2,3].sort(function(){return Math.random()-.5});
   return {t:'Một xe có vận tốc đầu '+v0+' m/s và gia tốc '+a+' m/s² (cùng chiều chuyển động). Sau '+t+' s, vận tốc của xe là bao nhiêu?',
     o:idx.map(function(i){return opts[i]}),c:idx.indexOf(0),tr:idx.map(function(i){return trs[i]}),
     h:'Công thức vận tốc: v = v_0 + a·t. Thay số, nhớ nhân a với t.',
     e:'v = v_0 + a·t = '+v0+' + '+a+' × '+t+' = '+F(good,1)+' m/s.'};
  }
 },

 lab:{
  sliders:[
   {k:'v0',label:'Vận tốc đầu v_0 (m/s)',min:-10,max:20,step:1,val:5,fmt:function(x){return F(x,0)+' m/s'}},
   {k:'a',label:'Gia tốc a (m/s²)',min:-5,max:5,step:.5,val:2,fmt:function(x){return F(x,1)+' m/s²'}},
   {k:'t',label:'Thời gian t (s)',min:0,max:10,step:.5,val:3,fmt:function(x){return F(x,1)+' s'}}
  ],
  anim:true,
  svg:function(st,ta){
   var v0=st.v0,a=st.a,t=st.t;
   var X=function(s){return v0*s+.5*a*s*s},V=function(s){return v0+a*s};
   var lo=0,hi=0,i;for(i=0;i<=40;i++){var xx=X(t*i/40);if(xx<lo)lo=xx;if(xx>hi)hi=xx}
   if(hi-lo<20){hi=lo+20}
   var pad=(hi-lo)*.06;lo-=pad;hi+=pad;
   var px=function(x){return 50+(x-lo)/(hi-lo)*540};
   var s='<svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Xe chuyển động và đồ thị vận tốc theo thời gian">';
   s+='<rect x="6" y="6" width="628" height="158" rx="12" fill="#FFFFFF" stroke="#D9D4F5"/>';
   // trục vị trí
   var st1=nice(hi-lo,6),k0=Math.ceil(lo/st1);
   s+='<line x1="30" y1="88" x2="612" y2="88" stroke="#6B7280" stroke-width="3" stroke-linecap="round"/>';
   for(var k=k0;k*st1<=hi;k++){var xx2=px(k*st1);s+='<line x1="'+xx2+'" y1="88" x2="'+xx2+'" y2="94" stroke="#6B7280"/>'+T(xx2,157,F(k*st1,0)+(k===k0?' m':''),{fs:11,fill:'#4B5563'})}
   s+='<line x1="'+px(0)+'" y1="44" x2="'+px(0)+'" y2="88" stroke="#4F46E5" stroke-dasharray="3 4" opacity=".5"/>'+T(px(0),44,'x = 0',{fs:11,fill:'#4B5563'});
   // chấm mỗi giây
   for(i=0;i<=Math.floor(ta+1e-9);i++){s+='<circle cx="'+px(X(i))+'" cy="104" r="3.2" fill="#4F46E5"/>'}
   // xe
   var cx=px(X(ta));
   s+='<rect x="'+(cx-22)+'" y="62" width="44" height="18" rx="6" fill="#C7D2FE" stroke="#4F46E5"/><rect x="'+(cx-10)+'" y="55" width="22" height="9" rx="3" fill="#818CF8"/><circle cx="'+(cx-12)+'" cy="82" r="5.5" fill="#FFFFFF" stroke="#4F46E5" stroke-width="1.5"/><circle cx="'+(cx+12)+'" cy="82" r="5.5" fill="#FFFFFF" stroke="#4F46E5" stroke-width="1.5"/>';
   // mũi tên v và a
   var vL=Math.max(-150,Math.min(150,V(ta)/70*110)),aL=Math.max(-150,Math.min(150,a/5*110));
   s+=arrow(cx,30,cx+vL,VC)+T(cx,19,'v = '+F(V(ta),1)+' m/s',{fill:VC,w:1});
   s+=arrow(cx,124,cx+aL,AC)+T(cx,139,'a = '+F(a,1)+' m/s²',{fill:AC,w:1});
   // đồ thị
   var Lp=62,Rp=614,Tp=190,Bp=372;
   s+='<rect x="6" y="170" width="628" height="226" rx="12" fill="#FFFFFF" stroke="#D9D4F5"/>';
   var vlo=Math.min(0,V(0),V(10)),vhi=Math.max(0,V(0),V(10));if(vhi-vlo<10)vhi=vlo+10;var pv=(vhi-vlo)*.1;vlo-=pv;vhi+=pv;
   var gx=function(s2){return Lp+(Rp-Lp)*s2/10},gy=function(v){return Bp-(Bp-Tp)*(v-vlo)/(vhi-vlo)};
   for(i=0;i<=10;i++){s+='<line x1="'+gx(i)+'" y1="'+Tp+'" x2="'+gx(i)+'" y2="'+Bp+'" stroke="#E0DCF5" stroke-width="'+(i%5===0?1.4:.8)+'"/>';if(i%2===0)s+=T(gx(i),388,i,{fs:12,fill:'#4B5563'})}
   var sv=nice(vhi-vlo,6),kv=Math.ceil(vlo/sv);
   for(var q=kv;q*sv<=vhi;q++){s+='<line x1="'+Lp+'" y1="'+gy(q*sv)+'" x2="'+Rp+'" y2="'+gy(q*sv)+'" stroke="#E0DCF5" stroke-width=".8"/>'+T(Lp-6,gy(q*sv)+4,F(q*sv,0),{fs:12,anchor:'end',fill:'#4B5563'})}
   s+='<line x1="'+Lp+'" y1="'+gy(0)+'" x2="'+Rp+'" y2="'+gy(0)+'" stroke="#4B5563" stroke-width="1.8"/>';
   s+=T(Rp,gy(0)-6,'t (s)',{fs:12,anchor:'end',fill:'#4B5563'})+T(Lp+4,Tp-6,'v (m/s)',{fs:12,anchor:'start',fill:'#4B5563'});
   // vùng diện tích
   s+='<polygon points="'+gx(0)+','+gy(0)+' '+gx(0)+','+gy(v0)+' '+gx(ta)+','+gy(V(ta))+' '+gx(ta)+','+gy(0)+'" fill="'+VC+'" opacity=".2"/>';
   s+='<line x1="'+gx(0)+'" y1="'+gy(V(0))+'" x2="'+gx(10)+'" y2="'+gy(V(10))+'" stroke="'+VC+'" stroke-width="2" stroke-dasharray="5 5" opacity=".45"/>';
   s+='<line x1="'+gx(0)+'" y1="'+gy(V(0))+'" x2="'+gx(ta)+'" y2="'+gy(V(ta))+'" stroke="'+VC+'" stroke-width="4.5" stroke-linecap="round"/>';
   var mx=gx(ta),my=gy(V(ta));
   s+='<line x1="'+mx+'" y1="'+my+'" x2="'+mx+'" y2="'+gy(0)+'" stroke="#4F46E5" stroke-dasharray="3 4" opacity=".6"/><circle cx="'+mx+'" cy="'+my+'" r="6.5" fill="'+VC+'" stroke="#4F46E5" stroke-width="2"/>';
   s+=T(Math.min(mx+10,Rp-70),Math.max(Tp+12,my-12),'v = '+F(V(ta),1),{anchor:'start',fill:VC,w:1});
   s+=T(Lp+70,Tp+2,'Diện tích tô màu = độ dịch chuyển d',{fs:11,anchor:'start',fill:'#4B5563'});
   return s+'</svg>';
  },
  out:function(st){
   var v=st.v0+st.a*st.t,d=st.v0*st.t+.5*st.a*st.t*st.t,kind;
   if(st.a===0)kind=(v===0?'đứng yên':'chuyển động đều');
   else if(v===0)kind='vừa dừng lại tức thời';
   else kind=(v*st.a>0?'nhanh dần':'chậm dần')+(v<0?' (theo chiều âm)':'');
   return '<div>v = v_0 + a·t<b>'+F(v,1)+' m/s</b></div><div>d = v_0·t + ½a·t²<b>'+F(d,1)+' m</b></div><div>v² − v_0² = 2·a·d<b>'+F(v*v-st.v0*st.v0,1)+' = '+F(2*st.a*d,1)+'</b></div><div>Lúc này xe<b>'+kind+'</b></div><div class="cool-note" style="grid-column:1/-1;background:none;border:0;padding:0">Mỗi chấm trắng trên đường là vị trí xe sau mỗi 1 giây.</div>';
  }
 },

 MS:[
  {t:'Xe xuất phát từ nghỉ (v_0 = 0). Hãy đặt gia tốc để sau đúng t = 4 s xe đạt v = 12 m/s.',
   h:'Vận tốc tăng đều từ 0 lên 12 m/s trong 4 s. Mỗi giây tăng thêm bao nhiêu?',
   ok:function(s){return s.v0===0&&s.t===4&&Math.abs(s.a-3)<1e-9},
   d:'a = Δv/Δt = (12 − 0)/4 = 3 m/s². Trên đồ thị v–t, đó là độ dốc của đường thẳng đi lên.',
   k:'Gia tốc là độ dốc của đồ thị v–t: a = Δv/Δt, đơn vị m/s².'},
  {t:'Xe đang chạy 20 m/s thì hãm phanh. Hãy đặt gia tốc để xe dừng hẳn (v = 0) đúng lúc t = 4 s.',
   h:'Vận tốc phải giảm 20 m/s trong 4 s. Mỗi giây giảm bao nhiêu, và khi giảm thì a mang dấu gì?',
   ok:function(s){return s.v0===20&&s.t===4&&Math.abs(s.a+5)<1e-9},
   d:'a = (0 − 20)/4 = −5 m/s². Quãng đường hãm là d = 20·4 − ½·5·4² = 40 m.',
   k:'Xe chậm dần thì a ngược chiều v. Ở đây chọn chiều dương theo chiều chạy nên a < 0.'},
  {t:'Cho xe chạy ngược chiều dương (v_0 < 0) mà vẫn nhanh dần. Chọn v_0, a và đặt t ≥ 2 s.',
   h:'Nhanh dần khi v và a cùng dấu. Xe đang chạy theo chiều âm thì a phải mang dấu gì?',
   ok:function(s){return s.v0<=-1&&s.a<=-1&&s.t>=2},
   d:'v_0 < 0 và a < 0: cùng chiều nhau nên |v| tăng dần, xe đi ngược chiều dương và nhanh lên.',
   k:'Nhanh dần hay chậm dần chỉ phụ thuộc a cùng dấu hay ngược dấu với v, không phụ thuộc a dương hay âm.'}
 ],

 TF:[
  {t:'Một xe chuyển động thẳng. Chọn chiều dương theo chiều chuyển động ban đầu.',s:[
   {t:'Gia tốc 3 m/s² nghĩa là mỗi giây vận tốc tăng thêm 3 m/s.',v:true,e:'Đúng: a = Δv/Δt, nên 3 m/s² là mỗi giây v đổi 3 m/s.'},
   {t:'Vật có a > 0 thì chắc chắn chuyển động nhanh dần.',v:false,e:'Sai: nếu v < 0 thì a > 0 ngược chiều v, vật chậm dần.'},
   {t:'Xe có v_0 = 10 m/s, phanh với a = −2 m/s², sau 3 s tốc độ còn 4 m/s.',v:true,e:'Đúng: v = 10 − 2·3 = 4 m/s.'},
   {t:'Đơn vị của gia tốc trong hệ SI là m/s.',v:false,e:'Sai: đơn vị là m/s². m/s là đơn vị của vận tốc.'}]},
  {t:'Xe xuất phát từ nghỉ, chuyển động thẳng nhanh dần đều với a = 2 m/s².',s:[
   {t:'Sau 5 s vận tốc của xe là 10 m/s.',v:true,e:'Đúng: v = a·t = 2·5 = 10 m/s.'},
   {t:'Quãng đường xe đi trong 5 s đầu là 25 m.',v:true,e:'Đúng: d = ½·2·5² = 25 m.'},
   {t:'Quãng đường trong 10 s đầu gấp đôi quãng đường trong 5 s đầu.',v:false,e:'Sai: d tỉ lệ với t², gấp bốn lần (100 m so với 25 m).'},
   {t:'Khi xe đạt 8 m/s thì nó đã đi được 16 m.',v:true,e:'Đúng: v² = 2ad nên 64 = 2·2·d, d = 16 m.'}]}
 ],

 TRAPS:[
  {t:'Gia tốc không phải là vận tốc',w:'Thấy "gia tốc 2 m/s²" rồi hiểu xe đang chạy 2 m/s, hoặc mỗi giây đi thêm 2 m. Hoặc tính a bằng v chia t, hoặc lấy v_2 − v_1 mà quên chia cho thời gian.',f:'Luôn viết a = Δv/Δt. Δv là hiệu hai vận tốc, rồi mới chia cho khoảng thời gian.'},
  {t:'Thấy a < 0 là kết luận chậm dần',w:'Nhiều bạn nghĩ gia tốc âm là xe phanh. Nhưng xe chạy theo chiều âm với a âm thì lại đang nhanh dần.',f:'So dấu v với dấu a. Cùng dấu thì nhanh dần, ngược dấu thì chậm dần.'},
  {t:'Tưởng quãng đường tỉ lệ với thời gian',w:'Thời gian gấp đôi thì cho rằng quãng đường cũng gấp đôi (như chuyển động đều).',f:'Xuất phát từ nghỉ thì d = ½at², tỉ lệ với t². Thời gian gấp đôi, quãng đường gấp bốn.'},
  {t:'Quên đổi đơn vị km/h sang m/s',w:'Lấy thẳng 36 km/h và 72 km/h chia cho 5 s rồi ghi đơn vị m/s². Kết quả sai hệ số 3,6.',f:'Đổi về m/s trước (chia 3,6) rồi mới thay vào công thức.'}
 ],

 MORE:'<p><b>Độ dịch chuyển và quãng đường.</b> d = v_0·t + ½at² là độ dịch chuyển, có dấu. Nếu xe đổi chiều thì quãng đường đi được lớn hơn |d|. Em thử đặt v_0 = 10, a = −5, t = 4 s trong phòng thí nghiệm: xe đi tới 10 m rồi quay về vị trí 0.</p><p><b>Rơi tự do cũng là biến đổi đều.</b> Gần mặt đất, vật rơi tự do có gia tốc xấp xỉ 9,8 m/s², hướng xuống. Mỗi giây vận tốc rơi tăng thêm khoảng 9,8 m/s.</p><p><b>Đọc đồ thị v–t.</b> Độ dốc là gia tốc, diện tích giữa đồ thị và trục t là độ dịch chuyển. Đó là lí do vùng tô màu trong hình có ghi "diện tích = d".</p>'
};
})();
