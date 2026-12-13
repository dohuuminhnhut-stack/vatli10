(function(){
var K=window.K,F=K.F,C=K.C;
function g(s){return 2*s.h/(s.t*s.t)}
window.LESSON={id:'VL10-08',total:10,MINTH:9,chapter:'Chương 2 · Động học',
 title:'Bài 8. Thực hành đo gia tốc rơi tự do',
 intro:'Thả vật từ độ cao h, đo thời gian rơi t rồi tính g. Em sẽ thấy một sai lệch nhỏ của đồng hồ làm g lệch khá nhiều.',
 END:'Vì g tính qua t², một sai lệch nhỏ của thời gian bị khuếch đại thành sai lệch lớn của g.',
 Q:[
  {t:'Thả vật rơi tự do từ độ cao 1,25 m, đo được thời gian rơi 0,5 s. Gia tốc rơi tự do đo được là:',
   o:['10 m/s²','5 m/s²','2,5 m/s²','20 m/s²'],c:0,tr:[-1,0,0,-1],
   h:'Vật bắt đầu rơi từ nghỉ: h = ½gt². Giải ra g.',
   e:'g = 2h/t² = 2·1,25/0,25 = 10 m/s². Quên hệ số 2 cho 5 m/s², và dùng t thay cho t² cho kết quả sai bậc.'},
  {t:'Với vật rơi từ nghỉ, đồ thị h theo t² là đường thẳng đi qua gốc tọa độ. Hệ số góc của đường này bằng:',
   o:['g/2','g','2g','g²'],c:0,tr:[-1,0,-1,-1],
   h:'h = ½gt² có dạng y = k·x với x = t².',
   e:'h = (g/2)·t², nên hệ số góc là g/2. Đo hệ số góc rồi nhân đôi cho g.'},
  {t:'Em bấm đồng hồ chậm nên thời gian rơi đo được lớn hơn giá trị thật. Gia tốc g tính ra sẽ:',
   o:['nhỏ hơn giá trị thật','lớn hơn giá trị thật','đúng bằng giá trị thật','không thể biết'],c:0,tr:[-1,1,1,1],
   h:'g = 2h/t². Khi t lớn lên thì g thay đổi thế nào?',
   e:'g tỉ lệ nghịch với t². t lớn hơn thì g nhỏ hơn. Đây là sai số hệ thống vì lệch về một phía.',
   r:{t:'Vì sao?',o:['Vì g = 2h/t² nên t lớn hơn cho g nhỏ hơn','Vì vật nặng hơn khi bấm chậm','Vì độ cao h giảm đi','Vì g luôn bằng 9,8'],c:0}},
  {t:'Để giảm sai số ngẫu nhiên khi đo g, em nên:',
   o:['thả nhiều lần rồi lấy giá trị trung bình','dùng tờ giấy nhẹ cho dễ thấy','đo một lần nhưng bấm thật nhanh','chọn độ cao thật nhỏ'],c:0,tr:[-1,3,-1,-1],
   h:'Sai số ngẫu nhiên giảm khi đo lặp lại. Và vật phải rơi gần như tự do.',
   e:'Đo nhiều lần và lấy trung bình giảm sai số ngẫu nhiên. Tờ giấy chịu lực cản không khí lớn nên không rơi tự do.'}],
 retest:function(){return K.rt(function(){
   var p=K.pick([[.8,.4],[1.8,.6],[3.2,.8],[.2,.2]]),h=p[0],t=p[1],gg=2*h/(t*t);
   return {t:'Thả vật từ độ cao '+F(h,1)+' m, thời gian rơi đo được '+F(t,1)+' s. Gia tốc rơi tự do tính được là bao nhiêu?',
    good:F(gg,1)+' m/s²',bad:[F(h/(t*t),1)+' m/s²',F(2*h/t,1)+' m/s²',F(h/t,1)+' m/s²'],tr:[0,-1,-1],
    h:'h = ½gt² nên g = 2h/t².',e:'g = 2·'+F(h,1)+'/'+F(t,1)+'² = '+F(gg,1)+' m/s².'}})},
 lab:{sliders:[
   {k:'h',label:'Độ cao thả h (m)',min:.2,max:2,step:.1,val:1.5,fmt:function(x){return F(x,1)+' m'}},
   {k:'t',label:'Thời gian rơi đo được t (s)',min:.2,max:.7,step:.01,val:.4,fmt:function(x){return F(x,2)+' s'}}],
  svg:function(s){
   var o=K.panel(6,6,628,388);
   o+=K.rect(60,40,10,320,C.line,null,3);for(var i=0;i<=4;i++){var y=360-i*0.5*150;o+=K.line(60,y,80,y,C.mute,1.5)+K.T(92,y+4,F(i*0.5,1)+' m',{fs:11,anchor:'start',fill:C.mute})}
   var by=360-s.h*150;o+=K.circle(52,by,9,C.pink,'#4F46E5',2)+K.line(60,by,60,360,C.pink,1.5,'3 4');
   var P=K.plot({L:230,T:50,R:610,B:340,x:[0,.5],y:[0,2.1],xl:'t² (s²)',yl:'h (m)',nx:5,ny:7});o+=P.svg;
   o+=K.line(P.X(0),P.Y(0),P.X(2.1/4.9),P.Y(2.1),C.ok,2.5,'6 5')+K.T(P.X(2.1/4.9)-4,P.Y(2.1)+14,'g = 9,8',{anchor:'end',fs:12,fill:C.ok});
   var t2=s.t*s.t;o+=K.circle(P.X(Math.min(t2,.5)),P.Y(s.h),7,C.v,'#4F46E5',2)+K.line(P.X(0),P.Y(0),P.X(Math.min(t2,.5)),P.Y(s.h),C.v,2);
   return K.svg(o);},
  out:function(s){var gg=g(s);return K.out([['g đo = 2h/t²',F(gg,2)+' m/s²'],['Giá trị chuẩn',F(9.8,1)+' m/s²'],['Sai lệch',F((gg-9.8)/9.8*100,1)+' %'],['Hệ số góc h/t²',F(gg/2,2)+' m/s²']])}},
 MS:[
  {t:'Chọn h và t sao cho g đo được nằm trong khoảng 9,8 ± 0,3 m/s².',h:'g = 2h/t². Thử h = 1,2 m rồi tìm t.',
   ok:function(s){return Math.abs(g(s)-9.8)<0.3},d:'Ví dụ h = 1,2 m, t = 0,50 s cho g = 9,6 m/s².',k:'g = 2h/t²: đo h và t rồi tính.'},
  {t:'Thả từ h = 1,0 m. Bấm dừng đồng hồ muộn so với lúc vật chạm đất làm t đo lớn hơn thực. Đặt t đo sao cho g đo thấp hơn 9,8 ít nhất 15% (g đo ≤ 8,33).',h:'Với h = 1,0 m, g = 2/t². Tìm t để g ≤ 8,33.',
   ok:function(s){return K.eq(s.h,1)&&g(s)<=9.8*0.85+1e-9},d:'t ≥ 0,49 s cho g ≤ 8,33 m/s²: t thật là 0,45 s, chỉ chậm 0,04 s đã lệch 15%.',k:'Sai lệch nhỏ của t bị khuếch đại vì g tỉ lệ nghịch với t².'},
  {t:'Thả từ h = 2,0 m. Chọn t cho g đo được nằm trong 9,8 ± 0,5 m/s².',h:'t = √(2h/g) = √(4/9,8).',
   ok:function(s){return K.eq(s.h,2)&&Math.abs(g(s)-9.8)<0.5},d:'t = 0,64 s cho g = 9,77 m/s².',k:'Độ cao lớn hơn cho thời gian dài hơn, sai số tương đối do thời gian nhỏ hơn.'}],
 TF:[
  {t:'Về rơi tự do:',s:[
   {t:'Rơi tự do là chuyển động chỉ chịu tác dụng của trọng lực.',v:true,e:'Đúng.'},
   {t:'Tại cùng một nơi, mọi vật rơi tự do có cùng gia tốc.',v:true,e:'Đúng.'},
   {t:'Trong chân không, vật nặng rơi nhanh hơn vật nhẹ.',v:false,e:'Sai: cùng gia tốc, rơi cùng nhanh.'},
   {t:'Gia tốc rơi tự do có giá trị y hệt nhau tại mọi nơi trên Trái Đất.',v:false,e:'Sai: thay đổi nhẹ theo vĩ độ và độ cao.'}]},
  {t:'Về thí nghiệm đo g:',s:[
   {t:'Vật bắt đầu từ nghỉ thì h = ½gt².',v:true,e:'Đúng.'},
   {t:'Tăng độ cao h lên 4 lần thì thời gian rơi tăng 4 lần.',v:false,e:'Sai: t tỉ lệ với √h nên tăng 2 lần.'},
   {t:'Đồ thị h theo t² là đường thẳng đi qua gốc.',v:true,e:'Đúng.'},
   {t:'Bấm đồng hồ chậm làm g đo được lớn hơn giá trị thật.',v:false,e:'Sai: t lớn hơn làm g nhỏ hơn.'}]}],
 TRAPS:[
  {t:'Quên hệ số 2',w:'Lấy g = h/t² thay vì g = 2h/t².',f:'Từ h = ½gt² suy ra g = 2h/t²: nhớ nhân 2.'},
  {t:'Bấm đồng hồ trễ hoặc sớm',w:'Phản xạ của người làm t lệch cùng một phía mỗi lần đo.',f:'Đây là sai số hệ thống, đo nhiều lần không sửa được. Dùng cổng quang hoặc cảm biến.'},
  {t:'Dùng t thay cho t²',w:'Vẽ h theo t và mong đường thẳng.',f:'h tỉ lệ với t². Vẽ h theo t² mới ra đường thẳng.'},
  {t:'Dùng vật nhẹ, rộng cho dễ nhìn',w:'Thả tờ giấy hay quả bóng bay rồi vẫn tính g = 2h/t².',f:'Lực cản không khí làm vật không còn rơi tự do. Chọn vật nặng, nhỏ gọn.'}],
 MORE:'<p><b>Vì sao 9,8?</b> Gia tốc rơi tự do ở Hà Nội và TP. Hồ Chí Minh hơi khác nhau, cỡ 9,78 đến 9,79 m/s². Ở cực lớn hơn xích đạo một chút.</p><p><b>Phép đo lặp.</b> Muốn đo chính xác, lấy nhiều cặp (h, t), vẽ đồ thị h theo t², lấy hệ số góc nhân 2.</p>'};
})();
