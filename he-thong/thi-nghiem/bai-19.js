/* PHẦN MÃ của Bài 19. Các loại va chạm: phòng thí nghiệm, câu kiểm tra lại (đổi số), điều kiện chấm 3 nhiệm vụ.
   Không phải nội dung chữ: chữ nằm ở noi-dung/bai-19.js. Sửa file này cần biết lập trình. */
(function(){
var K=window.K,F=K.F,C=K.C;
function r(s){var P=s.m1*s.v1+s.m2*s.v2,M=s.m1+s.m2,a,b;
 if(s.ty===0){a=b=P/M}else{a=((s.m1-s.m2)*s.v1+2*s.m2*s.v2)/M;b=((s.m2-s.m1)*s.v2+2*s.m1*s.v1)/M}
 var e0=.5*s.m1*s.v1*s.v1+.5*s.m2*s.v2*s.v2,e1=.5*s.m1*a*a+.5*s.m2*b*b;return {P:P,a:a,b:b,e0:e0,e1:e1}}
window.LESSON_TN={id:"VL10-19",
 lab:{sliders:[{k:"ty",label:"Loại va chạm (0: mềm, 1: đàn hồi)",min:0,max:1,step:1,val:1,fmt:function(x){return x===0?'mềm':'đàn hồi'}},{k:"m1",label:"Khối lượng vật 1 m_1 (kg)",min:1,max:10,step:1,val:3,fmt:function(x){return F(x,0)+' kg'}},{k:"v1",label:"Vận tốc vật 1 v_1 (m/s)",min:1,max:10,step:1,val:4,fmt:function(x){return F(x,0)+' m/s'}},{k:"m2",label:"Khối lượng vật 2 m_2 (kg)",min:1,max:10,step:1,val:2,fmt:function(x){return F(x,0)+' kg'}},{k:"v2",label:"Vận tốc vật 2 v_2 (m/s)",min:-5,max:5,step:1,val:0,fmt:function(x){return F(x,0)+' m/s'}}],svg:function(s){
   var q=r(s),o=K.panel(6,6,628,190)+K.panel(6,204,628,190);
   function row(y,a,b,lab){var w1=26+s.m1*3,w2=26+s.m2*3;
    var o2=K.line(30,y+135,610,y+135,C.ground,3)+K.T(40,y+22,lab,{anchor:'start',fs:13,w:1});
    o2+=K.rect(150-w1/2,y+135-w1,w1,w1,C.v,'#4F46E5',5)+K.rect(470-w2/2,y+135-w2,w2,w2,C.a,'#4F46E5',5)+K.T(150,y+135-w1/2+4,s.m1+' kg',{fs:10,fill:'#fff'}).replace('stroke-width:3.5px','stroke-width:0px')+K.T(470,y+135-w2/2+4,s.m2+' kg',{fs:10,fill:'#2a1b00'}).replace('stroke-width:3.5px','stroke-width:0px');
    o2+=K.arrow(150,y+52,150+a*12,y+52,C.v,4)+K.T(150+a*6,y+44,F(a,2)+' m/s',{fs:11,fill:C.v,w:1})+K.arrow(470,y+52,470+b*12,y+52,C.a,4)+K.T(470+b*6,y+44,F(b,2)+' m/s',{fs:11,fill:C.a,w:1});
    return o2}
   o+=(s.v1<=s.v2?K.T(320,196,'v₁ ≤ v₂: hai vật không tiến lại gần nhau, không xảy ra va chạm',{fs:12,fill:C.bad,w:1}):'')+row(14,s.v1,s.v2,'TRƯỚC va chạm')+row(212,q.a,q.b,'SAU va chạm ('+(s.ty===0?'mềm':'đàn hồi')+')');
   return K.svg(o);},out:function(s){var q=r(s);return K.out([['Tổng động lượng (trước = sau)',F(q.P,1)+' kg·m/s'],['Động năng trước',F(q.e0,1)+' J'],['Động năng sau',F(q.e1,1)+' J'],['Động năng mất đi',F(q.e0-q.e1,1)+' J']])}},
 retest:function(){return K.rt(function(){
   var p=K.pick([[2,6,1],[3,8,1],[1,6,2],[4,6,2]]),m1=p[0],v=p[1],m2=p[2],V=m1*v/(m1+m2);
   return {t:'Xe '+m1+' kg chạy '+v+' m/s đến va chạm mềm vào xe '+m2+' kg đang đứng yên. Vận tốc hai xe sau va chạm là bao nhiêu?',
    good:F(V,2)+' m/s',bad:[F(v,2)+' m/s',F(v/2,2)+' m/s',F((m1+m2)*v/m1,2)+' m/s'],tr:[-1,-1,-1],
    h:'m₁v₁ = (m₁ + m₂)V.',e:'V = '+m1+'·'+v+'/('+m1+' + '+m2+') = '+F(V,2)+' m/s.'}})},
 MS_OK:[function(s){return s.ty===0&&s.m1===2&&s.v1===6&&s.m2===1&&s.v2===0},
  function(s){return s.ty===1&&s.m1===s.m2&&s.v2===0&&s.v1>0},
  function(s){return s.ty===0&&s.v1>0&&K.eq(s.m1*s.v1+s.m2*s.v2,0)}]};
})();
