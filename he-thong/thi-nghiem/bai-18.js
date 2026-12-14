/* PHẦN MÃ của Bài 18. Động lượng và định luật bảo toàn động lượng: phòng thí nghiệm, câu kiểm tra lại (đổi số), điều kiện chấm 3 nhiệm vụ.
   Không phải nội dung chữ: chữ nằm ở noi-dung/bai-18.js. Sửa file này cần biết lập trình. */
(function(){
var K=window.K,F=K.F,C=K.C;
function r(s){var p=s.m*s.v;return {p:p,V:p/s.M}}
window.LESSON_TN={id:"VL10-18",
 lab:{sliders:[{k:"M",label:"Khối lượng súng M (kg)",min:1,max:10,step:1,val:4,fmt:function(x){return F(x,0)+' kg'}},{k:"m",label:"Khối lượng đạn m (kg)",min:0.05,max:0.5,step:0.05,val:0.2,fmt:function(x){return F(x,2)+' kg'}},{k:"v",label:"Vận tốc đạn v (m/s)",min:100,max:800,step:100,val:300,fmt:function(x){return F(x,0)+' m/s'}}],svg:function(s){
   var q=r(s),o=K.panel(6,6,628,388);
   o+=K.line(30,250,610,250,C.ground,3);
   var gw=60+s.M*5;
   o+=K.rect(280-gw/2,210,gw,36,C.obj,'#4F46E5',6)+K.T(280,234,'súng '+s.M+' kg',{fs:12,fill:'#2a1b00'}).replace('stroke-width:3.5px','stroke-width:0px');
   o+=K.circle(280+gw/2+22,228,6+s.m*18,C.a,'#4F46E5',2)+K.arrow(280+gw/2+34,228,280+gw/2+34+Math.min(220,s.v/4),228,C.v,5)+K.T(280+gw/2+60,200,'đạn: v = '+F(s.v,0)+' m/s',{fs:12,fill:C.v,w:1,anchor:'start'});
   o+=K.arrow(280-gw/2,228,280-gw/2-Math.min(200,q.V*8),228,C.pink,5)+K.T(280-gw/2-30,200,'V = '+F(q.V,2)+' m/s',{fs:12,fill:C.pink,w:1,anchor:'end'});
   o+=K.T(36,50,'Trước khi bắn: tổng động lượng = 0',{anchor:'start',fs:14,w:1})+K.T(36,76,'Sau khi bắn: m·v − M·V = 0',{anchor:'start',fs:14,w:1})+K.T(36,110,'p_đạn = '+F(q.p,1)+' kg·m/s',{anchor:'start',fs:14,fill:C.v,w:1})+K.T(36,134,'p_súng = '+F(q.p,1)+' kg·m/s (ngược chiều)',{anchor:'start',fs:14,fill:C.pink,w:1});
   return K.svg(o);},out:function(s){var q=r(s);return K.out([['p_đạn = m·v',F(q.p,1)+' kg·m/s'],['Vận tốc giật V = m·v/M',F(q.V,2)+' m/s'],['p_súng = M·V',F(s.M*q.V,1)+' kg·m/s'],['Tổng động lượng sau bắn',F(q.p-s.M*q.V,1)]])}},
 retest:function(){return K.rt(function(){
   var p=K.pick([[4,20,500,2.5],[5,50,400,4],[2,10,400,2],[10,50,600,3]]),M=p[0],mg=p[1],v=p[2],V=p[3];
   return {t:'Súng khối lượng '+M+' kg bắn viên đạn '+mg+' g với vận tốc '+v+' m/s (ban đầu đứng yên). Vận tốc giật lùi của súng có độ lớn bao nhiêu?',
    good:F(V,1)+' m/s',bad:[F(V*1000,0)+' m/s',F(mg*v/1000*M,1)+' m/s',F(v/M,1)+' m/s'],tr:[3,-1,-1],
    h:'Đổi gam sang kg. Tổng động lượng bằng 0: M·V = m·v.',e:'V = ('+mg+'/1000)·'+v+'/'+M+' = '+F(V,1)+' m/s.'}})},
 MS_OK:[function(s){return K.eq(r(s).V,10)},
  function(s){return K.eq(r(s).V,5)},
  function(s){return K.eq(s.m*s.v,100)}]};
})();
