(function(){
var K=window.K,F=K.F,C=K.C;
function dts(s,t){var t1=Math.min(t,5),t2=Math.max(0,t-5);return s.v1*t1+s.v2*t2}
function dd(s,t){var t1=Math.min(t,5),t2=Math.max(0,t-5);return Math.abs(s.v1)*t1+Math.abs(s.v2)*t2}
window.LESSON={id:'VL10-04',total:10,MINTH:9,chapter:'Chương 2 · Động học',
 title:'Bài 4. Chuyển động thẳng',
 intro:'Độ dịch chuyển, quãng đường, tốc độ trung bình và vận tốc trung bình nghe giống nhau nhưng khác nhau. Em sẽ cho xe đi tiến rồi lùi để thấy. Chọn một chiều dương cố định. Hai giai đoạn có thời gian bằng nhau (mỗi giai đoạn t/2).',
 END:'Quãng đường chỉ tăng, còn độ dịch chuyển có thể giảm về 0. Hai đại lượng ấy kể hai câu chuyện khác nhau.',
 Q:[
  {t:'Một người đi từ nhà đến chợ cách 300 m rồi đi thẳng về nhà. Độ dịch chuyển d và quãng đường s của cả chuyến đi là:',
   o:['d = 0, s = 600 m','d = 600 m, s = 600 m','d = 300 m, s = 300 m','d = 0, s = 0'],c:0,tr:[-1,0,-1,0],
   h:'Độ dịch chuyển chỉ quan tâm vị trí đầu và vị trí cuối. Quãng đường cộng mọi đoạn đã đi.',
   e:'Người về đúng chỗ xuất phát nên d = 0. Quãng đường là 300 + 300 = 600 m.'},
  {t:'Xe đi nửa quãng đường đầu với tốc độ 10 m/s và nửa quãng đường sau với 30 m/s. Tốc độ trung bình trên cả quãng đường là:',
   o:['20 m/s','15 m/s','40 m/s','12 m/s'],c:1,tr:[1,-1,-1,-1],
   h:'Không lấy trung bình cộng. Tốc độ trung bình = tổng quãng đường / tổng thời gian.',
   e:'Gọi nửa quãng đường là s: t₁ = s/10, t₂ = s/30, tổng 2s/(s/10 + s/30) = 15 m/s. Xe ở lâu hơn trong đoạn chậm nên tốc độ trung bình nhỏ hơn 20.'},
  {t:'Trên đồ thị độ dịch chuyển – thời gian, đoạn thẳng nằm ngang (song song trục thời gian) cho biết vật:',
   o:['đứng yên','chuyển động thẳng đều','chuyển động nhanh dần','đang quay về'],c:0,tr:[-1,3,3,-1],
   h:'Đoạn nằm ngang nghĩa là d không đổi theo thời gian.',
   e:'d không đổi nghĩa là vật không đổi vị trí: đứng yên. Độ dốc của đồ thị d–t mới cho vận tốc.',
   r:{t:'Vì sao?',o:['Vì độ dốc của đồ thị d–t là vận tốc, nằm ngang thì vận tốc bằng 0','Vì đồ thị nằm ngang nên d tăng đều','Vì d càng lớn thì vận tốc càng lớn','Vì đồ thị chỉ cho biết thời gian'],c:0}},
  {t:'Xe đi thẳng 100 m trong 10 s rồi quay đầu đi ngược lại 100 m trong 10 s. Vận tốc trung bình trong cả 20 s là:',
   o:['0 m/s','10 m/s','5 m/s','20 m/s'],c:0,tr:[-1,2,-1,-1],
   h:'Vận tốc trung bình = độ dịch chuyển / thời gian.',
   e:'Độ dịch chuyển cả chuyến là 0 nên vận tốc trung bình bằng 0, dù tốc độ trung bình là 200/20 = 10 m/s.',
   r:{t:'Vì sao?',o:['Vì độ dịch chuyển bằng 0 nên d/t = 0','Vì xe dừng lại','Vì tốc độ luôn bằng vận tốc','Vì thời gian đi bằng thời gian về nên triệt tiêu thời gian'],c:0}}],
 retest:function(){return K.rt(function(){
   var p=K.pick([[10,30],[20,30],[40,60],[30,60],[20,60]]),a=p[0],b=p[1],v=2*a*b/(a+b);
   return {t:'Xe đi nửa quãng đường đầu với '+a+' km/h và nửa quãng đường sau với '+b+' km/h. Tốc độ trung bình trên cả quãng đường là bao nhiêu?',
    good:F(v,1)+' km/h',bad:[F((a+b)/2,1)+' km/h',F(a*b/(a+b),1)+' km/h',F(b,1)+' km/h'],tr:[1,-1,-1],
    h:'Tổng quãng đường chia tổng thời gian, không phải trung bình cộng hai tốc độ.',
    e:'v = 2ab/(a+b) = 2·'+a+'·'+b+'/('+a+'+'+b+') = '+F(v,1)+' km/h.'}})},
 lab:{anim:true,sliders:[
   {k:'v1',label:'Vận tốc 5 s đầu v_1 (m/s)',min:0,max:20,step:1,val:10,fmt:function(x){return F(x,0)+' m/s'}},
   {k:'v2',label:'Vận tốc 5 s sau v_2 (m/s)',min:-20,max:20,step:1,val:-5,fmt:function(x){return F(x,0)+' m/s'}},
   {k:'t',label:'Thời gian t (s)',min:0,max:10,step:.5,val:10,fmt:function(x){return F(x,1)+' s'}}],
  svg:function(s,ta){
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
   return K.svg(o);},
  out:function(s){var d=dts(s,s.t),q=dd(s,s.t);return K.out([['Độ dịch chuyển d',F(d,1)+' m'],['Quãng đường s',F(q,1)+' m'],['Tốc độ TB = s/t',s.t>0?F(q/s.t,1)+' m/s':'—'],['Vận tốc TB = d/t',s.t>0?F(d/s.t,1)+' m/s':'—']])}},
 MS:[
  {t:'Cho xe chạy thẳng đều 10 m/s suốt 10 s (cả hai giai đoạn cùng v = 10).',h:'Đặt v_1 = 10, v_2 = 10, t = 10 s.',
   ok:function(s){return s.v1===10&&s.v2===10&&s.t===10},d:'d = s = 100 m. Khi xe không đổi chiều, độ dịch chuyển bằng quãng đường.',k:'Chuyển động thẳng theo một chiều: d = s, vận tốc trung bình bằng tốc độ trung bình.'},
  {t:'Cho xe quay về đúng chỗ xuất phát sau 10 s: giai đoạn đầu đi 10 m/s.',h:'Giai đoạn sau phải có vận tốc ngược dấu và cùng độ lớn. Đặt t = 10 s.',
   ok:function(s){return s.v1===10&&s.v2===-10&&s.t===10},d:'d = 50 − 50 = 0, s = 100 m: vận tốc trung bình bằng 0 trong khi tốc độ trung bình là 10 m/s.',k:'Vận tốc trung bình = d/t, tốc độ trung bình = s/t. Khi đổi chiều, hai giá trị này khác nhau.'},
  {t:'Cuối 10 s xe nằm phía sau điểm xuất phát (d < 0) mà tốc độ trung bình vẫn ít nhất 5 m/s. Đặt t = 10 s.',h:'Giai đoạn sau phải lùi nhiều hơn giai đoạn đầu tiến. Tốc độ trung bình = s/10.',
   ok:function(s){return s.t===10&&dts(s,10)<0&&dd(s,10)/10>=5},d:'Ví dụ v_1 = 4, v_2 = −12: d = 20 − 60 = −40 m, s = 80 m, tốc độ trung bình 8 m/s.',k:'Độ dịch chuyển có dấu (âm nghĩa là ở phía âm so với gốc), quãng đường luôn dương.'}],
 TF:[
  {t:'Về độ dịch chuyển và quãng đường:',s:[
   {t:'Độ dịch chuyển có thể bằng 0 dù vật đã đi một quãng đường dài.',v:true,e:'Đúng: đi rồi quay về đúng chỗ cũ.'},
   {t:'Quãng đường luôn lớn hơn hoặc bằng độ lớn của độ dịch chuyển.',v:true,e:'Đúng: đường thẳng giữa hai điểm là ngắn nhất.'},
   {t:'Độ dịch chuyển là đại lượng luôn không âm.',v:false,e:'Sai: độ dịch chuyển có hướng nên có thể âm.'},
   {t:'Tốc độ trung bình bằng trung bình cộng của hai tốc độ trên hai nửa quãng đường.',v:false,e:'Sai: phải lấy tổng quãng đường chia tổng thời gian.'}]},
  {t:'Về đồ thị độ dịch chuyển – thời gian (d–t) của chuyển động thẳng:',s:[
   {t:'Độ dốc của đồ thị d–t cho biết vận tốc.',v:true,e:'Đúng: v = Δd/Δt.'},
   {t:'Đoạn nằm ngang cho biết vật đang chuyển động đều.',v:false,e:'Sai: đoạn nằm ngang là đứng yên.'},
   {t:'Đoạn đi xuống cho biết vận tốc âm.',v:true,e:'Đúng: d giảm theo thời gian.'},
   {t:'Vận tốc trung bình bằng 0 thì vật đứng yên suốt thời gian đó.',v:false,e:'Sai: vật có thể đi rồi quay về.'}]}],
 TRAPS:[
  {t:'Nhầm độ dịch chuyển với quãng đường',w:'Đi 300 m rồi về nhà nhưng ghi độ dịch chuyển 600 m.',f:'Độ dịch chuyển chỉ nhìn vị trí đầu và cuối, quãng đường cộng mọi đoạn đã đi.'},
  {t:'Lấy trung bình cộng hai tốc độ',w:'Nửa đường đầu 10 m/s, nửa sau 30 m/s thì cho tốc độ trung bình là 20 m/s.',f:'Tổng quãng đường chia tổng thời gian. Xe ở lâu hơn trong đoạn chậm nên kết quả nhỏ hơn 20.'},
  {t:'Vận tốc trung bình bằng 0 nghĩa là đứng yên',w:'Thấy v tb = 0 liền cho rằng xe không chạy.',f:'v tb = d/t. Xe có thể đã đi rồi quay về đúng chỗ cũ.'},
  {t:'Đọc đồ thị d–t như hình ảnh đường đi',w:'Thấy đồ thị đi lên rồi xuống nghĩ xe leo dốc rồi xuống dốc.',f:'Trục tung là vị trí d, không phải độ cao. Độ dốc mới là vận tốc.'}],
 MORE:'<p><b>Tốc độ tức thời.</b> Tốc độ trung bình trong khoảng thời gian rất nhỏ là tốc độ tức thời, giá trị mà đồng hồ tốc độ trên xe hiển thị.</p><p><b>Vận tốc có hướng.</b> Trong chuyển động thẳng, hướng được biểu diễn bằng dấu cộng hoặc trừ sau khi chọn chiều dương.</p>'};
})();
