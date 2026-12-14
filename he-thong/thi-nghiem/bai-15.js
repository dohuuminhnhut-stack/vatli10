/* PHẦN MÃ của Bài 15. Năng lượng và công: phòng thí nghiệm, câu kiểm tra lại (đổi số), điều kiện chấm 3 nhiệm vụ.
   Không phải nội dung chữ: chữ nằm ở noi-dung/bai-15.js. Sửa file này cần biết lập trình. */
(function(){
var K=window.K,F=K.F,C=K.C;
function A(s){return s.F*s.s*Math.cos(s.al*Math.PI/180)}
window.LESSON_TN={id:"VL10-15",
 lab:{sliders:[{k:"F",label:"Lực F (N)",min:0,max:20,step:1,val:10,fmt:function(x){return F(x,0)+' N'}},{k:"s",label:"Độ dời s (m)",min:0,max:10,step:0.5,val:4,fmt:function(x){return F(x,1)+' m'}},{k:"al",label:"Góc giữa lực và độ dời α",min:0,max:180,step:10,val:60,fmt:function(x){return F(x,0)+'°'}}],svg:function(s){
   var o=K.panel(6,6,628,388),gy=260,x0=110,x1=x0+s.s*40,a=s.al*Math.PI/180;
   o+=K.line(30,gy,610,gy,C.ground,4)+K.rect(x0-30,gy-50,60,50,'rgba(214,207,255,.25)',C.mute,6).replace('<rect','<rect stroke-dasharray="4 4"');
   o+=K.rect(x1-30,gy-50,60,50,C.obj,'#4F46E5',6)+K.arrow(x0,gy+34,x1,gy+34,C.ok,4)+K.T((x0+x1)/2,gy+56,'s = '+F(s.s,1)+' m',{fill:C.ok,w:1});
   var L=s.F*6,cx=x1,cy=gy-25;
   o+=K.arrow(cx,cy,cx+L*Math.cos(a),cy-L*Math.sin(a),C.pink,5)+K.T(cx+L*Math.cos(a)+(Math.cos(a)>=0?8:-8),cy-L*Math.sin(a)-8,'F = '+F(s.F,0)+' N',{fill:C.pink,w:1,anchor:Math.cos(a)>=0?'start':'end',fs:13});
   o+=K.arrow(cx,cy,cx+Math.max(0,60),cy,'rgba(255,255,255,.4)',2)+K.T(cx+66,cy+4,'hướng dịch chuyển',{fs:11,fill:C.mute,anchor:'start'});
   o+=K.T(36,44,'A = F·s·cosα = '+F(A(s),1)+' J',{anchor:'start',fs:20,w:1,fill:A(s)>0.0001?C.ok:(A(s)<-0.0001?C.bad:C.acc)});
   o+=K.T(36,70,A(s)>0.0001?'Công dương (công phát động)':(A(s)<-0.0001?'Công âm (công cản)':'Công bằng 0'),{anchor:'start',fs:14,fill:C.mute});
   return K.svg(o);},out:function(s){return K.out([['cosα',F(Math.cos(s.al*Math.PI/180),2)],['F·cosα (thành phần dọc dịch chuyển)',F(s.F*Math.cos(s.al*Math.PI/180),2)+' N'],['Công A',F(A(s),1)+' J'],['Loại công',A(s)>0.0001?'dương':(A(s)<-0.0001?'âm':'bằng 0')]])}},
 retest:function(){return K.rt(function(){
   var p=K.pick([[20,4,60],[8,5,60],[10,6,120]]),f=p[0],d=p[1],al=p[2],a=f*d*Math.cos(al*Math.PI/180);
   return {t:'Lực '+f+' N hợp với phương dịch chuyển góc '+al+'°, vật dịch chuyển '+d+' m. Công của lực là bao nhiêu?',
    good:F(a,1)+' J',bad:[F(f*d,1)+' J',F(f*d*Math.sin(al*Math.PI/180),1)+' J',F(a/2,1)+' J'],tr:[0,2,-1],
    h:'A = F·s·cosα, chú ý dấu của cosα.',e:'A = '+f+'·'+d+'·cos'+al+'° = '+F(a,1)+' J.'}})},
 MS_OK:[function(s){return s.F===10&&s.s===5&&s.al===0},
  function(s){return s.F>0&&s.s>0&&s.al===90},
  function(s){return A(s)<=-20+1e-9}]};
})();
