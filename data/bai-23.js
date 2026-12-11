(function(){
var K=window.K,F=K.F,C=K.C;
function dl(s){return s.F/s.k*100}
window.LESSON={id:'VL10-23',total:10,MINTH:9,chapter:'Chương 7 · Biến dạng của vật rắn',
 title:'Bài 23. Định luật Hooke',
 intro:'Trong giới hạn đàn hồi, lực đàn hồi tỉ lệ thuận với độ biến dạng: F = k·Δl. Độ cứng k cho biết muốn lò xo giãn hoặc nén thêm 1 mét thì cần lực bao nhiêu niutơn (k = 100 N/m: mỗi cm cần 1 N). Lò xo cứng thì k lớn, mỗi cm biến dạng đòi nhiều lực. Trong vùng tuân theo Hooke, đồ thị độ lớn lực F theo độ biến dạng Δl là đường thẳng qua gốc; nếu Δl tính bằng mét thì độ dốc chính là k (N/m), còn trục dưới đây vẽ bằng cm nên độ dốc đọc ra là k/100 N/cm.',
 END:'k là "giá" của mỗi mét biến dạng: k càng lớn, mỗi đoạn giãn càng tốn nhiều lực, lò xo càng cứng.',
 Q:[
  {t:'Lò xo A có độ cứng k = 200 N/m, lò xo B có k = 50 N/m. Điều đó cho biết:',
   o:['để giãn cùng một đoạn, lò xo A cần lực lớn gấp 4 lần lò xo B','lò xo A dài hơn lò xo B 4 lần','lò xo A nặng hơn lò xo B 4 lần','với cùng một lực kéo, lò xo A giãn nhiều hơn lò xo B'],c:0,tr:[-1,-1,-1,0],
   h:'k cho biết: muốn làm lò xo giãn (hoặc nén) 1 mét thì cần lực bao nhiêu niutơn.',
   e:'k = 200 N/m nghĩa là muốn giãn 1 m cần 200 N (giãn 1 cm cần 2 N). Lò xo B: giãn 1 m cần 50 N. Cùng độ giãn thì A cần lực gấp 4 lần: A cứng hơn. Cùng một lực thì A giãn ít hơn, không phải nhiều hơn.'},
  {t:'Kéo lò xo bằng lực 6 N thì lò xo giãn 3 cm. Độ cứng của lò xo là:',
   o:['200 N/m','2 N/m','18 N/m','0,5 N/m'],c:0,tr:[-1,0,-1,-1],
   h:'k = F/Δl, nhớ đổi cm sang m.',
   e:'k = 6/0,03 = 200 N/m. Quên đổi cm sang m cho 2 N/m.'},
  {t:'Với cùng lực kéo, lò xo A giãn gấp đôi lò xo B. So sánh độ cứng:',
   o:['k_A bằng một nửa k_B','k_A gấp đôi k_B','k_A bằng k_B','không so sánh được'],c:0,tr:[-1,1,-1,-1],
   h:'k = F/Δl.',
   e:'Cùng F, Δl_A = 2Δl_B nên k_A = k_B/2: lò xo A mềm hơn.',
   r:{t:'Vì sao?',o:['Vì k = F/Δl, cùng F mà giãn nhiều hơn thì k nhỏ hơn','Vì k tỉ lệ với Δl','Vì A dài hơn','Vì F khác nhau'],c:0}},
  {t:'Trên đồ thị F theo Δl của lò xo, độ dốc của đường thẳng đại diện cho:',
   o:['độ cứng k','khối lượng vật','chiều dài lò xo','gia tốc'],c:0,tr:[-1,-1,-1,-1],
   h:'F = k·Δl là dạng y = a·x.',
   e:'Hệ số góc của đường F–Δl là k. Đường dốc hơn là lò xo cứng hơn.',
   r:{t:'Vì sao?',o:['Vì F = kΔl nên k là hệ số góc','Vì F không phụ thuộc Δl','Vì đồ thị là hình tròn','Vì k bằng Δl'],c:0}}],
 retest:function(){return K.rt(function(){
   var k=K.pick([50,100,200,400]),d=K.pick([2,5,10]),f=k*d/100;
   return {t:'Lò xo độ cứng '+k+' N/m bị kéo giãn '+d+' cm (trong giới hạn đàn hồi). Lực đàn hồi có độ lớn bao nhiêu?',
    good:F(f,1)+' N',bad:[F(k*d,0)+' N',F(k/d,1)+' N',F(f*10,1)+' N'],tr:[0,-1,-1],
    h:'F = k·Δl, đổi cm sang m.',e:'F = '+k+'·'+F(d/100,2)+' = '+F(f,1)+' N.'}})},
 lab:{sliders:[
   {k:'k',label:'Độ cứng k (N/m)',min:50,max:500,step:50,val:100,fmt:function(x){return F(x,0)+' N/m'}},
   {k:'F',label:'Lực kéo F (N)',min:0,max:20,step:1,val:4,fmt:function(x){return F(x,0)+' N'}}],
  svg:function(s){
   var d=dl(s),P=K.plot({L:70,T:40,R:610,B:350,x:[0,40],y:[0,20],xl:'Δl (cm)',yl:'F (N)',nx:8,ny:5}),o=K.panel(6,6,628,388)+P.svg;
   var xe=Math.min(40,20*100/s.k);
   o+=K.line(P.X(0),P.Y(0),P.X(xe),P.Y(xe*s.k/100),C.v,4.5)+K.circle(P.X(Math.min(d,40)),P.Y(s.F),7,C.pink,'#4F46E5',2);
   o+=K.line(P.X(Math.min(d,40)),P.Y(s.F),P.X(Math.min(d,40)),P.Y(0),C.mute,1.5,'5 4')+K.line(P.X(0),P.Y(s.F),P.X(Math.min(d,40)),P.Y(s.F),C.mute,1.5,'5 4');
   o+=K.T(P.X(Math.min(d,40))+10,P.Y(s.F)-10,'Δl = '+F(d,1)+' cm',{anchor:'start',fs:13,fill:C.pink,w:1})+K.T(90,66,'k = '+F(s.k,0)+' N/m: giãn 1 m cần '+F(s.k,0)+' N, giãn 1 cm cần '+F(s.k/100,2)+' N',{anchor:'start',fs:13,fill:C.v,w:1});
   return K.svg(o);},
  out:function(s){return K.out([['Δl = F/k',F(dl(s),2)+' cm'],['k: cần bao nhiêu N để giãn 1 m',F(s.k,0)+' N'],['Tương đương, mỗi 1 cm cần',F(s.k/100,2)+' N'],['Nếu k gấp đôi → Δl',F(dl(s)/2,2)+' cm']])}},
 MS:[
  {t:'Đặt k = 200 N/m và F = 10 N. Đọc độ giãn.',h:'Δl = F/k.',
   ok:function(s){return s.k===200&&s.F===10},d:'Mỗi cm cần 200/100 = 2 N nên 10 N giãn 10/2 = 5 cm (hay Δl = 10/200 = 0,05 m).',k:'k = 200 N/m: mỗi mét biến dạng cần 200 N, mỗi cm cần 2 N.'},
  {t:'Với F = 5 N, chọn k để lò xo giãn đúng 2,5 cm.',h:'k = F/Δl = 5/0,025.',
   ok:function(s){return s.F===5&&K.eq(dl(s),2.5)},d:'Giãn 2,5 cm mà cần 5 N nên mỗi cm cần 2 N, tức k = 200 N/m.',k:'k là lực cần cho mỗi mét biến dạng: cùng lực, lò xo cứng hơn giãn ít hơn.'},
  {t:'Chọn k và F sao cho lò xo giãn đúng 10 cm với F = 10 N.',h:'k = 10/0,1.',
   ok:function(s){return s.F===10&&K.eq(dl(s),10)},d:'Giãn 10 cm cần 10 N nên mỗi cm cần 1 N, tức k = 100 N/m.',k:'k = F/Δl: lực ứng với mỗi mét giãn.'}],
 TF:[
  {t:'Về định luật Hooke:',s:[
   {t:'F = k·Δl chỉ đúng trong giới hạn đàn hồi.',v:true,e:'Đúng.'},
   {t:'Đồ thị F theo Δl là đường thẳng qua gốc tọa độ.',v:true,e:'Đúng.'},
   {t:'Lực đàn hồi càng lớn khi lò xo biến dạng càng ít.',v:false,e:'Sai: tỉ lệ thuận với biến dạng.'},
   {t:'Độ cứng k phụ thuộc vào lực kéo.',v:false,e:'Sai: k đặc trưng cho lò xo.'}]},
  {t:'Về độ cứng:',s:[
   {t:'k = 100 N/m nghĩa là muốn lò xo giãn 1 m cần lực 100 N (hay 1 N cho mỗi cm).',v:true,e:'Đúng: k là lực ứng với mỗi mét biến dạng.'},
   {t:'Hai lò xo giống nhau ghép song song có độ cứng tương đương lớn hơn.',v:true,e:'Đúng: k = k₁ + k₂.'},
   {t:'Lò xo có k lớn thì dễ giãn hơn.',v:false,e:'Sai: khó giãn hơn.'},
   {t:'Lực đàn hồi luôn có chiều chống lại sự biến dạng.',v:true,e:'Đúng.'}]}],
 TRAPS:[
  {t:'Quên giới hạn đàn hồi',w:'Áp dụng F = kΔl cho mọi độ giãn.',f:'Chỉ đúng khi chưa vượt giới hạn đàn hồi.'},
  {t:'Quên đổi cm sang m',w:'Dùng Δl = 3 trong công thức với k theo N/m.',f:'Đổi sang mét trước.'},
  {t:'Học k như một chữ trong công thức',w:'Chỉ nhớ k = F/Δl mà không biết k nói lên điều gì.',f:'k là lực cần cho mỗi mét biến dạng: k lớn nghĩa là lò xo "đắt lực", khó giãn. Kéo mạnh hơn không làm k tăng; chỉ F tăng theo Δl.'},
  {t:'Đọc nhầm độ dốc đồ thị',w:'Lấy Δl chia F thay vì F chia Δl.',f:'k = F/Δl là hệ số góc.'}],
 MORE:'<p><b>Ghép lò xo.</b> Song song: k = k₁ + k₂. Nối tiếp: 1/k = 1/k₁ + 1/k₂.</p><p><b>Robert Hooke.</b> Phát biểu định luật vào thế kỉ 17 khi nghiên cứu lò xo đồng hồ.</p>'};
})();
