/* PHẦN MÃ của Bài 4. Chuyển động thẳng: phòng thí nghiệm, câu kiểm tra lại (đổi số), điều kiện chấm 3 nhiệm vụ.
   Không phải nội dung chữ: chữ nằm ở noi-dung/bai-04.js. Sửa file này cần biết lập trình. */
(function(){
var K=window.K,F=K.F,C=K.C;
function dts(s,t){var t1=Math.min(t,5),t2=Math.max(0,t-5);return s.v1*t1+s.v2*t2}
function dd(s,t){var t1=Math.min(t,5),t2=Math.max(0,t-5);return Math.abs(s.v1)*t1+Math.abs(s.v2)*t2}
window.LESSON_TN={id:"VL10-04",
 lab:{anim:true,sliders:[{k:"v1",label:"Vận tốc 5 s đầu v_1 (m/s)",min:0,max:20,step:1,val:10,fmt:function(x){return F(x,0)+' m/s'}},{k:"v2",label:"Vận tốc 5 s sau v_2 (m/s)",min:-20,max:20,step:1,val:-5,fmt:function(x){return F(x,0)+' m/s'}},{k:"t",label:"Thời gian t (s)",min:0,max:10,step:0.5,val:10,fmt:function(x){return F(x,1)+' s'}}],svg:function(s,ta){
   if(ta==null)ta=s.t;var o=K.panel(6,6,628,150)+K.panel(6,164,628,230);
   var xs=[0],i;for(i=0;i<=20;i++)xs.push(dts(s,10*i/20));var lo=Math.min.apply(null,xs),hi=Math.max.apply(null,xs);if(hi-lo<20)hi=lo+20;var pad=(hi-lo)*.08;lo-=pad;hi+=pad;
   var px=function(x){return 50+(x-lo)/(hi-lo)*540};
   o+=K.line(30,90,612,90,C.ground,3)+K.line(px(0),50,px(0),90,'#4F46E5',1,'3 4')+K.T(px(0),44,'O',{fs:12,fill:C.mute});
   var d=dts(s,ta),cx=px(d);
   o+=K.rect(cx-20,66,40,17,C.obj,'#4F46E5',5)+K.circle(cx-11,85,5,C.paper,'#4F46E5',1.5)+K.circle(cx+11,85,5,C.paper,'#4F46E5',1.5);
   var v=ta<5?s.v1:s.v2;o+=K.arrow(cx,36,cx+Math.max(-110,Math.min(110,v*5)),36,C.v)+K.T(cx,24,'v = '+F(v,0)+' m/s',{fill:C.v,w:1});
   o+=K.T(cx,125,'d = '+F(d,1)+' m',{w:1});
   var P=K.plot({L:62,T:186,R:612,B:370,x:[0,10],y:[Math.min(0,lo*0+Math.min.apply(null,xs))-5,Math.max(10,Math.max.apply(null,xs))+5],xl:'t (s)',yl:'d (m)',nx:10});
   o+=P.svg;
   var full=[[0,0],[Math.min(5,10),dts(s,5)],[10,dts(s,10)]];
   o+=K.path(full,P.X,P.Y,C.v,2).replace('stroke-width="2"','stroke-width="2" stroke-dasharray="5 5" opacity=".45"');
   var cur=[[0,0]];if(ta>5)cur.push([5,dts(s,5)]);cur.push([ta,d]);
   o+=K.path(cur,P.X,P.Y,C.v,4.5)+K.circle(P.X(ta),P.Y(d),6.5,C.v,'#4F46E5',2);
   return K.svg(o);},out:function(s){var d=dts(s,s.t),q=dd(s,s.t);return K.out([['Độ dịch chuyển d',F(d,1)+' m'],['Quãng đường s',F(q,1)+' m'],['Tốc độ TB = s/t',s.t>0?F(q/s.t,1)+' m/s':'—'],['Vận tốc TB = d/t',s.t>0?F(d/s.t,1)+' m/s':'—']])}},
 retest:function(){return K.rt(function(){
   var p=K.pick([[10,30],[20,30],[40,60],[30,60],[20,60]]),a=p[0],b=p[1],v=2*a*b/(a+b);
   return {t:'Xe đi nửa quãng đường đầu với '+a+' km/h và nửa quãng đường sau với '+b+' km/h. Tốc độ trung bình trên cả quãng đường là bao nhiêu?',
    good:F(v,1)+' km/h',bad:[F((a+b)/2,1)+' km/h',F(a*b/(a+b),1)+' km/h',F(b,1)+' km/h'],tr:[1,-1,-1],
    h:'Tổng quãng đường chia tổng thời gian, không phải trung bình cộng hai tốc độ.',
    e:'v = 2ab/(a+b) = 2·'+a+'·'+b+'/('+a+'+'+b+') = '+F(v,1)+' km/h.'}})},
 MS_OK:[function(s){return s.v1===10&&s.v2===10&&s.t===10},
  function(s){return s.v1===10&&s.v2===-10&&s.t===10},
  function(s){return s.t===10&&dts(s,10)<0&&dd(s,10)/10>=5}]};
})();
