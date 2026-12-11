(function(){
var K=window.K,F=K.F,C=K.C,G=10;
function vt(s){return Math.sqrt(s.m*G/s.k)}
function vel(s,t){var u=vt(s);return u*Math.tanh(G*t/u)}
window.LESSON={id:'VL10-12',total:10,MINTH:9,chapter:'Chương 3 · Động lực học',
 title:'Bài 12. Chuyển động của vật trong chất lưu',
 intro:'Rơi trong không khí khác rơi tự do vì có lực cản. Lực cản tăng theo tốc độ cho đến khi cân bằng với trọng lực. Lấy g = 10 m/s², lực cản F_c = k·v². Vật thả từ nghỉ trong chất lưu đứng yên, bỏ qua lực đẩy nổi; k > 0 đo bằng kg/m.',
 END:'Vật rơi nhanh dần cho đến khi lực cản bằng trọng lực; từ đó vật rơi đều với vận tốc giới hạn.',
 Q:[
  {t:'Vật rơi trong không khí đã đạt vận tốc giới hạn. Lúc này:',
   o:['Lực cản cân bằng trọng lực, vật rơi đều','Trọng lực lớn hơn lực cản, vật vẫn nhanh dần','Lực cản lớn hơn trọng lực, vật dừng lại','Lực cản biến mất'],c:0,tr:[-1,-1,0,1],
   h:'Vận tốc không đổi thì gia tốc bằng bao nhiêu và hợp lực bằng bao nhiêu?',
   e:'Vận tốc giới hạn đạt được khi lực cản bằng trọng lực: hợp lực 0, vật chuyển động thẳng đều.'},
  {t:'Thứ tự các giai đoạn khi một vật rơi trong không khí là:',
   o:['nhanh dần với a gần g, rồi nhanh dần với a giảm, rồi chuyển động đều','chuyển động đều, rồi nhanh dần, rồi chậm dần','nhanh dần đều với a = g suốt thời gian rơi','chậm dần rồi chuyển động đều'],c:0,tr:[-1,-1,1,-1],
   h:'Lực cản bắt đầu bằng 0 và tăng theo tốc độ.',
   e:'Lúc đầu tốc độ nhỏ, lực cản nhỏ nên a ≈ g. Tốc độ tăng làm lực cản tăng, a giảm dần cho đến khi bằng 0.'},
  {t:'Lực cản của không khí tăng khi:',
   o:['tốc độ của vật tăng','thời gian rơi tăng, bất kể tốc độ','khối lượng của vật tăng, bất kể hình dạng','độ cao của vật tăng'],c:0,tr:[-1,2,-1,-1],
   h:'Lực cản phụ thuộc vào chuyển động tương đối giữa vật và không khí.',
   e:'Lực cản tăng theo tốc độ (và phụ thuộc hình dạng, diện tích). Thời gian không trực tiếp quyết định lực cản.',
   r:{t:'Vì sao?',o:['Vì lực cản phụ thuộc tốc độ tương đối so với không khí','Vì không khí nặng hơn ở dưới thấp','Vì vật nhẹ đi theo thời gian','Vì lực cản chỉ phụ thuộc màu sắc'],c:0}},
  {t:'Hai vật cùng khối lượng. A hình dù (diện tích lớn), B hình cầu nhỏ. Vận tốc giới hạn của A so với B:',
   o:['nhỏ hơn','lớn hơn','bằng nhau','A không có vận tốc giới hạn'],c:0,tr:[-1,3,3,3],
   h:'Hình dạng ảnh hưởng đến hệ số cản k. v_gh = √(mg/k).',
   e:'Dù có k lớn nên v_gh = √(mg/k) nhỏ hơn. Vì vậy dù làm người rơi chậm lại.',
   r:{t:'Vì sao?',o:['Vì k lớn hơn nên √(mg/k) nhỏ hơn','Vì dù nhẹ hơn','Vì dù không chịu trọng lực','Vì không khí ở trên dù nhiều hơn'],c:0}}],
 retest:function(){return K.rt(function(){
   var p=K.pick([[4,.1,20],[1,.1,10],[9,.1,30],[1,.4,5],[4,.4,10]]),m=p[0],k=p[1],v=p[2];
   return {t:'Vật khối lượng '+m+' kg rơi trong không khí, lực cản F_c = '+F(k,1)+'·v² (đơn vị SI), g = 10 m/s². Vận tốc giới hạn là bao nhiêu?',
    good:F(v,0)+' m/s',bad:[F(m*G/k,0)+' m/s',F(Math.sqrt(m/k),1)+' m/s',F(v/2,1)+' m/s'],tr:[2,3,-1],
    h:'Ở vận tốc giới hạn k·v² = m·g, nên v = √(mg/k).',e:'v = √('+m+'·10/'+F(k,1)+') = √'+F(m*G/k,0)+' = '+F(v,0)+' m/s.'}})},
 lab:{anim:true,sliders:[
   {k:'m',label:'Khối lượng m (kg)',min:1,max:10,step:1,val:2,fmt:function(x){return F(x,0)+' kg'}},
   {k:'k',label:'Hệ số cản k (kg/m)',min:.05,max:1,step:.05,val:.5,fmt:function(x){return F(x,2)}},
   {k:'t',label:'Thời gian rơi t (s)',min:0,max:10,step:.5,val:1,fmt:function(x){return F(x,1)+' s'}}],
  svg:function(s,ta){
   if(ta==null)ta=s.t;var u=vt(s),vmax=Math.max(10,Math.ceil(u*1.15/5)*5),P=K.plot({L:70,T:40,R:610,B:350,x:[0,10],y:[0,vmax],xl:'t (s)',yl:'v (m/s)',nx:10});
   var o=K.panel(6,6,628,388)+P.svg;
   o+=K.line(P.X(0),P.Y(u),P.X(10),P.Y(u),C.ok,2.5,'7 5')+K.T(P.X(10),P.Y(u)-8,'v_gh = '+F(u,1)+' m/s',{anchor:'end',fill:C.ok,w:1,fs:12});
   var pts=[],i,q;for(i=0;i<=40;i++){q=ta*i/40;pts.push([q,vel(s,q)])}
   o+=K.path(pts,P.X,P.Y,C.v,4.5)+K.circle(P.X(ta),P.Y(vel(s,ta)),6.5,C.v,'#4F46E5',2);
   o+=K.line(P.X(0),P.Y(0),P.X(Math.min(10,vmax/G)),P.Y(Math.min(vmax,10*G)),C.mute,1.5,'3 5')+K.T(P.X(vmax/G/2)+40,P.Y(vmax/2)+10,'rơi tự do v = g·t',{fs:11,fill:C.mute,anchor:'start'});
   return K.svg(o);},
  out:function(s){var u=vt(s),v=vel(s,s.t);return K.out([['v_gh = √(m·g/k)',F(u,2)+' m/s'],['v tại t',F(v,2)+' m/s'],['Gia tốc a = g(1 − v²/v_gh²)',F(G*(1-v*v/(u*u)),2)+' m/s²'],['Lực cản/trọng lực',F(v*v/(u*u)*100,0)+' %']])}},
 MS:[
  {t:'Đặt m và k để vận tốc giới hạn đúng 20 m/s.',h:'v_gh² = mg/k = 400. Thử m = 4.',
   ok:function(s){return K.eq(vt(s),20)},d:'Ví dụ m = 4 kg, k = 0,1: v_gh = √(40/0,1) = 20 m/s.',k:'Ở vận tốc giới hạn, lực cản = trọng lực: kv² = mg.'},
  {t:'Với m = 1 kg, chọn hệ số cản k để vận tốc giới hạn đúng 10 m/s.',h:'k = mg/v_gh² = 10/100.',
   ok:function(s){return s.m===1&&K.eq(vt(s),10)},d:'k = 10/100 = 0,1. Hệ số cản lớn hơn (ví dụ mở dù) thì v_gh nhỏ hơn.',k:'k tăng (hình dạng cản nhiều hơn) thì vận tốc giới hạn giảm.'},
  {t:'Chọn m, k và t để trong không quá 4 s vật đạt ít nhất 95% vận tốc giới hạn.',h:'v/v_gh = tanh(g·t/v_gh). Vật nhẹ, hình cản mạnh thì v_gh nhỏ và đạt nhanh.',
   ok:function(s){return s.t<=4&&vel(s,s.t)/vt(s)>=.95},d:'Vận tốc giới hạn càng nhỏ thì vật càng nhanh chạm tới nó (ví dụ m = 1, k = 1, t = 1 s).',k:'Vật nhẹ, cản nhiều: v_gh nhỏ và đạt rất nhanh; vật nặng gọn mất nhiều thời gian hơn.'}],
 TF:[
  {t:'Về chuyển động trong chất lưu:',s:[
   {t:'Lực cản của chất lưu có chiều ngược với chiều chuyển động của vật.',v:true,e:'Đúng.'},
   {t:'Khi đạt vận tốc giới hạn, lực cản cân bằng với trọng lực.',v:true,e:'Đúng.'},
   {t:'Vận tốc giới hạn của mọi vật rơi trong không khí đều bằng nhau.',v:false,e:'Sai: phụ thuộc khối lượng và hình dạng.'},
   {t:'Lực cản không phụ thuộc hình dạng của vật.',v:false,e:'Sai: hình dạng và diện tích mặt cản ảnh hưởng lớn.'}]},
  {t:'Về vận tốc giới hạn:',s:[
   {t:'Vật nặng, nhỏ gọn thường có vận tốc giới hạn lớn hơn vật nhẹ, rộng.',v:true,e:'Đúng.'},
   {t:'Mở dù làm lực cản tăng nên vận tốc giới hạn giảm.',v:true,e:'Đúng.'},
   {t:'Vật rơi trong không khí luôn rơi nhanh dần đều.',v:false,e:'Sai: gia tốc giảm dần rồi bằng 0.'},
   {t:'Trong chân không không có lực cản nên vật không có vận tốc giới hạn.',v:true,e:'Đúng.'}]}],
 TRAPS:[
  {t:'Nghĩ đạt vận tốc giới hạn là vật ngừng chịu lực',w:'Cho rằng không còn lực nào tác dụng nên vật đứng yên.',f:'Vẫn có trọng lực và lực cản, chúng cân bằng nhau, vật rơi đều.'},
  {t:'Nghĩ vật càng nặng thì càng rơi nhanh mãi',w:'Cho rằng vật nặng nhanh dần mãi, không có giới hạn.',f:'Lực cản tăng theo tốc độ nên mọi vật đều có vận tốc giới hạn (nếu rơi đủ cao).'},
  {t:'Cho rằng lực cản tăng theo thời gian',w:'Thấy rơi lâu hơn thì lực cản lớn hơn.',f:'Lực cản tăng theo tốc độ, không trực tiếp theo thời gian.'},
  {t:'Bỏ qua ảnh hưởng của hình dạng',w:'Hai vật cùng khối lượng thì rơi giống nhau.',f:'Diện tích và hình dạng quyết định hệ số cản k, nên quyết định vận tốc giới hạn.'}],
 MORE:'<p><b>Dù và vận động viên nhảy dù.</b> Người nhảy dù có vận tốc giới hạn cỡ 50–60 m/s khi chưa mở dù; mở dù làm k tăng mạnh và vận tốc giới hạn giảm xuống chỉ vài m/s.</p><p><b>Mô hình k·v².</b> Ở tốc độ nhỏ, lực cản có thể tỉ lệ với v (không phải v²). Bài này dùng mô hình v² gần đúng với vật lớn, chạy nhanh trong không khí.</p>'};
})();
