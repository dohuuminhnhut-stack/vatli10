(function(){
var K=window.K,F=K.F,C=K.C,G=10;
function e(s){var h=Math.min(s.h,s.h0);return {h:h,wt:s.m*G*h,wd:s.m*G*(s.h0-h),w:s.m*G*s.h0,v:Math.sqrt(2*G*(s.h0-h))}}
window.LESSON={id:'VL10-17',total:10,MINTH:9,chapter:'Chương 4 · Năng lượng, công, công suất',
 title:'Bài 17. Động năng, thế năng. Định luật bảo toàn cơ năng',
 intro:'Thả vật rơi: thế năng giảm bao nhiêu thì động năng tăng bấy nhiêu. Lấy g = 10 m/s², bỏ qua sức cản, mốc thế năng tại mặt đất.',
 END:'Khi chỉ có trọng lực, năng lượng chỉ đổi chỗ giữa thế năng và động năng; tổng của chúng không đổi.',
 Q:[
  {t:'Vật 2 kg ở độ cao 5 m so với mặt đất (g = 10 m/s², mốc thế năng tại mặt đất). Thế năng của vật là:',
   o:['100 J','10 J','20 J','50 J'],c:0,tr:[-1,0,0,-1],
   h:'W_t = m·g·h. Nhân đủ ba số.',
   e:'W_t = 2·10·5 = 100 J. Thiếu một thừa số (g hoặc h) cho 10 J hoặc 20 J.'},
  {t:'Vật 2 kg chuyển động với tốc độ 3 m/s. Động năng của vật là:',
   o:['9 J','18 J','6 J','3 J'],c:0,tr:[-1,-1,2,-1],
   h:'W_đ = ½·m·v². Bình phương v trước.',
   e:'W_đ = ½·2·3² = 9 J. Dùng v thay v² cho 6 J; quên ½ cho 18 J.'},
  {t:'Tốc độ của vật tăng gấp đôi. Động năng của vật:',
   o:['tăng gấp 4 lần','tăng gấp 2 lần','tăng gấp 8 lần','không đổi'],c:0,tr:[-1,2,-1,-1],
   h:'W_đ tỉ lệ với v².',
   e:'W_đ = ½mv², v gấp đôi thì v² gấp bốn nên W_đ gấp bốn.',
   r:{t:'Vì sao?',o:['Vì W_đ tỉ lệ với bình phương tốc độ','Vì W_đ tỉ lệ thuận với tốc độ','Vì khối lượng tăng gấp đôi','Vì thế năng tăng'],c:0}},
  {t:'Thả vật rơi tự do từ độ cao 20 m (g = 10 m/s²). Tốc độ lúc chạm đất là:',
   o:['20 m/s','10 m/s','40 m/s','200 m/s'],c:0,tr:[-1,-1,-1,-1],
   h:'Cơ năng bảo toàn: m·g·h = ½·m·v² ở mặt đất.',
   e:'v = √(2gh) = √(2·10·20) = √400 = 20 m/s. Khối lượng vật không ảnh hưởng.',
   r:{t:'Vì sao?',o:['Vì thế năng ban đầu chuyển hết thành động năng khi chạm đất','Vì vật nhận thêm năng lượng từ không khí','Vì thế năng không đổi','Vì động năng ban đầu bằng thế năng ban đầu'],c:0}}],
 retest:function(){return K.rt(function(){
   var h=K.pick([5,20,45,80]),v=Math.sqrt(2*G*h);
   return {t:'Thả vật rơi tự do từ độ cao '+h+' m (g = 10 m/s², bỏ qua sức cản). Tốc độ khi chạm đất là bao nhiêu?',
    good:F(v,0)+' m/s',bad:[F(G*h,0)+' m/s',F(Math.sqrt(G*h),1)+' m/s',F(2*G*h,0)+' m/s'],tr:[-1,-1,-1],
    h:'m·g·h = ½·m·v² nên v = √(2gh).',e:'v = √(2·10·'+h+') = √'+(2*G*h)+' = '+F(v,0)+' m/s.'}})},
 lab:{sliders:[
   {k:'m',label:'Khối lượng m (kg)',min:1,max:10,step:1,val:3,fmt:function(x){return F(x,0)+' kg'}},
   {k:'h0',label:'Độ cao thả h_0 (m)',min:5,max:40,step:5,val:15,fmt:function(x){return F(x,0)+' m'}},
   {k:'h',label:'Độ cao hiện tại h (m)',min:0,max:40,step:5,val:10,fmt:function(x){return F(x,0)+' m'}}],
  svg:function(s){
   var q=e(s),o=K.panel(6,6,628,388),gy=360,k=7,bx=90;
   o+=K.line(40,gy,200,gy,C.ground,4)+K.line(bx,gy-s.h0*k,bx,gy,C.line,2,'4 5')+K.T(bx+8,gy-s.h0*k,'h₀ = '+F(s.h0,0)+' m',{anchor:'start',fs:12,fill:C.mute});
   o+=K.circle(bx,gy-q.h*k-10,10,C.pink,'#4F46E5',2)+K.arrow(bx,gy-q.h*k,bx,gy-q.h*k+Math.min(60,q.v*1.5),C.a,4);
   var sc=300/Math.max(1,s.m*G*40),bw=function(v){return Math.max(0,v*sc)};
   o+=K.T(250,70,'Thế năng W_t = '+F(q.wt,0)+' J',{anchor:'start',fs:14,fill:C.v,w:1})+K.rect(250,78,bw(q.wt),26,C.v,null,5);
   o+=K.T(250,140,'Động năng W_đ = '+F(q.wd,0)+' J',{anchor:'start',fs:14,fill:C.a,w:1})+K.rect(250,148,bw(q.wd),26,C.a,null,5);
   o+=K.T(250,210,'Cơ năng W = W_t + W_đ = '+F(q.w,0)+' J',{anchor:'start',fs:14,w:1})+K.rect(250,218,bw(q.wt),26,C.v,null,0)+K.rect(250+bw(q.wt),218,bw(q.wd),26,C.a,null,0);
   o+=K.T(250,290,'Tốc độ v = √(2g(h₀ − h)) = '+F(q.v,1)+' m/s',{anchor:'start',fs:14,w:1});
   o+=K.T(250,330,'Cơ năng không đổi khi h thay đổi.',{anchor:'start',fs:12,fill:C.mute});
   return K.svg(o);},
  out:function(s){var q=e(s);return K.out([['W_t = mgh',F(q.wt,0)+' J'],['W_đ = mg(h₀ − h)',F(q.wd,0)+' J'],['Cơ năng W',F(q.w,0)+' J'],['Tốc độ v',F(q.v,1)+' m/s']])}},
 MS:[
  {t:'Vật 2 kg thả từ 10 m. Đặt h để động năng đúng bằng thế năng.',h:'Động năng bằng thế năng khi h = h₀/2.',
   ok:function(s){return s.m===2&&s.h0===10&&s.h===5},d:'h = 5 m: W_t = 2·10·5 = 100 J, W_đ = 100 J, mỗi phần bằng nửa cơ năng.',k:'Cơ năng bảo toàn: W_t + W_đ = const.'},
  {t:'Thả từ h_0 = 20 m. Đặt h = 0 (chạm đất) để thấy tốc độ lúc chạm đất.',h:'h = 0 nghĩa là toàn bộ thế năng đã thành động năng.',
   ok:function(s){return s.h0===20&&s.h===0},d:'v = √(2·10·20) = 20 m/s, không phụ thuộc khối lượng.',k:'Tốc độ chạm đất v = √(2gh₀), không phụ thuộc m.'},
  {t:'Đặt h sao cho thế năng gấp ba lần động năng (và h > 0).',h:'W_t = 3W_đ nên h = 3(h₀ − h), tức h = 0,75·h₀.',
   ok:function(s){return s.h>0&&K.eq(s.h*4,s.h0*3)},d:'Ví dụ h₀ = 20, h = 15: W_t = 15mg, W_đ = 5mg.',k:'Tỉ lệ W_t : W_đ chỉ phụ thuộc h so với h₀, không phụ thuộc m.'}],
 TF:[
  {t:'Về động năng và thế năng:',s:[
   {t:'Động năng W_đ = ½mv².',v:true,e:'Đúng.'},
   {t:'Thế năng trọng trường phụ thuộc vào mốc chọn.',v:true,e:'Đúng.'},
   {t:'Động năng có thể có giá trị âm.',v:false,e:'Sai: m > 0 và v² ≥ 0.'},
   {t:'Tốc độ tăng gấp đôi thì động năng tăng gấp đôi.',v:false,e:'Sai: gấp bốn.'}]},
  {t:'Về cơ năng:',s:[
   {t:'Chỉ chịu tác dụng của trọng lực thì cơ năng của vật được bảo toàn.',v:true,e:'Đúng.'},
   {t:'Vật rơi tự do: thế năng giảm, động năng tăng, tổng không đổi.',v:true,e:'Đúng.'},
   {t:'Có ma sát thì cơ năng vẫn bảo toàn.',v:false,e:'Sai: một phần chuyển thành nhiệt.'},
   {t:'Cơ năng bằng tổng động năng và thế năng.',v:true,e:'Đúng.'}]}],
 TRAPS:[
  {t:'Thiếu một thừa số khi tính thế năng',w:'Tính W_t = m·h hoặc m·g.',f:'W_t = m·g·h: đủ ba đại lượng.'},
  {t:'Quên mốc thế năng',w:'Đổi mốc nhưng vẫn giữ nguyên giá trị thế năng.',f:'Thế năng thay đổi theo mốc, nhưng độ biến thiên thế năng thì không.'},
  {t:'Cho động năng tỉ lệ với v',w:'Tốc độ gấp đôi thì động năng gấp đôi.',f:'W_đ tỉ lệ với v²: gấp bốn.'},
  {t:'Dùng bảo toàn cơ năng khi có ma sát',w:'Bỏ qua công của lực ma sát.',f:'Có lực cản thì cơ năng giảm một lượng bằng công của lực cản.'}],
 MORE:'<p><b>Công và độ biến thiên động năng.</b> Công của hợp lực bằng độ biến thiên động năng: A = W_đ2 − W_đ1.</p><p><b>Tàu lượn siêu tốc.</b> Ở điểm cao nhất tàu chậm, ở đáy tàu nhanh nhất: thế năng đổi thành động năng (bỏ qua ma sát).</p>'};
})();
