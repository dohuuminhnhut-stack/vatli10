/* PHẦN MÃ của Bài 1. Khái quát về môn Vật lí: phòng thí nghiệm, câu kiểm tra lại (đổi số), điều kiện chấm 3 nhiệm vụ.
   Không phải nội dung chữ: chữ nằm ở noi-dung/bai-01.js. Sửa file này cần biết lập trình. */
(function(){
var K=window.K,F=K.F,C=K.C;
function Tp(L){return 2*Math.PI*Math.sqrt(L/9.8)}
window.LESSON_TN={id:"VL10-01",
 lab:{sliders:[{k:"L",label:"Chiều dài dây L (m)",min:0.25,max:4,step:0.25,val:2,fmt:function(x){return F(x,2)+' m'}},{k:"m",label:"Khối lượng quả nặng m (kg)",min:0.1,max:2,step:0.1,val:1,fmt:function(x){return F(x,1)+' kg'}}],svg:function(s){
   var L=s.L,m=s.m,len=L*70,px=190,py=34,ang=20*Math.PI/180,bx=px+len*Math.sin(ang),by=py+len*Math.cos(ang),r=8+8*Math.sqrt(m);
   var o=K.panel(6,6,628,388)+K.line(150,py,230,py,C.mute,5)+K.line(px,py,px,py+len+20,C.mute,1.2,'4 5');
   o+=K.line(px,py,bx,by,C.obj,2.5)+K.circle(bx,by,r,C.obj2,'#4F46E5',2)+K.circle(px,py,4,'#4F46E5');
   o+='<path d="M'+px+' '+(py+60)+' A60 60 0 0 0 '+(px+60*Math.sin(ang))+' '+(py+60*Math.cos(ang))+'" fill="none" stroke="'+C.acc+'" stroke-width="2"/>'+K.T(px+34,py+82,'20°',{fs:12,fill:C.acc});
   o+=K.T(px-14,py+len/2,'L = '+F(L,2)+' m',{anchor:'end',fs:13});
   var t=Tp(L);
   o+=K.T(420,70,'Chu kì T',{fs:14,w:1,anchor:'start'})+K.rect(420,80,Math.min(200,t/4.2*200),22,C.v,null,6)+K.T(425,118,'T = '+F(t,2)+' s',{anchor:'start',fill:C.v,w:1});
   o+=K.T(420,190,'Khối lượng m',{fs:14,w:1,anchor:'start'})+K.rect(420,200,m/2*200,22,C.pink,null,6)+K.T(425,238,'m = '+F(m,1)+' kg',{anchor:'start',fill:C.pink,w:1});
   o+=K.T(420,300,'T chỉ đổi khi L đổi,',{fs:12,anchor:'start',fill:C.mute})+K.T(420,318,'không đổi khi chỉ đổi m.',{fs:12,anchor:'start',fill:C.mute})+K.T(420,350,'(biên độ nhỏ 20°, g = 9,8 m/s²)',{fs:11,anchor:'start',fill:C.mute});
   return K.svg(o);},out:function(s){var t=Tp(s.L);var n=function(i){return t*(1+0.012*Math.sin(s.L*7+s.m*3+i*2.1))};
   return K.out([['T = 2π√(L/g)',F(t,2)+' s'],['Đo lần 1, 2, 3',F(n(1),2)+'; '+F(n(2),2)+'; '+F(n(3),2)+' s'],['T/√L',F(t/Math.sqrt(s.L),2)+' s/√m'],['Khối lượng m',F(s.m,1)+' kg']])}},
 retest:function(){return K.rt(function(){
   var b=K.pick([[1,2],[0.25,1]]),k=K.pick([2,3]),L0=b[0],T0=b[1],L=L0*k*k;
   return {t:'Con lắc đơn dài '+F(L0,2)+' m có chu kì '+F(T0,1)+' s. Với con lắc đơn dài '+F(L,2)+' m ở cùng nơi, chu kì xấp xỉ bao nhiêu?',
    good:F(k*T0,1)+' s',bad:[F(k*k*T0,1)+' s',F(T0/k,1)+' s',F(T0+k,1)+' s'],tr:[2,-1,-1],
    h:'Chiều dài tăng '+(k*k)+' lần. Chu kì tỉ lệ với căn bậc hai của chiều dài.',
    e:'L tăng '+(k*k)+' lần nên T tăng √'+(k*k)+' = '+k+' lần: '+F(T0,1)+' × '+k+' = '+F(k*T0,1)+' s.'}})},
 MS_OK:[function(s){return K.eq(s.L,1)},
  function(s){return K.eq(s.L,1)&&K.eq(s.m,2)},
  function(s){return K.eq(s.L,4)}]};
})();
