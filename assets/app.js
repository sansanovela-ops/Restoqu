(()=>{var nf=Object.create;var ah=Object.defineProperty;var sf=Object.getOwnPropertyDescriptor;var rf=Object.getOwnPropertyNames;var af=Object.getPrototypeOf,of=Object.prototype.hasOwnProperty;var lf=(i,t)=>()=>(t||i((t={exports:{}}).exports,t),t.exports);var cf=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of rf(t))!of.call(i,s)&&s!==e&&ah(i,s,{get:()=>t[s],enumerable:!(n=sf(t,s))||n.enumerable});return i};var hf=(i,t,e)=>(e=i!=null?nf(af(i)):{},cf(t||!i||!i.__esModule?ah(e,"default",{value:i,enumerable:!0}):e,i));var Fh=lf((Nh,Oh)=>{var kh=(function(){var i=function(S,T){var x=236,C=17,b=S,M=e[T],y=null,p=0,g=null,w=[],P={},U=function(D,z){p=b*4+17,y=(function(O){for(var q=new Array(O),j=0;j<O;j+=1){q[j]=new Array(O);for(var it=0;it<O;it+=1)q[j][it]=null}return q})(p),W(0,0),W(p-7,0),W(0,p-7),F(),N(),et(D,z),b>=7&&V(D),g==null&&(g=pt(b,M,w)),Z(g,z)},W=function(D,z){for(var O=-1;O<=7;O+=1)if(!(D+O<=-1||p<=D+O))for(var q=-1;q<=7;q+=1)z+q<=-1||p<=z+q||(0<=O&&O<=6&&(q==0||q==6)||0<=q&&q<=6&&(O==0||O==6)||2<=O&&O<=4&&2<=q&&q<=4?y[D+O][z+q]=!0:y[D+O][z+q]=!1)},X=function(){for(var D=0,z=0,O=0;O<8;O+=1){U(!0,O);var q=s.getLostPoint(P);(O==0||D>q)&&(D=q,z=O)}return z},N=function(){for(var D=8;D<p-8;D+=1)y[D][6]==null&&(y[D][6]=D%2==0);for(var z=8;z<p-8;z+=1)y[6][z]==null&&(y[6][z]=z%2==0)},F=function(){for(var D=s.getPatternPosition(b),z=0;z<D.length;z+=1)for(var O=0;O<D.length;O+=1){var q=D[z],j=D[O];if(y[q][j]==null)for(var it=-2;it<=2;it+=1)for(var mt=-2;mt<=2;mt+=1)it==-2||it==2||mt==-2||mt==2||it==0&&mt==0?y[q+it][j+mt]=!0:y[q+it][j+mt]=!1}},V=function(D){for(var z=s.getBCHTypeNumber(b),O=0;O<18;O+=1){var q=!D&&(z>>O&1)==1;y[Math.floor(O/3)][O%3+p-8-3]=q}for(var O=0;O<18;O+=1){var q=!D&&(z>>O&1)==1;y[O%3+p-8-3][Math.floor(O/3)]=q}},et=function(D,z){for(var O=M<<3|z,q=s.getBCHTypeInfo(O),j=0;j<15;j+=1){var it=!D&&(q>>j&1)==1;j<6?y[j][8]=it:j<8?y[j+1][8]=it:y[p-15+j][8]=it}for(var j=0;j<15;j+=1){var it=!D&&(q>>j&1)==1;j<8?y[8][p-j-1]=it:j<9?y[8][15-j-1+1]=it:y[8][15-j-1]=it}y[p-8][8]=!D},Z=function(D,z){for(var O=-1,q=p-1,j=7,it=0,mt=s.getMaskFunction(z),ct=p-1;ct>0;ct-=2)for(ct==6&&(ct-=1);;){for(var Bt=0;Bt<2;Bt+=1)if(y[q][ct-Bt]==null){var B=!1;it<D.length&&(B=(D[it]>>>j&1)==1);var Ct=mt(q,ct-Bt);Ct&&(B=!B),y[q][ct-Bt]=B,j-=1,j==-1&&(it+=1,j=7)}if(q+=O,q<0||p<=q){q-=O,O=-O;break}}},ot=function(D,z){for(var O=0,q=0,j=0,it=new Array(z.length),mt=new Array(z.length),ct=0;ct<z.length;ct+=1){var Bt=z[ct].dataCount,B=z[ct].totalCount-Bt;q=Math.max(q,Bt),j=Math.max(j,B),it[ct]=new Array(Bt);for(var Ct=0;Ct<it[ct].length;Ct+=1)it[ct][Ct]=255&D.getBuffer()[Ct+O];O+=Bt;var zt=s.getErrorCorrectPolynomial(B),Ht=a(it[ct],zt.getLength()-1),Ot=Ht.mod(zt);mt[ct]=new Array(zt.getLength()-1);for(var Ct=0;Ct<mt[ct].length;Ct+=1){var oe=Ct+Ot.getLength()-mt[ct].length;mt[ct][Ct]=oe>=0?Ot.getAt(oe):0}}for(var Ut=0,Ct=0;Ct<z.length;Ct+=1)Ut+=z[Ct].totalCount;for(var I=new Array(Ut),A=0,Ct=0;Ct<q;Ct+=1)for(var ct=0;ct<z.length;ct+=1)Ct<it[ct].length&&(I[A]=it[ct][Ct],A+=1);for(var Ct=0;Ct<j;Ct+=1)for(var ct=0;ct<z.length;ct+=1)Ct<mt[ct].length&&(I[A]=mt[ct][Ct],A+=1);return I},pt=function(D,z,O){for(var q=o.getRSBlocks(D,z),j=l(),it=0;it<O.length;it+=1){var mt=O[it];j.put(mt.getMode(),4),j.put(mt.getLength(),s.getLengthInBits(mt.getMode(),D)),mt.write(j)}for(var ct=0,it=0;it<q.length;it+=1)ct+=q[it].dataCount;if(j.getLengthInBits()>ct*8)throw"code length overflow. ("+j.getLengthInBits()+">"+ct*8+")";for(j.getLengthInBits()+4<=ct*8&&j.put(0,4);j.getLengthInBits()%8!=0;)j.putBit(!1);for(;!(j.getLengthInBits()>=ct*8||(j.put(x,8),j.getLengthInBits()>=ct*8));)j.put(C,8);return ot(j,q)};P.addData=function(D,z){z=z||"Byte";var O=null;switch(z){case"Numeric":O=c(D);break;case"Alphanumeric":O=h(D);break;case"Byte":O=u(D);break;case"Kanji":O=d(D);break;default:throw"mode:"+z}w.push(O),g=null},P.isDark=function(D,z){if(D<0||p<=D||z<0||p<=z)throw D+","+z;return y[D][z]},P.getModuleCount=function(){return p},P.make=function(){if(b<1){for(var D=1;D<40;D++){for(var z=o.getRSBlocks(D,M),O=l(),q=0;q<w.length;q++){var j=w[q];O.put(j.getMode(),4),O.put(j.getLength(),s.getLengthInBits(j.getMode(),D)),j.write(O)}for(var it=0,q=0;q<z.length;q++)it+=z[q].dataCount;if(O.getLengthInBits()<=it*8)break}b=D}U(!1,X())},P.createTableTag=function(D,z){D=D||2,z=typeof z>"u"?D*4:z;var O="";O+='<table style="',O+=" border-width: 0px; border-style: none;",O+=" border-collapse: collapse;",O+=" padding: 0px; margin: "+z+"px;",O+='">',O+="<tbody>";for(var q=0;q<P.getModuleCount();q+=1){O+="<tr>";for(var j=0;j<P.getModuleCount();j+=1)O+='<td style="',O+=" border-width: 0px; border-style: none;",O+=" border-collapse: collapse;",O+=" padding: 0px; margin: 0px;",O+=" width: "+D+"px;",O+=" height: "+D+"px;",O+=" background-color: ",O+=P.isDark(q,j)?"#000000":"#ffffff",O+=";",O+='"/>';O+="</tr>"}return O+="</tbody>",O+="</table>",O},P.createSvgTag=function(D,z,O,q){var j={};typeof arguments[0]=="object"&&(j=arguments[0],D=j.cellSize,z=j.margin,O=j.alt,q=j.title),D=D||2,z=typeof z>"u"?D*4:z,O=typeof O=="string"?{text:O}:O||{},O.text=O.text||null,O.id=O.text?O.id||"qrcode-description":null,q=typeof q=="string"?{text:q}:q||{},q.text=q.text||null,q.id=q.text?q.id||"qrcode-title":null;var it=P.getModuleCount()*D+z*2,mt,ct,Bt,B,Ct="",zt;for(zt="l"+D+",0 0,"+D+" -"+D+",0 0,-"+D+"z ",Ct+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',Ct+=j.scalable?"":' width="'+it+'px" height="'+it+'px"',Ct+=' viewBox="0 0 '+it+" "+it+'" ',Ct+=' preserveAspectRatio="xMinYMin meet"',Ct+=q.text||O.text?' role="img" aria-labelledby="'+Lt([q.id,O.id].join(" ").trim())+'"':"",Ct+=">",Ct+=q.text?'<title id="'+Lt(q.id)+'">'+Lt(q.text)+"</title>":"",Ct+=O.text?'<description id="'+Lt(O.id)+'">'+Lt(O.text)+"</description>":"",Ct+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',Ct+='<path d="',Bt=0;Bt<P.getModuleCount();Bt+=1)for(B=Bt*D+z,mt=0;mt<P.getModuleCount();mt+=1)P.isDark(Bt,mt)&&(ct=mt*D+z,Ct+="M"+ct+","+B+zt);return Ct+='" stroke="transparent" fill="black"/>',Ct+="</svg>",Ct},P.createDataURL=function(D,z){D=D||2,z=typeof z>"u"?D*4:z;var O=P.getModuleCount()*D+z*2,q=z,j=O-z;return m(O,O,function(it,mt){if(q<=it&&it<j&&q<=mt&&mt<j){var ct=Math.floor((it-q)/D),Bt=Math.floor((mt-q)/D);return P.isDark(Bt,ct)?0:1}else return 1})},P.createImgTag=function(D,z,O){D=D||2,z=typeof z>"u"?D*4:z;var q=P.getModuleCount()*D+z*2,j="";return j+="<img",j+=' src="',j+=P.createDataURL(D,z),j+='"',j+=' width="',j+=q,j+='"',j+=' height="',j+=q,j+='"',O&&(j+=' alt="',j+=Lt(O),j+='"'),j+="/>",j};var Lt=function(D){for(var z="",O=0;O<D.length;O+=1){var q=D.charAt(O);switch(q){case"<":z+="&lt;";break;case">":z+="&gt;";break;case"&":z+="&amp;";break;case'"':z+="&quot;";break;default:z+=q;break}}return z},Q=function(D){var z=1;D=typeof D>"u"?z*2:D;var O=P.getModuleCount()*z+D*2,q=D,j=O-D,it,mt,ct,Bt,B,Ct={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},zt={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},Ht="";for(it=0;it<O;it+=2){for(ct=Math.floor((it-q)/z),Bt=Math.floor((it+1-q)/z),mt=0;mt<O;mt+=1)B="\u2588",q<=mt&&mt<j&&q<=it&&it<j&&P.isDark(ct,Math.floor((mt-q)/z))&&(B=" "),q<=mt&&mt<j&&q<=it+1&&it+1<j&&P.isDark(Bt,Math.floor((mt-q)/z))?B+=" ":B+="\u2588",Ht+=D<1&&it+1>=j?zt[B]:Ct[B];Ht+=`
`}return O%2&&D>0?Ht.substring(0,Ht.length-O-1)+Array(O+1).join("\u2580"):Ht.substring(0,Ht.length-1)};return P.createASCII=function(D,z){if(D=D||1,D<2)return Q(z);D-=1,z=typeof z>"u"?D*2:z;var O=P.getModuleCount()*D+z*2,q=z,j=O-z,it,mt,ct,Bt,B=Array(D+1).join("\u2588\u2588"),Ct=Array(D+1).join("  "),zt="",Ht="";for(it=0;it<O;it+=1){for(ct=Math.floor((it-q)/D),Ht="",mt=0;mt<O;mt+=1)Bt=1,q<=mt&&mt<j&&q<=it&&it<j&&P.isDark(ct,Math.floor((mt-q)/D))&&(Bt=0),Ht+=Bt?B:Ct;for(ct=0;ct<D;ct+=1)zt+=Ht+`
`}return zt.substring(0,zt.length-1)},P.renderTo2dContext=function(D,z){z=z||2;for(var O=P.getModuleCount(),q=0;q<O;q++)for(var j=0;j<O;j++)D.fillStyle=P.isDark(q,j)?"black":"white",D.fillRect(q*z,j*z,z,z)},P};i.stringToBytesFuncs={default:function(S){for(var T=[],x=0;x<S.length;x+=1){var C=S.charCodeAt(x);T.push(C&255)}return T}},i.stringToBytes=i.stringToBytesFuncs.default,i.createStringToBytes=function(S,T){var x=(function(){for(var b=E(S),M=function(){var N=b.read();if(N==-1)throw"eof";return N},y=0,p={};;){var g=b.read();if(g==-1)break;var w=M(),P=M(),U=M(),W=String.fromCharCode(g<<8|w),X=P<<8|U;p[W]=X,y+=1}if(y!=T)throw y+" != "+T;return p})(),C=63;return function(b){for(var M=[],y=0;y<b.length;y+=1){var p=b.charCodeAt(y);if(p<128)M.push(p);else{var g=x[b.charAt(y)];typeof g=="number"?(g&255)==g?M.push(g):(M.push(g>>>8),M.push(g&255)):M.push(C)}}return M}};var t={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},e={L:1,M:0,Q:3,H:2},n={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},s=(function(){var S=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],T=1335,x=7973,C=21522,b={},M=function(y){for(var p=0;y!=0;)p+=1,y>>>=1;return p};return b.getBCHTypeInfo=function(y){for(var p=y<<10;M(p)-M(T)>=0;)p^=T<<M(p)-M(T);return(y<<10|p)^C},b.getBCHTypeNumber=function(y){for(var p=y<<12;M(p)-M(x)>=0;)p^=x<<M(p)-M(x);return y<<12|p},b.getPatternPosition=function(y){return S[y-1]},b.getMaskFunction=function(y){switch(y){case n.PATTERN000:return function(p,g){return(p+g)%2==0};case n.PATTERN001:return function(p,g){return p%2==0};case n.PATTERN010:return function(p,g){return g%3==0};case n.PATTERN011:return function(p,g){return(p+g)%3==0};case n.PATTERN100:return function(p,g){return(Math.floor(p/2)+Math.floor(g/3))%2==0};case n.PATTERN101:return function(p,g){return p*g%2+p*g%3==0};case n.PATTERN110:return function(p,g){return(p*g%2+p*g%3)%2==0};case n.PATTERN111:return function(p,g){return(p*g%3+(p+g)%2)%2==0};default:throw"bad maskPattern:"+y}},b.getErrorCorrectPolynomial=function(y){for(var p=a([1],0),g=0;g<y;g+=1)p=p.multiply(a([1,r.gexp(g)],0));return p},b.getLengthInBits=function(y,p){if(1<=p&&p<10)switch(y){case t.MODE_NUMBER:return 10;case t.MODE_ALPHA_NUM:return 9;case t.MODE_8BIT_BYTE:return 8;case t.MODE_KANJI:return 8;default:throw"mode:"+y}else if(p<27)switch(y){case t.MODE_NUMBER:return 12;case t.MODE_ALPHA_NUM:return 11;case t.MODE_8BIT_BYTE:return 16;case t.MODE_KANJI:return 10;default:throw"mode:"+y}else if(p<41)switch(y){case t.MODE_NUMBER:return 14;case t.MODE_ALPHA_NUM:return 13;case t.MODE_8BIT_BYTE:return 16;case t.MODE_KANJI:return 12;default:throw"mode:"+y}else throw"type:"+p},b.getLostPoint=function(y){for(var p=y.getModuleCount(),g=0,w=0;w<p;w+=1)for(var P=0;P<p;P+=1){for(var U=0,W=y.isDark(w,P),X=-1;X<=1;X+=1)if(!(w+X<0||p<=w+X))for(var N=-1;N<=1;N+=1)P+N<0||p<=P+N||X==0&&N==0||W==y.isDark(w+X,P+N)&&(U+=1);U>5&&(g+=3+U-5)}for(var w=0;w<p-1;w+=1)for(var P=0;P<p-1;P+=1){var F=0;y.isDark(w,P)&&(F+=1),y.isDark(w+1,P)&&(F+=1),y.isDark(w,P+1)&&(F+=1),y.isDark(w+1,P+1)&&(F+=1),(F==0||F==4)&&(g+=3)}for(var w=0;w<p;w+=1)for(var P=0;P<p-6;P+=1)y.isDark(w,P)&&!y.isDark(w,P+1)&&y.isDark(w,P+2)&&y.isDark(w,P+3)&&y.isDark(w,P+4)&&!y.isDark(w,P+5)&&y.isDark(w,P+6)&&(g+=40);for(var P=0;P<p;P+=1)for(var w=0;w<p-6;w+=1)y.isDark(w,P)&&!y.isDark(w+1,P)&&y.isDark(w+2,P)&&y.isDark(w+3,P)&&y.isDark(w+4,P)&&!y.isDark(w+5,P)&&y.isDark(w+6,P)&&(g+=40);for(var V=0,P=0;P<p;P+=1)for(var w=0;w<p;w+=1)y.isDark(w,P)&&(V+=1);var et=Math.abs(100*V/p/p-50)/5;return g+=et*10,g},b})(),r=(function(){for(var S=new Array(256),T=new Array(256),x=0;x<8;x+=1)S[x]=1<<x;for(var x=8;x<256;x+=1)S[x]=S[x-4]^S[x-5]^S[x-6]^S[x-8];for(var x=0;x<255;x+=1)T[S[x]]=x;var C={};return C.glog=function(b){if(b<1)throw"glog("+b+")";return T[b]},C.gexp=function(b){for(;b<0;)b+=255;for(;b>=256;)b-=255;return S[b]},C})();function a(S,T){if(typeof S.length>"u")throw S.length+"/"+T;var x=(function(){for(var b=0;b<S.length&&S[b]==0;)b+=1;for(var M=new Array(S.length-b+T),y=0;y<S.length-b;y+=1)M[y]=S[y+b];return M})(),C={};return C.getAt=function(b){return x[b]},C.getLength=function(){return x.length},C.multiply=function(b){for(var M=new Array(C.getLength()+b.getLength()-1),y=0;y<C.getLength();y+=1)for(var p=0;p<b.getLength();p+=1)M[y+p]^=r.gexp(r.glog(C.getAt(y))+r.glog(b.getAt(p)));return a(M,0)},C.mod=function(b){if(C.getLength()-b.getLength()<0)return C;for(var M=r.glog(C.getAt(0))-r.glog(b.getAt(0)),y=new Array(C.getLength()),p=0;p<C.getLength();p+=1)y[p]=C.getAt(p);for(var p=0;p<b.getLength();p+=1)y[p]^=r.gexp(r.glog(b.getAt(p))+M);return a(y,0).mod(b)},C}var o=(function(){var S=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],T=function(b,M){var y={};return y.totalCount=b,y.dataCount=M,y},x={},C=function(b,M){switch(M){case e.L:return S[(b-1)*4+0];case e.M:return S[(b-1)*4+1];case e.Q:return S[(b-1)*4+2];case e.H:return S[(b-1)*4+3];default:return}};return x.getRSBlocks=function(b,M){var y=C(b,M);if(typeof y>"u")throw"bad rs block @ typeNumber:"+b+"/errorCorrectionLevel:"+M;for(var p=y.length/3,g=[],w=0;w<p;w+=1)for(var P=y[w*3+0],U=y[w*3+1],W=y[w*3+2],X=0;X<P;X+=1)g.push(T(U,W));return g},x})(),l=function(){var S=[],T=0,x={};return x.getBuffer=function(){return S},x.getAt=function(C){var b=Math.floor(C/8);return(S[b]>>>7-C%8&1)==1},x.put=function(C,b){for(var M=0;M<b;M+=1)x.putBit((C>>>b-M-1&1)==1)},x.getLengthInBits=function(){return T},x.putBit=function(C){var b=Math.floor(T/8);S.length<=b&&S.push(0),C&&(S[b]|=128>>>T%8),T+=1},x},c=function(S){var T=t.MODE_NUMBER,x=S,C={};C.getMode=function(){return T},C.getLength=function(y){return x.length},C.write=function(y){for(var p=x,g=0;g+2<p.length;)y.put(b(p.substring(g,g+3)),10),g+=3;g<p.length&&(p.length-g==1?y.put(b(p.substring(g,g+1)),4):p.length-g==2&&y.put(b(p.substring(g,g+2)),7))};var b=function(y){for(var p=0,g=0;g<y.length;g+=1)p=p*10+M(y.charAt(g));return p},M=function(y){if("0"<=y&&y<="9")return y.charCodeAt(0)-48;throw"illegal char :"+y};return C},h=function(S){var T=t.MODE_ALPHA_NUM,x=S,C={};C.getMode=function(){return T},C.getLength=function(M){return x.length},C.write=function(M){for(var y=x,p=0;p+1<y.length;)M.put(b(y.charAt(p))*45+b(y.charAt(p+1)),11),p+=2;p<y.length&&M.put(b(y.charAt(p)),6)};var b=function(M){if("0"<=M&&M<="9")return M.charCodeAt(0)-48;if("A"<=M&&M<="Z")return M.charCodeAt(0)-65+10;switch(M){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+M}};return C},u=function(S){var T=t.MODE_8BIT_BYTE,x=S,C=i.stringToBytes(S),b={};return b.getMode=function(){return T},b.getLength=function(M){return C.length},b.write=function(M){for(var y=0;y<C.length;y+=1)M.put(C[y],8)},b},d=function(S){var T=t.MODE_KANJI,x=S,C=i.stringToBytesFuncs.SJIS;if(!C)throw"sjis not supported.";(function(y,p){var g=C(y);if(g.length!=2||(g[0]<<8|g[1])!=p)throw"sjis not supported."})("\u53CB",38726);var b=C(S),M={};return M.getMode=function(){return T},M.getLength=function(y){return~~(b.length/2)},M.write=function(y){for(var p=b,g=0;g+1<p.length;){var w=(255&p[g])<<8|255&p[g+1];if(33088<=w&&w<=40956)w-=33088;else if(57408<=w&&w<=60351)w-=49472;else throw"illegal char at "+(g+1)+"/"+w;w=(w>>>8&255)*192+(w&255),y.put(w,13),g+=2}if(g<p.length)throw"illegal char at "+(g+1)},M},f=function(){var S=[],T={};return T.writeByte=function(x){S.push(x&255)},T.writeShort=function(x){T.writeByte(x),T.writeByte(x>>>8)},T.writeBytes=function(x,C,b){C=C||0,b=b||x.length;for(var M=0;M<b;M+=1)T.writeByte(x[M+C])},T.writeString=function(x){for(var C=0;C<x.length;C+=1)T.writeByte(x.charCodeAt(C))},T.toByteArray=function(){return S},T.toString=function(){var x="";x+="[";for(var C=0;C<S.length;C+=1)C>0&&(x+=","),x+=S[C];return x+="]",x},T},v=function(){var S=0,T=0,x=0,C="",b={},M=function(p){C+=String.fromCharCode(y(p&63))},y=function(p){if(!(p<0)){if(p<26)return 65+p;if(p<52)return 97+(p-26);if(p<62)return 48+(p-52);if(p==62)return 43;if(p==63)return 47}throw"n:"+p};return b.writeByte=function(p){for(S=S<<8|p&255,T+=8,x+=1;T>=6;)M(S>>>T-6),T-=6},b.flush=function(){if(T>0&&(M(S<<6-T),S=0,T=0),x%3!=0)for(var p=3-x%3,g=0;g<p;g+=1)C+="="},b.toString=function(){return C},b},E=function(S){var T=S,x=0,C=0,b=0,M={};M.read=function(){for(;b<8;){if(x>=T.length){if(b==0)return-1;throw"unexpected end of file./"+b}var p=T.charAt(x);if(x+=1,p=="=")return b=0,-1;if(p.match(/^\s$/))continue;C=C<<6|y(p.charCodeAt(0)),b+=6}var g=C>>>b-8&255;return b-=8,g};var y=function(p){if(65<=p&&p<=90)return p-65;if(97<=p&&p<=122)return p-97+26;if(48<=p&&p<=57)return p-48+52;if(p==43)return 62;if(p==47)return 63;throw"c:"+p};return M},_=function(S,T){var x=S,C=T,b=new Array(S*T),M={};M.setPixel=function(w,P,U){b[P*x+w]=U},M.write=function(w){w.writeString("GIF87a"),w.writeShort(x),w.writeShort(C),w.writeByte(128),w.writeByte(0),w.writeByte(0),w.writeByte(0),w.writeByte(0),w.writeByte(0),w.writeByte(255),w.writeByte(255),w.writeByte(255),w.writeString(","),w.writeShort(0),w.writeShort(0),w.writeShort(x),w.writeShort(C),w.writeByte(0);var P=2,U=p(P);w.writeByte(P);for(var W=0;U.length-W>255;)w.writeByte(255),w.writeBytes(U,W,255),W+=255;w.writeByte(U.length-W),w.writeBytes(U,W,U.length-W),w.writeByte(0),w.writeString(";")};var y=function(w){var P=w,U=0,W=0,X={};return X.write=function(N,F){if(N>>>F)throw"length over";for(;U+F>=8;)P.writeByte(255&(N<<U|W)),F-=8-U,N>>>=8-U,W=0,U=0;W=N<<U|W,U=U+F},X.flush=function(){U>0&&P.writeByte(W)},X},p=function(w){for(var P=1<<w,U=(1<<w)+1,W=w+1,X=g(),N=0;N<P;N+=1)X.add(String.fromCharCode(N));X.add(String.fromCharCode(P)),X.add(String.fromCharCode(U));var F=f(),V=y(F);V.write(P,W);var et=0,Z=String.fromCharCode(b[et]);for(et+=1;et<b.length;){var ot=String.fromCharCode(b[et]);et+=1,X.contains(Z+ot)?Z=Z+ot:(V.write(X.indexOf(Z),W),X.size()<4095&&(X.size()==1<<W&&(W+=1),X.add(Z+ot)),Z=ot)}return V.write(X.indexOf(Z),W),V.write(U,W),V.flush(),F.toByteArray()},g=function(){var w={},P=0,U={};return U.add=function(W){if(U.contains(W))throw"dup key:"+W;w[W]=P,P+=1},U.size=function(){return P},U.indexOf=function(W){return w[W]},U.contains=function(W){return typeof w[W]<"u"},U};return M},m=function(S,T,x){for(var C=_(S,T),b=0;b<T;b+=1)for(var M=0;M<S;M+=1)C.setPixel(M,b,x(M,b));var y=f();C.write(y);for(var p=v(),g=y.toByteArray(),w=0;w<g.length;w+=1)p.writeByte(g[w]);return p.flush(),"data:image/gif;base64,"+p};return i})();(function(){kh.stringToBytesFuncs["UTF-8"]=function(i){function t(e){for(var n=[],s=0;s<e.length;s++){var r=e.charCodeAt(s);r<128?n.push(r):r<2048?n.push(192|r>>6,128|r&63):r<55296||r>=57344?n.push(224|r>>12,128|r>>6&63,128|r&63):(s++,r=65536+((r&1023)<<10|e.charCodeAt(s)&1023),n.push(240|r>>18,128|r>>12&63,128|r>>6&63,128|r&63))}return n}return t(i)}})();(function(i){typeof define=="function"&&define.amd?define([],i):typeof Nh=="object"&&(Oh.exports=i())})(function(){return kh})});var fn={free:{label:"Kosong",color:"#94A3B8",emoji:"\u{1FA91}"},seated:{label:"Tamu Duduk",color:"#A78BFA",emoji:"\u{1F64B}"},ordered:{label:"Sudah Order",color:"#60A5FA",emoji:"\u{1F4DD}"},paid:{label:"Sudah Bayar",color:"#2DD4BF",emoji:"\u{1F4B3}"},cooking:{label:"Sedang Diproses",color:"#FB923C",emoji:"\u{1F525}"},ready:{label:"Siap Diantar",color:"#FACC15",emoji:"\u{1F514}"},served:{label:"Tersaji",color:"#22C55E",emoji:"\u{1F37D}\uFE0F"},dirty:{label:"Perlu Dibersihkan",color:"#F43F5E",emoji:"\u{1F9F9}"}},dh=["free","seated","ordered","paid","cooking","ready","served","dirty"],oh=["ordered","paid","cooking","ready","served"],Ke={cash:"Tunai",qris:"QRIS",card:"Kartu Debit/Kredit",ewallet:"E-Wallet"};var uf={name:"RESTOQU",tax:10,service:5,rounding:100,payFirst:!0,targetMin:15,demoQris:!0,baseUrl:"",tzOffsetMin:420},je=(i="x")=>i+Date.now().toString(36)+Math.random().toString(36).slice(2,7),eo=i=>String(i).padStart(3,"0"),Re=(i,t)=>String(i??"").replace(/[\u0000-\u001f]/g," ").trim().slice(0,t),Hs=i=>Number.isInteger(i),df=(i,t=420)=>new Date(i+t*6e4).toISOString().slice(0,10),lh=i=>String(i).replace("-"," ").split("").join(" ").replace(/\s+/g," ");function ff(i,t){if(!t||!t.value)return 0;let e=Number(t.value);return e>0?t.type==="pct"?Math.min(i,Math.round(i*Math.min(e,100)/100)):Math.min(i,Math.round(e)):0}function ke(i,t,e=0){let n=i.reduce((h,u)=>h+u.subtotal,0),s=ff(n,t),r=0,a=0,o=0;i.forEach((h,u)=>{let d=u===i.length-1?s-r:Math.round(s*h.subtotal/(n||1));r+=d;let f=h.subtotal-d,v=Math.round(f*h.rates.service/100),E=Math.round((f+v)*h.rates.tax/100);a+=v,o+=E});let l=n-s+a+o,c=e>0?Math.round(l/e)*e:l;return{subtotal:n,discount:s,service:a,tax:o,rounding:c-l,total:c}}var Gs=i=>i.status!=="done"&&i.status!=="cancelled";function no(i){return i.status==="ordered"?i.paid?"paid":"ordered":i.status}var Mr=(i,t)=>i.status==="ordered"&&(i.paid||!t.payFirst);function an(i,t){let e=i.orders.filter(o=>o.tableId===t.id&&Gs(o)),n="free";e.length?n=e.map(no).reduce((o,l)=>oh.indexOf(l)<oh.indexOf(o)?l:o):t.dirty?n="dirty":t.hold&&(n="seated");let s=e.filter(o=>!o.paid),r=e.length?Math.min(...e.map(o=>o.ts.created)):t.hold?t.hold.ts:null,a=t.hold&&t.hold.pax||e.map(o=>o.pax||0).find(Boolean)||null;return{status:n,orders:e,since:r,pax:a,hasReady:e.some(o=>o.status==="ready"),unpaid:s,unpaidTotal:s.length?ke(s,null,i.settings.rounding).total:0}}var te=(i,t)=>i.tables.find(e=>e.id===t),fh=(i,t)=>{let e=te(i,t);return e?"Meja "+e.no:"-"},pf=[["Nasi Goreng Spesial","Makanan Utama",28e3,"\u{1F35B}","Telur, ayam suwir, kerupuk",8],["Mie Goreng Jawa","Makanan Utama",26e3,"\u{1F35C}","Bumbu manis gurih khas Jawa",8],["Ayam Goreng Kremes","Makanan Utama",32e3,"\u{1F357}","Dengan nasi, lalapan, sambal",12],["Rendang Sapi","Makanan Utama",42e3,"\u{1F969}","Masak 4 jam, bumbu Padang",6],["Nasi Putih","Makanan Utama",6e3,"\u{1F35A}","",2],["Ayam Bakar Madu","Sate & Bakar",34e3,"\u{1F356}","Bumbu bacem, dibakar arang",14],["Sate Ayam (10 tusuk)","Sate & Bakar",3e4,"\u{1F362}","Bumbu kacang, lontong",12],["Ikan Nila Bakar","Sate & Bakar",38e3,"\u{1F41F}","Sambal dabu-dabu",15],["Soto Ayam","Sup & Sayur",24e3,"\u{1F372}","Kuah kuning, soun, telur",7],["Sop Buntut","Sup & Sayur",52e3,"\u{1F356}","Kuah bening, wortel, kentang",10],["Gado-gado","Sup & Sayur",22e3,"\u{1F957}","Sayur rebus, bumbu kacang",6],["Cap Cay Kuah","Sup & Sayur",27e3,"\u{1F96C}","Sayur segar, bakso, udang",9],["Kentang Goreng","Camilan",18e3,"\u{1F35F}","Saus sambal & mayones",6],["Pisang Goreng Keju","Camilan",17e3,"\u{1F34C}","Keju, susu kental manis",6],["Tahu Crispy","Camilan",15e3,"\u{1F95F}","Cabai garam",6],["Es Teh Manis","Minuman",7e3,"\u{1F9CB}","",2],["Es Jeruk Peras","Minuman",12e3,"\u{1F964}","Jeruk segar",3],["Kopi Susu Gula Aren","Minuman",2e4,"\u2615","",4],["Jus Alpukat","Minuman",18e3,"\u{1F951}","Dengan susu coklat",4],["Air Mineral","Minuman",5e3,"\u{1F4A7}","",1],["Es Campur","Dessert",2e4,"\u{1F367}","Kolang-kaling, alpukat, sirup",5],["Pudding Coklat","Dessert",16e3,"\u{1F36E}","Saus vanila",3]],mf=["Makanan Utama","Sate & Bakar","Sup & Sayur","Camilan","Minuman","Dessert"],gf=[["1","Indoor",2,"round",-9,-2.5,0],["2","Indoor",2,"round",-9,1,0],["3","Indoor",4,"square",-5.5,-3,0],["4","Indoor",4,"square",-5.5,1,0],["5","Indoor",4,"square",-5.5,4.8,0],["6","Indoor",4,"square",-1.5,-3,0],["7","Indoor",6,"long",-1.5,1.2,0],["8","Indoor",4,"square",-1.5,4.8,0],["9","Teras",4,"round",8,-3,0],["10","Teras",4,"round",8,.5,0],["11","Teras",6,"long",8,4.2,0],["12","Indoor",2,"round",-9,4.8,0]],Ki=[{name:"Indoor",icon:"\u{1F3E0}"},{name:"Outdoor",icon:"\u{1F333}"},{name:"Teras",icon:"\u2602\uFE0F"},{name:"Halaman Depan",icon:"\u{1F33F}"},{name:"VIP",icon:"\u2B50"}],ji=(i,t)=>i.findIndex(e=>e.name.toLowerCase()===String(t||"").toLowerCase());function ti(i){let t=(i.zones&&i.zones.length?i.zones:Ki).map(e=>({...e}));for(let e of i.tables||[])e.zone&&ji(t,e.zone)<0&&t.push({name:e.zone,icon:"\u{1F4CD}"});return t}function ph(){return{v:1,rev:0,settings:{...uf},cats:[...mf],zones:Ki.map(i=>({...i})),menu:pf.map(([i,t,e,n,s,r],a)=>({id:"m"+(a+1),name:i,cat:t,price:e,emoji:n,desc:s,prep:r,avail:!0})),tables:gf.map(([i,t,e,n,s,r,a])=>({id:"T"+i,no:i,zone:t,seats:e,shape:n,x:s,z:r,rot:a,hold:null,dirty:!1})),orders:[],payments:[],guests:[],calls:[],counters:{day:"",dine:0,take:0,guest:0,call:0}}}function io(i=Date.now()){let t=ph(),e=6e4,n=l=>{let c=so(t,l);if(!c.ok)throw new Error("demo: "+l.type+" "+c.error);t=c.state},s=(l,c,h,u,d,f="",v=null)=>n({type:"ORDER_CREATE",id:l,orderType:c,tableId:h,items:u,customer:f,pax:v,ts:i-d*e}),r=(l,c,h,u)=>n({type:"ORDER_PAY",id:l,ids:c,method:h,received:1e6,ts:i-u*e}),a=(l,c,h)=>n({type:"ORDER_STATUS",id:l,to:c,ts:i-h*e}),o=(l,c=1,h="")=>({menuId:l,qty:c,note:h});return s("o1","dine","T3",[o("m1",2),o("m16",2),o("m3")],24,"",3),r("p1",["o1"],"qris",23),a("o1","cooking",22),a("o1","ready",10),a("o1","served",7),s("o2","dine","T4",[o("m9",2),o("m6",1,"Tidak pedas"),o("m17",2)],9,"",3),r("p2",["o2"],"cash",8),a("o2","cooking",6),s("o3","dine","T5",[o("m4",1),o("m5",1),o("m18",1)],3,"",2),r("p3",["o3"],"qris",2),s("o4","dine","T6",[o("m11",1),o("m12",1),o("m16",2)],1,"",2),s("o5","dine","T7",[o("m7",3),o("m2",2),o("m19",3),o("m21",1)],16,"",5),r("p5",["o5"],"card",15),a("o5","cooking",14),a("o5","ready",1),s("o6","dine","T8",[o("m1",1),o("m16",1)],50,"",1),r("p6",["o6"],"cash",49),a("o6","cooking",48),a("o6","ready",42),a("o6","served",40),a("o6","done",4),s("o7","take",null,[o("m3",2),o("m5",2)],7,"Bu Sari"),r("p7",["o7"],"qris",6),a("o7","cooking",5),s("o8","take",null,[o("m13",2),o("m17",2)],13,"Dimas"),r("p8",["o8"],"ewallet",12),a("o8","cooking",11),a("o8","ready",2),n({type:"GUEST_ADD",id:"g0",name:"Andi",pax:2,ts:i-20*e}),n({type:"GUEST_ADD",id:"g1",name:"Pak Hendra",pax:4,ts:i-12*e}),n({type:"GUEST_ADD",id:"g2",name:"Keluarga Wulan",pax:6,ts:i-8*e}),n({type:"GUEST_ADD",id:"g3",name:"Rina",pax:2,ts:i-4*e}),n({type:"GUEST_SEAT",id:"g0",tableId:"T1",ts:i-2*e}),n({type:"GUEST_CALL",id:"g1",ts:i-1*e}),t}function ch(i,t,e,n,s,r){i.counters.call++,i.calls.push({id:"c"+i.counters.call,kind:t,text:e,spoken:n,ref:s,ts:r}),i.calls.length>30&&(i.calls=i.calls.slice(-30))}function hh(i,t){let e=df(t,i.settings.tzOffsetMin);i.counters.day!==e&&(i.counters.day=e,i.counters.dine=0,i.counters.take=0,i.counters.guest=0)}var Pt=i=>({error:i}),Vs=(i,t)=>i.orders.find(e=>e.id===t),Ei=(i,t)=>i.guests.find(e=>e.id===t),uh=(i,t)=>i.orders.some(e=>e.tableId===t.id&&Gs(e))||t.hold||t.dirty,vf={ordered:"cooking",cooking:"ready",ready:"served",served:"done"},_f={cooking:"ordered",ready:"cooking",served:"ready"},yf={ORDER_CREATE(i,t){if(!t.id||typeof t.id!="string")return Pt("ID pesanan tidak valid");if(Vs(i,t.id))return{noop:!0};let e=t.orderType;if(e!=="dine"&&e!=="take")return Pt("Jenis pesanan tidak valid");let n=null;if(e==="dine"){if(n=te(i,t.tableId),!n)return Pt("Meja tidak ditemukan");if(n.dirty)return Pt("Meja "+n.no+" belum dibersihkan, pilih meja lain")}if(!Array.isArray(t.items)||!t.items.length||t.items.length>60)return Pt("Keranjang kosong");let s=[];for(let l of t.items){let c=i.menu.find(u=>u.id===l.menuId);if(!c)return Pt("Menu tidak ditemukan");if(!c.avail)return Pt(c.name+" sedang habis");let h=Number(l.qty);if(!Hs(h)||h<1||h>99)return Pt("Jumlah tidak valid");s.push({menuId:c.id,name:c.name,emoji:c.emoji,price:c.price,qty:h,note:Re(l.note,120)})}hh(i,t.ts);let r=++i.counters[e==="dine"?"dine":"take"],a=s.reduce((l,c)=>l+c.price*c.qty,0),o=n?n.hold&&n.hold.pax||(Hs(t.pax)&&t.pax>0&&t.pax<=30?t.pax:null):null;return i.orders.push({id:t.id,no:(e==="dine"?"D-":"T-")+eo(r),type:e,tableId:n?n.id:null,customer:Re(t.customer,40),note:Re(t.note,200),pax:o,items:s,subtotal:a,rates:{tax:i.settings.tax,service:i.settings.service},status:"ordered",paid:!1,payId:null,ts:{created:t.ts}}),n&&(n.hold=null),{}},ORDER_PAY(i,t){if(t.id&&i.payments.some(o=>o.id===t.id))return{noop:!0};if(t.ref&&i.payments.some(o=>o.ref===t.ref))return{noop:!0};if(!Array.isArray(t.ids)||!t.ids.length)return Pt("Pilih pesanan yang dibayar");if(!Ke[t.method])return Pt("Metode pembayaran tidak valid");let e=t.ids.map(o=>Vs(i,o));if(e.some(o=>!o))return Pt("Pesanan tidak ditemukan");if(e.some(o=>o.paid))return Pt("Pesanan sudah dibayar");if(e.some(o=>o.status==="cancelled"))return Pt("Pesanan sudah dibatalkan");if(e.length>1&&e.some(o=>o.tableId!==e[0].tableId||o.type!=="dine"))return Pt("Pembayaran gabungan hanya untuk pesanan di meja yang sama");let n=ke(e,t.discount,i.settings.rounding),s=n.total,r=0;if(t.method==="cash"){if(s=Number(t.received),!(s>=n.total))return Pt("Uang diterima kurang dari total tagihan");r=s-n.total}if(t.expectedTotal!=null&&Number(t.expectedTotal)!==n.total)return Pt("Jumlah pembayaran tidak sesuai tagihan");let a=t.id||je("p");return i.payments.push({id:a,ids:t.ids.slice(),method:t.method,ref:Re(t.ref,60),...n,received:s,change:r,discountSpec:t.discount&&t.discount.value?{type:t.discount.type==="pct"?"pct":"amt",value:Number(t.discount.value)}:null,by:Re(t.by,30),ts:t.ts}),e.forEach(o=>{o.paid=!0,o.payId=a,o.ts.paid=t.ts}),{result:{paymentId:a}}},ORDER_STATUS(i,t){let e=Vs(i,t.id);if(!e)return Pt("Pesanan tidak ditemukan");if(vf[e.status]!==t.to)return Pt("Perubahan status tidak valid");if(t.to==="cooking"&&!(e.paid||!i.settings.payFirst))return Pt("Pesanan belum dibayar");if(t.to==="done"&&!e.paid)return Pt("Pesanan belum dibayar \u2014 arahkan tamu ke kasir");if(e.type==="take"&&t.to==="served"&&!e.paid)return Pt("Bayar dulu sebelum pesanan diserahkan");if(e.status=t.to,e.ts[t.to]=t.ts,e.type==="take")t.to==="ready"&&ch(i,"order",`Pesanan nomor ${e.no}${e.customer?" atas nama "+e.customer:""} sudah siap, silakan diambil`,`Pesanan nomor ${lh(e.no)}${e.customer?" atas nama "+e.customer:""} sudah siap, silakan diambil`,e.id,t.ts),t.to==="served"&&(e.status="done",e.ts.done=t.ts);else if(t.to==="done"&&!i.orders.some(s=>s.id!==e.id&&s.tableId===e.tableId&&Gs(s))){let s=te(i,e.tableId);s&&(s.dirty=!0)}return{}},ORDER_REWIND(i,t){let e=Vs(i,t.id);if(!e)return Pt("Pesanan tidak ditemukan");let n=_f[e.status];return n?(delete e.ts[e.status],e.status=n,{}):Pt("Status tidak bisa dikembalikan")},ORDER_CANCEL(i,t){let e=Vs(i,t.id);return e?["ordered","cooking","ready"].includes(e.status)?(e.status="cancelled",e.cancel={reason:Re(t.reason,100)||"Dibatalkan",ts:t.ts,refundDue:e.paid},{}):Pt("Pesanan tidak bisa dibatalkan pada tahap ini"):Pt("Pesanan tidak ditemukan")},GUEST_ADD(i,t){if(!t.id||Ei(i,t.id))return Ei(i,t.id)?{noop:!0}:Pt("ID tidak valid");let e=Number(t.pax);if(!Hs(e)||e<1||e>30)return Pt("Jumlah tamu 1\u201330 orang");hh(i,t.ts);let n=++i.counters.guest;return i.guests.push({id:t.id,no:"W-"+eo(n),name:Re(t.name,40)||"Tamu",pax:e,phone:Re(t.phone,20),status:"waiting",calls:0,tableId:null,ts:{created:t.ts}}),{result:{no:"W-"+eo(n)}}},GUEST_CALL(i,t){let e=Ei(i,t.id);if(!e)return Pt("Tamu tidak ditemukan");if(!["waiting","called","skipped"].includes(e.status))return Pt("Tamu sudah tidak dalam antrian");e.status="called",e.calls++,e.ts.called=t.ts;let n=t.tableId?te(i,t.tableId):null,s=n?"meja "+n.no:"petugas penerima tamu";return ch(i,"guest",`Nomor antrian ${e.no}, atas nama ${e.name}, ${e.pax} orang, silakan menuju ${s}`,`Nomor antrian ${lh(e.no)}, atas nama ${e.name}, ${e.pax} orang, silakan menuju ${s}`,e.id,t.ts),{}},GUEST_SEAT(i,t){let e=Ei(i,t.id);if(!e)return Pt("Tamu tidak ditemukan");if(!["waiting","called","skipped"].includes(e.status))return Pt("Tamu sudah tidak dalam antrian");let n=te(i,t.tableId);return n?uh(i,n)?Pt("Meja "+n.no+" sedang tidak kosong"):(n.hold={guestId:e.id,name:e.name,pax:e.pax,ts:t.ts},e.status="seated",e.tableId=n.id,e.ts.seated=t.ts,{}):Pt("Meja tidak ditemukan")},GUEST_SKIP(i,t){let e=Ei(i,t.id);return!e||!["waiting","called"].includes(e.status)?Pt("Tamu tidak bisa dilewati"):(e.status="skipped",{})},GUEST_CANCEL(i,t){let e=Ei(i,t.id);return!e||!["waiting","called","skipped"].includes(e.status)?Pt("Antrian tidak bisa dibatalkan"):(e.status="cancelled",e.ts.cancelled=t.ts,{})},TABLE_RELEASE(i,t){let e=te(i,t.tableId);if(!e)return Pt("Meja tidak ditemukan");if(e.hold){let n=Ei(i,e.hold.guestId);n&&n.status==="seated"&&(n.status="cancelled",n.ts.cancelled=t.ts)}return e.hold=null,{}},TABLE_CLEAN(i,t){let e=te(i,t.tableId);return e?(e.dirty=!1,{}):Pt("Meja tidak ditemukan")},TABLE_UPSERT(i,t){let e=t.table||{},n=Re(e.no,6);if(!n)return Pt("Nomor meja wajib diisi");if(!["round","square","long"].includes(e.shape))return Pt("Bentuk meja tidak valid");let s=Number(e.seats);if(!Hs(s)||s<1||s>20)return Pt("Jumlah kursi 1\u201320");let r=(h,u,d)=>Math.max(u,Math.min(d,Number.isFinite(Number(h))?Number(h):0));i.zones=i.zones||Ki.map(h=>({...h}));let a=Re(e.zone,20)||(i.zones[0]?i.zones[0].name:"Indoor"),o=ji(i.zones,a);if(o<0){if(i.zones.length>=30)return Pt("Maksimal 30 zona");i.zones.push({name:a,icon:"\u{1F4CD}"})}else a=i.zones[o].name;let l={no:n,zone:a,seats:s,shape:e.shape,x:r(e.x,-11,11),z:r(e.z,-7,7),rot:r(e.rot,-360,360)};if(i.tables.some(h=>h.no===n&&h.id!==e.id))return Pt("Nomor meja "+n+" sudah dipakai");let c=e.id&&te(i,e.id);return c?Object.assign(c,l):i.tables.push({id:e.id||je("T"),...l,hold:null,dirty:!1}),{}},ZONE_UPSERT(i,t){i.zones=i.zones||Ki.map(l=>({...l}));let e=Re(t.name,20),n=Re(t.icon,4)||"\u{1F4CD}",s=Re(t.old,20);if(!e)return Pt("Nama zona wajib diisi");let r=ji(i.zones,e);if(!s)return r>=0?Pt('Zona "'+e+'" sudah ada'):i.zones.length>=30?Pt("Maksimal 30 zona"):(i.zones.push({name:e,icon:n}),{});let a=ji(i.zones,s);if(a<0)return Pt("Zona tidak ditemukan");if(r>=0&&r!==a)return Pt('Zona "'+e+'" sudah ada');let o=i.zones[a].name;i.zones[a]={name:e,icon:n};for(let l of i.tables)l.zone===o&&(l.zone=e);return{}},ZONE_DELETE(i,t){i.zones=i.zones||Ki.map(r=>({...r}));let e=ji(i.zones,t.name);if(e<0)return Pt("Zona tidak ditemukan");let n=i.zones[e].name,s=i.tables.filter(r=>r.zone===n).length;return s>0?Pt(`Zona ${n} masih dipakai ${s} meja. Pindahkan mejanya dulu.`):i.zones.length<=1?Pt("Minimal harus ada satu zona"):(i.zones.splice(e,1),{})},ZONE_MOVE(i,t){i.zones=i.zones||Ki.map(s=>({...s}));let e=ji(i.zones,t.name);if(e<0)return Pt("Zona tidak ditemukan");let n=e+(Number(t.dir)<0?-1:1);return!Number(t.dir)||n<0||n>=i.zones.length?{noop:!0}:([i.zones[e],i.zones[n]]=[i.zones[n],i.zones[e]],{})},TABLE_DELETE(i,t){let e=te(i,t.id);return e?uh(i,e)?Pt("Meja masih dipakai"):(i.tables=i.tables.filter(n=>n.id!==t.id),{}):Pt("Meja tidak ditemukan")},MENU_UPSERT(i,t){let e=t.item||{},n=Re(e.name,60),s=Number(e.price);if(!n)return Pt("Nama menu wajib diisi");if(!Hs(s)||s<0||s>1e7)return Pt("Harga tidak valid");let r=Re(e.cat,30)||"Lainnya",a={name:n,cat:r,price:s,emoji:Re(e.emoji,4)||"\u{1F37D}\uFE0F",desc:Re(e.desc,100),prep:Math.max(1,Math.min(120,Number(e.prep)||5)),avail:e.avail!==!1},o=e.id&&i.menu.find(l=>l.id===e.id);return o?Object.assign(o,a):i.menu.push({id:e.id||je("m"),...a}),i.cats.includes(r)||i.cats.push(r),{}},MENU_AVAIL(i,t){let e=i.menu.find(n=>n.id===t.id);return e?(e.avail=!!t.avail,{}):Pt("Menu tidak ditemukan")},MENU_DELETE(i,t){return i.menu=i.menu.filter(e=>e.id!==t.id),{}},SETTINGS_SET(i,t){let e=t.patch||{},n={},s=(r,a,o)=>{if(r in e){let l=Number(e[r]);if(!(l>=a&&l<=o))throw new Error("Nilai "+r+" di luar batas");n[r]=l}};if("name"in e&&(n.name=Re(e.name,40)||"RESTOQU"),s("tax",0,30),s("service",0,30),s("targetMin",1,120),"rounding"in e){if(![0,100,500,1e3].includes(Number(e.rounding)))return Pt("Pembulatan tidak valid");n.rounding=Number(e.rounding)}return"payFirst"in e&&(n.payFirst=!!e.payFirst),"demoQris"in e&&(n.demoQris=!!e.demoQris),"baseUrl"in e&&(n.baseUrl=Re(e.baseUrl,200).replace(/\/+$/,"")),Object.assign(i.settings,n),{}},RESET(i,t){let e=t.mode==="demo"?io(t.ts):ph(),n=t.keepSettings?i.settings:null;for(let s of Object.keys(i))delete i[s];return Object.assign(i,e),n&&(i.settings={...e.settings,...n}),{}}};function so(i,t){let e=yf[t&&t.type];if(!e)return{ok:!1,error:"Aksi tidak dikenal"};let n=structuredClone(i);try{let s=e(n,t)||{};return s.error?{ok:!1,error:s.error}:s.noop?{ok:!0,state:i,noop:!0}:(n.rev=(i.rev||0)+1,{ok:!0,state:n,result:s.result})}catch(s){return{ok:!1,error:s.message||"Terjadi kesalahan"}}}var ao="rq_state_v1",kt={state:null,mode:"local",online:!0,user:null},oo=new Set,lo=new Set,Er=null,gh=i=>(oo.add(i),()=>oo.delete(i)),vh=i=>(lo.add(i),()=>lo.delete(i));function Ws(i,{fromRemote:t=!0}={}){if(kt.state&&i.rev<kt.state.rev)return;let e=kt.state;return kt.state=i,oo.forEach(n=>{try{n(i,e)}catch(s){console.error(s)}}),t}function wr(i){kt.online!==i&&(kt.online=i,lo.forEach(t=>t(i)))}var ue=window.RQ||null,de=()=>ue&&ue.user||null,De=()=>({login:ue&&ue.loginUrl,logout:ue&&ue.logoutUrl,base:ue&&ue.base,antar:ue&&ue.antarUrl||"",pelanggan:ue&&ue.pelangganUrl||"pelanggan/index.php",printer:ue&&ue.printerUrl||""}),Ji=()=>({...ue&&ue.printer||{},name:kt.state&&kt.state.settings&&kt.state.settings.name||ue&&ue.printer&&ue.printer.name||"RESTOQU"}),_h=Date.now.bind(Date),yh=0;Date.now=()=>_h()+yh;var co=i=>{Number.isFinite(i)&&(yh=i-_h())},xh=()=>{let i=[];try{let t=JSON.parse(sessionStorage.getItem("rq_my_orders"))||[];Array.isArray(t)&&i.push(...t);let e=sessionStorage.getItem("rq_my_guest");e&&i.push(e)}catch{}return i.filter(t=>typeof t=="string").slice(-20)},xf=(i,t)=>{if(de())return;let e=i&&i.id;if(e)try{let n=JSON.parse(sessionStorage.getItem("rq_my_orders"))||[];i.type==="ORDER_CREATE"&&t.ok&&!n.includes(e)&&(n.push(e),sessionStorage.setItem("rq_my_orders",JSON.stringify(n.slice(-12))))}catch{}};async function bh(){if(ue&&location.protocol.startsWith("http"))try{let t=await(await fetch(ue.api+"state.php?mine="+encodeURIComponent(xh().join(",")),{cache:"no-store",credentials:"same-origin"})).json().catch(()=>null);if(t&&t.ok&&t.state){co(t.now),kt.state=t.state,kt.mode="server",kt.user=ue.user,Mf();return}if(t&&t.error)throw new Error(t.error)}catch(i){if(i&&i.message&&!/fetch|network|Failed/i.test(i.message))throw i}Sf()}var ro=null,Sr=0,mh=()=>{if(document.hidden)return 15e3;let i=de()?2e3:3e3;return Math.min(3e4,i*(1+Sr))};async function bf(){try{let i=ue.api+"state.php?rev="+(kt.state?kt.state.rev:0)+"&mine="+encodeURIComponent(xh().join(",")),e=await(await fetch(i,{cache:"no-store",credentials:"same-origin"})).json();if(!e.ok)throw new Error(e.error||"gagal");if(co(e.now),Sr=0,wr(!0),e.changed&&e.state){if(de()&&e.staff===!1){location.reload();return}Ws(e.state)}}catch{Sr=Math.min(Sr+1,6),wr(!1)}}function Mf(){let i=async()=>{await bf(),ro=setTimeout(i,mh())};ro=setTimeout(i,mh()),document.addEventListener("visibilitychange",()=>{document.hidden||(clearTimeout(ro),i())})}function Sf(){kt.mode="local";let i=null;try{i=JSON.parse(localStorage.getItem(ao))}catch{}(!i||!i.orders)&&(i=io(),Mh(i)),kt.state=i;try{Er=new BroadcastChannel("rq_sync"),Er.onmessage=t=>Ws(t.data)}catch{}window.addEventListener("storage",t=>{if(t.key===ao&&t.newValue)try{Ws(JSON.parse(t.newValue))}catch{}})}function Mh(i){try{localStorage.setItem(ao,JSON.stringify(i))}catch{}}async function $t(i){if(kt.mode==="server")try{let e={"content-type":"application/json"};ue.csrf&&(e["x-csrf-token"]=ue.csrf);let n=await fetch(ue.api+"dispatch.php",{method:"POST",headers:e,credentials:"same-origin",body:JSON.stringify({action:i})}),s=await n.json().catch(()=>({ok:!1,error:"Respons server tidak valid"}));return co(s.now),s.ok&&s.state&&(wr(!0),Ws(s.state),xf(i,s)),n.status===401&&de()?location.href=ue.loginUrl+"?next="+encodeURIComponent(location.pathname+location.hash):n.status===419&&(s.error="Sesi kedaluwarsa. Halaman dimuat ulang\u2026",setTimeout(()=>location.reload(),1200)),s}catch{return wr(!1),{ok:!1,error:"Tidak bisa terhubung ke server"}}let t=so(kt.state,{...i,ts:Date.now()});return t.ok?(t.noop||(Ws(t.state),Mh(t.state),Er&&Er.postMessage(t.state)),{ok:!0,result:t.result,state:t.state}):{ok:!1,error:t.error}}var Qi=()=>kt.mode==="server"?!!de():!0,$s=i=>kt.mode!=="server"?!0:!!de()&&(de().routes||[]).includes(i);var ts=class{constructor(t){this.s=t}toString(){return this.s}},Ef={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},Tr=i=>String(i??"").replace(/[&<>"']/g,t=>Ef[t]),ho=i=>new ts(String(i)),es=i=>i instanceof ts?i.s:Array.isArray(i)?i.map(es).join(""):i===!1||i==null||i===!0?"":Tr(i),L=(i,...t)=>{let e=i[0];return t.forEach((n,s)=>{e+=es(n)+i[s+1]}),new ts(e)},Rt=(i,t)=>{i.innerHTML=es(t)},dt=(i,t=document)=>t.querySelector(i),Sh=(i,t=document)=>[...t.querySelectorAll(i)];function Me(i,t,e,n){let s=r=>{let a=r.target.closest(e);a&&i.contains(a)&&n(r,a)};return i.addEventListener(t,s),()=>i.removeEventListener(t,s)}var Eh=new Intl.NumberFormat("id-ID"),ei=i=>Eh.format(Math.round(i||0)),Kt=i=>"Rp "+Eh.format(Math.round(i||0)),on=i=>i?new Date(i).toLocaleTimeString("id-ID",{hour:"2-digit",minute:"2-digit",hour12:!1}).replace(".",":"):"--:--",uo=i=>new Date(i).toLocaleString("id-ID",{day:"2-digit",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit",hour12:!1}).replace(/\./g,":"),wh=i=>{let t=Math.max(0,Math.floor(i/1e3)),e=Math.floor(t/3600),n=Math.floor(t%3600/60),s=t%60;return(e?e+":"+String(n).padStart(2,"0"):n)+":"+String(s).padStart(2,"0")},Th=i=>Math.max(0,Math.round(i/6e4)),$e=(i,t)=>ho(`<span class="since" data-since="${Number(i)||0}"${t?` data-target="${Number(t)}"`:""}>${wh(Date.now()-i)}</span>`);function Ah(){let i=Date.now();document.querySelectorAll("[data-since]").forEach(t=>{let e=Number(t.dataset.since);if(!e)return;let n=i-e;t.textContent=wh(n);let s=Number(t.dataset.target);if(s){let r=n/(s*6e4);t.classList.toggle("ok",r<.75),t.classList.toggle("warn",r>=.75&&r<1),t.classList.toggle("late",r>=1)}}),document.querySelectorAll("[data-clock]").forEach(t=>{t.textContent=on(i)})}setInterval(Ah,1e3);var Rh=Ah;function Et(i,t="info"){let e=document.getElementById("toasts");e||(e=document.createElement("div"),e.id="toasts",document.body.appendChild(e));let n=document.createElement("div");n.className="toast "+t,n.textContent=i,e.appendChild(n),setTimeout(()=>{n.classList.add("out"),setTimeout(()=>n.remove(),300)},t==="err"?4500:2500)}function Ne({title:i="",body:t="",actions:e=[],wide:n=!1,sheet:s=!1,onMount:r=null,dismissable:a=!0}){return new Promise(o=>{let l=document.createElement("div");l.className="modal-wrap"+(s?" sheet":""),l.innerHTML=`<div class="modal${n?" wide":""}" role="dialog" aria-modal="true">
      ${i?`<div class="modal-h"><h3>${es(i instanceof ts?i:Tr(i))}</h3>${a?'<button class="x" data-close aria-label="Tutup">\u2715</button>':""}</div>`:""}
      <div class="modal-b">${es(t)}</div>
      ${e.length?`<div class="modal-f">${e.map((u,d)=>`<button class="btn ${Tr(u.kind||"ghost")}" data-i="${d}">${Tr(u.label)}</button>`).join("")}</div>`:""}
    </div>`,document.body.appendChild(l),document.body.classList.add("modal-open");let c=(u=null)=>{l.remove(),document.querySelector(".modal-wrap")||document.body.classList.remove("modal-open"),o(u)};l.addEventListener("click",u=>{if(a&&(u.target===l||u.target.closest("[data-close]")))return c(null);let d=u.target.closest("[data-i]");if(d){let f=e[Number(d.dataset.i)];if(!f)return;if(f.onClick){if(f.onClick(l,c)===!1)return}else c(f.value??!0)}}),r&&r(l,c);let h=l.querySelector("[autofocus],input,select,textarea");h&&setTimeout(()=>h.focus(),30)})}var ni=(i,{okLabel:t="Ya, lanjutkan",kind:e="primary",title:n="Konfirmasi"}={})=>Ne({title:n,body:L`<p class="msg">${i}</p>`,actions:[{label:"Batal",kind:"ghost",value:!1},{label:t,kind:e,value:!0}]}).then(s=>s===!0),Ar=(i,t,{placeholder:e="",okLabel:n="Simpan"}={})=>Ne({title:i,body:L`<label class="field"><span>${t}</span><input class="input" id="ask-in" placeholder="${e}" maxlength="100" autofocus></label>`,actions:[{label:"Batal",kind:"ghost",value:null},{label:n,kind:"primary",onClick:(s,r)=>r(s.querySelector("#ask-in").value.trim()||" ")}]}).then(s=>s==null?null:s.trim());function Ch(i){let t=document.getElementById("print-root");t||(t=document.createElement("div"),t.id="print-root",document.body.appendChild(t)),t.innerHTML=es(i),setTimeout(()=>window.print(),50)}var Tn=null;function fo(){try{Tn||(Tn=new(window.AudioContext||window.webkitAudioContext)),Tn.state==="suspended"&&Tn.resume()}catch{}}document.addEventListener("pointerdown",fo,{once:!1,passive:!0});function An(i="new"){if(!Tn||Tn.state!=="running")return;(i==="ready"?[880,1175]:i==="alert"?[440,330,440]:[660,880]).forEach((e,n)=>{let s=Tn.createOscillator(),r=Tn.createGain();s.type="sine",s.frequency.value=e;let a=Tn.currentTime+n*.16;r.gain.setValueAtTime(1e-4,a),r.gain.exponentialRampToValueAtTime(.25,a+.02),r.gain.exponentialRampToValueAtTime(1e-4,a+.15),s.connect(r).connect(Tn.destination),s.start(a),s.stop(a+.16)})}function po(i){if(!("speechSynthesis"in window))return!1;try{let t=new SpeechSynthesisUtterance(i);t.lang="id-ID",t.rate=.92;let e=speechSynthesis.getVoices().find(n=>n.lang&&n.lang.toLowerCase().startsWith("id"));return e&&(t.voice=e),speechSynthesis.speak(t),!0}catch{return!1}}var Ph=i=>L`<span class="badge" style="--c:${i.color}"><i></i>${i.label}</span>`;var si=i=>i.orders.filter(t=>Mr(t,i.settings)).sort((t,e)=>ii(t,i)-ii(e,i)),Ih=i=>i.orders.filter(t=>t.status==="cooking").sort((t,e)=>(t.ts.cooking||0)-(e.ts.cooking||0)),ri=i=>i.orders.filter(t=>t.status==="ready").sort((t,e)=>(t.ts.ready||0)-(e.ts.ready||0)),Dh=i=>i.orders.filter(t=>t.status==="ordered"&&!t.paid&&i.settings.payFirst).length,ii=(i,t)=>t.settings.payFirst&&i.ts.paid||i.ts.created,wf=i=>i.orders.filter(t=>Gs(t)&&!t.paid).sort((t,e)=>t.ts.created-e.ts.created),ns=i=>i.guests.filter(t=>["waiting","called","skipped"].includes(t.status)).sort((t,e)=>t.ts.created-e.ts.created),Rr=i=>i.tables.filter(t=>t.dirty);function ai(i){let t=new Map;for(let e of wf(i)){let n=e.type==="dine"?"t:"+e.tableId:"o:"+e.id;t.has(n)||t.set(n,{key:n,type:e.type,tableId:e.tableId,orders:[],since:e.ts.created}),t.get(n).orders.push(e)}return[...t.values()].map(e=>({...e,label:e.type==="dine"?fh(i,e.tableId):"Bawa Pulang "+e.orders[0].no,sub:e.type==="dine"?e.orders.map(n=>n.no).join(", "):e.orders[0].customer||"",total:ke(e.orders,null,i.settings.rounding).total})).sort((e,n)=>e.since-n.since)}function Cr(i,t){return i.tables.filter(e=>an(i,e).status==="free"&&e.seats>=t).sort((e,n)=>e.seats-n.seats||e.no.localeCompare(n.no,void 0,{numeric:!0}))[0]||null}var mo=i=>i.tables.filter(t=>an(i,t).status==="free");function Lh(i){let t={free:0,seated:0,ordered:0,paid:0,cooking:0,ready:0,served:0,dirty:0};return i.tables.forEach(e=>{t[an(i,e).status]++}),t}var go=(i,t)=>t.type==="dine"?te(i,t.tableId)?"Meja "+te(i,t.tableId).no:"Meja ?":"Bawa Pulang",Uh=i=>i.items.reduce((t,e)=>t+e.qty,0),wi=i=>new Date(Date.now()+i.settings.tzOffsetMin*6e4).toISOString().slice(0,10),oi=(i,t)=>new Date(t+i.settings.tzOffsetMin*6e4).toISOString().slice(0,10);var Tf=[["@pelanggan","\u{1F6F5}","Pesan Antar","Pesan dari rumah, diantar kurir RESTOQU"],["#/order","\u{1F37D}\uFE0F","Pesan Sendiri","Self order untuk tamu: pilih meja, pesan, bayar"],["#/ambil-antrian","\u{1F3AB}","Ambil Nomor Antrian","Kios antrian tamu yang menunggu meja"],["#/tv","\u{1F4FA}","Layar Antrian (TV)","Tampilan panggilan nomor di TV ruang tunggu"]],Af=[["#/monitor","\u{1F9CA}","Monitor Meja 3D","Pantau status seluruh meja secara visual"],["#/antrian","\u{1F465}","Antrian Tamu","Panggil dan dudukkan tamu yang menunggu"],["#/kasir","\u{1F4B3}","Kasir & Payment","Tagihan, tunai, QRIS, kartu, struk"],["#/dapur","\u{1F373}","Dapur (KDS)","Tiket masuk, diproses, siap saji"],["#/pelayan","\u{1F6CE}\uFE0F","Pelayan","Antar pesanan, bersihkan meja"],["#/admin","\u2699\uFE0F","Admin","Menu, meja, laporan, pengaturan, QR meja"],["@antar","\u{1F6F5}","Pesan Antar","Konfirmasi, masak, dan tugaskan kurir"]],vo={title:"Beranda",theme:"light",layout:"bare",mount(i){let t=kt.state,e=([n,s,r,a],o)=>L`<a class="hcard" href="${n}"><span class="ic">${s}</span><b>${r}${o?L` <small class="lock">🔒</small>`:""}</b><span>${a}</span></a>`;return Rt(i,L`<div class="home">
      <div class="home-hero"><span class="logo xl">R</span><h1>${t.settings.name}</h1><p>Pesan Antar · Antrian · Self Order · Payment · Monitoring Meja 3D</p></div>
      <h2>Untuk Tamu</h2>
      <div class="hgrid">${Tf.map(n=>e(n[0]==="@pelanggan"?[De().pelanggan,...n.slice(1)]:n,!1))}</div>
      <h2>Untuk Staf ${de()?L`<small class="lock">${de().name} · ${de().roleLabel}</small>`:L`<small class="lock">butuh login</small>`}</h2>
      <div class="hgrid">${Af.filter(([n])=>n==="@antar"?!de()||!!De().antar:!de()||$s(n.slice(2))).map(n=>n[0]==="@antar"?[De().antar||(De().base||"")+"pages/antar.php",...n.slice(1)]:n).map(n=>e(de()||kt.mode!=="server"?n:[De().login+"?next="+encodeURIComponent(location.pathname+n[0]),...n.slice(1)],!Qi()))}</div>
      <p class="home-foot">${kt.mode==="server"?L`Tersambung ke server — semua perangkat melihat data yang sama. ${de()?L`<a href="${De().logout}">Keluar</a>`:L`<a href="${De().login}">Masuk staf</a>`}`:"Mode demo lokal: data tersimpan di browser ini saja. Buka lewat index.php di server agar sinkron."}</p>
    </div>`),{}}};var Bh=hf(Fh(),1);function Ti(i){let t=(0,Bh.default)(0,"M");return t.addData(String(i)),t.make(),ho(t.createSvgTag({cellSize:4,margin:0,scalable:!0}))}var Hh="rq_my_orders",Rf=()=>{try{return JSON.parse(sessionStorage.getItem(Hh))||[]}catch{return[]}},Cf=i=>{try{sessionStorage.setItem(Hh,JSON.stringify(i.slice(-12)))}catch{}},zh=[["Pesanan masuk","\u{1F4DD}"],["Dibayar","\u{1F4B3}"],["Diproses","\u{1F525}"],["Siap","\u{1F514}"],["Tersaji","\u{1F37D}\uFE0F"]];function Pf(i){let t=i.status;return[!0,!!i.paid,["cooking","ready","served","done"].includes(t),["ready","served","done"].includes(t),["served","done"].includes(t)]}function _o(i){let t=Pf(i),e=t.findIndex(s=>!s),n=zh.map(([s],r)=>r===4&&i.type==="take"?"Diserahkan":s);return L`<ol class="stepper">${zh.map(([,s],r)=>L`<li class="${t[r]?"done":""} ${r===e?"cur":""}"><span>${t[r]?"\u2713":s}</span><em>${n[r]}</em></li>`)}</ol>`}var Vh={title:"Pesan Sendiri",theme:"light",layout:"bare",mount(i,{query:t}){let e=!!t.staff&&Qi(),n=()=>kt.state,s="welcome",r=null,a=null,o=null,l="Semua",c="",h=new Map,u="",d="",f="qris",v=Rf();if(t.meja){let N=n().tables.find(F=>F.id===t.meja||F.no===t.meja);N&&(a=N.id,r="dine",s="menu")}t.track&&(s="track");let E=()=>[...h.values()].reduce((N,F)=>N+F.qty,0),_=()=>[...h].reduce((N,[F,V])=>{let et=n().menu.find(Z=>Z.id===F);return N+(et?et.price*V.qty:0)},0),m=N=>ke([{subtotal:N,rates:{tax:n().settings.tax,service:n().settings.service}}],null,n().settings.rounding),S=()=>v.map(N=>n().orders.find(F=>F.id===N)).filter(Boolean).reverse(),T=()=>a&&te(n(),a)?"Meja "+te(n(),a).no:"",x=()=>e?L`<div class="staffbar">Mode staf — input pesanan untuk tamu · <a href="#/kasir">← Kembali ke Kasir</a></div>`:"";function C(){let N=S().filter(F=>!["done","cancelled"].includes(F.status));Rt(i,L`<div class="so welcome">${x()}
        <div class="so-hero"><span class="logo xl">R</span><h1>Selamat datang di ${n().settings.name}</h1><p>Pesan sendiri dari meja Anda — tanpa antre.</p></div>
        <div class="so-choices">
          <button class="bigchoice" data-a="type" data-v="dine"><span>🍽️</span><b>Makan di Tempat</b><small>Pilih nomor meja</small></button>
          <button class="bigchoice" data-a="type" data-v="take"><span>🛍️</span><b>Bawa Pulang</b><small>Dipanggil saat pesanan siap</small></button>
        </div>
        ${S().length?L`<button class="btn ghost lg" data-a="track">📋 Lihat Status Pesanan Saya ${N.length?L`<span class="pill">${N.length}</span>`:""}</button>`:""}
        <p class="so-foot"><a href="#/ambil-antrian">Belum dapat meja? Ambil nomor antrian</a></p></div>`)}function b(){let N=n(),F=ti(N).filter(Z=>N.tables.some(ot=>ot.zone===Z.name)),V=F.map(Z=>Z.name),et=Object.fromEntries(F.map(Z=>[Z.name,Z.icon]));Rt(i,L`<div class="so">${x()}
        <header class="so-h"><button class="btn ghost" data-a="home">←</button><div><b>Pilih Meja Anda</b><small>Nomor meja tertera di meja</small></div></header>
        <div class="so-body">${V.map(Z=>L`<h3 class="zone">${et[Z]||""} ${Z}</h3><div class="tgrid">${N.tables.filter(ot=>ot.zone===Z).map(ot=>{let pt=an(N,ot),Lt=fn[pt.status],Q=e?pt.status!=="dirty":["free","seated"].includes(pt.status);return L`<button class="tcard ${Q?"":"off"}" data-a="table" data-id="${ot.id}" ${Q?"":"disabled"} style="--c:${Lt.color}"><b>${ot.no}</b><small>${ot.seats} kursi</small><em>${Q&&pt.status==="free"?"Kosong":Lt.label}</em></button>`})}</div>`)}</div></div>`)}function M(){Rt(i,L`<div class="so menu">${x()}
        <header class="so-h"><button class="btn ghost" data-a="back">←</button>
          <div><b>${r==="dine"?T():"Bawa Pulang"}</b><small>${n().settings.name}</small></div>
          <button class="btn ghost sm" data-a="track">📋 Pesanan${S().length?L` <span class="pill">${S().length}</span>`:""}</button></header>
        <div class="so-tools"><input id="q" class="input" type="search" placeholder="🔍 Cari menu…" value="${c}" autocomplete="off"><div id="chips" class="chips"></div></div>
        <div id="grid" class="mgrid"></div><div id="cartbar"></div></div>`),dt("#q").oninput=N=>{c=N.target.value,p()},y(),p(),g()}function y(){let N=dt("#chips");N&&Rt(N,["Semua",...n().cats.filter(F=>n().menu.some(V=>V.cat===F))].map(F=>L`<button class="chip ${F===l?"on":""}" data-a="cat" data-v="${F}">${F}</button>`))}function p(){let N=dt("#grid");if(!N)return;let F=c.trim().toLowerCase(),V=n().menu.filter(et=>(l==="Semua"||et.cat===l)&&(!F||(et.name+" "+et.desc).toLowerCase().includes(F)));Rt(N,V.length?V.map(et=>{let Z=h.get(et.id);return L`<article class="mcard ${et.avail?"":"sold"}"><div class="em">${et.emoji}</div><div class="mi"><b>${et.name}</b><small>${et.desc}</small><strong>${Kt(et.price)}</strong></div>
          ${et.avail?Z?L`<div class="qty"><button data-a="dec" data-id="${et.id}" aria-label="Kurangi">−</button><span>${Z.qty}</span><button data-a="inc" data-id="${et.id}" aria-label="Tambah">+</button></div>`:L`<button class="btn primary add" data-a="inc" data-id="${et.id}">+ Tambah</button>`:L`<span class="soldtag">Habis</span>`}</article>`}):L`<p class="empty">Menu tidak ditemukan.</p>`)}function g(){let N=dt("#cartbar");if(!N)return;let F=E();Rt(N,F?L`<button class="cartbar" data-a="cart"><span>🛒 ${F} item</span><b>${Kt(_())}</b><em>Lihat Pesanan →</em></button>`:"")}function w(){let N=n().orders.find(V=>V.id===o);if(!N||N.paid||N.status==="cancelled")return s="track",U();let F=ke([N],null,n().settings.rounding);Rt(i,L`<div class="so pay">
        <header class="so-h"><div><b>Pembayaran QRIS</b><small>Pesanan ${N.no}${N.tableId?" \xB7 "+T():""}</small></div></header>
        <div class="so-body center">
          <div class="amt">${Kt(F.total)}</div>
          <div class="qrbox">${Ti(`QRIS|${n().settings.name}|${N.no}|${F.total}`)}</div>
          <p class="hint">Scan dengan aplikasi bank atau e-wallet Anda.</p>
          ${n().settings.demoQris?L`<button class="btn ok lg" data-a="demopay">✅ Simulasikan pembayaran berhasil <small>(DEMO)</small></button>`:L`<p class="hint">Menunggu konfirmasi pembayaran… halaman ini otomatis berpindah.</p>`}
          <button class="btn ghost" data-a="track">Bayar di kasir saja</button>
        </div></div>`)}function P(){let N=S();Rt(i,L`<div class="so track">
        <header class="so-h"><button class="btn ghost" data-a="home">←</button><div><b>Status Pesanan</b><small>Diperbarui otomatis</small></div></header>
        <div class="so-body">${N.length?N.map(F=>{let V=ke([F],null,n().settings.rounding),et=!F.paid&&F.status!=="cancelled";return L`<section class="tk ${F.status==="cancelled"?"cancelled":""}">
            <div class="tk-h"><div class="tk-no">${F.no}</div><div><b>${F.type==="dine"?"Meja "+(te(n(),F.tableId)||{}).no:"Bawa Pulang"}</b><small>${on(F.ts.created)}${F.customer?" \xB7 "+F.customer:""}</small></div>
              <span class="badge" style="--c:${F.paid?"#16a34a":"#f59e0b"}"><i></i>${F.status==="cancelled"?"Dibatalkan":F.paid?"Lunas":"Belum bayar"}</span></div>
            ${F.status==="cancelled"?L`<p class="msg bad">Pesanan dibatalkan: ${F.cancel&&F.cancel.reason}. ${F.paid?"Dana akan dikembalikan oleh kasir.":""}</p>`:_o(F)}
            ${F.type==="take"&&F.status==="ready"?L`<p class="msg ok">🔔 Pesanan Anda siap! Ambil di kasir dengan nomor <b>${F.no}</b>.</p>`:""}
            ${F.status==="served"?L`<p class="msg ok">🍽️ Selamat menikmati!</p>`:""}
            <ul class="tk-items">${F.items.map(Z=>L`<li><span>${Z.qty}× ${Z.name}${Z.note?L` <em>— ${Z.note}</em>`:""}</span><span>${Kt(Z.price*Z.qty)}</span></li>`)}</ul>
            <div class="tk-total"><span>Total (termasuk pajak & service)</span><b>${Kt(V.total)}</b></div>
            ${et?L`<div class="tk-pay">${n().settings.payFirst?L`<p>Pesanan diproses dapur setelah pembayaran.</p>`:L`<p>Bayar di kasir setelah selesai makan.</p>`}
              <div class="row"><button class="btn primary" data-a="payqris" data-id="${F.id}">📱 Bayar QRIS</button><span class="hint">atau tunjukkan nomor <b>${F.no}</b> di kasir</span></div></div>`:""}
          </section>`}):L`<p class="empty">Belum ada pesanan.</p>`}
        </div>
        <div class="so-actions"><button class="btn primary lg" data-a="more">➕ Pesan Lagi</button><button class="btn ghost lg" data-a="done">Selesai</button></div></div>`)}function U(){({welcome:C,tables:b,menu:M,pay:w,track:P})[s]()}function W(){let N=n(),F=()=>{let Z=[...h].map(([pt,Lt])=>{let Q=N.menu.find(D=>D.id===pt);return Q?{id:pt,m:Q,c:Lt}:null}).filter(Boolean),ot=m(_());return{rows:Z,b:ot}},V=Z=>{let{rows:ot,b:pt}=F();Rt(dt("#cs-items",Z),ot.length?ot.map(({id:Q,m:D,c:z})=>L`<div class="cs-row"><div class="em">${D.emoji}</div><div class="cs-i"><b>${D.name}</b><small>${Kt(D.price)}</small>
          <input class="input sm" data-note="${Q}" placeholder="Catatan (mis. tidak pedas)" maxlength="120" value="${z.note}"></div>
          <div class="qty"><button data-q="dec" data-id="${Q}" aria-label="Kurangi">−</button><span>${z.qty}</span><button data-q="inc" data-id="${Q}" aria-label="Tambah">+</button></div></div>`):L`<p class="empty">Keranjang kosong.</p>`),Rt(dt("#cs-totals",Z),L`<dl class="tot"><div><dt>Subtotal</dt><dd>${Kt(pt.subtotal)}</dd></div>
          ${N.settings.service?L`<div><dt>Service ${N.settings.service}%</dt><dd>${Kt(pt.service)}</dd></div>`:""}
          ${N.settings.tax?L`<div><dt>Pajak PB1 ${N.settings.tax}%</dt><dd>${Kt(pt.tax)}</dd></div>`:""}
          ${pt.rounding?L`<div><dt>Pembulatan</dt><dd>${Kt(pt.rounding)}</dd></div>`:""}
          <div class="grand"><dt>Total</dt><dd>${Kt(pt.total)}</dd></div></dl>`);let Lt=dt("[data-send]",Z);Lt&&(Lt.disabled=!ot.length)},et=!e&&N.settings.payFirst;Ne({title:"Pesanan Anda",sheet:!0,wide:!0,body:L`<div id="cs-items"></div>
          <label class="field"><span>Catatan untuk dapur (opsional)</span><textarea id="cs-note" class="input" rows="2" maxlength="200">${u}</textarea></label>
          <label class="field"><span>Nama ${r==="take"?"(wajib, untuk dipanggil)":"(opsional)"}</span><input id="cs-name" class="input" maxlength="40" value="${d}" autocomplete="off"></label>
          <div id="cs-totals"></div>
          ${et?L`<div class="paychoice"><b>Pembayaran</b>
            <label class="opt"><input type="radio" name="pc" value="qris" ${f==="qris"?"checked":""}><span>📱 Bayar QRIS sekarang<small>Pesanan langsung masuk dapur setelah lunas</small></span></label>
            <label class="opt"><input type="radio" name="pc" value="cashier" ${f==="cashier"?"checked":""}><span>🧾 Bayar di kasir<small>Tunjukkan nomor pesanan ke kasir</small></span></label></div>`:e?"":L`<p class="hint">Pembayaran dilakukan di kasir setelah selesai makan.</p>`}`,actions:[{label:"Tambah Menu",kind:"ghost",value:!1},{label:e?"Kirim & Bayar di Kasir":"Kirim Pesanan",kind:"primary",onClick:async(Z,ot)=>{let pt=dt(".modal-f .btn.primary",Z);u=dt("#cs-note",Z).value,d=dt("#cs-name",Z).value.trim();let Lt=Z.querySelector("input[name=pc]:checked");if(Lt&&(f=Lt.value),r==="take"&&d.length<2)return Et("Isi nama untuk dipanggil saat pesanan siap","err"),dt("#cs-name",Z).focus(),!1;if(!h.size)return!1;pt.disabled=!0;let Q=je("o"),D=await $t({type:"ORDER_CREATE",id:Q,orderType:r,tableId:a,customer:d,note:u,items:[...h].map(([z,O])=>({menuId:z,qty:O.qty,note:O.note}))});if(!D.ok)return pt.disabled=!1,Et(D.error,"err"),!1;if(h.clear(),u="",v.push(Q),Cf(v),ot(!0),e){location.hash="#/kasir?pay="+Q;return}n().settings.payFirst&&f==="qris"?(o=Q,s="pay"):s="track",Et("Pesanan terkirim \u2713","ok"),U()}}],onMount:Z=>{V(Z),Z.addEventListener("click",ot=>{let pt=ot.target.closest("[data-q]");if(!pt)return;let Lt=h.get(pt.dataset.id);Lt&&(Lt.qty+=pt.dataset.q==="inc"?1:-1,Lt.qty>99&&(Lt.qty=99),Lt.qty<=0&&h.delete(pt.dataset.id),V(Z),p(),g(),h.size||setTimeout(()=>Z.querySelector("[data-close]")&&Z.querySelector("[data-close]").click(),150))}),Z.addEventListener("input",ot=>{let pt=ot.target.closest("[data-note]");pt&&h.get(pt.dataset.note)&&(h.get(pt.dataset.note).note=pt.value)})}})}let X=Me(i,"click","[data-a]",async(N,F)=>{let V=F.dataset.a,et=F.dataset.id;if(V==="type")r=F.dataset.v,r==="dine"?a?s="menu":s="tables":(a=null,s="menu"),U();else if(V==="table")a=et,s="menu",U();else if(V==="home")e?location.hash="#/kasir":(s="welcome",U());else if(V==="back")s=r==="dine"&&!t.meja?"tables":"welcome",U();else if(V==="cat")l=F.dataset.v,y(),p();else if(V==="inc"){let Z=n().menu.find(pt=>pt.id===et);if(!Z||!Z.avail)return;let ot=h.get(et)||{qty:0,note:""};ot.qty=Math.min(99,ot.qty+1),h.set(et,ot),p(),g()}else if(V==="dec"){let Z=h.get(et);if(!Z)return;Z.qty--,Z.qty<=0&&h.delete(et),p(),g()}else if(V==="cart")W();else if(V==="track")s="track",U();else if(V==="payqris")o=et,s="pay",U();else if(V==="demopay"){F.disabled=!0;let Z=await $t({type:"ORDER_PAY",id:je("p"),ids:[o],method:"qris",demo:!0,by:"self-order"});Z.ok?(s="track",U(),Et("Pembayaran berhasil \u2713","ok")):(F.disabled=!1,Et(Z.error,"err"))}else if(V==="more"){let Z=S()[0];Z&&!r&&(r=Z.type,a=Z.tableId),s=r?"menu":"welcome",U()}else V==="done"&&(s="welcome",r=t.meja?"dine":null,t.meja||(a=null),U())});return U(),{update(){s==="menu"?(y(),p(),g()):s==="pay"?w():s==="track"?P():s==="tables"&&b()},destroy(){X()}}}};var If="rq_printer",Pr={mode:"browser",paper:58,copies:1,cut:!0,auto:{struk:!1,dapur:!1,antar:!1,antrian:!1},device:null};var Dr=()=>{try{return window.localStorage}catch{return null}};function On(){try{let i=Dr()&&Dr().getItem(If),t=i?JSON.parse(i):{};return{...Pr,...t,auto:{...Pr.auto,...t.auto||{}}}}catch{return{...Pr,auto:{...Pr.auto}}}}var Df=i=>Number(i)===80?48:32;var Lf={"\xD7":"x","\u2013":"-","\u2014":"-","\xB7":"-","\u2026":"...","\u2019":"'","\u2018":"'","\u201C":'"',"\u201D":'"',"\u21B3":">","\u2713":"v","\u2022":"*",\u00E9:"e",\u00E8:"e",\u00E1:"a",\u00E0:"a",\u00F3:"o",\u00FA:"u",\u00ED:"i",\u00F1:"n"};function xo(i){return String(i??"").replace(/[×–—·…’‘“”↳✓•éèáàóúíñ]/g,t=>Lf[t]||"").replace(/[\u{1F000}-\u{1FFFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}]/gu,"").replace(/[^\x20-\x7E\n]/g,"").replace(/[ \t]+/g," ").trim()}function Ir(i,t){let e=[];for(let n of xo(i).split(`
`)){let s="";for(let r of n.split(" "))if(r){if(r.length>t){s&&e.push(s);let a=0;for(;a+t<r.length;a+=t)e.push(r.slice(a,a+t));s=r.slice(a);continue}(s?s.length+1:0)+r.length>t?(e.push(s),s=r):s=s?s+" "+r:r}e.push(s)}return e}function Uf(i,t,e){let n=xo(t),s=Ir(i,Math.max(4,e-n.length-1));return s.map((r,a)=>a===s.length-1?r+" ".repeat(Math.max(1,e-r.length-n.length))+n:r)}var yo=27,Gh=29;function kf(i,{paper:t=58,cut:e=!0,copies:n=1}={}){let s=Df(t),r=[],a=(...d)=>r.push(...d),o=d=>{for(let f of xo(d))a(f.charCodeAt(0))},l=()=>a(10),c=d=>a(yo,97,d),h=d=>a(yo,69,d?1:0),u=d=>a(Gh,33,d);for(let d=0;d<Math.max(1,Math.min(5,n));d++){a(yo,64);for(let f of i)if(f.t==="title"){c(1),h(!0),u(17);for(let v of Ir(f.v,Math.floor(s/2)))o(v),l();u(0),h(!1),c(0)}else if(f.t==="big")c(1),h(!0),u(17),o(f.v),l(),u(0),h(!1),c(0);else if(f.t==="center"){c(1);for(let v of Ir(f.v,s))o(v),l();c(0)}else if(f.t==="text")for(let v of Ir(f.v,s))o(v),l();else if(f.t==="row"){f.b&&h(!0);for(let v of Uf(f.l,f.r,s))o(v),l();f.b&&h(!1)}else if(f.t==="line")o("-".repeat(s)),l();else if(f.t==="feed")for(let v=0;v<(f.n||1);v++)l();a(10,10,10),e&&a(Gh,86,66,0)}return new Uint8Array(r)}var is=i=>String(i??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function Nf(i,t=58){let e=i.map(n=>n.t==="title"?`<div class="rqp-t">${is(n.v)}</div>`:n.t==="big"?`<div class="rqp-big">${is(n.v)}</div>`:n.t==="center"?`<div class="rqp-c">${is(n.v)}</div>`:n.t==="text"?`<div>${is(n.v)}</div>`:n.t==="row"?`<div class="rqp-r${n.b?" rqp-b":""}"><span>${is(n.l)}</span><span>${is(n.r)}</span></div>`:n.t==="line"?"<hr>":n.t==="feed"?"<br>".repeat(n.n||1):"").join("");return`<div class="rqp" style="width:${Number(t)===80?72:48}mm">${e}</div>`}var Of=`@page{margin:0;size:auto}html,body{margin:0;padding:0;background:#fff}
.rqp{font:12px/1.35 'Courier New',ui-monospace,monospace;color:#000;padding:2mm 3mm}
.rqp-t{text-align:center;font-weight:800;font-size:16px;margin-bottom:2px}.rqp-big{text-align:center;font-weight:900;font-size:28px;margin:4px 0}
.rqp-c{text-align:center}.rqp-r{display:flex;justify-content:space-between;gap:6px}.rqp-b{font-weight:800}
.rqp hr{border:0;border-top:1px dashed #000;margin:4px 0}`;function Wh(i,t){return new Promise(e=>{let n=document.createElement("iframe");n.setAttribute("aria-hidden","true"),n.style.cssText="position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden",document.body.appendChild(n);let s=n.contentWindow.document,r=Array.from({length:Math.max(1,Math.min(5,t.copies||1))},()=>Nf(i,t.paper)).join('<div style="page-break-after:always"></div>');s.open(),s.write(`<!doctype html><html><head><meta charset="utf-8"><style>${Of}</style></head><body>${r}</body></html>`),s.close(),setTimeout(()=>{try{n.contentWindow.focus(),n.contentWindow.print()}catch{}setTimeout(()=>{n.remove(),e({ok:!0})},1e3)},150)})}var ln=null;async function Ff(i){let t=await i.getPrimaryServices().catch(()=>[]);for(let e of t){let n=await e.getCharacteristics().catch(()=>[]),s=n.find(r=>r.properties.writeWithoutResponse)||n.find(r=>r.properties.write);if(s)return s}return null}async function $h(i){let t=i.gatt.connected?i.gatt:await i.gatt.connect(),e=await Ff(t);if(!e)throw new Error("Printer tidak menyediakan jalur tulis Bluetooth. Kemungkinan printer memakai Bluetooth klasik: pakai mode RawBT (Android).");return ln={device:i,char:e},i.addEventListener("gattserverdisconnected",()=>{ln&&ln.device===i&&(ln.char=null)},{once:!0}),ln}async function Bf(){if(ln&&ln.char&&ln.device.gatt.connected)return ln;if(ln&&ln.device)return $h(ln.device);let i=On().device;if(navigator.bluetooth&&navigator.bluetooth.getDevices&&i){let t=await navigator.bluetooth.getDevices(),e=t.find(n=>n.id===i.id)||t[0];if(e)return $h(e)}throw new Error('Printer Bluetooth belum tersambung. Buka Pengaturan Printer lalu ketuk "Sambungkan Bluetooth".')}async function zf(i){let{char:t}=await Bf(),e=100;for(let n=0;n<i.length;n+=e){let s=i.slice(n,n+e);t.writeValueWithoutResponse&&t.properties.writeWithoutResponse?await t.writeValueWithoutResponse(s):await t.writeValue(s),await new Promise(r=>setTimeout(r,20))}}var Xs=null;async function Hf(i){i.opened||await i.open(),i.configuration===null&&await i.selectConfiguration(1);let t=null;for(let e of i.configuration.interfaces)for(let n of e.alternates){let s=n.endpoints.find(r=>r.direction==="out"&&r.type==="bulk");s&&(!t||n.interfaceClass===7)&&(t={iface:e.interfaceNumber,ep:s.endpointNumber,cls:n.interfaceClass})}if(!t)throw new Error("Perangkat USB ini bukan printer yang bisa ditulis langsung.");try{await i.claimInterface(t.iface)}catch{throw new Error('Printer sedang dipakai driver sistem. Di Windows, ganti driver ke WinUSB (aplikasi Zadig) atau pakai mode "Dialog cetak (driver)". Di Linux, beri izin udev.')}return Xs={device:i,...t},Xs}async function Vf(){if(Xs&&Xs.device.opened)return Xs;let i=On().device,t=navigator.usb?await navigator.usb.getDevices():[],e=t.find(n=>i&&n.vendorId===i.vendorId&&n.productId===i.productId)||t[0];if(!e)throw new Error('Printer USB belum tersambung. Buka Pengaturan Printer lalu ketuk "Sambungkan USB".');return Hf(e)}async function Gf(i){let t=await Vf();for(let e=0;e<i.length;e+=4096)await t.device.transferOut(t.ep,i.slice(e,e+4096))}function Wf(i){let t="";for(let e=0;e<i.length;e++)t+=String.fromCharCode(i[e]);return btoa(t)}function $f(i){window.location.href="rawbt:base64,"+Wf(i)}async function Ai(i,t={}){let e={...On(),...t};try{if(e.mode==="browser")return await Wh(i,e);let n=kf(i,e);if(e.mode==="bluetooth")await zf(n);else if(e.mode==="usb")await Gf(n);else if(e.mode==="rawbt")$f(n);else return await Wh(i,e);return{ok:!0}}catch(n){return{ok:!1,error:n&&n.message||"Gagal mencetak"}}}function Ri(i){try{let t="rq_printed",e=JSON.parse(Dr().getItem(t)||"[]");return e.includes(i)?!1:(e.push(i),Dr().setItem(t,JSON.stringify(e.slice(-300))),!0)}catch{return!0}}function Xh(i={}){let t=[{t:"title",v:i.name||"RESTOQU"}];return i.address&&t.push({t:"center",v:i.address}),i.phone&&t.push({t:"center",v:"Telp "+i.phone}),t}function qh(i={}){return[{t:"line"},{t:"center",v:i.footer||"Terima kasih atas kunjungan Anda"}]}var Lr=i=>"Rp "+Math.round(Number(i)||0).toLocaleString("id-ID"),Ci=i=>Math.round(Number(i)||0).toLocaleString("id-ID");var Xf=(i,t,e)=>[{t:"title",v:Ji().name},{t:"center",v:"Nomor Antrian"},{t:"big",v:t.no},{t:"center",v:t.name+" - "+t.pax+" orang"},{t:"center",v:new Date(t.ts.created).toLocaleString("id-ID")},{t:"center",v:"Tamu di depan Anda: "+e},{t:"line"},{t:"center",v:"Mohon perhatikan layar/pengumuman."}],So=async(i,t)=>{let e=await Ai(Xf(i,t,Eo(i,t)));e.ok||Et("Printer: "+e.error,"err")},Eo=(i,t)=>ns(i).filter(e=>e.status!=="skipped"&&e.ts.created<t.ts.created).length,Yh={title:"Antrian Tamu",theme:"light",layout:"shell",staff:!0,mount(i){let t=()=>kt.state,e=2;Rt(i,L`<div class="qh">
      <section class="card qh-add"><h2>Tambah Antrian</h2>
        <form id="gf" autocomplete="off">
          <label class="field"><span>Nama tamu</span><input class="input" id="gn" maxlength="40" placeholder="mis. Pak Hendra"></label>
          <div class="field"><span>Jumlah orang</span><div class="stepper-n"><button type="button" data-a="pdec">−</button><b id="gp">2</b><button type="button" data-a="pinc">+</button></div></div>
          <button class="btn primary lg" type="submit">Ambil Nomor Antrian</button>
        </form>
        <div class="qh-links"><a class="btn ghost sm" href="#/ambil-antrian" target="_blank" rel="noopener">🎫 Kios antrian</a><a class="btn ghost sm" href="#/tv" target="_blank" rel="noopener">📺 Layar TV</a></div>
        <h3>Meja kosong</h3><div id="free" class="chips"></div>
      </section>
      <section class="card qh-list"><div class="sec-h"><h2 id="qtitle">Antrian</h2><span id="qstat" class="hint"></span></div><div id="list"></div></section>
    </div>`);function n(){let r=t(),a=ns(r),o=a.filter(c=>c.status!=="skipped");dt("#qtitle").textContent=`Antrian (${o.length})`,dt("#qstat").textContent=o.length?`Terlama menunggu ${Th(Date.now()-o[0].ts.created)} menit`:"";let l=mo(r);Rt(dt("#free"),l.length?l.map(c=>L`<span class="chip static">Meja ${c.no} · ${c.seats}</span>`):L`<span class="hint">Semua meja terisi</span>`),Rt(dt("#list"),a.length?a.map(c=>{let h=Cr(r,c.pax);return L`<article class="qg ${c.status}"><div class="qg-no">${c.no}</div>
          <div class="qg-i"><b>${c.name}</b><small>${c.pax} orang · menunggu ${$e(c.ts.created)}</small>
            <small class="${h?"sug":"nosug"}">${h?`Saran: Meja ${h.no} (${h.seats} kursi)`:"Belum ada meja kosong yang muat"}</small></div>
          <div class="qg-s">${c.status==="called"?L`<span class="badge" style="--c:#f59e0b"><i></i>Dipanggil ×${c.calls}</span>`:c.status==="skipped"?L`<span class="badge" style="--c:#94a3b8"><i></i>Dilewati</span>`:L`<span class="badge" style="--c:#60a5fa"><i></i>Menunggu</span>`}</div>
          <div class="qg-a"><button class="btn primary sm" data-a="call" data-id="${c.id}">🔊 ${c.status==="waiting"?"Panggil":"Panggil lagi"}</button>
            <button class="btn ok sm" data-a="seat" data-id="${c.id}">🪑 Dudukkan</button>
            ${c.status!=="skipped"?L`<button class="btn ghost sm" data-a="skip" data-id="${c.id}">Lewati</button>`:""}
            <button class="btn ghost sm danger-t" data-a="cancel" data-id="${c.id}">Batal</button></div></article>`}):L`<p class="empty">Tidak ada antrian. 🎉</p>`)}dt("#gf").onsubmit=async r=>{r.preventDefault();let a=dt("#gn").value.trim(),o=await $t({type:"GUEST_ADD",id:je("g"),name:a,pax:e});if(!o.ok)return Et(o.error,"err");dt("#gn").value="";let l=kt.state.guests.find(c=>c.no===o.result.no);Et(`Nomor ${o.result.no} ditambahkan`,"ok"),l&&Ne({title:"Tiket Antrian",body:L`<div class="ticket-big"><div class="tno">${l.no}</div><b>${l.name}</b><span>${l.pax} orang</span><small>Di depan: ${Eo(t(),l)} tamu</small></div>`,actions:[{label:"Tutup",kind:"ghost"},{label:"\u{1F5A8}\uFE0F Cetak Tiket",kind:"primary",onClick:()=>(So(t(),l),!1)}]})};let s=Me(i,"click","[data-a]",async(r,a)=>{let o=a.dataset.a,l=a.dataset.id;if(o==="pinc"){e=Math.min(30,e+1),dt("#gp").textContent=e;return}if(o==="pdec"){e=Math.max(1,e-1),dt("#gp").textContent=e;return}let c=t().guests.find(h=>h.id===l);if(c){if(o==="call"){let h=Cr(t(),c.pax),u=await $t({type:"GUEST_CALL",id:l,tableId:h?h.id:null});u.ok?Et(`Memanggil ${c.no}\u2026`,"ok"):Et(u.error,"err")}else if(o==="seat"){let h=Cr(t(),c.pax),u=mo(t());if(!u.length)return Et("Belum ada meja kosong","err");let d=await Ne({title:`Dudukkan ${c.no} \u2014 ${c.name} (${c.pax} orang)`,wide:!0,body:L`<div class="tgrid pick">${u.map(v=>L`<button class="tcard ${h&&h.id===v.id?"rec":""} ${v.seats<c.pax?"small":""}" data-pick="${v.id}"><b>${v.no}</b><small>${v.seats} kursi · ${v.zone}</small><em>${h&&h.id===v.id?"Disarankan":v.seats<c.pax?"Kurang kursi":""}</em></button>`)}</div>`,onMount:(v,E)=>{v.addEventListener("click",_=>{let m=_.target.closest("[data-pick]");m&&E(m.dataset.pick)})}});if(!d)return;let f=await $t({type:"GUEST_SEAT",id:l,tableId:d});f.ok?Et(`${c.name} \u2192 Meja ${te(t(),d).no}`,"ok"):Et(f.error,"err")}else if(o==="skip"){let h=await $t({type:"GUEST_SKIP",id:l});h.ok||Et(h.error,"err")}else if(o==="cancel"&&await ni(`Batalkan antrian ${c.no} (${c.name})?`,{okLabel:"Batalkan antrian",kind:"danger"})){let h=await $t({type:"GUEST_CANCEL",id:l});h.ok||Et(h.error,"err")}}});return n(),{update:n,destroy:s}}},Mo="rq_my_guest",Zh={title:"Ambil Antrian",theme:"light",layout:"bare",mount(i){let t=()=>kt.state,e=2,n="",s=()=>{try{return sessionStorage.getItem(Mo)}catch{return null}},r=h=>{try{h?sessionStorage.setItem(Mo,h):sessionStorage.removeItem(Mo)}catch{}};function a(){Rt(i,L`<div class="so kiosk"><div class="so-hero"><span class="logo xl">R</span><h1>Ambil Nomor Antrian</h1><p>${t().settings.name} · Berapa orang yang datang?</p></div>
        <div class="paxgrid">${[1,2,3,4,5,6,7,8].map(h=>L`<button class="pax ${h===e?"on":""}" data-a="pax" data-v="${h}">${h}</button>`)}<button class="pax ${e>8?"on":""}" data-a="paxmore">${e>8?e:"9+"}</button></div>
        <label class="field"><span>Nama (opsional)</span><input id="kn" class="input lg" maxlength="40" placeholder="Agar mudah dipanggil" value="${n}" autocomplete="off"></label>
        <button class="btn primary xl" data-a="take">🎫 Ambil Nomor (${e} orang)</button>
        <p class="so-foot"><a href="#/">← Beranda</a></p></div>`)}function o(){let h=t(),u=h.guests.find(E=>E.id===s());if(!u)return r(null),a();let d=Eo(h,u),f=u.tableId?te(h,u.tableId):null,v=u.status==="seated"?L`<div class="msg ok">✅ Silakan menuju <b>Meja ${f?f.no:"-"}</b>. Selamat menikmati!</div>`:u.status==="cancelled"?L`<div class="msg bad">Antrian dibatalkan.</div>`:u.status==="called"?L`<div class="msg call">📣 Nomor Anda dipanggil! Silakan menuju petugas penerima tamu.</div>`:u.status==="skipped"?L`<div class="msg bad">Nomor Anda terlewat. Temui petugas penerima tamu.</div>`:L`<div class="msg">Tamu di depan Anda: <b>${d}</b>${d?` \xB7 perkiraan \xB1 ${d*5} menit`:" \u2014 Anda berikutnya!"}</div>`;Rt(i,L`<div class="so kiosk"><div class="so-hero"><h1>Nomor Antrian Anda</h1></div>
        <div class="ticket-big"><div class="tno">${u.no}</div><b>${u.name}</b><span>${u.pax} orang</span></div>${v}
        <div class="so-actions"><button class="btn ghost lg" data-a="print">🖨️ Cetak Tiket</button><button class="btn primary lg" data-a="new">Ambil nomor lain</button></div></div>`)}let l=()=>s()?o():a(),c=Me(i,"click","[data-a]",async(h,u)=>{let d=u.dataset.a,f=dt("#kn");if(f&&(n=f.value),d==="pax")e=Number(u.dataset.v),a();else if(d==="paxmore"){let v=await Ne({title:"Jumlah orang",body:L`<input id="pn" class="input lg" type="number" min="9" max="30" value="10" autofocus>`,actions:[{label:"Batal",kind:"ghost",value:null},{label:"OK",kind:"primary",onClick:(E,_)=>_(Number(E.querySelector("#pn").value))}]});v>=1&&v<=30&&(e=v,a())}else if(d==="take"){u.disabled=!0;let v=je("g"),E=await $t({type:"GUEST_ADD",id:v,name:n,pax:e});if(!E.ok)return u.disabled=!1,Et(E.error,"err");r(v),n="",o();let _=t().guests.find(m=>m.id===v);_&&On().auto.antrian&&Ri("antrian-"+v)&&So(t(),_)}else if(d==="print"){let v=t().guests.find(E=>E.id===s());v&&So(t(),v)}else d==="new"&&(r(null),e=2,a())});return l(),{update(){s()&&o()},destroy:c}}},jh={title:"Layar Antrian",theme:"dark",layout:"bare",mount(i){let t=()=>kt.state,e=new Set(t().calls.map(o=>o.id)),n=!1,s=null,r=null;Rt(i,L`<div class="tv">
      <header class="tv-h"><div class="brand"><span class="logo">R</span><b>${t().settings.name}</b></div><div class="tv-t" data-clock></div></header>
      <div class="tv-g"><section class="tv-call" id="tv-call"></section>
        <section class="tv-q"><h2>Antrian Menunggu</h2><div id="tv-q"></div></section>
        <section class="tv-o"><h2>Pesanan Bawa Pulang</h2><div id="tv-o"></div></section></div>
      <button class="btn primary tv-voice" id="tv-voice">🔊 Aktifkan suara panggilan</button></div>`),dt("#tv-voice").onclick=o=>{fo(),n=!0,o.target.remove(),po("Suara panggilan aktif")};function a(){let o=t(),l=o.calls[o.calls.length-1],c=l&&(l.kind==="guest"?o.guests.find(v=>v.id===l.ref):o.orders.find(v=>v.id===l.ref));Rt(dt("#tv-call"),l?L`<div class="tv-lbl">${l.kind==="guest"?"MEMANGGIL ANTRIAN":"PESANAN SIAP DIAMBIL"}</div>
        <div class="tv-no ${s===l.id?"flash":""}">${c?c.no:""}</div><div class="tv-tx">${l.text}</div>`:L`<div class="tv-lbl">SELAMAT DATANG</div><div class="tv-tx">Silakan ambil nomor antrian</div>`);let h=ns(o).filter(v=>v.status!=="skipped");Rt(dt("#tv-q"),h.length?[...h.slice(0,8).map(v=>L`<div class="tv-row ${v.status}"><b>${v.no}</b><span>${v.name}</span><em>${v.pax} org</em></div>`),h.length>8?L`<div class="tv-more">+ ${h.length-8} antrian lainnya</div>`:""]:L`<p class="tv-empty">Tidak ada antrian</p>`);let u=o.orders.filter(v=>v.type==="take"&&["ordered","cooking","ready"].includes(v.status)&&(v.paid||!o.settings.payFirst)),d=u.filter(v=>v.status==="ready"),f=u.filter(v=>v.status!=="ready");Rt(dt("#tv-o"),L`<h3 class="g">SIAP DIAMBIL</h3><div class="tv-nums g">${d.length?d.map(v=>L`<b>${v.no}</b>`):L`<span class="tv-empty">—</span>`}</div>
        <h3 class="a">SEDANG DISIAPKAN</h3><div class="tv-nums a">${f.length?f.map(v=>L`<b>${v.no}</b>`):L`<span class="tv-empty">—</span>`}</div>`)}return a(),{update(o){let l=o.calls.filter(c=>!e.has(c.id));l.forEach(c=>e.add(c.id)),l.length&&(s=l[l.length-1].id,clearTimeout(r),r=setTimeout(()=>{s=null,a()},8e3),An("ready"),n&&l.forEach(c=>setTimeout(()=>po(c.spoken||c.text),900))),a()},destroy(){clearTimeout(r),"speechSynthesis"in window&&speechSynthesis.cancel()}}}};var wo={cash:"\u{1F4B5}",qris:"\u{1F4F1}",card:"\u{1F4B3}",ewallet:"\u{1F45B}"};function qf(i,t){let e=t.ids.map(a=>i.orders.find(o=>o.id===a)).filter(Boolean),n=e[0]&&e[0].tableId?te(i,e[0].tableId):null,s=Ji(),r=[...Xh(s),{t:"center",v:"STRUK PEMBAYARAN"},{t:"center",v:uo(t.ts)},{t:"center",v:(n?"Meja "+n.no+(n.zone?" ("+n.zone+")":""):"Bawa Pulang")+" - "+e.map(a=>a.no).join(", ")},{t:"line"}];for(let a of e)for(let o of a.items)r.push({t:"row",l:o.qty+"x "+o.name,r:Ci(o.price*o.qty)}),o.note&&r.push({t:"text",v:"  > "+o.note});return r.push({t:"line"},{t:"row",l:"Subtotal",r:Ci(t.subtotal)}),t.discount&&r.push({t:"row",l:"Diskon",r:"-"+Ci(t.discount)}),t.service&&r.push({t:"row",l:"Service",r:Ci(t.service)}),t.tax&&r.push({t:"row",l:"Pajak (PB1)",r:Ci(t.tax)}),t.rounding&&r.push({t:"row",l:"Pembulatan",r:Ci(t.rounding)}),r.push({t:"row",l:"TOTAL",r:Lr(t.total),b:!0},{t:"line"},{t:"row",l:"Metode",r:Ke[t.method]}),t.method==="cash"&&r.push({t:"row",l:"Diterima",r:Lr(t.received)},{t:"row",l:"Kembali",r:Lr(t.change)}),t.ref&&r.push({t:"row",l:"Ref",r:t.ref}),[...r,...qh(s)]}async function To(i,t){let e=await Ai(qf(i,t));e.ok||Et("Printer: "+e.error,"err")}function Yf(i,t){let e=t.ids.map(r=>i.orders.find(a=>a.id===r)).filter(Boolean),n=e[0]&&e[0].tableId?te(i,e[0].tableId):null,s=(r,a,o="")=>L`<div class="r ${o}"><span>${r}</span><span>${a}</span></div>`;return L`<div class="receipt"><h3>${i.settings.name}</h3><p class="c">STRUK PEMBAYARAN</p>
    <p class="c small">${uo(t.ts)}</p><p class="c small">${n?"Meja "+n.no:"Bawa Pulang"} · ${e.map(r=>r.no).join(", ")}</p><hr>
    ${e.map(r=>r.items.map(a=>L`<div class="r"><span>${a.qty}× ${a.name}</span><span>${ei(a.price*a.qty)}</span></div>${a.note?L`<div class="r small"><span>&nbsp;&nbsp;↳ ${a.note}</span></div>`:""}`))}<hr>
    ${s("Subtotal",ei(t.subtotal))}
    ${t.discount?s("Diskon","-"+ei(t.discount)):""}
    ${t.service?s("Service",ei(t.service)):""}
    ${t.tax?s("Pajak (PB1)",ei(t.tax)):""}
    ${t.rounding?s("Pembulatan",ei(t.rounding)):""}
    ${s("TOTAL",Kt(t.total),"b")}<hr>
    ${s("Metode",Ke[t.method])}
    ${t.method==="cash"?L`${s("Diterima",Kt(t.received))}${s("Kembali",Kt(t.change))}`:""}
    ${t.ref?s("Ref",t.ref):""}
    <p class="c small">Terima kasih atas kunjungan Anda 🙏</p></div>`}var Kh={title:"Kasir",theme:"light",layout:"shell",staff:!0,mount(i,{query:t}){let e=()=>kt.state,n="unpaid",s=null,r="cash",a="pct",o="",l="",c="",h="",u=ai(e()).length;Rt(i,L`<div class="ks">
      <section class="card ks-l"><div class="tabs"><button data-a="tab" data-v="unpaid">Belum Bayar <em id="cnt"></em></button><button data-a="tab" data-v="hist">Riwayat Hari Ini</button><a class="btn primary sm" href="#/order?staff=1">＋ Pesanan Baru</a></div><div id="kl"></div></section>
      <section class="card ks-r" id="kr"></section></div>`);let d=()=>ai(e()).find(M=>M.key===s)||null,f=()=>({type:a,value:Number(o)||0}),v=M=>M?M.orders.map(y=>y.id+y.status).join("|"):"";if(t.pay||t.order){let M=t.pay||t.order,y=ai(e()).find(p=>p.orders.some(g=>g.id===M));y&&(s=y.key)}function E(){let M=e(),y=ai(M);if(dt("#cnt").textContent=y.length||"",i.querySelectorAll(".tabs [data-a=tab]").forEach(p=>p.classList.toggle("on",p.dataset.v===n)),n==="unpaid")Rt(dt("#kl"),y.length?y.map(p=>L`<button class="kg ${p.key===s?"on":""}" data-a="sel" data-k="${p.key}">
          <div><b>${p.label}</b><small>${p.sub} · ${p.orders.reduce((g,w)=>g+Uh(w),0)} item · ${$e(p.since)}</small></div><strong>${Kt(p.total)}</strong></button>`):L`<p class="empty">Tidak ada tagihan. ✨</p>`);else{let p=_().slice().reverse();Rt(dt("#kl"),p.length?p.map(g=>{let w=g.ids.map(U=>M.orders.find(W=>W.id===U)).filter(Boolean),P=w[0]&&w[0].tableId?te(M,w[0].tableId):null;return L`<div class="kg hist"><div><b>${P?"Meja "+P.no:"Bawa Pulang"} · ${w.map(U=>U.no).join(", ")}</b><small>${on(g.ts)} · ${wo[g.method]} ${Ke[g.method]}${g.by?" \xB7 "+g.by:""}</small></div><div class="r"><strong>${Kt(g.total)}</strong><button class="btn ghost sm" data-a="reprint" data-id="${g.id}">🖨️</button></div></div>`}):L`<p class="empty">Belum ada transaksi hari ini.</p>`)}}let _=()=>e().payments.filter(M=>oi(e(),M.ts)===wi(e()));function m(){let M=e();if(n==="hist"){let p=_(),g={};p.forEach(P=>{g[P.method]=g[P.method]||{n:0,sum:0},g[P.method].n++,g[P.method].sum+=P.total});let w=M.orders.filter(P=>P.cancel&&P.cancel.refundDue&&oi(M,P.cancel.ts)===wi(M));Rt(dt("#kr"),L`<h2>Ringkasan Shift</h2><div class="kpis"><div class="kpi"><small>Total penerimaan</small><b>${Kt(p.reduce((P,U)=>P+U.total,0))}</b></div><div class="kpi"><small>Transaksi</small><b>${p.length}</b></div></div>
          <table class="tbl"><thead><tr><th>Metode</th><th>Transaksi</th><th class="r">Jumlah</th></tr></thead><tbody>${Object.keys(Ke).map(P=>L`<tr><td>${wo[P]} ${Ke[P]}</td><td>${(g[P]||{n:0}).n}</td><td class="r">${Kt((g[P]||{sum:0}).sum)}</td></tr>`)}</tbody></table>
          ${w.length?L`<p class="msg bad">⚠ ${w.length} pesanan lunas dibatalkan hari ini — dana perlu dikembalikan: ${w.map(P=>P.no).join(", ")}</p>`:""}`),h="";return}let y=d();if(!y){s=null,h="",Rt(dt("#kr"),L`<div class="ks-empty"><span>💳</span><p>Pilih tagihan di sebelah kiri untuk menerima pembayaran.</p></div>`);return}h=v(y),Rt(dt("#kr"),L`<div class="bill-h"><h2>${y.label}</h2><small>${y.sub}</small></div>
        <div class="bill-orders">${y.orders.map(p=>L`<div class="bo"><div class="bo-h"><b>${p.no}</b><span>${on(p.ts.created)}${p.customer?" \xB7 "+p.customer:""}</span><button class="btn ghost sm danger-t" data-a="cancelorder" data-id="${p.id}">Batalkan</button></div>
          <ul>${p.items.map(g=>L`<li><span>${g.qty}× ${g.name}${g.note?L` <em>(${g.note})</em>`:""}</span><span>${Kt(g.price*g.qty)}</span></li>`)}</ul>${p.note?L`<p class="hint">Catatan: ${p.note}</p>`:""}</div>`)}</div>
        <div class="disc"><span>Diskon</span><select id="dt" class="input sm"><option value="pct" ${a==="pct"?"selected":""}>%</option><option value="amt" ${a==="amt"?"selected":""}>Rp</option></select><input id="dv" class="input sm" type="number" min="0" inputmode="numeric" placeholder="0" value="${o}"></div>
        <div id="totals"></div>
        <div class="methods">${Object.keys(Ke).map(p=>L`<button class="mbtn ${p===r?"on":""}" data-a="method" data-m="${p}"><span>${wo[p]}</span>${Ke[p]}</button>`)}</div>
        <div id="mblock"></div>
        <button class="btn ok xl" id="paybtn" data-a="pay">✓ Terima Pembayaran</button>`),S(),T()}function S(){let M=d();if(!M)return;let y=ke(M.orders,f(),e().settings.rounding);Rt(dt("#totals"),L`<dl class="tot"><div><dt>Subtotal</dt><dd>${Kt(y.subtotal)}</dd></div>
        ${y.discount?L`<div class="disc-r"><dt>Diskon</dt><dd>−${Kt(y.discount)}</dd></div>`:""}
        ${y.service?L`<div><dt>Service</dt><dd>${Kt(y.service)}</dd></div>`:""}
        ${y.tax?L`<div><dt>Pajak PB1</dt><dd>${Kt(y.tax)}</dd></div>`:""}
        ${y.rounding?L`<div><dt>Pembulatan</dt><dd>${Kt(y.rounding)}</dd></div>`:""}
        <div class="grand"><dt>TOTAL</dt><dd>${Kt(y.total)}</dd></div></dl>`),x()}function T(){let M=d();if(!M)return;let y=ke(M.orders,f(),e().settings.rounding),p;r==="cash"?p=L`<div class="cashbox"><label class="field"><span>Uang diterima</span><input id="rv" class="input lg" type="number" min="0" inputmode="numeric" value="${l}" placeholder="0"></label>
          <div class="quick"><button class="btn ghost sm" data-a="amt" data-v="exact">Uang Pas</button>${[5e4,1e5,2e5].map(g=>L`<button class="btn ghost sm" data-a="amt" data-v="${g}">${ei(g)}</button>`)}</div>
          <div id="change" class="change"></div></div>`:r==="qris"?p=L`<div class="qrpay"><div class="qrbox sm">${Ti(`QRIS|${e().settings.name}|${M.label}|${y.total}`)}</div><p class="hint">Tunjukkan ke tamu. Konfirmasi hanya setelah dana terlihat masuk di aplikasi bank/merchant.<br><b>Demo:</b> QR ini contoh, belum terhubung payment gateway.</p></div>`:p=L`<label class="field"><span>No. referensi / approval (opsional)</span><input id="rf" class="input" maxlength="60" value="${c}" placeholder="${r==="card"?"6 digit kode approval EDC":"ID transaksi e-wallet"}"></label>`,Rt(dt("#mblock"),p),x()}function x(){let M=d(),y=dt("#paybtn");if(!M||!y)return;let p=ke(M.orders,f(),e().settings.rounding);if(r==="cash"){let g=Number(l)||0,w=dt("#change");w&&(w.className="change "+(g>=p.total?"ok":g?"bad":""),w.textContent=g>=p.total?`Kembalian ${Kt(g-p.total)}`:g?`Kurang ${Kt(p.total-g)}`:"Masukkan uang yang diterima"),y.disabled=!(g>=p.total)}else y.disabled=!1}function C(){E(),m()}let b=[Me(i,"click","[data-a]",async(M,y)=>{let p=y.dataset.a;if(p==="tab")n=y.dataset.v,s=null,C();else if(p==="sel")s=y.dataset.k,l="",c="",C(),dt("#kr").scrollIntoView({behavior:"smooth",block:"start"});else if(p==="method")r=y.dataset.m,i.querySelectorAll(".mbtn").forEach(g=>g.classList.toggle("on",g.dataset.m===r)),T();else if(p==="amt"){let g=d();if(!g)return;let w=ke(g.orders,f(),e().settings.rounding);l=String(y.dataset.v==="exact"?w.total:y.dataset.v),dt("#rv").value=l,x()}else if(p==="cancelorder"){let g=await Ar("Batalkan pesanan","Alasan pembatalan",{placeholder:"mis. tamu berubah pikiran",okLabel:"Batalkan pesanan"});if(!g)return;let w=await $t({type:"ORDER_CANCEL",id:y.dataset.id,reason:g});w.ok?Et("Pesanan dibatalkan","ok"):Et(w.error,"err")}else if(p==="reprint"){let g=e().payments.find(w=>w.id===y.dataset.id);g&&To(e(),g)}else if(p==="pay"){let g=d();if(!g)return;let w=ke(g.orders,f(),e().settings.rounding);y.disabled=!0;let P=await $t({type:"ORDER_PAY",id:je("p"),ids:g.orders.map(W=>W.id),method:r,received:r==="cash"?Number(l):void 0,discount:f(),ref:r==="cash"||r==="qris"?"":dt("#rf")?dt("#rf").value:"",by:"kasir",expectedTotal:w.total});if(!P.ok)return y.disabled=!1,Et(P.error,"err");let U=P.state.payments.find(W=>W.id===P.result.paymentId);s=null,l="",c="",o="",C(),An("new"),U&&On().auto.struk&&Ri("struk-"+U.id)&&To(e(),U),U&&Ne({title:"Pembayaran Berhasil \u2713",body:L`<div class="receipt-wrap">${Yf(e(),U)}</div>${U.method==="cash"?L`<p class="change ok big">Kembalian ${Kt(U.change)}</p>`:""}`,actions:[{label:"Tutup",kind:"ghost"},{label:"\u{1F5A8}\uFE0F Cetak Struk",kind:"primary",onClick:()=>(To(e(),U),!1)}]})}}),Me(i,"input","#dv",(M,y)=>{o=y.value,S()}),Me(i,"change","#dt",(M,y)=>{a=y.value,S()}),Me(i,"input","#rv",(M,y)=>{l=y.value,x()}),Me(i,"input","#rf",(M,y)=>{c=y.value})];return C(),{update(M){let y=ai(M).length;y>u&&(An("new"),Et("Tagihan baru menunggu pembayaran","info")),u=y,E();let p=d();(n==="hist"||v(p)!==h||!p&&s)&&m()},destroy(){b.forEach(M=>M())}}}};function Jh(i,t){let e=[{t:"center",v:Ji().name},{t:"big",v:t.no},{t:"center",v:go(i,t)},{t:"center",v:new Date(t.ts.created).toLocaleString("id-ID")},{t:"line"}];for(let n of t.items)e.push({t:"text",v:n.qty+"x "+n.name}),n.note&&e.push({t:"text",v:"   > "+n.note});return t.note&&e.push({t:"line"},{t:"text",v:"Catatan: "+t.note}),t.customer&&e.push({t:"text",v:"a.n. "+t.customer}),e}var Qh={title:"Dapur",theme:"dark",layout:"shell",staff:!0,mount(i){let t=()=>kt.state,e=si(t()).length;for(let l of si(t()))Ri("dapur-"+l.id);let n=()=>{if(On().auto.dapur)for(let l of si(t()))Ri("dapur-"+l.id)&&Ai(Jh(t(),l)).then(c=>{c.ok||Et("Printer: "+c.error,"err")})};Rt(i,L`<div class="kd">
      <div class="kd-bar"><div id="kd-stats"></div><button class="btn ghost" data-a="stock">📦 Stok Menu</button></div>
      <div class="kd-cols">
        <section class="kd-col"><h2>Masuk <em id="c1"></em></h2><div id="col1" class="kd-list"></div></section>
        <section class="kd-col"><h2>Diproses <em id="c2"></em></h2><div id="col2" class="kd-list"></div></section>
        <section class="kd-col"><h2>Siap Diantar <em id="c3"></em></h2><div id="col3" class="kd-list"></div></section>
      </div></div>`);let s=(l,c)=>{let h=t();return L`<article class="kt ${c}"><header><b>${l.no}</b><span class="where ${l.type}">${go(h,l)}</span><span class="t">${$e(ii(l,h),h.settings.targetMin)}</span></header>
        <ul>${l.items.map(u=>L`<li><b>${u.qty}×</b> ${u.emoji} ${u.name}${u.note?L`<em class="inote">${u.note}</em>`:""}</li>`)}</ul>
        ${l.note?L`<p class="onote">📝 ${l.note}</p>`:""}${l.customer?L`<p class="cust">a.n. ${l.customer}</p>`:""}
        <footer>${c==="c1"?L`<button class="btn warn lg" data-a="cook" data-id="${l.id}">🔥 Mulai Masak</button><button class="btn ghost sm" data-a="cancel" data-id="${l.id}">Batalkan</button><button class="btn ghost sm" data-a="print" data-id="${l.id}" aria-label="Cetak tiket ${l.no}">🖨️</button>`:c==="c2"?L`<button class="btn ok lg" data-a="ready" data-id="${l.id}">✓ Siap Saji</button><button class="btn ghost sm" data-a="back" data-id="${l.id}">↩</button>`:L`<span class="hint">Menunggu ${l.type==="take"?"diambil tamu":"diantar pelayan"}</span><button class="btn ghost sm" data-a="back" data-id="${l.id}">↩ Kembalikan</button>`}</footer></article>`};function r(){let l=t(),c=si(l),h=Ih(l),u=ri(l);dt("#c1").textContent=c.length,dt("#c2").textContent=h.length,dt("#c3").textContent=u.length;let d=Dh(l);Rt(dt("#kd-stats"),L`<span class="kd-pill">Target saji <b>${l.settings.targetMin} mnt</b></span>${l.settings.payFirst?L`<span class="kd-pill ${d?"a":""}">💳 Menunggu pembayaran <b>${d}</b></span>`:""}
        <span class="kd-pill">Mode: <b>${l.settings.payFirst?"Bayar di depan":"Bayar setelah makan"}</b></span>`),Rt(dt("#col1"),c.length?c.map(f=>s(f,"c1")):L`<p class="kd-empty">Tidak ada tiket masuk</p>`),Rt(dt("#col2"),h.length?h.map(f=>s(f,"c2")):L`<p class="kd-empty">Belum ada yang dimasak</p>`),Rt(dt("#col3"),u.length?u.map(f=>s(f,"c3")):L`<p class="kd-empty">—</p>`)}let a=Me(i,"click","[data-a]",async(l,c)=>{let h=c.dataset.a,u=c.dataset.id,d;if(h==="cook")d=await $t({type:"ORDER_STATUS",id:u,to:"cooking"});else if(h==="ready")d=await $t({type:"ORDER_STATUS",id:u,to:"ready"}),d.ok&&An("ready");else if(h==="back")d=await $t({type:"ORDER_REWIND",id:u});else if(h==="cancel"){let f=await Ar("Batalkan pesanan","Alasan (mis. bahan habis)",{okLabel:"Batalkan pesanan"});if(!f)return;d=await $t({type:"ORDER_CANCEL",id:u,reason:"Dapur: "+f})}else{if(h==="stock")return o();if(h==="print"){let f=t().orders.find(v=>v.id===u);if(f){let v=await Ai(Jh(t(),f));v.ok||Et("Printer: "+v.error,"err")}return}}d&&!d.ok&&Et(d.error,"err")});function o(){let l=t();Ne({title:"Stok Menu \u2014 tandai yang habis",wide:!0,body:L`<div class="stock">${l.cats.map(c=>{let h=l.menu.filter(u=>u.cat===c);return h.length?L`<h4>${c}</h4><div class="stock-g">${h.map(u=>L`<button class="stk ${u.avail?"":"off"}" data-id="${u.id}"><span>${u.emoji} ${u.name}</span><b>${u.avail?"Tersedia":"HABIS"}</b></button>`)}</div>`:""})}</div>`,actions:[{label:"Selesai",kind:"primary"}],onMount:c=>c.addEventListener("click",async h=>{let u=h.target.closest(".stk");if(!u)return;let d=t().menu.find(E=>E.id===u.dataset.id);if(!d)return;let f=await $t({type:"MENU_AVAIL",id:d.id,avail:!d.avail});if(!f.ok)return Et(f.error,"err");let v=t().menu.find(E=>E.id===d.id);u.classList.toggle("off",!v.avail),u.querySelector("b").textContent=v.avail?"Tersedia":"HABIS"})})}return r(),{update(l){let c=si(l).length;c>e&&An("new"),e=c,r(),n()},destroy:a}}};var tu={title:"Pelayan",theme:"light",layout:"shell",staff:!0,mount(i){let t=()=>kt.state,e=ri(t()).length;Rt(i,L`<div class="pl">
      <section><h2>🔔 Siap Diantar <em id="n1"></em></h2><div id="s1" class="pl-grid"></div></section>
      <section><h2>🛍️ Bawa Pulang Siap <em id="n2"></em></h2><div id="s2" class="pl-grid"></div></section>
      <section><h2>🍽️ Sedang Makan <em id="n3"></em></h2><div id="s3" class="pl-grid"></div></section>
      <section><h2>🧹 Perlu Dibersihkan <em id="n4"></em></h2><div id="s4" class="pl-grid"></div></section></div>`);let n=a=>L`<ul class="pl-items">${a.items.map(o=>L`<li><b>${o.qty}×</b> ${o.name}${o.note?L` <em>(${o.note})</em>`:""}</li>`)}</ul>`;function s(){let a=t(),o=ri(a),l=o.filter(d=>d.type==="dine"),c=o.filter(d=>d.type==="take"),h=a.orders.filter(d=>d.type==="dine"&&d.status==="served").sort((d,f)=>d.ts.served-f.ts.served),u=Rr(a);dt("#n1").textContent=l.length||"",dt("#n2").textContent=c.length||"",dt("#n3").textContent=h.length||"",dt("#n4").textContent=u.length||"",Rt(dt("#s1"),l.length?l.map(d=>L`<article class="plc ready"><header><b>Meja ${te(a,d.tableId).no}</b><span>${d.no} · siap ${$e(d.ts.ready)}</span></header>${n(d)}<button class="btn ok lg" data-a="serve" data-id="${d.id}">✓ Sudah Disajikan</button></article>`):L`<p class="empty">Tidak ada pesanan yang menunggu diantar.</p>`),Rt(dt("#s2"),c.length?c.map(d=>L`<article class="plc take"><header><b>${d.no}</b><span>${d.customer||"Tanpa nama"} · siap ${$e(d.ts.ready)}</span></header>${n(d)}${d.paid?"":L`<p class="msg bad">Belum dibayar — arahkan ke kasir</p>`}<button class="btn ok lg" data-a="serve" data-id="${d.id}" ${d.paid?"":"disabled"}>✓ Diserahkan ke Tamu</button></article>`):L`<p class="empty">—</p>`),Rt(dt("#s3"),h.length?h.map(d=>L`<article class="plc eat"><header><b>Meja ${te(a,d.tableId).no}</b><span>${d.no} · tersaji ${on(d.ts.served)} (${$e(d.ts.served)})</span></header>
        ${d.paid?L`<button class="btn primary" data-a="done" data-id="${d.id}">Tamu Selesai & Meja Ditinggalkan</button>`:L`<p class="msg bad">Belum dibayar</p><a class="btn ghost" href="#/kasir?pay=${d.id}">Ke Kasir →</a>`}</article>`):L`<p class="empty">—</p>`),Rt(dt("#s4"),u.length?u.map(d=>L`<button class="btn rose xl" data-a="clean" data-id="${d.id}">🧹 Meja ${d.no} sudah bersih</button>`):L`<p class="empty">Semua meja bersih. ✨</p>`)}let r=Me(i,"click","[data-a]",async(a,o)=>{let l=o.dataset.a,c=o.dataset.id;o.disabled=!0;let h;l==="serve"?h=await $t({type:"ORDER_STATUS",id:c,to:"served"}):l==="done"?h=await $t({type:"ORDER_STATUS",id:c,to:"done"}):l==="clean"&&(h=await $t({type:"TABLE_CLEAN",tableId:c})),h&&!h.ok&&(Et(h.error,"err"),o.disabled=!1)});return s(),{update(a){let o=ri(a).length;o>e&&An("ready"),e=o,s()},destroy:r}}};var Pi={w:24,d:16},Zf={round:[1.9,1.9],square:[1.9,1.9],long:[3.5,1.5]},jf=(i,t)=>[(i+12)/Pi.w*100,(t+8)/Pi.d*100];function Ur(i,{selected:t=null,filter:e=null,zone:n=null,editable:s=!1}={}){return L`<div class="denah ${s?"edit":""}" data-room>
    <div class="dz indoor"><span>INDOOR</span></div><div class="dz teras"><span>TERAS</span></div>
    <div class="dk">🍳 DAPUR</div><div class="dc">💳 KASIR</div><div class="dd">⬇ PINTU MASUK</div>
    ${i.tables.map(r=>{let a=an(i,r),o=fn[a.status],[l,c]=Zf[r.shape],[h,u]=jf(r.x,r.z),d=e&&e!==a.status||n&&r.zone!==n,f=(i.zones||[]).find(v=>v.name===r.zone);return L`<button class="dt ${r.shape} ${t===r.id?"sel":""} ${d?"dim":""} ${a.hasReady?"bell":""}" data-tid="${r.id}" title="Meja ${r.no} · ${r.zone}"
        style="left:${h}%;top:${u}%;width:${l/Pi.w*100}%;height:${c/Pi.d*100}%;--c:${o.color};transform:translate(-50%,-50%) rotate(${r.rot}deg)">
        <b>${r.no}</b><small>${s?(f?f.icon+" ":"")+r.seats+" kursi":o.emoji}</small>${!s&&a.since?L`<em>${$e(a.since)}</em>`:""}</button>`})}</div>`}var Xi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},qi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Kf=0,eu=1,Jf=2;var ud=1,Ic=2,Gn=3,_i=0,qe=1,ze=2,gi=0,Ss=1,nu=2,iu=3,su=4,Qf=5,Fi=100,tp=101,ep=102,np=103,ip=104,sp=200,rp=201,ap=202,op=203,ol=204,ll=205,lp=206,cp=207,hp=208,up=209,dp=210,fp=211,pp=212,mp=213,gp=214,cl=0,hl=1,ul=2,As=3,dl=4,fl=5,pl=6,ml=7,dd=0,vp=1,_p=2,vi=0,yp=1,xp=2,bp=3,Dc=4,Mp=5,Sp=6,Ep=7;var fd=300,Rs=301,Cs=302,gl=303,vl=304,Wa=306,Ps=1e3,zi=1001,_l=1002,xn=1003,wp=1004;var kr=1005;var Cn=1006,Ao=1007;var Hi=1008;var Yn=1009,pd=1010,md=1011,lr=1012,Lc=1013,Vi=1014,Wn=1015,_r=1016,Uc=1017,kc=1018,Is=1020,gd=35902,vd=1021,_d=1022,yn=1023,yd=1024,xd=1025,Es=1026,Ds=1027,bd=1028,Nc=1029,Md=1030,Oc=1031;var Fc=1033,oa=33776,la=33777,ca=33778,ha=33779,yl=35840,xl=35841,bl=35842,Ml=35843,Sl=36196,El=37492,wl=37496,Tl=37808,Al=37809,Rl=37810,Cl=37811,Pl=37812,Il=37813,Dl=37814,Ll=37815,Ul=37816,kl=37817,Nl=37818,Ol=37819,Fl=37820,Bl=37821,ua=36492,zl=36494,Hl=36495,Sd=36283,Vl=36284,Gl=36285,Wl=36286;var da=2300,$l=2301,Ro=2302,ru=2400,au=2401,ou=2402;var Tp=3200,Ap=3201;var Ed=0,Rp=1,pi="",Xe="srgb",Os="srgb-linear",$a="linear",le="srgb";var ss=7680;var lu=519,Cp=512,Pp=513,Ip=514,wd=515,Dp=516,Lp=517,Up=518,kp=519,Xl=35044;var cu="300 es",$n=2e3,fa=2001,Zn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hu=1234567,ir=Math.PI/180,cr=180/Math.PI;function Xn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Oe[i&255]+Oe[i>>8&255]+Oe[i>>16&255]+Oe[i>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]).toLowerCase()}function Ae(i,t,e){return Math.max(t,Math.min(e,i))}function Bc(i,t){return(i%t+t)%t}function Np(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Op(i,t,e){return i!==t?(e-i)/(t-i):0}function sr(i,t,e){return(1-e)*i+e*t}function Fp(i,t,e,n){return sr(i,t,1-Math.exp(-e*n))}function Bp(i,t=1){return t-Math.abs(Bc(i,t*2)-t)}function zp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Hp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Vp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Gp(i,t){return i+Math.random()*(t-i)}function Wp(i){return i*(.5-Math.random())}function $p(i){i!==void 0&&(hu=i);let t=hu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Xp(i){return i*ir}function qp(i){return i*cr}function Yp(i){return(i&i-1)===0&&i!==0}function Zp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function jp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Kp(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),f=r((n-t)/2),v=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*v,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*v,o*c);break;case"ZYZ":i.set(l*v,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function _n(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ae(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Td={DEG2RAD:ir,RAD2DEG:cr,generateUUID:Xn,clamp:Ae,euclideanModulo:Bc,mapLinear:Np,inverseLerp:Op,lerp:sr,damp:Fp,pingpong:Bp,smoothstep:zp,smootherstep:Hp,randInt:Vp,randFloat:Gp,randFloatSpread:Wp,seededRandom:$p,degToRad:Xp,radToDeg:qp,isPowerOfTwo:Yp,ceilPowerOfTwo:Zp,floorPowerOfTwo:jp,setQuaternionFromProperEuler:Kp,normalize:ae,denormalize:_n},ut=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Yt=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],v=n[8],E=s[0],_=s[3],m=s[6],S=s[1],T=s[4],x=s[7],C=s[2],b=s[5],M=s[8];return r[0]=a*E+o*S+l*C,r[3]=a*_+o*T+l*b,r[6]=a*m+o*x+l*M,r[1]=c*E+h*S+u*C,r[4]=c*_+h*T+u*b,r[7]=c*m+h*x+u*M,r[2]=d*E+f*S+v*C,r[5]=d*_+f*T+v*b,r[8]=d*m+f*x+v*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,v=e*u+n*d+s*f;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/v;return t[0]=u*E,t[1]=(s*c-h*n)*E,t[2]=(o*n-s*a)*E,t[3]=d*E,t[4]=(h*e-s*l)*E,t[5]=(s*r-o*e)*E,t[6]=f*E,t[7]=(n*l-c*e)*E,t[8]=(a*e-n*r)*E,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Co.makeScale(t,e)),this}rotate(t){return this.premultiply(Co.makeRotation(-t)),this}translate(t,e){return this.premultiply(Co.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Co=new Yt;function Ad(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function pa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Jp(){let i=pa("canvas");return i.style.display="block",i}var uu={};function er(i){i in uu||(uu[i]=!0,console.warn(i))}function Qp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function tm(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function em(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ee={enabled:!0,workingColorSpace:Os,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===le&&(i.r=qn(i.r),i.g=qn(i.g),i.b=qn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===le&&(i.r=ws(i.r),i.g=ws(i.g),i.b=ws(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===pi?$a:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function qn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var du=[.64,.33,.3,.6,.15,.06],fu=[.2126,.7152,.0722],pu=[.3127,.329],mu=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gu=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ee.define({[Os]:{primaries:du,whitePoint:pu,transfer:$a,toXYZ:mu,fromXYZ:gu,luminanceCoefficients:fu,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:du,whitePoint:pu,transfer:le,toXYZ:mu,fromXYZ:gu,luminanceCoefficients:fu,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}});var rs,ql=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{rs===void 0&&(rs=pa("canvas")),rs.width=t.width,rs.height=t.height;let n=rs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=rs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=pa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=qn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(qn(e[n]/255)*255):e[n]=qn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},nm=0,ma=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=Xn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Po(s[a].image)):r.push(Po(s[a]))}else r=Po(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Po(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ql.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var im=0,en=class i extends Zn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=zi,s=zi,r=Cn,a=Hi,o=yn,l=Yn,c=i.DEFAULT_ANISOTROPY,h=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=Xn(),this.name="",this.source=new ma(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==fd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ps:t.x=t.x-Math.floor(t.x);break;case zi:t.x=t.x<0?0:1;break;case _l:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ps:t.y=t.y-Math.floor(t.y);break;case zi:t.y=t.y<0?0:1;break;case _l:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=fd;en.DEFAULT_ANISOTROPY=1;var ce=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],v=l[9],E=l[2],_=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-E)<.01&&Math.abs(v-_)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+E)<.1&&Math.abs(v+_)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,x=(f+1)/2,C=(m+1)/2,b=(h+d)/4,M=(u+E)/4,y=(v+_)/4;return T>x&&T>C?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=b/n,r=M/n):x>C?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=b/s,r=y/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=M/r,s=y/r),this.set(n,s,r,e),this}let S=Math.sqrt((_-v)*(_-v)+(u-E)*(u-E)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(_-v)/S,this.y=(u-E)/S,this.z=(d-h)/S,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yl=class extends Zn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ce(0,0,t,e),this.scissorTest=!1,this.viewport=new ce(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new en(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ma(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},jn=class extends Yl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ga=class extends en{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zl=class extends en{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],v=r[a+2],E=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=v,t[e+3]=E;return}if(u!==E||l!==d||c!==f||h!==v){let _=1-o,m=l*d+c*f+h*v+u*E,S=m>=0?1:-1,T=1-m*m;if(T>Number.EPSILON){let C=Math.sqrt(T),b=Math.atan2(C,m*S);_=Math.sin(_*b)/C,o=Math.sin(o*b)/C}let x=o*S;if(l=l*_+d*x,c=c*_+f*x,h=h*_+v*x,u=u*_+E*x,_===1-o){let C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],v=r[a+3];return t[e]=o*v+h*u+l*f-c*d,t[e+1]=l*v+h*d+c*u-o*f,t[e+2]=c*v+h*f+o*d-l*u,t[e+3]=h*v-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*v,this._y=c*f*u-d*h*v,this._z=c*h*v+d*f*u,this._w=c*h*u-d*f*v;break;case"YXZ":this._x=d*h*u+c*f*v,this._y=c*f*u-d*h*v,this._z=c*h*v-d*f*u,this._w=c*h*u+d*f*v;break;case"ZXY":this._x=d*h*u-c*f*v,this._y=c*f*u+d*h*v,this._z=c*h*v+d*f*u,this._w=c*h*u-d*f*v;break;case"ZYX":this._x=d*h*u-c*f*v,this._y=c*f*u+d*h*v,this._z=c*h*v-d*f*u,this._w=c*h*u+d*f*v;break;case"YZX":this._x=d*h*u+c*f*v,this._y=c*f*u+d*h*v,this._z=c*h*v-d*f*u,this._w=c*h*u-d*f*v;break;case"XZY":this._x=d*h*u-c*f*v,this._y=c*f*u-d*h*v,this._z=c*h*v+d*f*u,this._w=c*h*u+d*f*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Io.copy(this).projectOnVector(t),this.sub(Io)}reflect(t){return this.sub(Io.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Io=new k,vu=new bn,Gi=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,pn):pn.fromBufferAttribute(r,a),pn.applyMatrix4(t.matrixWorld),this.expandByPoint(pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Nr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Nr.copy(n.boundingBox)),Nr.applyMatrix4(t.matrixWorld),this.union(Nr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,pn),pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qs),Or.subVectors(this.max,qs),as.subVectors(t.a,qs),os.subVectors(t.b,qs),ls.subVectors(t.c,qs),li.subVectors(os,as),ci.subVectors(ls,os),Ii.subVectors(as,ls);let e=[0,-li.z,li.y,0,-ci.z,ci.y,0,-Ii.z,Ii.y,li.z,0,-li.x,ci.z,0,-ci.x,Ii.z,0,-Ii.x,-li.y,li.x,0,-ci.y,ci.x,0,-Ii.y,Ii.x,0];return!Do(e,as,os,ls,Or)||(e=[1,0,0,0,1,0,0,0,1],!Do(e,as,os,ls,Or))?!1:(Fr.crossVectors(li,ci),e=[Fr.x,Fr.y,Fr.z],Do(e,as,os,ls,Or))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Fn=[new k,new k,new k,new k,new k,new k,new k,new k],pn=new k,Nr=new Gi,as=new k,os=new k,ls=new k,li=new k,ci=new k,Ii=new k,qs=new k,Or=new k,Fr=new k,Di=new k;function Do(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Di.fromArray(i,r);let o=s.x*Math.abs(Di.x)+s.y*Math.abs(Di.y)+s.z*Math.abs(Di.z),l=t.dot(Di),c=e.dot(Di),h=n.dot(Di);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var sm=new Gi,Ys=new k,Lo=new k,hr=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):sm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ys.subVectors(t,this.center);let e=Ys.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ys,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Lo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ys.copy(t.center).add(Lo)),this.expandByPoint(Ys.copy(t.center).sub(Lo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Bn=new k,Uo=new k,Br=new k,hi=new k,ko=new k,zr=new k,No=new k,Ls=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bn.copy(this.origin).addScaledVector(this.direction,e),Bn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Uo.copy(t).add(e).multiplyScalar(.5),Br.copy(e).sub(t).normalize(),hi.copy(this.origin).sub(Uo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Br),o=hi.dot(this.direction),l=-hi.dot(Br),c=hi.lengthSq(),h=Math.abs(1-a*a),u,d,f,v;if(h>0)if(u=a*l-o,d=a*o-l,v=r*h,u>=0)if(d>=-v)if(d<=v){let E=1/h;u*=E,d*=E,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-v?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=v?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Uo).addScaledVector(Br,d),f}intersectSphere(t,e){Bn.subVectors(t.center,this.origin);let n=Bn.dot(this.direction),s=Bn.dot(Bn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Bn)!==null}intersectTriangle(t,e,n,s,r){ko.subVectors(e,t),zr.subVectors(n,t),No.crossVectors(ko,zr);let a=this.direction.dot(No),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;hi.subVectors(this.origin,t);let l=o*this.direction.dot(zr.crossVectors(hi,zr));if(l<0)return null;let c=o*this.direction.dot(ko.cross(hi));if(c<0||l+c>a)return null;let h=-o*hi.dot(No);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ye=class i{constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,v,E,_){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,v,E,_)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,v,E,_){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=v,m[11]=E,m[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/cs.setFromMatrixColumn(t,0).length(),r=1/cs.setFromMatrixColumn(t,1).length(),a=1/cs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,v=o*h,E=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+v*c,e[5]=d-E*c,e[9]=-o*l,e[2]=E-d*c,e[6]=v+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,v=c*h,E=c*u;e[0]=d+E*o,e[4]=v*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-v,e[6]=E+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,v=c*h,E=c*u;e[0]=d-E*o,e[4]=-a*u,e[8]=v+f*o,e[1]=f+v*o,e[5]=a*h,e[9]=E-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,v=o*h,E=o*u;e[0]=l*h,e[4]=v*c-f,e[8]=d*c+E,e[1]=l*u,e[5]=E*c+d,e[9]=f*c-v,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,v=o*l,E=o*c;e[0]=l*h,e[4]=E-d*u,e[8]=v*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+v,e[10]=d-E*u}else if(t.order==="XZY"){let d=a*l,f=a*c,v=o*l,E=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+E,e[5]=a*h,e[9]=f*u-v,e[2]=v*u-f,e[6]=o*h,e[10]=E*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(rm,t,am)}lookAt(t,e,n){let s=this.elements;return Je.subVectors(t,e),Je.lengthSq()===0&&(Je.z=1),Je.normalize(),ui.crossVectors(n,Je),ui.lengthSq()===0&&(Math.abs(n.z)===1?Je.x+=1e-4:Je.z+=1e-4,Je.normalize(),ui.crossVectors(n,Je)),ui.normalize(),Hr.crossVectors(Je,ui),s[0]=ui.x,s[4]=Hr.x,s[8]=Je.x,s[1]=ui.y,s[5]=Hr.y,s[9]=Je.y,s[2]=ui.z,s[6]=Hr.z,s[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],v=n[2],E=n[6],_=n[10],m=n[14],S=n[3],T=n[7],x=n[11],C=n[15],b=s[0],M=s[4],y=s[8],p=s[12],g=s[1],w=s[5],P=s[9],U=s[13],W=s[2],X=s[6],N=s[10],F=s[14],V=s[3],et=s[7],Z=s[11],ot=s[15];return r[0]=a*b+o*g+l*W+c*V,r[4]=a*M+o*w+l*X+c*et,r[8]=a*y+o*P+l*N+c*Z,r[12]=a*p+o*U+l*F+c*ot,r[1]=h*b+u*g+d*W+f*V,r[5]=h*M+u*w+d*X+f*et,r[9]=h*y+u*P+d*N+f*Z,r[13]=h*p+u*U+d*F+f*ot,r[2]=v*b+E*g+_*W+m*V,r[6]=v*M+E*w+_*X+m*et,r[10]=v*y+E*P+_*N+m*Z,r[14]=v*p+E*U+_*F+m*ot,r[3]=S*b+T*g+x*W+C*V,r[7]=S*M+T*w+x*X+C*et,r[11]=S*y+T*P+x*N+C*Z,r[15]=S*p+T*U+x*F+C*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],v=t[3],E=t[7],_=t[11],m=t[15];return v*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*f-n*l*f)+E*(+e*l*f-e*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+_*(+e*c*u-e*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+m*(-s*o*h-e*l*u+e*o*d+s*a*u-n*a*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],v=t[12],E=t[13],_=t[14],m=t[15],S=u*_*c-E*d*c+E*l*f-o*_*f-u*l*m+o*d*m,T=v*d*c-h*_*c-v*l*f+a*_*f+h*l*m-a*d*m,x=h*E*c-v*u*c+v*o*f-a*E*f-h*o*m+a*u*m,C=v*u*l-h*E*l-v*o*d+a*E*d+h*o*_-a*u*_,b=e*S+n*T+s*x+r*C;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let M=1/b;return t[0]=S*M,t[1]=(E*d*r-u*_*r-E*s*f+n*_*f+u*s*m-n*d*m)*M,t[2]=(o*_*r-E*l*r+E*s*c-n*_*c-o*s*m+n*l*m)*M,t[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*f-n*l*f)*M,t[4]=T*M,t[5]=(h*_*r-v*d*r+v*s*f-e*_*f-h*s*m+e*d*m)*M,t[6]=(v*l*r-a*_*r-v*s*c+e*_*c+a*s*m-e*l*m)*M,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*f+e*l*f)*M,t[8]=x*M,t[9]=(v*u*r-h*E*r-v*n*f+e*E*f+h*n*m-e*u*m)*M,t[10]=(a*E*r-v*o*r+v*n*c-e*E*c-a*n*m+e*o*m)*M,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*f-e*o*f)*M,t[12]=C*M,t[13]=(h*E*s-v*u*s+v*n*d-e*E*d-h*n*_+e*u*_)*M,t[14]=(v*o*s-a*E*s-v*n*l+e*E*l+a*n*_-e*o*_)*M,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*d+e*o*d)*M,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,v=r*u,E=a*h,_=a*u,m=o*u,S=l*c,T=l*h,x=l*u,C=n.x,b=n.y,M=n.z;return s[0]=(1-(E+m))*C,s[1]=(f+x)*C,s[2]=(v-T)*C,s[3]=0,s[4]=(f-x)*b,s[5]=(1-(d+m))*b,s[6]=(_+S)*b,s[7]=0,s[8]=(v+T)*M,s[9]=(_-S)*M,s[10]=(1-(d+E))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=cs.set(s[0],s[1],s[2]).length(),a=cs.set(s[4],s[5],s[6]).length(),o=cs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],mn.copy(this);let c=1/r,h=1/a,u=1/o;return mn.elements[0]*=c,mn.elements[1]*=c,mn.elements[2]*=c,mn.elements[4]*=h,mn.elements[5]*=h,mn.elements[6]*=h,mn.elements[8]*=u,mn.elements[9]*=u,mn.elements[10]*=u,e.setFromRotationMatrix(mn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=$n){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),f,v;if(o===$n)f=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===fa)f=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=$n){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),d=(e+t)*c,f=(n+s)*h,v,E;if(o===$n)v=(a+r)*u,E=-2*u;else if(o===fa)v=r*u,E=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=E,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},cs=new k,mn=new ye,rm=new k(0,0,0),am=new k(1,1,1),ui=new k,Hr=new k,Je=new k,_u=new ye,yu=new bn,Pn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ae(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return _u.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_u,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return yu.setFromEuler(this),this.setFromQuaternion(yu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pn.DEFAULT_ORDER="XYZ";var ur=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},om=0,xu=new k,hs=new bn,zn=new ye,Vr=new k,Zs=new k,lm=new k,cm=new bn,bu=new k(1,0,0),Mu=new k(0,1,0),Su=new k(0,0,1),Eu={type:"added"},hm={type:"removed"},us={type:"childadded",child:null},Oo={type:"childremoved",child:null},He=class i extends Zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=Xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new Pn,n=new bn,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ye},normalMatrix:{value:new Yt}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.multiply(hs),this}rotateOnWorldAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.premultiply(hs),this}rotateX(t){return this.rotateOnAxis(bu,t)}rotateY(t){return this.rotateOnAxis(Mu,t)}rotateZ(t){return this.rotateOnAxis(Su,t)}translateOnAxis(t,e){return xu.copy(t).applyQuaternion(this.quaternion),this.position.add(xu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(bu,t)}translateY(t){return this.translateOnAxis(Mu,t)}translateZ(t){return this.translateOnAxis(Su,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Vr.copy(t):Vr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(Zs,Vr,this.up):zn.lookAt(Vr,Zs,this.up),this.quaternion.setFromRotationMatrix(zn),s&&(zn.extractRotation(s.matrixWorld),hs.setFromRotationMatrix(zn),this.quaternion.premultiply(hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Eu),us.child=t,this.dispatchEvent(us),us.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(hm),Oo.child=t,this.dispatchEvent(Oo),Oo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Eu),us.child=t,this.dispatchEvent(us),us.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,t,lm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,cm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),v=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};He.DEFAULT_UP=new k(0,1,0);He.DEFAULT_MATRIX_AUTO_UPDATE=!0;He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gn=new k,Hn=new k,Fo=new k,Vn=new k,ds=new k,fs=new k,wu=new k,Bo=new k,zo=new k,Ho=new k,Vo=new ce,Go=new ce,Wo=new ce,mi=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),gn.subVectors(t,e),s.cross(gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){gn.subVectors(s,e),Hn.subVectors(n,e),Fo.subVectors(t,e);let a=gn.dot(gn),o=gn.dot(Hn),l=gn.dot(Fo),c=Hn.dot(Hn),h=Hn.dot(Fo),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,v=(a*h-o*l)*d;return r.set(1-f-v,v,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vn.x),l.addScaledVector(a,Vn.y),l.addScaledVector(o,Vn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Vo.setScalar(0),Go.setScalar(0),Wo.setScalar(0),Vo.fromBufferAttribute(t,e),Go.fromBufferAttribute(t,n),Wo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Vo,r.x),a.addScaledVector(Go,r.y),a.addScaledVector(Wo,r.z),a}static isFrontFacing(t,e,n,s){return gn.subVectors(n,e),Hn.subVectors(t,e),gn.cross(Hn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),gn.cross(Hn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ds.subVectors(s,n),fs.subVectors(r,n),Bo.subVectors(t,n);let l=ds.dot(Bo),c=fs.dot(Bo);if(l<=0&&c<=0)return e.copy(n);zo.subVectors(t,s);let h=ds.dot(zo),u=fs.dot(zo);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(ds,a);Ho.subVectors(t,r);let f=ds.dot(Ho),v=fs.dot(Ho);if(v>=0&&f<=v)return e.copy(r);let E=f*c-l*v;if(E<=0&&c>=0&&v<=0)return o=c/(c-v),e.copy(n).addScaledVector(fs,o);let _=h*v-f*u;if(_<=0&&u-h>=0&&f-v>=0)return wu.subVectors(r,s),o=(u-h)/(u-h+(f-v)),e.copy(s).addScaledVector(wu,o);let m=1/(_+E+d);return a=E*m,o=d*m,e.copy(n).addScaledVector(ds,a).addScaledVector(fs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Rd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},Gr={h:0,s:0,l:0};function $o(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Gt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ee.workingColorSpace){if(t=Bc(t,1),e=Ae(e,0,1),n=Ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=$o(a,r,t+1/3),this.g=$o(a,r,t),this.b=$o(a,r,t-1/3)}return ee.toWorkingColorSpace(this,s),this}setStyle(t,e=Xe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){let n=Rd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qn(t.r),this.g=qn(t.g),this.b=qn(t.b),this}copyLinearToSRGB(t){return this.r=ws(t.r),this.g=ws(t.g),this.b=ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return ee.fromWorkingColorSpace(Fe.copy(this),t),Math.round(Ae(Fe.r*255,0,255))*65536+Math.round(Ae(Fe.g*255,0,255))*256+Math.round(Ae(Fe.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.fromWorkingColorSpace(Fe.copy(this),e);let n=Fe.r,s=Fe.g,r=Fe.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.fromWorkingColorSpace(Fe.copy(this),e),t.r=Fe.r,t.g=Fe.g,t.b=Fe.b,t}getStyle(t=Xe){ee.fromWorkingColorSpace(Fe.copy(this),t);let e=Fe.r,n=Fe.g,s=Fe.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(di),this.setHSL(di.h+t,di.s+e,di.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(di),t.getHSL(Gr);let n=sr(di.h,Gr.h,e),s=sr(di.s,Gr.s,e),r=sr(di.l,Gr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fe=new Gt;Gt.NAMES=Rd;var um=0,yi=class extends Zn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=Xn(),this.name="",this.blending=Ss,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ol,this.blendDst=ll,this.blendEquation=Fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=As,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ss,this.stencilZFail=ss,this.stencilZPass=ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ss&&(n.blending=this.blending),this.side!==_i&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ol&&(n.blendSrc=this.blendSrc),this.blendDst!==ll&&(n.blendDst=this.blendDst),this.blendEquation!==Fi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==As&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==lu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ss&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ss&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ss&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Mn=class extends yi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=dd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Te=new k,Wr=new ut,tn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Xl,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Wr.fromBufferAttribute(this,e),Wr.applyMatrix3(t),this.setXY(e,Wr.x,Wr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=_n(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ae(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=_n(e,this.array)),e}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=_n(e,this.array)),e}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=_n(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=_n(e,this.array)),e}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),s=ae(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),s=ae(s,this.array),r=ae(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Xl&&(t.usage=this.usage),t}};var va=class extends tn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var _a=class extends tn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var be=class extends tn{constructor(t,e,n){super(new Float32Array(t),e,n)}},dm=0,cn=new ye,Xo=new He,ps=new k,Qe=new Gi,js=new Gi,Le=new k,nn=class i extends Zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=Xn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ad(t)?_a:va)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return cn.makeRotationFromQuaternion(t),this.applyMatrix4(cn),this}rotateX(t){return cn.makeRotationX(t),this.applyMatrix4(cn),this}rotateY(t){return cn.makeRotationY(t),this.applyMatrix4(cn),this}rotateZ(t){return cn.makeRotationZ(t),this.applyMatrix4(cn),this}translate(t,e,n){return cn.makeTranslation(t,e,n),this.applyMatrix4(cn),this}scale(t,e,n){return cn.makeScale(t,e,n),this.applyMatrix4(cn),this}lookAt(t){return Xo.lookAt(t),Xo.updateMatrix(),this.applyMatrix4(Xo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ps).negate(),this.translate(ps.x,ps.y,ps.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new be(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Qe.setFromBufferAttribute(r),this.morphTargetsRelative?(Le.addVectors(this.boundingBox.min,Qe.min),this.boundingBox.expandByPoint(Le),Le.addVectors(this.boundingBox.max,Qe.max),this.boundingBox.expandByPoint(Le)):(this.boundingBox.expandByPoint(Qe.min),this.boundingBox.expandByPoint(Qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(Qe.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];js.setFromBufferAttribute(o),this.morphTargetsRelative?(Le.addVectors(Qe.min,js.min),Qe.expandByPoint(Le),Le.addVectors(Qe.max,js.max),Qe.expandByPoint(Le)):(Qe.expandByPoint(js.min),Qe.expandByPoint(js.max))}Qe.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Le.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Le));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Le.fromBufferAttribute(o,c),l&&(ps.fromBufferAttribute(t,c),Le.add(ps)),s=Math.max(s,n.distanceToSquared(Le))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let y=0;y<n.count;y++)o[y]=new k,l[y]=new k;let c=new k,h=new k,u=new k,d=new ut,f=new ut,v=new ut,E=new k,_=new k;function m(y,p,g){c.fromBufferAttribute(n,y),h.fromBufferAttribute(n,p),u.fromBufferAttribute(n,g),d.fromBufferAttribute(r,y),f.fromBufferAttribute(r,p),v.fromBufferAttribute(r,g),h.sub(c),u.sub(c),f.sub(d),v.sub(d);let w=1/(f.x*v.y-v.x*f.y);isFinite(w)&&(E.copy(h).multiplyScalar(v.y).addScaledVector(u,-f.y).multiplyScalar(w),_.copy(u).multiplyScalar(f.x).addScaledVector(h,-v.x).multiplyScalar(w),o[y].add(E),o[p].add(E),o[g].add(E),l[y].add(_),l[p].add(_),l[g].add(_))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let y=0,p=S.length;y<p;++y){let g=S[y],w=g.start,P=g.count;for(let U=w,W=w+P;U<W;U+=3)m(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let T=new k,x=new k,C=new k,b=new k;function M(y){C.fromBufferAttribute(s,y),b.copy(C);let p=o[y];T.copy(p),T.sub(C.multiplyScalar(C.dot(p))).normalize(),x.crossVectors(b,p);let w=x.dot(l[y])<0?-1:1;a.setXYZW(y,T.x,T.y,T.z,w)}for(let y=0,p=S.length;y<p;++y){let g=S[y],w=g.start,P=g.count;for(let U=w,W=w+P;U<W;U+=3)M(t.getX(U+0)),M(t.getX(U+1)),M(t.getX(U+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new tn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,h=new k,u=new k;if(t)for(let d=0,f=t.count;d<f;d+=3){let v=t.getX(d+0),E=t.getX(d+1),_=t.getX(d+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,E),a.fromBufferAttribute(e,_),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,E),c.fromBufferAttribute(n,_),o.add(h),l.add(h),c.add(h),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(E,l.x,l.y,l.z),n.setXYZ(_,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Le.fromBufferAttribute(t,e),Le.normalize(),t.setXYZ(e,Le.x,Le.y,Le.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,v=0;for(let E=0,_=l.length;E<_;E++){o.isInterleavedBufferAttribute?f=l[E]*o.data.stride+o.offset:f=l[E]*h;for(let m=0;m<h;m++)d[v++]=c[f++]}return new tn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tu=new ye,Li=new Ls,$r=new hr,Au=new k,Xr=new k,qr=new k,Yr=new k,qo=new k,Zr=new k,Ru=new k,jr=new k,Nt=class extends He{constructor(t=new nn,e=new Mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Zr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(qo.fromBufferAttribute(u,t),a?Zr.addScaledVector(qo,h):Zr.addScaledVector(qo.sub(e),h))}e.add(Zr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$r.copy(n.boundingSphere),$r.applyMatrix4(r),Li.copy(t.ray).recast(t.near),!($r.containsPoint(Li.origin)===!1&&(Li.intersectSphere($r,Au)===null||Li.origin.distanceToSquared(Au)>(t.far-t.near)**2))&&(Tu.copy(r).invert(),Li.copy(t.ray).applyMatrix4(Tu),!(n.boundingBox!==null&&Li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Li)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,E=d.length;v<E;v++){let _=d[v],m=a[_.materialIndex],S=Math.max(_.start,f.start),T=Math.min(o.count,Math.min(_.start+_.count,f.start+f.count));for(let x=S,C=T;x<C;x+=3){let b=o.getX(x),M=o.getX(x+1),y=o.getX(x+2);s=Kr(this,m,t,n,c,h,u,b,M,y),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let v=Math.max(0,f.start),E=Math.min(o.count,f.start+f.count);for(let _=v,m=E;_<m;_+=3){let S=o.getX(_),T=o.getX(_+1),x=o.getX(_+2);s=Kr(this,a,t,n,c,h,u,S,T,x),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,E=d.length;v<E;v++){let _=d[v],m=a[_.materialIndex],S=Math.max(_.start,f.start),T=Math.min(l.count,Math.min(_.start+_.count,f.start+f.count));for(let x=S,C=T;x<C;x+=3){let b=x,M=x+1,y=x+2;s=Kr(this,m,t,n,c,h,u,b,M,y),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let v=Math.max(0,f.start),E=Math.min(l.count,f.start+f.count);for(let _=v,m=E;_<m;_+=3){let S=_,T=_+1,x=_+2;s=Kr(this,a,t,n,c,h,u,S,T,x),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}}};function fm(i,t,e,n,s,r,a,o){let l;if(t.side===qe?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===_i,o),l===null)return null;jr.copy(o),jr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(jr);return c<e.near||c>e.far?null:{distance:c,point:jr.clone(),object:i}}function Kr(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Xr),i.getVertexPosition(l,qr),i.getVertexPosition(c,Yr);let h=fm(i,t,e,n,Xr,qr,Yr,Ru);if(h){let u=new k;mi.getBarycoord(Ru,Xr,qr,Yr,u),s&&(h.uv=mi.getInterpolatedAttribute(s,o,l,c,u,new ut)),r&&(h.uv1=mi.getInterpolatedAttribute(r,o,l,c,u,new ut)),a&&(h.normal=mi.getInterpolatedAttribute(a,o,l,c,u,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new k,materialIndex:0};mi.getNormal(Xr,qr,Yr,d.normal),h.face=d,h.barycoord=u}return h}var ge=class i extends nn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;v("z","y","x",-1,-1,n,e,t,a,r,0),v("z","y","x",1,-1,n,e,-t,a,r,1),v("x","z","y",1,1,t,n,e,s,a,2),v("x","z","y",1,-1,t,n,-e,s,a,3),v("x","y","z",1,-1,t,e,n,s,r,4),v("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new be(c,3)),this.setAttribute("normal",new be(h,3)),this.setAttribute("uv",new be(u,2));function v(E,_,m,S,T,x,C,b,M,y,p){let g=x/M,w=C/y,P=x/2,U=C/2,W=b/2,X=M+1,N=y+1,F=0,V=0,et=new k;for(let Z=0;Z<N;Z++){let ot=Z*w-U;for(let pt=0;pt<X;pt++){let Lt=pt*g-P;et[E]=Lt*S,et[_]=ot*T,et[m]=W,c.push(et.x,et.y,et.z),et[E]=0,et[_]=0,et[m]=b>0?1:-1,h.push(et.x,et.y,et.z),u.push(pt/M),u.push(1-Z/y),F+=1}}for(let Z=0;Z<y;Z++)for(let ot=0;ot<M;ot++){let pt=d+ot+X*Z,Lt=d+ot+X*(Z+1),Q=d+(ot+1)+X*(Z+1),D=d+(ot+1)+X*Z;l.push(pt,Lt,D),l.push(Lt,Q,D),V+=6}o.addGroup(f,V,p),f+=V,d+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Us(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ge(i){let t={};for(let e=0;e<i.length;e++){let n=Us(i[e]);for(let s in n)t[s]=n[s]}return t}function pm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Cd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var mm={clone:Us,merge:Ge},gm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,In=class extends yi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gm,this.fragmentShader=vm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Us(t.uniforms),this.uniformsGroups=pm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ya=class extends He{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=$n}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},fi=new k,Cu=new ut,Pu=new ut,Be=class extends ya{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=cr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ir*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return cr*2*Math.atan(Math.tan(ir*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(fi.x,fi.y).multiplyScalar(-t/fi.z),fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fi.x,fi.y).multiplyScalar(-t/fi.z)}getViewSize(t,e){return this.getViewBounds(t,Cu,Pu),e.subVectors(Pu,Cu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ir*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ms=-90,gs=1,jl=class extends He{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Be(ms,gs,t,e);s.layers=this.layers,this.add(s);let r=new Be(ms,gs,t,e);r.layers=this.layers,this.add(r);let a=new Be(ms,gs,t,e);a.layers=this.layers,this.add(a);let o=new Be(ms,gs,t,e);o.layers=this.layers,this.add(o);let l=new Be(ms,gs,t,e);l.layers=this.layers,this.add(l);let c=new Be(ms,gs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===$n)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===fa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let E=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=E,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},xa=class extends en{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Rs,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Kl=class extends jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new xa(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Cn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ge(5,5,5),r=new In({name:"CubemapFromEquirect",uniforms:Us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qe,blending:gi});r.uniforms.tEquirect.value=e;let a=new Nt(s,r),o=e.minFilter;return e.minFilter===Hi&&(e.minFilter=Cn),new jl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Yo=new k,_m=new k,ym=new Yt,vn=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Yo.subVectors(n,e).cross(_m.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Yo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ym.getNormalMatrix(t),s=this.coplanarPoint(Yo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ui=new hr,Jr=new k,dr=class{constructor(t=new vn,e=new vn,n=new vn,s=new vn,r=new vn,a=new vn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=$n){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],v=s[9],E=s[10],_=s[11],m=s[12],S=s[13],T=s[14],x=s[15];if(n[0].setComponents(l-r,d-c,_-f,x-m).normalize(),n[1].setComponents(l+r,d+c,_+f,x+m).normalize(),n[2].setComponents(l+a,d+h,_+v,x+S).normalize(),n[3].setComponents(l-a,d-h,_-v,x-S).normalize(),n[4].setComponents(l-o,d-u,_-E,x-T).normalize(),e===$n)n[5].setComponents(l+o,d+u,_+E,x+T).normalize();else if(e===fa)n[5].setComponents(o,u,E,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(t){return Ui.center.set(0,0,0),Ui.radius=.7071067811865476,Ui.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Jr.x=s.normal.x>0?t.max.x:t.min.x,Jr.y=s.normal.y>0?t.max.y:t.min.y,Jr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Jr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Pd(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function xm(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,v)=>f.start-v.start);let d=0;for(let f=1;f<u.length;f++){let v=u[d],E=u[f];E.start<=v.start+v.count+1?v.count=Math.max(v.count,E.start+E.count-v.start):(++d,u[d]=E)}u.length=d+1;for(let f=0,v=u.length;f<v;f++){let E=u[f];i.bufferSubData(c,E.start*h.BYTES_PER_ELEMENT,h,E.start,E.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var xi=class i extends nn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],v=[],E=[],_=[];for(let m=0;m<h;m++){let S=m*d-a;for(let T=0;T<c;T++){let x=T*u-r;v.push(x,-S,0),E.push(0,0,1),_.push(T/o),_.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<o;S++){let T=S+c*m,x=S+c*(m+1),C=S+1+c*(m+1),b=S+1+c*m;f.push(T,x,b),f.push(x,C,b)}this.setIndex(f),this.setAttribute("position",new be(v,3)),this.setAttribute("normal",new be(E,3)),this.setAttribute("uv",new be(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},bm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Sm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Em=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Am=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Rm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Pm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Im=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Um=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,km=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Hm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Vm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Gm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Wm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,$m=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Xm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,qm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ym=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Km="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,tg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,eg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ng=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ig=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,sg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ag=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,og=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,cg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ug=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,fg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,pg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_g=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,yg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,xg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,bg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Mg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Eg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ag=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Pg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ig=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ug=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ng=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Og=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Bg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,zg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Gg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Wg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$g=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,jg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,t0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,e0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,n0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,i0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,s0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,r0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,a0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,o0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,l0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,c0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,h0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,u0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,d0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,f0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,p0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,m0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,g0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,v0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,_0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,y0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,x0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,b0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,A0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,R0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,C0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,P0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,I0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,L0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,U0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,k0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,N0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,O0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,F0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,B0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,z0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,H0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,V0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,G0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,W0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,$0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,X0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,q0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Y0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Z0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,j0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,K0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,J0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Q0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,jt={alphahash_fragment:bm,alphahash_pars_fragment:Mm,alphamap_fragment:Sm,alphamap_pars_fragment:Em,alphatest_fragment:wm,alphatest_pars_fragment:Tm,aomap_fragment:Am,aomap_pars_fragment:Rm,batching_pars_vertex:Cm,batching_vertex:Pm,begin_vertex:Im,beginnormal_vertex:Dm,bsdfs:Lm,iridescence_fragment:Um,bumpmap_pars_fragment:km,clipping_planes_fragment:Nm,clipping_planes_pars_fragment:Om,clipping_planes_pars_vertex:Fm,clipping_planes_vertex:Bm,color_fragment:zm,color_pars_fragment:Hm,color_pars_vertex:Vm,color_vertex:Gm,common:Wm,cube_uv_reflection_fragment:$m,defaultnormal_vertex:Xm,displacementmap_pars_vertex:qm,displacementmap_vertex:Ym,emissivemap_fragment:Zm,emissivemap_pars_fragment:jm,colorspace_fragment:Km,colorspace_pars_fragment:Jm,envmap_fragment:Qm,envmap_common_pars_fragment:tg,envmap_pars_fragment:eg,envmap_pars_vertex:ng,envmap_physical_pars_fragment:fg,envmap_vertex:ig,fog_vertex:sg,fog_pars_vertex:rg,fog_fragment:ag,fog_pars_fragment:og,gradientmap_pars_fragment:lg,lightmap_pars_fragment:cg,lights_lambert_fragment:hg,lights_lambert_pars_fragment:ug,lights_pars_begin:dg,lights_toon_fragment:pg,lights_toon_pars_fragment:mg,lights_phong_fragment:gg,lights_phong_pars_fragment:vg,lights_physical_fragment:_g,lights_physical_pars_fragment:yg,lights_fragment_begin:xg,lights_fragment_maps:bg,lights_fragment_end:Mg,logdepthbuf_fragment:Sg,logdepthbuf_pars_fragment:Eg,logdepthbuf_pars_vertex:wg,logdepthbuf_vertex:Tg,map_fragment:Ag,map_pars_fragment:Rg,map_particle_fragment:Cg,map_particle_pars_fragment:Pg,metalnessmap_fragment:Ig,metalnessmap_pars_fragment:Dg,morphinstance_vertex:Lg,morphcolor_vertex:Ug,morphnormal_vertex:kg,morphtarget_pars_vertex:Ng,morphtarget_vertex:Og,normal_fragment_begin:Fg,normal_fragment_maps:Bg,normal_pars_fragment:zg,normal_pars_vertex:Hg,normal_vertex:Vg,normalmap_pars_fragment:Gg,clearcoat_normal_fragment_begin:Wg,clearcoat_normal_fragment_maps:$g,clearcoat_pars_fragment:Xg,iridescence_pars_fragment:qg,opaque_fragment:Yg,packing:Zg,premultiplied_alpha_fragment:jg,project_vertex:Kg,dithering_fragment:Jg,dithering_pars_fragment:Qg,roughnessmap_fragment:t0,roughnessmap_pars_fragment:e0,shadowmap_pars_fragment:n0,shadowmap_pars_vertex:i0,shadowmap_vertex:s0,shadowmask_pars_fragment:r0,skinbase_vertex:a0,skinning_pars_vertex:o0,skinning_vertex:l0,skinnormal_vertex:c0,specularmap_fragment:h0,specularmap_pars_fragment:u0,tonemapping_fragment:d0,tonemapping_pars_fragment:f0,transmission_fragment:p0,transmission_pars_fragment:m0,uv_pars_fragment:g0,uv_pars_vertex:v0,uv_vertex:_0,worldpos_vertex:y0,background_vert:x0,background_frag:b0,backgroundCube_vert:M0,backgroundCube_frag:S0,cube_vert:E0,cube_frag:w0,depth_vert:T0,depth_frag:A0,distanceRGBA_vert:R0,distanceRGBA_frag:C0,equirect_vert:P0,equirect_frag:I0,linedashed_vert:D0,linedashed_frag:L0,meshbasic_vert:U0,meshbasic_frag:k0,meshlambert_vert:N0,meshlambert_frag:O0,meshmatcap_vert:F0,meshmatcap_frag:B0,meshnormal_vert:z0,meshnormal_frag:H0,meshphong_vert:V0,meshphong_frag:G0,meshphysical_vert:W0,meshphysical_frag:$0,meshtoon_vert:X0,meshtoon_frag:q0,points_vert:Y0,points_frag:Z0,shadow_vert:j0,shadow_frag:K0,sprite_vert:J0,sprite_frag:Q0},ft={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Rn={basic:{uniforms:Ge([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:Ge([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Gt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:Ge([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:Ge([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:Ge([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new Gt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:Ge([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:Ge([ft.points,ft.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:Ge([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:Ge([ft.common,ft.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:Ge([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:Ge([ft.sprite,ft.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:Ge([ft.common,ft.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:Ge([ft.lights,ft.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Rn.physical={uniforms:Ge([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var Qr={r:0,b:0,g:0},ki=new Pn,tv=new ye;function ev(i,t,e,n,s,r,a){let o=new Gt(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function v(S){let T=S.isScene===!0?S.background:null;return T&&T.isTexture&&(T=(S.backgroundBlurriness>0?e:t).get(T)),T}function E(S){let T=!1,x=v(S);x===null?m(o,l):x&&x.isColor&&(m(x,1),T=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||T)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(S,T){let x=v(T);x&&(x.isCubeTexture||x.mapping===Wa)?(h===void 0&&(h=new Nt(new ge(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:Us(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,b,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ki.copy(T.backgroundRotation),ki.x*=-1,ki.y*=-1,ki.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ki.y*=-1,ki.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(tv.makeRotationFromEuler(ki)),h.material.toneMapped=ee.getTransfer(x.colorSpace)!==le,(u!==x||d!==x.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,f=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Nt(new xi(2,2),new In({name:"BackgroundMaterial",uniforms:Us(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=ee.getTransfer(x.colorSpace)!==le,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,f=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function m(S,T){S.getRGB(Qr,Cd(i)),n.buffers.color.setClear(Qr.r,Qr.g,Qr.b,T,a)}return{getClearColor:function(){return o},setClearColor:function(S,T=1){o.set(S),l=T,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,m(o,l)},render:E,addToRenderList:_}}function nv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(g,w,P,U,W){let X=!1,N=u(U,P,w);r!==N&&(r=N,c(r.object)),X=f(g,U,P,W),X&&v(g,U,P,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,x(g,w,P,U),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return i.createVertexArray()}function c(g){return i.bindVertexArray(g)}function h(g){return i.deleteVertexArray(g)}function u(g,w,P){let U=P.wireframe===!0,W=n[g.id];W===void 0&&(W={},n[g.id]=W);let X=W[w.id];X===void 0&&(X={},W[w.id]=X);let N=X[U];return N===void 0&&(N=d(l()),X[U]=N),N}function d(g){let w=[],P=[],U=[];for(let W=0;W<e;W++)w[W]=0,P[W]=0,U[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:P,attributeDivisors:U,object:g,attributes:{},index:null}}function f(g,w,P,U){let W=r.attributes,X=w.attributes,N=0,F=P.getAttributes();for(let V in F)if(F[V].location>=0){let Z=W[V],ot=X[V];if(ot===void 0&&(V==="instanceMatrix"&&g.instanceMatrix&&(ot=g.instanceMatrix),V==="instanceColor"&&g.instanceColor&&(ot=g.instanceColor)),Z===void 0||Z.attribute!==ot||ot&&Z.data!==ot.data)return!0;N++}return r.attributesNum!==N||r.index!==U}function v(g,w,P,U){let W={},X=w.attributes,N=0,F=P.getAttributes();for(let V in F)if(F[V].location>=0){let Z=X[V];Z===void 0&&(V==="instanceMatrix"&&g.instanceMatrix&&(Z=g.instanceMatrix),V==="instanceColor"&&g.instanceColor&&(Z=g.instanceColor));let ot={};ot.attribute=Z,Z&&Z.data&&(ot.data=Z.data),W[V]=ot,N++}r.attributes=W,r.attributesNum=N,r.index=U}function E(){let g=r.newAttributes;for(let w=0,P=g.length;w<P;w++)g[w]=0}function _(g){m(g,0)}function m(g,w){let P=r.newAttributes,U=r.enabledAttributes,W=r.attributeDivisors;P[g]=1,U[g]===0&&(i.enableVertexAttribArray(g),U[g]=1),W[g]!==w&&(i.vertexAttribDivisor(g,w),W[g]=w)}function S(){let g=r.newAttributes,w=r.enabledAttributes;for(let P=0,U=w.length;P<U;P++)w[P]!==g[P]&&(i.disableVertexAttribArray(P),w[P]=0)}function T(g,w,P,U,W,X,N){N===!0?i.vertexAttribIPointer(g,w,P,W,X):i.vertexAttribPointer(g,w,P,U,W,X)}function x(g,w,P,U){E();let W=U.attributes,X=P.getAttributes(),N=w.defaultAttributeValues;for(let F in X){let V=X[F];if(V.location>=0){let et=W[F];if(et===void 0&&(F==="instanceMatrix"&&g.instanceMatrix&&(et=g.instanceMatrix),F==="instanceColor"&&g.instanceColor&&(et=g.instanceColor)),et!==void 0){let Z=et.normalized,ot=et.itemSize,pt=t.get(et);if(pt===void 0)continue;let Lt=pt.buffer,Q=pt.type,D=pt.bytesPerElement,z=Q===i.INT||Q===i.UNSIGNED_INT||et.gpuType===Lc;if(et.isInterleavedBufferAttribute){let O=et.data,q=O.stride,j=et.offset;if(O.isInstancedInterleavedBuffer){for(let it=0;it<V.locationSize;it++)m(V.location+it,O.meshPerAttribute);g.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let it=0;it<V.locationSize;it++)_(V.location+it);i.bindBuffer(i.ARRAY_BUFFER,Lt);for(let it=0;it<V.locationSize;it++)T(V.location+it,ot/V.locationSize,Q,Z,q*D,(j+ot/V.locationSize*it)*D,z)}else{if(et.isInstancedBufferAttribute){for(let O=0;O<V.locationSize;O++)m(V.location+O,et.meshPerAttribute);g.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let O=0;O<V.locationSize;O++)_(V.location+O);i.bindBuffer(i.ARRAY_BUFFER,Lt);for(let O=0;O<V.locationSize;O++)T(V.location+O,ot/V.locationSize,Q,Z,ot*D,ot/V.locationSize*O*D,z)}}else if(N!==void 0){let Z=N[F];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(V.location,Z);break;case 3:i.vertexAttrib3fv(V.location,Z);break;case 4:i.vertexAttrib4fv(V.location,Z);break;default:i.vertexAttrib1fv(V.location,Z)}}}}S()}function C(){y();for(let g in n){let w=n[g];for(let P in w){let U=w[P];for(let W in U)h(U[W].object),delete U[W];delete w[P]}delete n[g]}}function b(g){if(n[g.id]===void 0)return;let w=n[g.id];for(let P in w){let U=w[P];for(let W in U)h(U[W].object),delete U[W];delete w[P]}delete n[g.id]}function M(g){for(let w in n){let P=n[w];if(P[g.id]===void 0)continue;let U=P[g.id];for(let W in U)h(U[W].object),delete U[W];delete P[g.id]}}function y(){p(),a=!0,r!==s&&(r=s,c(r.object))}function p(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:y,resetDefaultState:p,dispose:C,releaseStatesOfGeometry:b,releaseStatesOfProgram:M,initAttributes:E,enableAttribute:_,disableUnusedAttributes:S}}function iv(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let v=0;v<u;v++)f+=h[v];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let v=0;v<c.length;v++)a(c[v],h[v],d[v]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let v=0;for(let E=0;E<u;E++)v+=h[E]*d[E];e.update(v,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function sv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(M){return!(M!==yn&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(M){let y=M===_r&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==Yn&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&M!==Wn&&!y)}function l(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=v>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:v,maxTextureSize:E,maxCubemapSize:_,maxAttributes:m,maxVertexUniforms:S,maxVaryings:T,maxFragmentUniforms:x,vertexTextures:C,maxSamples:b}}function rv(i){let t=this,e=null,n=0,s=!1,r=!1,a=new vn,o=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let v=u.clippingPlanes,E=u.clipIntersection,_=u.clipShadows,m=i.get(u);if(!s||v===null||v.length===0||r&&!_)r?h(null):c();else{let S=r?0:n,T=S*4,x=m.clippingState||null;l.value=x,x=h(v,d,T,f);for(let C=0;C!==T;++C)x[C]=e[C];m.clippingState=x,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,v){let E=u!==null?u.length:0,_=null;if(E!==0){if(_=l.value,v!==!0||_===null){let m=f+E*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(_===null||_.length<m)&&(_=new Float32Array(m));for(let T=0,x=f;T!==E;++T,x+=4)a.copy(u[T]).applyMatrix4(S,o),a.normal.toArray(_,x),_[x+3]=a.constant}l.value=_,l.needsUpdate=!0}return t.numPlanes=E,t.numIntersection=0,_}}function av(i){let t=new WeakMap;function e(a,o){return o===gl?a.mapping=Rs:o===vl&&(a.mapping=Cs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===gl||o===vl)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Kl(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ba=class extends ya{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ms=4,Iu=[.125,.215,.35,.446,.526,.582],Bi=20,Zo=new ba,Du=new Gt,jo=null,Ko=0,Jo=0,Qo=!1,Oi=(1+Math.sqrt(5))/2,vs=1/Oi,Lu=[new k(-Oi,vs,0),new k(Oi,vs,0),new k(-vs,0,Oi),new k(vs,0,Oi),new k(0,Oi,-vs),new k(0,Oi,vs),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],Ma=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){jo=this._renderer.getRenderTarget(),Ko=this._renderer.getActiveCubeFace(),Jo=this._renderer.getActiveMipmapLevel(),Qo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ku(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(jo,Ko,Jo),this._renderer.xr.enabled=Qo,t.scissorTest=!1,ta(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Rs||t.mapping===Cs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),jo=this._renderer.getRenderTarget(),Ko=this._renderer.getActiveCubeFace(),Jo=this._renderer.getActiveMipmapLevel(),Qo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:_r,format:yn,colorSpace:Os,depthBuffer:!1},s=Uu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Uu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ov(r)),this._blurMaterial=lv(r,t,e)}return s}_compileMaterial(t){let e=new Nt(this._lodPlanes[0],t);this._renderer.compile(e,Zo)}_sceneToCubeUV(t,e,n,s){let o=new Be(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Du),h.toneMapping=vi,h.autoClear=!1;let f=new Mn({name:"PMREM.Background",side:qe,depthWrite:!1,depthTest:!1}),v=new Nt(new ge,f),E=!1,_=t.background;_?_.isColor&&(f.color.copy(_),t.background=null,E=!0):(f.color.copy(Du),E=!0);for(let m=0;m<6;m++){let S=m%3;S===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):S===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));let T=this._cubeSize;ta(s,S*T,m>2?T:0,T,T),h.setRenderTarget(s),E&&h.render(v,o),h.render(t,o)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=_}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Rs||t.mapping===Cs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ku());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Nt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;ta(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Zo)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Lu[(s-r-1)%Lu.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Nt(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Bi-1),E=r/v,_=isFinite(r)?1+Math.floor(h*E):Bi;_>Bi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${Bi}`);let m=[],S=0;for(let M=0;M<Bi;++M){let y=M/E,p=Math.exp(-y*y/2);m.push(p),M===0?S+=p:M<_&&(S+=2*p)}for(let M=0;M<m.length;M++)m[M]=m[M]/S;d.envMap.value=t.texture,d.samples.value=_,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:T}=this;d.dTheta.value=v,d.mipInt.value=T-n;let x=this._sizeLods[s],C=3*x*(s>T-Ms?s-T+Ms:0),b=4*(this._cubeSize-x);ta(e,C,b,3*x,2*x),l.setRenderTarget(e),l.render(u,Zo)}};function ov(i){let t=[],e=[],n=[],s=i,r=i-Ms+1+Iu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Ms?l=Iu[a-i+Ms-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,v=6,E=3,_=2,m=1,S=new Float32Array(E*v*f),T=new Float32Array(_*v*f),x=new Float32Array(m*v*f);for(let b=0;b<f;b++){let M=b%3*2/3-1,y=b>2?0:-1,p=[M,y,0,M+2/3,y,0,M+2/3,y+1,0,M,y,0,M+2/3,y+1,0,M,y+1,0];S.set(p,E*v*b),T.set(d,_*v*b);let g=[b,b,b,b,b,b];x.set(g,m*v*b)}let C=new nn;C.setAttribute("position",new tn(S,E)),C.setAttribute("uv",new tn(T,_)),C.setAttribute("faceIndex",new tn(x,m)),t.push(C),s>Ms&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Uu(i,t,e){let n=new jn(i,t,e);return n.texture.mapping=Wa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ta(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function lv(i,t,e){let n=new Float32Array(Bi),s=new k(0,1,0);return new In({name:"SphericalGaussianBlur",defines:{n:Bi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function ku(){return new In({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Nu(){return new In({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function zc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function cv(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===gl||l===vl,h=l===Rs||l===Cs;if(c||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Ma(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Ma(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function hv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&er("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function uv(i,t,e,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let v in d.attributes)t.remove(d.attributes[v]);for(let v in d.morphAttributes){let E=d.morphAttributes[v];for(let _=0,m=E.length;_<m;_++)t.remove(E[_])}d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let v in d)t.update(d[v],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let v in f){let E=f[v];for(let _=0,m=E.length;_<m;_++)t.update(E[_],i.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,v=u.attributes.position,E=0;if(f!==null){let S=f.array;E=f.version;for(let T=0,x=S.length;T<x;T+=3){let C=S[T+0],b=S[T+1],M=S[T+2];d.push(C,b,b,M,M,C)}}else if(v!==void 0){let S=v.array;E=v.version;for(let T=0,x=S.length/3-1;T<x;T+=3){let C=T+0,b=T+1,M=T+2;d.push(C,b,b,M,M,C)}}else return;let _=new(Ad(d)?_a:va)(d,1);_.version=E;let m=r.get(u);m&&t.remove(m),r.set(u,_)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function dv(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),e.update(f,n,1)}function c(d,f,v){v!==0&&(i.drawElementsInstanced(n,f,r,d*a,v),e.update(f,n,v))}function h(d,f,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,v);let _=0;for(let m=0;m<v;m++)_+=f[m];e.update(_,n,1)}function u(d,f,v,E){if(v===0)return;let _=t.get("WEBGL_multi_draw");if(_===null)for(let m=0;m<d.length;m++)c(d[m]/a,f[m],E[m]);else{_.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,E,0,v);let m=0;for(let S=0;S<v;S++)m+=f[S]*E[S];e.update(m,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function fv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function pv(i,t,e){let n=new WeakMap,s=new ce;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let p=function(){M.dispose(),n.delete(o),o.removeEventListener("dispose",p)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,E=o.morphAttributes.color!==void 0,_=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],T=0;f===!0&&(T=1),v===!0&&(T=2),E===!0&&(T=3);let x=o.attributes.position.count*T,C=1;x>t.maxTextureSize&&(C=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let b=new Float32Array(x*C*4*u),M=new ga(b,x,C,u);M.type=Wn,M.needsUpdate=!0;let y=T*4;for(let g=0;g<u;g++){let w=_[g],P=m[g],U=S[g],W=x*C*4*g;for(let X=0;X<w.count;X++){let N=X*y;f===!0&&(s.fromBufferAttribute(w,X),b[W+N+0]=s.x,b[W+N+1]=s.y,b[W+N+2]=s.z,b[W+N+3]=0),v===!0&&(s.fromBufferAttribute(P,X),b[W+N+4]=s.x,b[W+N+5]=s.y,b[W+N+6]=s.z,b[W+N+7]=0),E===!0&&(s.fromBufferAttribute(U,X),b[W+N+8]=s.x,b[W+N+9]=s.y,b[W+N+10]=s.z,b[W+N+11]=U.itemSize===4?s.w:1)}}d={count:u,texture:M,size:new ut(x,C)},n.set(o,d),o.addEventListener("dispose",p)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let E=0;E<c.length;E++)f+=c[E];let v=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function mv(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Sa=class extends en{constructor(t,e,n,s,r,a,o,l,c,h=Es){if(h!==Es&&h!==Ds)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Es&&(n=Vi),n===void 0&&h===Ds&&(n=Is),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:xn,this.minFilter=l!==void 0?l:xn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Id=new en,Ou=new Sa(1,1),Dd=new ga,Ld=new Zl,Ud=new xa,Fu=[],Bu=[],zu=new Float32Array(16),Hu=new Float32Array(9),Vu=new Float32Array(4);function Fs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Fu[s];if(r===void 0&&(r=new Float32Array(s),Fu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ce(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Pe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Xa(i,t){let e=Bu[t];e===void 0&&(e=new Int32Array(t),Bu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function gv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function vv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2fv(this.addr,t),Pe(e,t)}}function _v(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;i.uniform3fv(this.addr,t),Pe(e,t)}}function yv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4fv(this.addr,t),Pe(e,t)}}function xv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,n))return;Vu.set(n),i.uniformMatrix2fv(this.addr,!1,Vu),Pe(e,n)}}function bv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,n))return;Hu.set(n),i.uniformMatrix3fv(this.addr,!1,Hu),Pe(e,n)}}function Mv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,n))return;zu.set(n),i.uniformMatrix4fv(this.addr,!1,zu),Pe(e,n)}}function Sv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ev(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2iv(this.addr,t),Pe(e,t)}}function wv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3iv(this.addr,t),Pe(e,t)}}function Tv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4iv(this.addr,t),Pe(e,t)}}function Av(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Rv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2uiv(this.addr,t),Pe(e,t)}}function Cv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3uiv(this.addr,t),Pe(e,t)}}function Pv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4uiv(this.addr,t),Pe(e,t)}}function Iv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ou.compareFunction=wd,r=Ou):r=Id,e.setTexture2D(t||r,s)}function Dv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ld,s)}function Lv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Ud,s)}function Uv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Dd,s)}function kv(i){switch(i){case 5126:return gv;case 35664:return vv;case 35665:return _v;case 35666:return yv;case 35674:return xv;case 35675:return bv;case 35676:return Mv;case 5124:case 35670:return Sv;case 35667:case 35671:return Ev;case 35668:case 35672:return wv;case 35669:case 35673:return Tv;case 5125:return Av;case 36294:return Rv;case 36295:return Cv;case 36296:return Pv;case 35678:case 36198:case 36298:case 36306:case 35682:return Iv;case 35679:case 36299:case 36307:return Dv;case 35680:case 36300:case 36308:case 36293:return Lv;case 36289:case 36303:case 36311:case 36292:return Uv}}function Nv(i,t){i.uniform1fv(this.addr,t)}function Ov(i,t){let e=Fs(t,this.size,2);i.uniform2fv(this.addr,e)}function Fv(i,t){let e=Fs(t,this.size,3);i.uniform3fv(this.addr,e)}function Bv(i,t){let e=Fs(t,this.size,4);i.uniform4fv(this.addr,e)}function zv(i,t){let e=Fs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Hv(i,t){let e=Fs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Vv(i,t){let e=Fs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Gv(i,t){i.uniform1iv(this.addr,t)}function Wv(i,t){i.uniform2iv(this.addr,t)}function $v(i,t){i.uniform3iv(this.addr,t)}function Xv(i,t){i.uniform4iv(this.addr,t)}function qv(i,t){i.uniform1uiv(this.addr,t)}function Yv(i,t){i.uniform2uiv(this.addr,t)}function Zv(i,t){i.uniform3uiv(this.addr,t)}function jv(i,t){i.uniform4uiv(this.addr,t)}function Kv(i,t,e){let n=this.cache,s=t.length,r=Xa(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Id,r[a])}function Jv(i,t,e){let n=this.cache,s=t.length,r=Xa(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ld,r[a])}function Qv(i,t,e){let n=this.cache,s=t.length,r=Xa(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Ud,r[a])}function t_(i,t,e){let n=this.cache,s=t.length,r=Xa(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Dd,r[a])}function e_(i){switch(i){case 5126:return Nv;case 35664:return Ov;case 35665:return Fv;case 35666:return Bv;case 35674:return zv;case 35675:return Hv;case 35676:return Vv;case 5124:case 35670:return Gv;case 35667:case 35671:return Wv;case 35668:case 35672:return $v;case 35669:case 35673:return Xv;case 5125:return qv;case 36294:return Yv;case 36295:return Zv;case 36296:return jv;case 35678:case 36198:case 36298:case 36306:case 35682:return Kv;case 35679:case 36299:case 36307:return Jv;case 35680:case 36300:case 36308:case 36293:return Qv;case 36289:case 36303:case 36311:case 36292:return t_}}var Jl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=kv(e.type)}},Ql=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=e_(e.type)}},tc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},tl=/(\w+)(\])?(\[|\.)?/g;function Gu(i,t){i.seq.push(t),i.map[t.id]=t}function n_(i,t,e){let n=i.name,s=n.length;for(tl.lastIndex=0;;){let r=tl.exec(n),a=tl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Gu(e,c===void 0?new Jl(o,i,t):new Ql(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new tc(o),Gu(e,u)),e=u}}}var Ts=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);n_(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Wu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var i_=37297,s_=0;function r_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var $u=new Yt;function a_(i){ee._getMatrix($u,ee.workingColorSpace,i);let t=`mat3( ${$u.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(i)){case $a:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Xu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+r_(i.getShaderSource(t),a)}else return s}function o_(i,t){let e=a_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function l_(i,t){let e;switch(t){case yp:e="Linear";break;case xp:e="Reinhard";break;case bp:e="Cineon";break;case Dc:e="ACESFilmic";break;case Sp:e="AgX";break;case Ep:e="Neutral";break;case Mp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ea=new k;function c_(){ee.getLuminanceCoefficients(ea);let i=ea.x.toFixed(4),t=ea.y.toFixed(4),e=ea.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function h_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(nr).join(`
`)}function u_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function d_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function nr(i){return i!==""}function qu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Yu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var f_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ec(i){return i.replace(f_,m_)}var p_=new Map;function m_(i,t){let e=jt[t];if(e===void 0){let n=p_.get(t);if(n!==void 0)e=jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ec(e)}var g_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zu(i){return i.replace(g_,v_)}function v_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ju(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function __(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ud?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ic?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Gn&&(t="SHADOWMAP_TYPE_VSM"),t}function y_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Rs:case Cs:t="ENVMAP_TYPE_CUBE";break;case Wa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function x_(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Cs:t="ENVMAP_MODE_REFRACTION";break}return t}function b_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case dd:t="ENVMAP_BLENDING_MULTIPLY";break;case vp:t="ENVMAP_BLENDING_MIX";break;case _p:t="ENVMAP_BLENDING_ADD";break}return t}function M_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function S_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=__(e),c=y_(e),h=x_(e),u=b_(e),d=M_(e),f=h_(e),v=u_(r),E=s.createProgram(),_,m,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(nr).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(nr).join(`
`),m.length>0&&(m+=`
`)):(_=[ju(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(nr).join(`
`),m=[ju(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vi?"#define TONE_MAPPING":"",e.toneMapping!==vi?jt.tonemapping_pars_fragment:"",e.toneMapping!==vi?l_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,o_("linearToOutputTexel",e.outputColorSpace),c_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(nr).join(`
`)),a=ec(a),a=qu(a,e),a=Yu(a,e),o=ec(o),o=qu(o,e),o=Yu(o,e),a=Zu(a),o=Zu(o),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===cu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===cu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let T=S+_+a,x=S+m+o,C=Wu(s,s.VERTEX_SHADER,T),b=Wu(s,s.FRAGMENT_SHADER,x);s.attachShader(E,C),s.attachShader(E,b),e.index0AttributeName!==void 0?s.bindAttribLocation(E,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(E,0,"position"),s.linkProgram(E);function M(w){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(E).trim(),U=s.getShaderInfoLog(C).trim(),W=s.getShaderInfoLog(b).trim(),X=!0,N=!0;if(s.getProgramParameter(E,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,E,C,b);else{let F=Xu(s,C,"vertex"),V=Xu(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(E,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+P+`
`+F+`
`+V)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(U===""||W==="")&&(N=!1);N&&(w.diagnostics={runnable:X,programLog:P,vertexShader:{log:U,prefix:_},fragmentShader:{log:W,prefix:m}})}s.deleteShader(C),s.deleteShader(b),y=new Ts(s,E),p=d_(s,E)}let y;this.getUniforms=function(){return y===void 0&&M(this),y};let p;this.getAttributes=function(){return p===void 0&&M(this),p};let g=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return g===!1&&(g=s.getProgramParameter(E,i_)),g},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(E),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=s_++,this.cacheKey=t,this.usedTimes=1,this.program=E,this.vertexShader=C,this.fragmentShader=b,this}var E_=0,nc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ic(t),e.set(t,n)),n}},ic=class{constructor(t){this.id=E_++,this.code=t,this.usedTimes=0}};function w_(i,t,e,n,s,r,a){let o=new ur,l=new nc,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(p){return c.add(p),p===0?"uv":`uv${p}`}function _(p,g,w,P,U){let W=P.fog,X=U.geometry,N=p.isMeshStandardMaterial?P.environment:null,F=(p.isMeshStandardMaterial?e:t).get(p.envMap||N),V=F&&F.mapping===Wa?F.image.height:null,et=v[p.type];p.precision!==null&&(f=s.getMaxPrecision(p.precision),f!==p.precision&&console.warn("THREE.WebGLProgram.getParameters:",p.precision,"not supported, using",f,"instead."));let Z=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ot=Z!==void 0?Z.length:0,pt=0;X.morphAttributes.position!==void 0&&(pt=1),X.morphAttributes.normal!==void 0&&(pt=2),X.morphAttributes.color!==void 0&&(pt=3);let Lt,Q,D,z;if(et){let re=Rn[et];Lt=re.vertexShader,Q=re.fragmentShader}else Lt=p.vertexShader,Q=p.fragmentShader,l.update(p),D=l.getVertexShaderID(p),z=l.getFragmentShaderID(p);let O=i.getRenderTarget(),q=i.state.buffers.depth.getReversed(),j=U.isInstancedMesh===!0,it=U.isBatchedMesh===!0,mt=!!p.map,ct=!!p.matcap,Bt=!!F,B=!!p.aoMap,Ct=!!p.lightMap,zt=!!p.bumpMap,Ht=!!p.normalMap,Ot=!!p.displacementMap,oe=!!p.emissiveMap,Ut=!!p.metalnessMap,I=!!p.roughnessMap,A=p.anisotropy>0,Y=p.clearcoat>0,st=p.dispersion>0,at=p.iridescence>0,nt=p.sheen>0,It=p.transmission>0,vt=A&&!!p.anisotropyMap,bt=Y&&!!p.clearcoatMap,Qt=Y&&!!p.clearcoatNormalMap,lt=Y&&!!p.clearcoatRoughnessMap,Mt=at&&!!p.iridescenceMap,Ft=at&&!!p.iridescenceThicknessMap,Vt=nt&&!!p.sheenColorMap,St=nt&&!!p.sheenRoughnessMap,Jt=!!p.specularMap,Zt=!!p.specularColorMap,pe=!!p.specularIntensityMap,H=It&&!!p.transmissionMap,gt=It&&!!p.thicknessMap,tt=!!p.gradientMap,rt=!!p.alphaMap,xt=p.alphaTest>0,_t=!!p.alphaHash,Xt=!!p.extensions,Se=vi;p.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Se=i.toneMapping);let Ue={shaderID:et,shaderType:p.type,shaderName:p.name,vertexShader:Lt,fragmentShader:Q,defines:p.defines,customVertexShaderID:D,customFragmentShaderID:z,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:f,batching:it,batchingColor:it&&U._colorsTexture!==null,instancing:j,instancingColor:j&&U.instanceColor!==null,instancingMorph:j&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:O===null?i.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Os,alphaToCoverage:!!p.alphaToCoverage,map:mt,matcap:ct,envMap:Bt,envMapMode:Bt&&F.mapping,envMapCubeUVHeight:V,aoMap:B,lightMap:Ct,bumpMap:zt,normalMap:Ht,displacementMap:d&&Ot,emissiveMap:oe,normalMapObjectSpace:Ht&&p.normalMapType===Rp,normalMapTangentSpace:Ht&&p.normalMapType===Ed,metalnessMap:Ut,roughnessMap:I,anisotropy:A,anisotropyMap:vt,clearcoat:Y,clearcoatMap:bt,clearcoatNormalMap:Qt,clearcoatRoughnessMap:lt,dispersion:st,iridescence:at,iridescenceMap:Mt,iridescenceThicknessMap:Ft,sheen:nt,sheenColorMap:Vt,sheenRoughnessMap:St,specularMap:Jt,specularColorMap:Zt,specularIntensityMap:pe,transmission:It,transmissionMap:H,thicknessMap:gt,gradientMap:tt,opaque:p.transparent===!1&&p.blending===Ss&&p.alphaToCoverage===!1,alphaMap:rt,alphaTest:xt,alphaHash:_t,combine:p.combine,mapUv:mt&&E(p.map.channel),aoMapUv:B&&E(p.aoMap.channel),lightMapUv:Ct&&E(p.lightMap.channel),bumpMapUv:zt&&E(p.bumpMap.channel),normalMapUv:Ht&&E(p.normalMap.channel),displacementMapUv:Ot&&E(p.displacementMap.channel),emissiveMapUv:oe&&E(p.emissiveMap.channel),metalnessMapUv:Ut&&E(p.metalnessMap.channel),roughnessMapUv:I&&E(p.roughnessMap.channel),anisotropyMapUv:vt&&E(p.anisotropyMap.channel),clearcoatMapUv:bt&&E(p.clearcoatMap.channel),clearcoatNormalMapUv:Qt&&E(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&E(p.clearcoatRoughnessMap.channel),iridescenceMapUv:Mt&&E(p.iridescenceMap.channel),iridescenceThicknessMapUv:Ft&&E(p.iridescenceThicknessMap.channel),sheenColorMapUv:Vt&&E(p.sheenColorMap.channel),sheenRoughnessMapUv:St&&E(p.sheenRoughnessMap.channel),specularMapUv:Jt&&E(p.specularMap.channel),specularColorMapUv:Zt&&E(p.specularColorMap.channel),specularIntensityMapUv:pe&&E(p.specularIntensityMap.channel),transmissionMapUv:H&&E(p.transmissionMap.channel),thicknessMapUv:gt&&E(p.thicknessMap.channel),alphaMapUv:rt&&E(p.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Ht||A),vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!X.attributes.uv&&(mt||rt),fog:!!W,useFog:p.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:p.flatShading===!0,sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:q,skinning:U.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:pt,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:Se,decodeVideoTexture:mt&&p.map.isVideoTexture===!0&&ee.getTransfer(p.map.colorSpace)===le,decodeVideoTextureEmissive:oe&&p.emissiveMap.isVideoTexture===!0&&ee.getTransfer(p.emissiveMap.colorSpace)===le,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===ze,flipSided:p.side===qe,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Xt&&p.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&p.extensions.multiDraw===!0||it)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Ue.vertexUv1s=c.has(1),Ue.vertexUv2s=c.has(2),Ue.vertexUv3s=c.has(3),c.clear(),Ue}function m(p){let g=[];if(p.shaderID?g.push(p.shaderID):(g.push(p.customVertexShaderID),g.push(p.customFragmentShaderID)),p.defines!==void 0)for(let w in p.defines)g.push(w),g.push(p.defines[w]);return p.isRawShaderMaterial===!1&&(S(g,p),T(g,p),g.push(i.outputColorSpace)),g.push(p.customProgramCacheKey),g.join()}function S(p,g){p.push(g.precision),p.push(g.outputColorSpace),p.push(g.envMapMode),p.push(g.envMapCubeUVHeight),p.push(g.mapUv),p.push(g.alphaMapUv),p.push(g.lightMapUv),p.push(g.aoMapUv),p.push(g.bumpMapUv),p.push(g.normalMapUv),p.push(g.displacementMapUv),p.push(g.emissiveMapUv),p.push(g.metalnessMapUv),p.push(g.roughnessMapUv),p.push(g.anisotropyMapUv),p.push(g.clearcoatMapUv),p.push(g.clearcoatNormalMapUv),p.push(g.clearcoatRoughnessMapUv),p.push(g.iridescenceMapUv),p.push(g.iridescenceThicknessMapUv),p.push(g.sheenColorMapUv),p.push(g.sheenRoughnessMapUv),p.push(g.specularMapUv),p.push(g.specularColorMapUv),p.push(g.specularIntensityMapUv),p.push(g.transmissionMapUv),p.push(g.thicknessMapUv),p.push(g.combine),p.push(g.fogExp2),p.push(g.sizeAttenuation),p.push(g.morphTargetsCount),p.push(g.morphAttributeCount),p.push(g.numDirLights),p.push(g.numPointLights),p.push(g.numSpotLights),p.push(g.numSpotLightMaps),p.push(g.numHemiLights),p.push(g.numRectAreaLights),p.push(g.numDirLightShadows),p.push(g.numPointLightShadows),p.push(g.numSpotLightShadows),p.push(g.numSpotLightShadowsWithMaps),p.push(g.numLightProbes),p.push(g.shadowMapType),p.push(g.toneMapping),p.push(g.numClippingPlanes),p.push(g.numClipIntersection),p.push(g.depthPacking)}function T(p,g){o.disableAll(),g.supportsVertexTextures&&o.enable(0),g.instancing&&o.enable(1),g.instancingColor&&o.enable(2),g.instancingMorph&&o.enable(3),g.matcap&&o.enable(4),g.envMap&&o.enable(5),g.normalMapObjectSpace&&o.enable(6),g.normalMapTangentSpace&&o.enable(7),g.clearcoat&&o.enable(8),g.iridescence&&o.enable(9),g.alphaTest&&o.enable(10),g.vertexColors&&o.enable(11),g.vertexAlphas&&o.enable(12),g.vertexUv1s&&o.enable(13),g.vertexUv2s&&o.enable(14),g.vertexUv3s&&o.enable(15),g.vertexTangents&&o.enable(16),g.anisotropy&&o.enable(17),g.alphaHash&&o.enable(18),g.batching&&o.enable(19),g.dispersion&&o.enable(20),g.batchingColor&&o.enable(21),p.push(o.mask),o.disableAll(),g.fog&&o.enable(0),g.useFog&&o.enable(1),g.flatShading&&o.enable(2),g.logarithmicDepthBuffer&&o.enable(3),g.reverseDepthBuffer&&o.enable(4),g.skinning&&o.enable(5),g.morphTargets&&o.enable(6),g.morphNormals&&o.enable(7),g.morphColors&&o.enable(8),g.premultipliedAlpha&&o.enable(9),g.shadowMapEnabled&&o.enable(10),g.doubleSided&&o.enable(11),g.flipSided&&o.enable(12),g.useDepthPacking&&o.enable(13),g.dithering&&o.enable(14),g.transmission&&o.enable(15),g.sheen&&o.enable(16),g.opaque&&o.enable(17),g.pointsUvs&&o.enable(18),g.decodeVideoTexture&&o.enable(19),g.decodeVideoTextureEmissive&&o.enable(20),g.alphaToCoverage&&o.enable(21),p.push(o.mask)}function x(p){let g=v[p.type],w;if(g){let P=Rn[g];w=mm.clone(P.uniforms)}else w=p.uniforms;return w}function C(p,g){let w;for(let P=0,U=h.length;P<U;P++){let W=h[P];if(W.cacheKey===g){w=W,++w.usedTimes;break}}return w===void 0&&(w=new S_(i,g,p,r),h.push(w)),w}function b(p){if(--p.usedTimes===0){let g=h.indexOf(p);h[g]=h[h.length-1],h.pop(),p.destroy()}}function M(p){l.remove(p)}function y(){l.dispose()}return{getParameters:_,getProgramCacheKey:m,getUniforms:x,acquireProgram:C,releaseProgram:b,releaseShaderCache:M,programs:h,dispose:y}}function T_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function A_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Ku(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ju(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,f,v,E,_){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:v,renderOrder:u.renderOrder,z:E,group:_},i[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=v,m.renderOrder=u.renderOrder,m.z=E,m.group=_),t++,m}function o(u,d,f,v,E,_){let m=a(u,d,f,v,E,_);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):e.push(m)}function l(u,d,f,v,E,_){let m=a(u,d,f,v,E,_);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function c(u,d){e.length>1&&e.sort(u||A_),n.length>1&&n.sort(d||Ku),s.length>1&&s.sort(d||Ku)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function R_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Ju,i.set(n,[a])):s>=r.length?(a=new Ju,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function C_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new Gt};break;case"SpotLight":e={position:new k,direction:new k,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function P_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var I_=0;function D_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function L_(i){let t=new C_,e=P_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let s=new k,r=new ye,a=new ye;function o(c){let h=0,u=0,d=0;for(let p=0;p<9;p++)n.probe[p].set(0,0,0);let f=0,v=0,E=0,_=0,m=0,S=0,T=0,x=0,C=0,b=0,M=0;c.sort(D_);for(let p=0,g=c.length;p<g;p++){let w=c[p],P=w.color,U=w.intensity,W=w.distance,X=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=P.r*U,u+=P.g*U,d+=P.b*U;else if(w.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(w.sh.coefficients[N],U);M++}else if(w.isDirectionalLight){let N=t.get(w);if(N.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let F=w.shadow,V=e.get(w);V.shadowIntensity=F.intensity,V.shadowBias=F.bias,V.shadowNormalBias=F.normalBias,V.shadowRadius=F.radius,V.shadowMapSize=F.mapSize,n.directionalShadow[f]=V,n.directionalShadowMap[f]=X,n.directionalShadowMatrix[f]=w.shadow.matrix,S++}n.directional[f]=N,f++}else if(w.isSpotLight){let N=t.get(w);N.position.setFromMatrixPosition(w.matrixWorld),N.color.copy(P).multiplyScalar(U),N.distance=W,N.coneCos=Math.cos(w.angle),N.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),N.decay=w.decay,n.spot[E]=N;let F=w.shadow;if(w.map&&(n.spotLightMap[C]=w.map,C++,F.updateMatrices(w),w.castShadow&&b++),n.spotLightMatrix[E]=F.matrix,w.castShadow){let V=e.get(w);V.shadowIntensity=F.intensity,V.shadowBias=F.bias,V.shadowNormalBias=F.normalBias,V.shadowRadius=F.radius,V.shadowMapSize=F.mapSize,n.spotShadow[E]=V,n.spotShadowMap[E]=X,x++}E++}else if(w.isRectAreaLight){let N=t.get(w);N.color.copy(P).multiplyScalar(U),N.halfWidth.set(w.width*.5,0,0),N.halfHeight.set(0,w.height*.5,0),n.rectArea[_]=N,_++}else if(w.isPointLight){let N=t.get(w);if(N.color.copy(w.color).multiplyScalar(w.intensity),N.distance=w.distance,N.decay=w.decay,w.castShadow){let F=w.shadow,V=e.get(w);V.shadowIntensity=F.intensity,V.shadowBias=F.bias,V.shadowNormalBias=F.normalBias,V.shadowRadius=F.radius,V.shadowMapSize=F.mapSize,V.shadowCameraNear=F.camera.near,V.shadowCameraFar=F.camera.far,n.pointShadow[v]=V,n.pointShadowMap[v]=X,n.pointShadowMatrix[v]=w.shadow.matrix,T++}n.point[v]=N,v++}else if(w.isHemisphereLight){let N=t.get(w);N.skyColor.copy(w.color).multiplyScalar(U),N.groundColor.copy(w.groundColor).multiplyScalar(U),n.hemi[m]=N,m++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ft.LTC_FLOAT_1,n.rectAreaLTC2=ft.LTC_FLOAT_2):(n.rectAreaLTC1=ft.LTC_HALF_1,n.rectAreaLTC2=ft.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let y=n.hash;(y.directionalLength!==f||y.pointLength!==v||y.spotLength!==E||y.rectAreaLength!==_||y.hemiLength!==m||y.numDirectionalShadows!==S||y.numPointShadows!==T||y.numSpotShadows!==x||y.numSpotMaps!==C||y.numLightProbes!==M)&&(n.directional.length=f,n.spot.length=E,n.rectArea.length=_,n.point.length=v,n.hemi.length=m,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=x+C-b,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=M,y.directionalLength=f,y.pointLength=v,y.spotLength=E,y.rectAreaLength=_,y.hemiLength=m,y.numDirectionalShadows=S,y.numPointShadows=T,y.numSpotShadows=x,y.numSpotMaps=C,y.numLightProbes=M,n.version=I_++)}function l(c,h){let u=0,d=0,f=0,v=0,E=0,_=h.matrixWorldInverse;for(let m=0,S=c.length;m<S;m++){let T=c[m];if(T.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(_),u++}else if(T.isSpotLight){let x=n.spot[f];x.position.setFromMatrixPosition(T.matrixWorld),x.position.applyMatrix4(_),x.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(_),f++}else if(T.isRectAreaLight){let x=n.rectArea[v];x.position.setFromMatrixPosition(T.matrixWorld),x.position.applyMatrix4(_),a.identity(),r.copy(T.matrixWorld),r.premultiply(_),a.extractRotation(r),x.halfWidth.set(T.width*.5,0,0),x.halfHeight.set(0,T.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),v++}else if(T.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(T.matrixWorld),x.position.applyMatrix4(_),d++}else if(T.isHemisphereLight){let x=n.hemi[E];x.direction.setFromMatrixPosition(T.matrixWorld),x.direction.transformDirection(_),E++}}}return{setup:o,setupView:l,state:n}}function Qu(i){let t=new L_(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function U_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Qu(i),t.set(s,[o])):r>=a.length?(o=new Qu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var sc=class extends yi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Tp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},rc=class extends yi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},k_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,N_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function O_(i,t,e){let n=new dr,s=new ut,r=new ut,a=new ce,o=new sc({depthPacking:Ap}),l=new rc,c={},h=e.maxTextureSize,u={[_i]:qe,[qe]:_i,[ze]:ze},d=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:k_,fragmentShader:N_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let v=new nn;v.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let E=new Nt(v,d),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ud;let m=this.type;this.render=function(b,M,y){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||b.length===0)return;let p=i.getRenderTarget(),g=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),P=i.state;P.setBlending(gi),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let U=m!==Gn&&this.type===Gn,W=m===Gn&&this.type!==Gn;for(let X=0,N=b.length;X<N;X++){let F=b[X],V=F.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let et=V.getFrameExtents();if(s.multiply(et),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,V.mapSize.y=r.y)),V.map===null||U===!0||W===!0){let ot=this.type!==Gn?{minFilter:xn,magFilter:xn}:{};V.map!==null&&V.map.dispose(),V.map=new jn(s.x,s.y,ot),V.map.texture.name=F.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let Z=V.getViewportCount();for(let ot=0;ot<Z;ot++){let pt=V.getViewport(ot);a.set(r.x*pt.x,r.y*pt.y,r.x*pt.z,r.y*pt.w),P.viewport(a),V.updateMatrices(F,ot),n=V.getFrustum(),x(M,y,V.camera,F,this.type)}V.isPointLightShadow!==!0&&this.type===Gn&&S(V,y),V.needsUpdate=!1}m=this.type,_.needsUpdate=!1,i.setRenderTarget(p,g,w)};function S(b,M){let y=t.update(E);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new jn(s.x,s.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(M,null,y,d,E,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(M,null,y,f,E,null)}function T(b,M,y,p){let g=null,w=y.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(w!==void 0)g=w;else if(g=y.isPointLight===!0?l:o,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0){let P=g.uuid,U=M.uuid,W=c[P];W===void 0&&(W={},c[P]=W);let X=W[U];X===void 0&&(X=g.clone(),W[U]=X,M.addEventListener("dispose",C)),g=X}if(g.visible=M.visible,g.wireframe=M.wireframe,p===Gn?g.side=M.shadowSide!==null?M.shadowSide:M.side:g.side=M.shadowSide!==null?M.shadowSide:u[M.side],g.alphaMap=M.alphaMap,g.alphaTest=M.alphaTest,g.map=M.map,g.clipShadows=M.clipShadows,g.clippingPlanes=M.clippingPlanes,g.clipIntersection=M.clipIntersection,g.displacementMap=M.displacementMap,g.displacementScale=M.displacementScale,g.displacementBias=M.displacementBias,g.wireframeLinewidth=M.wireframeLinewidth,g.linewidth=M.linewidth,y.isPointLight===!0&&g.isMeshDistanceMaterial===!0){let P=i.properties.get(g);P.light=y}return g}function x(b,M,y,p,g){if(b.visible===!1)return;if(b.layers.test(M.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&g===Gn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,b.matrixWorld);let U=t.update(b),W=b.material;if(Array.isArray(W)){let X=U.groups;for(let N=0,F=X.length;N<F;N++){let V=X[N],et=W[V.materialIndex];if(et&&et.visible){let Z=T(b,et,p,g);b.onBeforeShadow(i,b,M,y,U,Z,V),i.renderBufferDirect(y,null,U,Z,b,V),b.onAfterShadow(i,b,M,y,U,Z,V)}}}else if(W.visible){let X=T(b,W,p,g);b.onBeforeShadow(i,b,M,y,U,X,null),i.renderBufferDirect(y,null,U,X,b,null),b.onAfterShadow(i,b,M,y,U,X,null)}}let P=b.children;for(let U=0,W=P.length;U<W;U++)x(P[U],M,y,p,g)}function C(b){b.target.removeEventListener("dispose",C);for(let y in c){let p=c[y],g=b.target.uuid;g in p&&(p[g].dispose(),delete p[g])}}}var F_={[cl]:hl,[ul]:pl,[dl]:ml,[As]:fl,[hl]:cl,[pl]:ul,[ml]:dl,[fl]:As};function B_(i,t){function e(){let H=!1,gt=new ce,tt=null,rt=new ce(0,0,0,0);return{setMask:function(xt){tt!==xt&&!H&&(i.colorMask(xt,xt,xt,xt),tt=xt)},setLocked:function(xt){H=xt},setClear:function(xt,_t,Xt,Se,Ue){Ue===!0&&(xt*=Se,_t*=Se,Xt*=Se),gt.set(xt,_t,Xt,Se),rt.equals(gt)===!1&&(i.clearColor(xt,_t,Xt,Se),rt.copy(gt))},reset:function(){H=!1,tt=null,rt.set(-1,0,0,0)}}}function n(){let H=!1,gt=!1,tt=null,rt=null,xt=null;return{setReversed:function(_t){if(gt!==_t){let Xt=t.get("EXT_clip_control");gt?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT);let Se=xt;xt=null,this.setClear(Se)}gt=_t},getReversed:function(){return gt},setTest:function(_t){_t?O(i.DEPTH_TEST):q(i.DEPTH_TEST)},setMask:function(_t){tt!==_t&&!H&&(i.depthMask(_t),tt=_t)},setFunc:function(_t){if(gt&&(_t=F_[_t]),rt!==_t){switch(_t){case cl:i.depthFunc(i.NEVER);break;case hl:i.depthFunc(i.ALWAYS);break;case ul:i.depthFunc(i.LESS);break;case As:i.depthFunc(i.LEQUAL);break;case dl:i.depthFunc(i.EQUAL);break;case fl:i.depthFunc(i.GEQUAL);break;case pl:i.depthFunc(i.GREATER);break;case ml:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=_t}},setLocked:function(_t){H=_t},setClear:function(_t){xt!==_t&&(gt&&(_t=1-_t),i.clearDepth(_t),xt=_t)},reset:function(){H=!1,tt=null,rt=null,xt=null,gt=!1}}}function s(){let H=!1,gt=null,tt=null,rt=null,xt=null,_t=null,Xt=null,Se=null,Ue=null;return{setTest:function(re){H||(re?O(i.STENCIL_TEST):q(i.STENCIL_TEST))},setMask:function(re){gt!==re&&!H&&(i.stencilMask(re),gt=re)},setFunc:function(re,un,kn){(tt!==re||rt!==un||xt!==kn)&&(i.stencilFunc(re,un,kn),tt=re,rt=un,xt=kn)},setOp:function(re,un,kn){(_t!==re||Xt!==un||Se!==kn)&&(i.stencilOp(re,un,kn),_t=re,Xt=un,Se=kn)},setLocked:function(re){H=re},setClear:function(re){Ue!==re&&(i.clearStencil(re),Ue=re)},reset:function(){H=!1,gt=null,tt=null,rt=null,xt=null,_t=null,Xt=null,Se=null,Ue=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],v=null,E=!1,_=null,m=null,S=null,T=null,x=null,C=null,b=null,M=new Gt(0,0,0),y=0,p=!1,g=null,w=null,P=null,U=null,W=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,F=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(V)[1]),N=F>=1):V.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),N=F>=2);let et=null,Z={},ot=i.getParameter(i.SCISSOR_BOX),pt=i.getParameter(i.VIEWPORT),Lt=new ce().fromArray(ot),Q=new ce().fromArray(pt);function D(H,gt,tt,rt){let xt=new Uint8Array(4),_t=i.createTexture();i.bindTexture(H,_t),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xt=0;Xt<tt;Xt++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(gt,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(gt+Xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return _t}let z={};z[i.TEXTURE_2D]=D(i.TEXTURE_2D,i.TEXTURE_2D,1),z[i.TEXTURE_CUBE_MAP]=D(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[i.TEXTURE_2D_ARRAY]=D(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),z[i.TEXTURE_3D]=D(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),O(i.DEPTH_TEST),a.setFunc(As),zt(!1),Ht(eu),O(i.CULL_FACE),B(gi);function O(H){h[H]!==!0&&(i.enable(H),h[H]=!0)}function q(H){h[H]!==!1&&(i.disable(H),h[H]=!1)}function j(H,gt){return u[H]!==gt?(i.bindFramebuffer(H,gt),u[H]=gt,H===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=gt),H===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=gt),!0):!1}function it(H,gt){let tt=f,rt=!1;if(H){tt=d.get(gt),tt===void 0&&(tt=[],d.set(gt,tt));let xt=H.textures;if(tt.length!==xt.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,Xt=xt.length;_t<Xt;_t++)tt[_t]=i.COLOR_ATTACHMENT0+_t;tt.length=xt.length,rt=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,rt=!0);rt&&i.drawBuffers(tt)}function mt(H){return v!==H?(i.useProgram(H),v=H,!0):!1}let ct={[Fi]:i.FUNC_ADD,[tp]:i.FUNC_SUBTRACT,[ep]:i.FUNC_REVERSE_SUBTRACT};ct[np]=i.MIN,ct[ip]=i.MAX;let Bt={[sp]:i.ZERO,[rp]:i.ONE,[ap]:i.SRC_COLOR,[ol]:i.SRC_ALPHA,[dp]:i.SRC_ALPHA_SATURATE,[hp]:i.DST_COLOR,[lp]:i.DST_ALPHA,[op]:i.ONE_MINUS_SRC_COLOR,[ll]:i.ONE_MINUS_SRC_ALPHA,[up]:i.ONE_MINUS_DST_COLOR,[cp]:i.ONE_MINUS_DST_ALPHA,[fp]:i.CONSTANT_COLOR,[pp]:i.ONE_MINUS_CONSTANT_COLOR,[mp]:i.CONSTANT_ALPHA,[gp]:i.ONE_MINUS_CONSTANT_ALPHA};function B(H,gt,tt,rt,xt,_t,Xt,Se,Ue,re){if(H===gi){E===!0&&(q(i.BLEND),E=!1);return}if(E===!1&&(O(i.BLEND),E=!0),H!==Qf){if(H!==_||re!==p){if((m!==Fi||x!==Fi)&&(i.blendEquation(i.FUNC_ADD),m=Fi,x=Fi),re)switch(H){case Ss:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nu:i.blendFunc(i.ONE,i.ONE);break;case iu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case su:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Ss:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nu:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case iu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case su:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}S=null,T=null,C=null,b=null,M.set(0,0,0),y=0,_=H,p=re}return}xt=xt||gt,_t=_t||tt,Xt=Xt||rt,(gt!==m||xt!==x)&&(i.blendEquationSeparate(ct[gt],ct[xt]),m=gt,x=xt),(tt!==S||rt!==T||_t!==C||Xt!==b)&&(i.blendFuncSeparate(Bt[tt],Bt[rt],Bt[_t],Bt[Xt]),S=tt,T=rt,C=_t,b=Xt),(Se.equals(M)===!1||Ue!==y)&&(i.blendColor(Se.r,Se.g,Se.b,Ue),M.copy(Se),y=Ue),_=H,p=!1}function Ct(H,gt){H.side===ze?q(i.CULL_FACE):O(i.CULL_FACE);let tt=H.side===qe;gt&&(tt=!tt),zt(tt),H.blending===Ss&&H.transparent===!1?B(gi):B(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);let rt=H.stencilWrite;o.setTest(rt),rt&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),oe(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?O(i.SAMPLE_ALPHA_TO_COVERAGE):q(i.SAMPLE_ALPHA_TO_COVERAGE)}function zt(H){g!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),g=H)}function Ht(H){H!==Kf?(O(i.CULL_FACE),H!==w&&(H===eu?i.cullFace(i.BACK):H===Jf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):q(i.CULL_FACE),w=H}function Ot(H){H!==P&&(N&&i.lineWidth(H),P=H)}function oe(H,gt,tt){H?(O(i.POLYGON_OFFSET_FILL),(U!==gt||W!==tt)&&(i.polygonOffset(gt,tt),U=gt,W=tt)):q(i.POLYGON_OFFSET_FILL)}function Ut(H){H?O(i.SCISSOR_TEST):q(i.SCISSOR_TEST)}function I(H){H===void 0&&(H=i.TEXTURE0+X-1),et!==H&&(i.activeTexture(H),et=H)}function A(H,gt,tt){tt===void 0&&(et===null?tt=i.TEXTURE0+X-1:tt=et);let rt=Z[tt];rt===void 0&&(rt={type:void 0,texture:void 0},Z[tt]=rt),(rt.type!==H||rt.texture!==gt)&&(et!==tt&&(i.activeTexture(tt),et=tt),i.bindTexture(H,gt||z[H]),rt.type=H,rt.texture=gt)}function Y(){let H=Z[et];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function st(){try{i.compressedTexImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function at(){try{i.compressedTexImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function nt(){try{i.texSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function It(){try{i.texSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function vt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function bt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Qt(){try{i.texStorage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function lt(){try{i.texStorage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Mt(){try{i.texImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ft(){try{i.texImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Vt(H){Lt.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),Lt.copy(H))}function St(H){Q.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),Q.copy(H))}function Jt(H,gt){let tt=c.get(gt);tt===void 0&&(tt=new WeakMap,c.set(gt,tt));let rt=tt.get(H);rt===void 0&&(rt=i.getUniformBlockIndex(gt,H.name),tt.set(H,rt))}function Zt(H,gt){let rt=c.get(gt).get(H);l.get(gt)!==rt&&(i.uniformBlockBinding(gt,rt,H.__bindingPointIndex),l.set(gt,rt))}function pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},et=null,Z={},u={},d=new WeakMap,f=[],v=null,E=!1,_=null,m=null,S=null,T=null,x=null,C=null,b=null,M=new Gt(0,0,0),y=0,p=!1,g=null,w=null,P=null,U=null,W=null,Lt.set(0,0,i.canvas.width,i.canvas.height),Q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:O,disable:q,bindFramebuffer:j,drawBuffers:it,useProgram:mt,setBlending:B,setMaterial:Ct,setFlipSided:zt,setCullFace:Ht,setLineWidth:Ot,setPolygonOffset:oe,setScissorTest:Ut,activeTexture:I,bindTexture:A,unbindTexture:Y,compressedTexImage2D:st,compressedTexImage3D:at,texImage2D:Mt,texImage3D:Ft,updateUBOMapping:Jt,uniformBlockBinding:Zt,texStorage2D:Qt,texStorage3D:lt,texSubImage2D:nt,texSubImage3D:It,compressedTexSubImage2D:vt,compressedTexSubImage3D:bt,scissor:Vt,viewport:St,reset:pe}}function td(i,t,e,n){let s=z_(n);switch(e){case vd:return i*t;case yd:return i*t;case xd:return i*t*2;case bd:return i*t/s.components*s.byteLength;case Nc:return i*t/s.components*s.byteLength;case Md:return i*t*2/s.components*s.byteLength;case Oc:return i*t*2/s.components*s.byteLength;case _d:return i*t*3/s.components*s.byteLength;case yn:return i*t*4/s.components*s.byteLength;case Fc:return i*t*4/s.components*s.byteLength;case oa:case la:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ca:case ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xl:case Ml:return Math.max(i,16)*Math.max(t,8)/4;case yl:case bl:return Math.max(i,8)*Math.max(t,8)/2;case Sl:case El:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Al:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Il:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case kl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Fl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Bl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ua:case zl:case Hl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Sd:case Vl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Gl:case Wl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function z_(i){switch(i){case Yn:case pd:return{byteLength:1,components:1};case lr:case md:case _r:return{byteLength:2,components:1};case Uc:case kc:return{byteLength:2,components:4};case Vi:case Lc:case Wn:return{byteLength:4,components:1};case gd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function H_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ut,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(I,A){return f?new OffscreenCanvas(I,A):pa("canvas")}function E(I,A,Y){let st=1,at=Ut(I);if((at.width>Y||at.height>Y)&&(st=Y/Math.max(at.width,at.height)),st<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let nt=Math.floor(st*at.width),It=Math.floor(st*at.height);u===void 0&&(u=v(nt,It));let vt=A?v(nt,It):u;return vt.width=nt,vt.height=It,vt.getContext("2d").drawImage(I,0,0,nt,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+nt+"x"+It+")."),vt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),I;return I}function _(I){return I.generateMipmaps}function m(I){i.generateMipmap(I)}function S(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(I,A,Y,st,at=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let nt=A;if(A===i.RED&&(Y===i.FLOAT&&(nt=i.R32F),Y===i.HALF_FLOAT&&(nt=i.R16F),Y===i.UNSIGNED_BYTE&&(nt=i.R8)),A===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(nt=i.R8UI),Y===i.UNSIGNED_SHORT&&(nt=i.R16UI),Y===i.UNSIGNED_INT&&(nt=i.R32UI),Y===i.BYTE&&(nt=i.R8I),Y===i.SHORT&&(nt=i.R16I),Y===i.INT&&(nt=i.R32I)),A===i.RG&&(Y===i.FLOAT&&(nt=i.RG32F),Y===i.HALF_FLOAT&&(nt=i.RG16F),Y===i.UNSIGNED_BYTE&&(nt=i.RG8)),A===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(nt=i.RG8UI),Y===i.UNSIGNED_SHORT&&(nt=i.RG16UI),Y===i.UNSIGNED_INT&&(nt=i.RG32UI),Y===i.BYTE&&(nt=i.RG8I),Y===i.SHORT&&(nt=i.RG16I),Y===i.INT&&(nt=i.RG32I)),A===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),Y===i.UNSIGNED_INT&&(nt=i.RGB32UI),Y===i.BYTE&&(nt=i.RGB8I),Y===i.SHORT&&(nt=i.RGB16I),Y===i.INT&&(nt=i.RGB32I)),A===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),Y===i.UNSIGNED_INT&&(nt=i.RGBA32UI),Y===i.BYTE&&(nt=i.RGBA8I),Y===i.SHORT&&(nt=i.RGBA16I),Y===i.INT&&(nt=i.RGBA32I)),A===i.RGB&&Y===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),A===i.RGBA){let It=at?$a:ee.getTransfer(st);Y===i.FLOAT&&(nt=i.RGBA32F),Y===i.HALF_FLOAT&&(nt=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(nt=It===le?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function x(I,A){let Y;return I?A===null||A===Vi||A===Is?Y=i.DEPTH24_STENCIL8:A===Wn?Y=i.DEPTH32F_STENCIL8:A===lr&&(Y=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Vi||A===Is?Y=i.DEPTH_COMPONENT24:A===Wn?Y=i.DEPTH_COMPONENT32F:A===lr&&(Y=i.DEPTH_COMPONENT16),Y}function C(I,A){return _(I)===!0||I.isFramebufferTexture&&I.minFilter!==xn&&I.minFilter!==Cn?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function b(I){let A=I.target;A.removeEventListener("dispose",b),y(A),A.isVideoTexture&&h.delete(A)}function M(I){let A=I.target;A.removeEventListener("dispose",M),g(A)}function y(I){let A=n.get(I);if(A.__webglInit===void 0)return;let Y=I.source,st=d.get(Y);if(st){let at=st[A.__cacheKey];at.usedTimes--,at.usedTimes===0&&p(I),Object.keys(st).length===0&&d.delete(Y)}n.remove(I)}function p(I){let A=n.get(I);i.deleteTexture(A.__webglTexture);let Y=I.source,st=d.get(Y);delete st[A.__cacheKey],a.memory.textures--}function g(I){let A=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(A.__webglFramebuffer[st]))for(let at=0;at<A.__webglFramebuffer[st].length;at++)i.deleteFramebuffer(A.__webglFramebuffer[st][at]);else i.deleteFramebuffer(A.__webglFramebuffer[st]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[st])}else{if(Array.isArray(A.__webglFramebuffer))for(let st=0;st<A.__webglFramebuffer.length;st++)i.deleteFramebuffer(A.__webglFramebuffer[st]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let st=0;st<A.__webglColorRenderbuffer.length;st++)A.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[st]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let Y=I.textures;for(let st=0,at=Y.length;st<at;st++){let nt=n.get(Y[st]);nt.__webglTexture&&(i.deleteTexture(nt.__webglTexture),a.memory.textures--),n.remove(Y[st])}n.remove(I)}let w=0;function P(){w=0}function U(){let I=w;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),w+=1,I}function W(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function X(I,A){let Y=n.get(I);if(I.isVideoTexture&&Ot(I),I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){let st=I.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(Y,I,A);return}}e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+A)}function N(I,A){let Y=n.get(I);if(I.version>0&&Y.__version!==I.version){Q(Y,I,A);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+A)}function F(I,A){let Y=n.get(I);if(I.version>0&&Y.__version!==I.version){Q(Y,I,A);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+A)}function V(I,A){let Y=n.get(I);if(I.version>0&&Y.__version!==I.version){D(Y,I,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+A)}let et={[Ps]:i.REPEAT,[zi]:i.CLAMP_TO_EDGE,[_l]:i.MIRRORED_REPEAT},Z={[xn]:i.NEAREST,[wp]:i.NEAREST_MIPMAP_NEAREST,[kr]:i.NEAREST_MIPMAP_LINEAR,[Cn]:i.LINEAR,[Ao]:i.LINEAR_MIPMAP_NEAREST,[Hi]:i.LINEAR_MIPMAP_LINEAR},ot={[Cp]:i.NEVER,[kp]:i.ALWAYS,[Pp]:i.LESS,[wd]:i.LEQUAL,[Ip]:i.EQUAL,[Up]:i.GEQUAL,[Dp]:i.GREATER,[Lp]:i.NOTEQUAL};function pt(I,A){if(A.type===Wn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Cn||A.magFilter===Ao||A.magFilter===kr||A.magFilter===Hi||A.minFilter===Cn||A.minFilter===Ao||A.minFilter===kr||A.minFilter===Hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,et[A.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,et[A.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,et[A.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Z[A.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Z[A.minFilter]),A.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,ot[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===xn||A.minFilter!==kr&&A.minFilter!==Hi||A.type===Wn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Lt(I,A){let Y=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",b));let st=A.source,at=d.get(st);at===void 0&&(at={},d.set(st,at));let nt=W(A);if(nt!==I.__cacheKey){at[nt]===void 0&&(at[nt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),at[nt].usedTimes++;let It=at[I.__cacheKey];It!==void 0&&(at[I.__cacheKey].usedTimes--,It.usedTimes===0&&p(A)),I.__cacheKey=nt,I.__webglTexture=at[nt].texture}return Y}function Q(I,A,Y){let st=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(st=i.TEXTURE_3D);let at=Lt(I,A),nt=A.source;e.bindTexture(st,I.__webglTexture,i.TEXTURE0+Y);let It=n.get(nt);if(nt.version!==It.__version||at===!0){e.activeTexture(i.TEXTURE0+Y);let vt=ee.getPrimaries(ee.workingColorSpace),bt=A.colorSpace===pi?null:ee.getPrimaries(A.colorSpace),Qt=A.colorSpace===pi||vt===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let lt=E(A.image,!1,s.maxTextureSize);lt=oe(A,lt);let Mt=r.convert(A.format,A.colorSpace),Ft=r.convert(A.type),Vt=T(A.internalFormat,Mt,Ft,A.colorSpace,A.isVideoTexture);pt(st,A);let St,Jt=A.mipmaps,Zt=A.isVideoTexture!==!0,pe=It.__version===void 0||at===!0,H=nt.dataReady,gt=C(A,lt);if(A.isDepthTexture)Vt=x(A.format===Ds,A.type),pe&&(Zt?e.texStorage2D(i.TEXTURE_2D,1,Vt,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,Vt,lt.width,lt.height,0,Mt,Ft,null));else if(A.isDataTexture)if(Jt.length>0){Zt&&pe&&e.texStorage2D(i.TEXTURE_2D,gt,Vt,Jt[0].width,Jt[0].height);for(let tt=0,rt=Jt.length;tt<rt;tt++)St=Jt[tt],Zt?H&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,St.width,St.height,Mt,Ft,St.data):e.texImage2D(i.TEXTURE_2D,tt,Vt,St.width,St.height,0,Mt,Ft,St.data);A.generateMipmaps=!1}else Zt?(pe&&e.texStorage2D(i.TEXTURE_2D,gt,Vt,lt.width,lt.height),H&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt.width,lt.height,Mt,Ft,lt.data)):e.texImage2D(i.TEXTURE_2D,0,Vt,lt.width,lt.height,0,Mt,Ft,lt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Zt&&pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,Vt,Jt[0].width,Jt[0].height,lt.depth);for(let tt=0,rt=Jt.length;tt<rt;tt++)if(St=Jt[tt],A.format!==yn)if(Mt!==null)if(Zt){if(H)if(A.layerUpdates.size>0){let xt=td(St.width,St.height,A.format,A.type);for(let _t of A.layerUpdates){let Xt=St.data.subarray(_t*xt/St.data.BYTES_PER_ELEMENT,(_t+1)*xt/St.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,_t,St.width,St.height,1,Mt,Xt)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,St.width,St.height,lt.depth,Mt,St.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,tt,Vt,St.width,St.height,lt.depth,0,St.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Zt?H&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,St.width,St.height,lt.depth,Mt,Ft,St.data):e.texImage3D(i.TEXTURE_2D_ARRAY,tt,Vt,St.width,St.height,lt.depth,0,Mt,Ft,St.data)}else{Zt&&pe&&e.texStorage2D(i.TEXTURE_2D,gt,Vt,Jt[0].width,Jt[0].height);for(let tt=0,rt=Jt.length;tt<rt;tt++)St=Jt[tt],A.format!==yn?Mt!==null?Zt?H&&e.compressedTexSubImage2D(i.TEXTURE_2D,tt,0,0,St.width,St.height,Mt,St.data):e.compressedTexImage2D(i.TEXTURE_2D,tt,Vt,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Zt?H&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,St.width,St.height,Mt,Ft,St.data):e.texImage2D(i.TEXTURE_2D,tt,Vt,St.width,St.height,0,Mt,Ft,St.data)}else if(A.isDataArrayTexture)if(Zt){if(pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,Vt,lt.width,lt.height,lt.depth),H)if(A.layerUpdates.size>0){let tt=td(lt.width,lt.height,A.format,A.type);for(let rt of A.layerUpdates){let xt=lt.data.subarray(rt*tt/lt.data.BYTES_PER_ELEMENT,(rt+1)*tt/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,rt,lt.width,lt.height,1,Mt,Ft,xt)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,Mt,Ft,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Vt,lt.width,lt.height,lt.depth,0,Mt,Ft,lt.data);else if(A.isData3DTexture)Zt?(pe&&e.texStorage3D(i.TEXTURE_3D,gt,Vt,lt.width,lt.height,lt.depth),H&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,Mt,Ft,lt.data)):e.texImage3D(i.TEXTURE_3D,0,Vt,lt.width,lt.height,lt.depth,0,Mt,Ft,lt.data);else if(A.isFramebufferTexture){if(pe)if(Zt)e.texStorage2D(i.TEXTURE_2D,gt,Vt,lt.width,lt.height);else{let tt=lt.width,rt=lt.height;for(let xt=0;xt<gt;xt++)e.texImage2D(i.TEXTURE_2D,xt,Vt,tt,rt,0,Mt,Ft,null),tt>>=1,rt>>=1}}else if(Jt.length>0){if(Zt&&pe){let tt=Ut(Jt[0]);e.texStorage2D(i.TEXTURE_2D,gt,Vt,tt.width,tt.height)}for(let tt=0,rt=Jt.length;tt<rt;tt++)St=Jt[tt],Zt?H&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,Mt,Ft,St):e.texImage2D(i.TEXTURE_2D,tt,Vt,Mt,Ft,St);A.generateMipmaps=!1}else if(Zt){if(pe){let tt=Ut(lt);e.texStorage2D(i.TEXTURE_2D,gt,Vt,tt.width,tt.height)}H&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,Ft,lt)}else e.texImage2D(i.TEXTURE_2D,0,Vt,Mt,Ft,lt);_(A)&&m(st),It.__version=nt.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function D(I,A,Y){if(A.image.length!==6)return;let st=Lt(I,A),at=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+Y);let nt=n.get(at);if(at.version!==nt.__version||st===!0){e.activeTexture(i.TEXTURE0+Y);let It=ee.getPrimaries(ee.workingColorSpace),vt=A.colorSpace===pi?null:ee.getPrimaries(A.colorSpace),bt=A.colorSpace===pi||It===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let Qt=A.isCompressedTexture||A.image[0].isCompressedTexture,lt=A.image[0]&&A.image[0].isDataTexture,Mt=[];for(let rt=0;rt<6;rt++)!Qt&&!lt?Mt[rt]=E(A.image[rt],!0,s.maxCubemapSize):Mt[rt]=lt?A.image[rt].image:A.image[rt],Mt[rt]=oe(A,Mt[rt]);let Ft=Mt[0],Vt=r.convert(A.format,A.colorSpace),St=r.convert(A.type),Jt=T(A.internalFormat,Vt,St,A.colorSpace),Zt=A.isVideoTexture!==!0,pe=nt.__version===void 0||st===!0,H=at.dataReady,gt=C(A,Ft);pt(i.TEXTURE_CUBE_MAP,A);let tt;if(Qt){Zt&&pe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Jt,Ft.width,Ft.height);for(let rt=0;rt<6;rt++){tt=Mt[rt].mipmaps;for(let xt=0;xt<tt.length;xt++){let _t=tt[xt];A.format!==yn?Vt!==null?Zt?H&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,xt,0,0,_t.width,_t.height,Vt,_t.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,xt,Jt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,xt,0,0,_t.width,_t.height,Vt,St,_t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,xt,Jt,_t.width,_t.height,0,Vt,St,_t.data)}}}else{if(tt=A.mipmaps,Zt&&pe){tt.length>0&&gt++;let rt=Ut(Mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Jt,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(lt){Zt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Mt[rt].width,Mt[rt].height,Vt,St,Mt[rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Jt,Mt[rt].width,Mt[rt].height,0,Vt,St,Mt[rt].data);for(let xt=0;xt<tt.length;xt++){let Xt=tt[xt].image[rt].image;Zt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,xt+1,0,0,Xt.width,Xt.height,Vt,St,Xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,xt+1,Jt,Xt.width,Xt.height,0,Vt,St,Xt.data)}}else{Zt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Vt,St,Mt[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Jt,Vt,St,Mt[rt]);for(let xt=0;xt<tt.length;xt++){let _t=tt[xt];Zt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,xt+1,0,0,Vt,St,_t.image[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,xt+1,Jt,Vt,St,_t.image[rt])}}}_(A)&&m(i.TEXTURE_CUBE_MAP),nt.__version=at.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function z(I,A,Y,st,at,nt){let It=r.convert(Y.format,Y.colorSpace),vt=r.convert(Y.type),bt=T(Y.internalFormat,It,vt,Y.colorSpace),Qt=n.get(A),lt=n.get(Y);if(lt.__renderTarget=A,!Qt.__hasExternalTextures){let Mt=Math.max(1,A.width>>nt),Ft=Math.max(1,A.height>>nt);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,nt,bt,Mt,Ft,A.depth,0,It,vt,null):e.texImage2D(at,nt,bt,Mt,Ft,0,It,vt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),Ht(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,at,lt.__webglTexture,0,zt(A)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,at,lt.__webglTexture,nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function O(I,A,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,I),A.depthBuffer){let st=A.depthTexture,at=st&&st.isDepthTexture?st.type:null,nt=x(A.stencilBuffer,at),It=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=zt(A);Ht(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt,nt,A.width,A.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt,nt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,nt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,It,i.RENDERBUFFER,I)}else{let st=A.textures;for(let at=0;at<st.length;at++){let nt=st[at],It=r.convert(nt.format,nt.colorSpace),vt=r.convert(nt.type),bt=T(nt.internalFormat,It,vt,nt.colorSpace),Qt=zt(A);Y&&Ht(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt,bt,A.width,A.height):Ht(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qt,bt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,bt,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function q(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let st=n.get(A.depthTexture);st.__renderTarget=A,(!st.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),X(A.depthTexture,0);let at=st.__webglTexture,nt=zt(A);if(A.depthTexture.format===Es)Ht(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0);else if(A.depthTexture.format===Ds)Ht(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function j(I){let A=n.get(I),Y=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){let st=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),st){let at=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,st.removeEventListener("dispose",at)};st.addEventListener("dispose",at),A.__depthDisposeCallback=at}A.__boundDepthTexture=st}if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");q(A.__webglFramebuffer,I)}else if(Y){A.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[st]),A.__webglDepthbuffer[st]===void 0)A.__webglDepthbuffer[st]=i.createRenderbuffer(),O(A.__webglDepthbuffer[st],I,!1);else{let at=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=A.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,nt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),O(A.__webglDepthbuffer,I,!1);else{let st=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,at)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function it(I,A,Y){let st=n.get(I);A!==void 0&&z(st.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&j(I)}function mt(I){let A=I.texture,Y=n.get(I),st=n.get(A);I.addEventListener("dispose",M);let at=I.textures,nt=I.isWebGLCubeRenderTarget===!0,It=at.length>1;if(It||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=A.version,a.memory.textures++),nt){Y.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(A.mipmaps&&A.mipmaps.length>0){Y.__webglFramebuffer[vt]=[];for(let bt=0;bt<A.mipmaps.length;bt++)Y.__webglFramebuffer[vt][bt]=i.createFramebuffer()}else Y.__webglFramebuffer[vt]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){Y.__webglFramebuffer=[];for(let vt=0;vt<A.mipmaps.length;vt++)Y.__webglFramebuffer[vt]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(It)for(let vt=0,bt=at.length;vt<bt;vt++){let Qt=n.get(at[vt]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&Ht(I)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let vt=0;vt<at.length;vt++){let bt=at[vt];Y.__webglColorRenderbuffer[vt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[vt]);let Qt=r.convert(bt.format,bt.colorSpace),lt=r.convert(bt.type),Mt=T(bt.internalFormat,Qt,lt,bt.colorSpace,I.isXRRenderTarget===!0),Ft=zt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,Mt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,Y.__webglColorRenderbuffer[vt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),O(Y.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(nt){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),pt(i.TEXTURE_CUBE_MAP,A);for(let vt=0;vt<6;vt++)if(A.mipmaps&&A.mipmaps.length>0)for(let bt=0;bt<A.mipmaps.length;bt++)z(Y.__webglFramebuffer[vt][bt],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,bt);else z(Y.__webglFramebuffer[vt],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);_(A)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let vt=0,bt=at.length;vt<bt;vt++){let Qt=at[vt],lt=n.get(Qt);e.bindTexture(i.TEXTURE_2D,lt.__webglTexture),pt(i.TEXTURE_2D,Qt),z(Y.__webglFramebuffer,I,Qt,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,0),_(Qt)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let vt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(vt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(vt,st.__webglTexture),pt(vt,A),A.mipmaps&&A.mipmaps.length>0)for(let bt=0;bt<A.mipmaps.length;bt++)z(Y.__webglFramebuffer[bt],I,A,i.COLOR_ATTACHMENT0,vt,bt);else z(Y.__webglFramebuffer,I,A,i.COLOR_ATTACHMENT0,vt,0);_(A)&&m(vt),e.unbindTexture()}I.depthBuffer&&j(I)}function ct(I){let A=I.textures;for(let Y=0,st=A.length;Y<st;Y++){let at=A[Y];if(_(at)){let nt=S(I),It=n.get(at).__webglTexture;e.bindTexture(nt,It),m(nt),e.unbindTexture()}}}let Bt=[],B=[];function Ct(I){if(I.samples>0){if(Ht(I)===!1){let A=I.textures,Y=I.width,st=I.height,at=i.COLOR_BUFFER_BIT,nt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=n.get(I),vt=A.length>1;if(vt)for(let bt=0;bt<A.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let bt=0;bt<A.length;bt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),vt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,It.__webglColorRenderbuffer[bt]);let Qt=n.get(A[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Qt,0)}i.blitFramebuffer(0,0,Y,st,0,0,Y,st,at,i.NEAREST),l===!0&&(Bt.length=0,B.length=0,Bt.push(i.COLOR_ATTACHMENT0+bt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Bt.push(nt),B.push(nt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,B)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Bt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),vt)for(let bt=0;bt<A.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,It.__webglColorRenderbuffer[bt]);let Qt=n.get(A[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,Qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let A=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function zt(I){return Math.min(s.maxSamples,I.samples)}function Ht(I){let A=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ot(I){let A=a.render.frame;h.get(I)!==A&&(h.set(I,A),I.update())}function oe(I,A){let Y=I.colorSpace,st=I.format,at=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Y!==Os&&Y!==pi&&(ee.getTransfer(Y)===le?(st!==yn||at!==Yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),A}function Ut(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=P,this.setTexture2D=X,this.setTexture2DArray=N,this.setTexture3D=F,this.setTextureCube=V,this.rebindTextures=it,this.setupRenderTarget=mt,this.updateRenderTargetMipmap=ct,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=j,this.setupFrameBufferTexture=z,this.useMultisampledRTT=Ht}function V_(i,t){function e(n,s=pi){let r,a=ee.getTransfer(s);if(n===Yn)return i.UNSIGNED_BYTE;if(n===Uc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===kc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===pd)return i.BYTE;if(n===md)return i.SHORT;if(n===lr)return i.UNSIGNED_SHORT;if(n===Lc)return i.INT;if(n===Vi)return i.UNSIGNED_INT;if(n===Wn)return i.FLOAT;if(n===_r)return i.HALF_FLOAT;if(n===vd)return i.ALPHA;if(n===_d)return i.RGB;if(n===yn)return i.RGBA;if(n===yd)return i.LUMINANCE;if(n===xd)return i.LUMINANCE_ALPHA;if(n===Es)return i.DEPTH_COMPONENT;if(n===Ds)return i.DEPTH_STENCIL;if(n===bd)return i.RED;if(n===Nc)return i.RED_INTEGER;if(n===Md)return i.RG;if(n===Oc)return i.RG_INTEGER;if(n===Fc)return i.RGBA_INTEGER;if(n===oa||n===la||n===ca||n===ha)if(a===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===oa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===oa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yl||n===xl||n===bl||n===Ml)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sl||n===El||n===wl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sl||n===El)return a===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Tl||n===Al||n===Rl||n===Cl||n===Pl||n===Il||n===Dl||n===Ll||n===Ul||n===kl||n===Nl||n===Ol||n===Fl||n===Bl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Tl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Al)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Rl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Cl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Il)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Dl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ll)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ul)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===kl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Nl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ol)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ua||n===zl||n===Hl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ua)return a===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Hl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sd||n===Vl||n===Gl||n===Wl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ua)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Gl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ac=class extends Be{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},fe=class extends He{constructor(){super(),this.isGroup=!0,this.type="Group"}},G_={type:"move"},rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let E of t.hand.values()){let _=e.getJointPose(E,n),m=this._getHandJoint(c,E);_!==null&&(m.matrix.fromArray(_.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=_.radius),m.visible=_!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,v=.005;c.inputState.pinching&&d>f+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(G_)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new fe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},W_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,oc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new en,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new In({vertexShader:W_,fragmentShader:$_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Nt(new xi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lc=class extends Zn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,v=null,E=new oc,_=e.getContextAttributes(),m=null,S=null,T=[],x=[],C=new ut,b=null,M=new Be;M.viewport=new ce;let y=new Be;y.viewport=new ce;let p=[M,y],g=new ac,w=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let D=T[Q];return D===void 0&&(D=new rr,T[Q]=D),D.getTargetRaySpace()},this.getControllerGrip=function(Q){let D=T[Q];return D===void 0&&(D=new rr,T[Q]=D),D.getGripSpace()},this.getHand=function(Q){let D=T[Q];return D===void 0&&(D=new rr,T[Q]=D),D.getHandSpace()};function U(Q){let D=x.indexOf(Q.inputSource);if(D===-1)return;let z=T[D];z!==void 0&&(z.update(Q.inputSource,Q.frame,c||a),z.dispatchEvent({type:Q.type,data:Q.inputSource}))}function W(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",X);for(let Q=0;Q<T.length;Q++){let D=x[Q];D!==null&&(x[Q]=null,T[Q].disconnect(D))}w=null,P=null,E.reset(),t.setRenderTarget(m),f=null,d=null,u=null,s=null,S=null,Lt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",W),s.addEventListener("inputsourceschange",X),_.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(C),s.renderState.layers===void 0){let D={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,D),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new jn(f.framebufferWidth,f.framebufferHeight,{format:yn,type:Yn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil})}else{let D=null,z=null,O=null;_.depth&&(O=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,D=_.stencil?Ds:Es,z=_.stencil?Is:Vi);let q={colorFormat:e.RGBA8,depthFormat:O,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(q),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new jn(d.textureWidth,d.textureHeight,{format:yn,type:Yn,depthTexture:new Sa(d.textureWidth,d.textureHeight,z,void 0,void 0,void 0,void 0,void 0,void 0,D),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Lt.setContext(s),Lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return E.getDepthTexture()};function X(Q){for(let D=0;D<Q.removed.length;D++){let z=Q.removed[D],O=x.indexOf(z);O>=0&&(x[O]=null,T[O].disconnect(z))}for(let D=0;D<Q.added.length;D++){let z=Q.added[D],O=x.indexOf(z);if(O===-1){for(let j=0;j<T.length;j++)if(j>=x.length){x.push(z),O=j;break}else if(x[j]===null){x[j]=z,O=j;break}if(O===-1)break}let q=T[O];q&&q.connect(z)}}let N=new k,F=new k;function V(Q,D,z){N.setFromMatrixPosition(D.matrixWorld),F.setFromMatrixPosition(z.matrixWorld);let O=N.distanceTo(F),q=D.projectionMatrix.elements,j=z.projectionMatrix.elements,it=q[14]/(q[10]-1),mt=q[14]/(q[10]+1),ct=(q[9]+1)/q[5],Bt=(q[9]-1)/q[5],B=(q[8]-1)/q[0],Ct=(j[8]+1)/j[0],zt=it*B,Ht=it*Ct,Ot=O/(-B+Ct),oe=Ot*-B;if(D.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(oe),Q.translateZ(Ot),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),q[10]===-1)Q.projectionMatrix.copy(D.projectionMatrix),Q.projectionMatrixInverse.copy(D.projectionMatrixInverse);else{let Ut=it+Ot,I=mt+Ot,A=zt-oe,Y=Ht+(O-oe),st=ct*mt/I*Ut,at=Bt*mt/I*Ut;Q.projectionMatrix.makePerspective(A,Y,st,at,Ut,I),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function et(Q,D){D===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(D.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let D=Q.near,z=Q.far;E.texture!==null&&(E.depthNear>0&&(D=E.depthNear),E.depthFar>0&&(z=E.depthFar)),g.near=y.near=M.near=D,g.far=y.far=M.far=z,(w!==g.near||P!==g.far)&&(s.updateRenderState({depthNear:g.near,depthFar:g.far}),w=g.near,P=g.far),M.layers.mask=Q.layers.mask|2,y.layers.mask=Q.layers.mask|4,g.layers.mask=M.layers.mask|y.layers.mask;let O=Q.parent,q=g.cameras;et(g,O);for(let j=0;j<q.length;j++)et(q[j],O);q.length===2?V(g,M,y):g.projectionMatrix.copy(M.projectionMatrix),Z(Q,g,O)};function Z(Q,D,z){z===null?Q.matrix.copy(D.matrixWorld):(Q.matrix.copy(z.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(D.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(D.projectionMatrix),Q.projectionMatrixInverse.copy(D.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=cr*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return g},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return E.texture!==null},this.getDepthSensingMesh=function(){return E.getMesh(g)};let ot=null;function pt(Q,D){if(h=D.getViewerPose(c||a),v=D,h!==null){let z=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let O=!1;z.length!==g.cameras.length&&(g.cameras.length=0,O=!0);for(let j=0;j<z.length;j++){let it=z[j],mt=null;if(f!==null)mt=f.getViewport(it);else{let Bt=u.getViewSubImage(d,it);mt=Bt.viewport,j===0&&(t.setRenderTargetTextures(S,Bt.colorTexture,d.ignoreDepthValues?void 0:Bt.depthStencilTexture),t.setRenderTarget(S))}let ct=p[j];ct===void 0&&(ct=new Be,ct.layers.enable(j),ct.viewport=new ce,p[j]=ct),ct.matrix.fromArray(it.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(it.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(mt.x,mt.y,mt.width,mt.height),j===0&&(g.matrix.copy(ct.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale)),O===!0&&g.cameras.push(ct)}let q=s.enabledFeatures;if(q&&q.includes("depth-sensing")){let j=u.getDepthInformation(z[0]);j&&j.isValid&&j.texture&&E.init(t,j,s.renderState)}}for(let z=0;z<T.length;z++){let O=x[z],q=T[z];O!==null&&q!==void 0&&q.update(O,D,c||a)}ot&&ot(Q,D),D.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:D}),v=null}let Lt=new Pd;Lt.setAnimationLoop(pt),this.setAnimationLoop=function(Q){ot=Q},this.dispose=function(){}}},Ni=new Pn,X_=new ye;function q_(i,t){function e(_,m){_.matrixAutoUpdate===!0&&_.updateMatrix(),m.value.copy(_.matrix)}function n(_,m){m.color.getRGB(_.fogColor.value,Cd(i)),m.isFog?(_.fogNear.value=m.near,_.fogFar.value=m.far):m.isFogExp2&&(_.fogDensity.value=m.density)}function s(_,m,S,T,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(_,m):m.isMeshToonMaterial?(r(_,m),u(_,m)):m.isMeshPhongMaterial?(r(_,m),h(_,m)):m.isMeshStandardMaterial?(r(_,m),d(_,m),m.isMeshPhysicalMaterial&&f(_,m,x)):m.isMeshMatcapMaterial?(r(_,m),v(_,m)):m.isMeshDepthMaterial?r(_,m):m.isMeshDistanceMaterial?(r(_,m),E(_,m)):m.isMeshNormalMaterial?r(_,m):m.isLineBasicMaterial?(a(_,m),m.isLineDashedMaterial&&o(_,m)):m.isPointsMaterial?l(_,m,S,T):m.isSpriteMaterial?c(_,m):m.isShadowMaterial?(_.color.value.copy(m.color),_.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(_,m){_.opacity.value=m.opacity,m.color&&_.diffuse.value.copy(m.color),m.emissive&&_.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(_.map.value=m.map,e(m.map,_.mapTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,e(m.alphaMap,_.alphaMapTransform)),m.bumpMap&&(_.bumpMap.value=m.bumpMap,e(m.bumpMap,_.bumpMapTransform),_.bumpScale.value=m.bumpScale,m.side===qe&&(_.bumpScale.value*=-1)),m.normalMap&&(_.normalMap.value=m.normalMap,e(m.normalMap,_.normalMapTransform),_.normalScale.value.copy(m.normalScale),m.side===qe&&_.normalScale.value.negate()),m.displacementMap&&(_.displacementMap.value=m.displacementMap,e(m.displacementMap,_.displacementMapTransform),_.displacementScale.value=m.displacementScale,_.displacementBias.value=m.displacementBias),m.emissiveMap&&(_.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,_.emissiveMapTransform)),m.specularMap&&(_.specularMap.value=m.specularMap,e(m.specularMap,_.specularMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest);let S=t.get(m),T=S.envMap,x=S.envMapRotation;T&&(_.envMap.value=T,Ni.copy(x),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),_.envMapRotation.value.setFromMatrix4(X_.makeRotationFromEuler(Ni)),_.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=m.reflectivity,_.ior.value=m.ior,_.refractionRatio.value=m.refractionRatio),m.lightMap&&(_.lightMap.value=m.lightMap,_.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,_.lightMapTransform)),m.aoMap&&(_.aoMap.value=m.aoMap,_.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,_.aoMapTransform))}function a(_,m){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,m.map&&(_.map.value=m.map,e(m.map,_.mapTransform))}function o(_,m){_.dashSize.value=m.dashSize,_.totalSize.value=m.dashSize+m.gapSize,_.scale.value=m.scale}function l(_,m,S,T){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,_.size.value=m.size*S,_.scale.value=T*.5,m.map&&(_.map.value=m.map,e(m.map,_.uvTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,e(m.alphaMap,_.alphaMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest)}function c(_,m){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,_.rotation.value=m.rotation,m.map&&(_.map.value=m.map,e(m.map,_.mapTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,e(m.alphaMap,_.alphaMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest)}function h(_,m){_.specular.value.copy(m.specular),_.shininess.value=Math.max(m.shininess,1e-4)}function u(_,m){m.gradientMap&&(_.gradientMap.value=m.gradientMap)}function d(_,m){_.metalness.value=m.metalness,m.metalnessMap&&(_.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,_.metalnessMapTransform)),_.roughness.value=m.roughness,m.roughnessMap&&(_.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,_.roughnessMapTransform)),m.envMap&&(_.envMapIntensity.value=m.envMapIntensity)}function f(_,m,S){_.ior.value=m.ior,m.sheen>0&&(_.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),_.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(_.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,_.sheenColorMapTransform)),m.sheenRoughnessMap&&(_.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,_.sheenRoughnessMapTransform))),m.clearcoat>0&&(_.clearcoat.value=m.clearcoat,_.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(_.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,_.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(_.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===qe&&_.clearcoatNormalScale.value.negate())),m.dispersion>0&&(_.dispersion.value=m.dispersion),m.iridescence>0&&(_.iridescence.value=m.iridescence,_.iridescenceIOR.value=m.iridescenceIOR,_.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(_.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,_.iridescenceMapTransform)),m.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),m.transmission>0&&(_.transmission.value=m.transmission,_.transmissionSamplerMap.value=S.texture,_.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(_.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,_.transmissionMapTransform)),_.thickness.value=m.thickness,m.thicknessMap&&(_.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=m.attenuationDistance,_.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(_.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(_.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=m.specularIntensity,_.specularColor.value.copy(m.specularColor),m.specularColorMap&&(_.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,_.specularColorMapTransform)),m.specularIntensityMap&&(_.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,_.specularIntensityMapTransform))}function v(_,m){m.matcap&&(_.matcap.value=m.matcap)}function E(_,m){let S=t.get(m).light;_.referencePosition.value.setFromMatrixPosition(S.matrixWorld),_.nearDistance.value=S.shadow.camera.near,_.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Y_(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,T){let x=T.program;n.uniformBlockBinding(S,x)}function c(S,T){let x=s[S.id];x===void 0&&(v(S),x=h(S),s[S.id]=x,S.addEventListener("dispose",_));let C=T.program;n.updateUBOMapping(S,C);let b=t.render.frame;r[S.id]!==b&&(d(S),r[S.id]=b)}function h(S){let T=u();S.__bindingPointIndex=T;let x=i.createBuffer(),C=S.__size,b=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,C,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,x),x}function u(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){let T=s[S.id],x=S.uniforms,C=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let b=0,M=x.length;b<M;b++){let y=Array.isArray(x[b])?x[b]:[x[b]];for(let p=0,g=y.length;p<g;p++){let w=y[p];if(f(w,b,p,C)===!0){let P=w.__offset,U=Array.isArray(w.value)?w.value:[w.value],W=0;for(let X=0;X<U.length;X++){let N=U[X],F=E(N);typeof N=="number"||typeof N=="boolean"?(w.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,P+W,w.__data)):N.isMatrix3?(w.__data[0]=N.elements[0],w.__data[1]=N.elements[1],w.__data[2]=N.elements[2],w.__data[3]=0,w.__data[4]=N.elements[3],w.__data[5]=N.elements[4],w.__data[6]=N.elements[5],w.__data[7]=0,w.__data[8]=N.elements[6],w.__data[9]=N.elements[7],w.__data[10]=N.elements[8],w.__data[11]=0):(N.toArray(w.__data,W),W+=F.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,T,x,C){let b=S.value,M=T+"_"+x;if(C[M]===void 0)return typeof b=="number"||typeof b=="boolean"?C[M]=b:C[M]=b.clone(),!0;{let y=C[M];if(typeof b=="number"||typeof b=="boolean"){if(y!==b)return C[M]=b,!0}else if(y.equals(b)===!1)return y.copy(b),!0}return!1}function v(S){let T=S.uniforms,x=0,C=16;for(let M=0,y=T.length;M<y;M++){let p=Array.isArray(T[M])?T[M]:[T[M]];for(let g=0,w=p.length;g<w;g++){let P=p[g],U=Array.isArray(P.value)?P.value:[P.value];for(let W=0,X=U.length;W<X;W++){let N=U[W],F=E(N),V=x%C,et=V%F.boundary,Z=V+et;x+=et,Z!==0&&C-Z<F.storage&&(x+=C-Z),P.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=x,x+=F.storage}}}let b=x%C;return b>0&&(x+=C-b),S.__size=x,S.__cache={},this}function E(S){let T={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(T.boundary=4,T.storage=4):S.isVector2?(T.boundary=8,T.storage=8):S.isVector3||S.isColor?(T.boundary=16,T.storage=12):S.isVector4?(T.boundary=16,T.storage=16):S.isMatrix3?(T.boundary=48,T.storage=48):S.isMatrix4?(T.boundary=64,T.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),T}function _(S){let T=S.target;T.removeEventListener("dispose",_);let x=a.indexOf(T.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function m(){for(let S in s)i.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}var Ea=class{constructor(t={}){let{canvas:e=Jp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let v=new Uint32Array(4),E=new Int32Array(4),_=null,m=null,S=[],T=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Xe,this.toneMapping=vi,this.toneMappingExposure=1;let x=this,C=!1,b=0,M=0,y=null,p=-1,g=null,w=new ce,P=new ce,U=null,W=new Gt(0),X=0,N=e.width,F=e.height,V=1,et=null,Z=null,ot=new ce(0,0,N,F),pt=new ce(0,0,N,F),Lt=!1,Q=new dr,D=!1,z=!1,O=new ye,q=new ye,j=new k,it=new ce,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function Bt(){return y===null?V:1}let B=n;function Ct(R,G){return e.getContext(R,G)}try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),B===null){let G="webgl2";if(B=Ct(G,R),B===null)throw Ct(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let zt,Ht,Ot,oe,Ut,I,A,Y,st,at,nt,It,vt,bt,Qt,lt,Mt,Ft,Vt,St,Jt,Zt,pe,H;function gt(){zt=new hv(B),zt.init(),Zt=new V_(B,zt),Ht=new sv(B,zt,t,Zt),Ot=new B_(B,zt),Ht.reverseDepthBuffer&&d&&Ot.buffers.depth.setReversed(!0),oe=new fv(B),Ut=new T_,I=new H_(B,zt,Ot,Ut,Ht,Zt,oe),A=new av(x),Y=new cv(x),st=new xm(B),pe=new nv(B,st),at=new uv(B,st,oe,pe),nt=new mv(B,at,st,oe),Vt=new pv(B,Ht,I),lt=new rv(Ut),It=new w_(x,A,Y,zt,Ht,pe,lt),vt=new q_(x,Ut),bt=new R_,Qt=new U_(zt),Ft=new ev(x,A,Y,Ot,nt,f,l),Mt=new O_(x,nt,Ht),H=new Y_(B,oe,Ht,Ot),St=new iv(B,zt,oe),Jt=new dv(B,zt,oe),oe.programs=It.programs,x.capabilities=Ht,x.extensions=zt,x.properties=Ut,x.renderLists=bt,x.shadowMap=Mt,x.state=Ot,x.info=oe}gt();let tt=new lc(x,B);this.xr=tt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let R=zt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=zt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(R){R!==void 0&&(V=R,this.setSize(N,F,!1))},this.getSize=function(R){return R.set(N,F)},this.setSize=function(R,G,K=!0){if(tt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=R,F=G,e.width=Math.floor(R*V),e.height=Math.floor(G*V),K===!0&&(e.style.width=R+"px",e.style.height=G+"px"),this.setViewport(0,0,R,G)},this.getDrawingBufferSize=function(R){return R.set(N*V,F*V).floor()},this.setDrawingBufferSize=function(R,G,K){N=R,F=G,V=K,e.width=Math.floor(R*K),e.height=Math.floor(G*K),this.setViewport(0,0,R,G)},this.getCurrentViewport=function(R){return R.copy(w)},this.getViewport=function(R){return R.copy(ot)},this.setViewport=function(R,G,K,J){R.isVector4?ot.set(R.x,R.y,R.z,R.w):ot.set(R,G,K,J),Ot.viewport(w.copy(ot).multiplyScalar(V).round())},this.getScissor=function(R){return R.copy(pt)},this.setScissor=function(R,G,K,J){R.isVector4?pt.set(R.x,R.y,R.z,R.w):pt.set(R,G,K,J),Ot.scissor(P.copy(pt).multiplyScalar(V).round())},this.getScissorTest=function(){return Lt},this.setScissorTest=function(R){Ot.setScissorTest(Lt=R)},this.setOpaqueSort=function(R){et=R},this.setTransparentSort=function(R){Z=R},this.getClearColor=function(R){return R.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor.apply(Ft,arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha.apply(Ft,arguments)},this.clear=function(R=!0,G=!0,K=!0){let J=0;if(R){let $=!1;if(y!==null){let ht=y.texture.format;$=ht===Fc||ht===Oc||ht===Nc}if($){let ht=y.texture.type,yt=ht===Yn||ht===Vi||ht===lr||ht===Is||ht===Uc||ht===kc,wt=Ft.getClearColor(),Tt=Ft.getClearAlpha(),Wt=wt.r,qt=wt.g,At=wt.b;yt?(v[0]=Wt,v[1]=qt,v[2]=At,v[3]=Tt,B.clearBufferuiv(B.COLOR,0,v)):(E[0]=Wt,E[1]=qt,E[2]=At,E[3]=Tt,B.clearBufferiv(B.COLOR,0,E))}else J|=B.COLOR_BUFFER_BIT}G&&(J|=B.DEPTH_BUFFER_BIT),K&&(J|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),bt.dispose(),Qt.dispose(),Ut.dispose(),A.dispose(),Y.dispose(),nt.dispose(),pe.dispose(),H.dispose(),It.dispose(),tt.dispose(),tt.removeEventListener("sessionstart",Jc),tt.removeEventListener("sessionend",Qc),Si.stop()};function rt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let R=oe.autoReset,G=Mt.enabled,K=Mt.autoUpdate,J=Mt.needsUpdate,$=Mt.type;gt(),oe.autoReset=R,Mt.enabled=G,Mt.autoUpdate=K,Mt.needsUpdate=J,Mt.type=$}function _t(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Xt(R){let G=R.target;G.removeEventListener("dispose",Xt),Se(G)}function Se(R){Ue(R),Ut.remove(R)}function Ue(R){let G=Ut.get(R).programs;G!==void 0&&(G.forEach(function(K){It.releaseProgram(K)}),R.isShaderMaterial&&It.releaseShaderCache(R))}this.renderBufferDirect=function(R,G,K,J,$,ht){G===null&&(G=mt);let yt=$.isMesh&&$.matrixWorld.determinant()<0,wt=Qd(R,G,K,J,$);Ot.setMaterial(J,yt);let Tt=K.index,Wt=1;if(J.wireframe===!0){if(Tt=at.getWireframeAttribute(K),Tt===void 0)return;Wt=2}let qt=K.drawRange,At=K.attributes.position,ne=qt.start*Wt,me=(qt.start+qt.count)*Wt;ht!==null&&(ne=Math.max(ne,ht.start*Wt),me=Math.min(me,(ht.start+ht.count)*Wt)),Tt!==null?(ne=Math.max(ne,0),me=Math.min(me,Tt.count)):At!=null&&(ne=Math.max(ne,0),me=Math.min(me,At.count));let ve=me-ne;if(ve<0||ve===1/0)return;pe.setup($,J,wt,K,Tt);let We,ie=St;if(Tt!==null&&(We=st.get(Tt),ie=Jt,ie.setIndex(We)),$.isMesh)J.wireframe===!0?(Ot.setLineWidth(J.wireframeLinewidth*Bt()),ie.setMode(B.LINES)):ie.setMode(B.TRIANGLES);else if($.isLine){let Dt=J.linewidth;Dt===void 0&&(Dt=1),Ot.setLineWidth(Dt*Bt()),$.isLineSegments?ie.setMode(B.LINES):$.isLineLoop?ie.setMode(B.LINE_LOOP):ie.setMode(B.LINE_STRIP)}else $.isPoints?ie.setMode(B.POINTS):$.isSprite&&ie.setMode(B.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)ie.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(zt.get("WEBGL_multi_draw"))ie.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Dt=$._multiDrawStarts,Nn=$._multiDrawCounts,se=$._multiDrawCount,dn=Tt?st.get(Tt).bytesPerElement:1,Zi=Ut.get(J).currentProgram.getUniforms();for(let Ze=0;Ze<se;Ze++)Zi.setValue(B,"_gl_DrawID",Ze),ie.render(Dt[Ze]/dn,Nn[Ze])}else if($.isInstancedMesh)ie.renderInstances(ne,ve,$.count);else if(K.isInstancedBufferGeometry){let Dt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Nn=Math.min(K.instanceCount,Dt);ie.renderInstances(ne,ve,Nn)}else ie.render(ne,ve)};function re(R,G,K){R.transparent===!0&&R.side===ze&&R.forceSinglePass===!1?(R.side=qe,R.needsUpdate=!0,br(R,G,K),R.side=_i,R.needsUpdate=!0,br(R,G,K),R.side=ze):br(R,G,K)}this.compile=function(R,G,K=null){K===null&&(K=R),m=Qt.get(K),m.init(G),T.push(m),K.traverseVisible(function($){$.isLight&&$.layers.test(G.layers)&&(m.pushLight($),$.castShadow&&m.pushShadow($))}),R!==K&&R.traverseVisible(function($){$.isLight&&$.layers.test(G.layers)&&(m.pushLight($),$.castShadow&&m.pushShadow($))}),m.setupLights();let J=new Set;return R.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let ht=$.material;if(ht)if(Array.isArray(ht))for(let yt=0;yt<ht.length;yt++){let wt=ht[yt];re(wt,K,$),J.add(wt)}else re(ht,K,$),J.add(ht)}),T.pop(),m=null,J},this.compileAsync=function(R,G,K=null){let J=this.compile(R,G,K);return new Promise($=>{function ht(){if(J.forEach(function(yt){Ut.get(yt).currentProgram.isReady()&&J.delete(yt)}),J.size===0){$(R);return}setTimeout(ht,10)}zt.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let un=null;function kn(R){un&&un(R)}function Jc(){Si.stop()}function Qc(){Si.start()}let Si=new Pd;Si.setAnimationLoop(kn),typeof self<"u"&&Si.setContext(self),this.setAnimationLoop=function(R){un=R,tt.setAnimationLoop(R),R===null?Si.stop():Si.start()},tt.addEventListener("sessionstart",Jc),tt.addEventListener("sessionend",Qc),this.render=function(R,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(G),G=tt.getCamera()),R.isScene===!0&&R.onBeforeRender(x,R,G,y),m=Qt.get(R,T.length),m.init(G),T.push(m),q.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Q.setFromProjectionMatrix(q),z=this.localClippingEnabled,D=lt.init(this.clippingPlanes,z),_=bt.get(R,S.length),_.init(),S.push(_),tt.enabled===!0&&tt.isPresenting===!0){let ht=x.xr.getDepthSensingMesh();ht!==null&&to(ht,G,-1/0,x.sortObjects)}to(R,G,0,x.sortObjects),_.finish(),x.sortObjects===!0&&_.sort(et,Z),ct=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,ct&&Ft.addToRenderList(_,R),this.info.render.frame++,D===!0&&lt.beginShadows();let K=m.state.shadowsArray;Mt.render(K,R,G),D===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=_.opaque,$=_.transmissive;if(m.setupLights(),G.isArrayCamera){let ht=G.cameras;if($.length>0)for(let yt=0,wt=ht.length;yt<wt;yt++){let Tt=ht[yt];eh(J,$,R,Tt)}ct&&Ft.render(R);for(let yt=0,wt=ht.length;yt<wt;yt++){let Tt=ht[yt];th(_,R,Tt,Tt.viewport)}}else $.length>0&&eh(J,$,R,G),ct&&Ft.render(R),th(_,R,G);y!==null&&(I.updateMultisampleRenderTarget(y),I.updateRenderTargetMipmap(y)),R.isScene===!0&&R.onAfterRender(x,R,G),pe.resetDefaultState(),p=-1,g=null,T.pop(),T.length>0?(m=T[T.length-1],D===!0&&lt.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,S.pop(),S.length>0?_=S[S.length-1]:_=null};function to(R,G,K,J){if(R.visible===!1)return;if(R.layers.test(G.layers)){if(R.isGroup)K=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(G);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Q.intersectsSprite(R)){J&&it.setFromMatrixPosition(R.matrixWorld).applyMatrix4(q);let yt=nt.update(R),wt=R.material;wt.visible&&_.push(R,yt,wt,K,it.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Q.intersectsObject(R))){let yt=nt.update(R),wt=R.material;if(J&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),it.copy(R.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),it.copy(yt.boundingSphere.center)),it.applyMatrix4(R.matrixWorld).applyMatrix4(q)),Array.isArray(wt)){let Tt=yt.groups;for(let Wt=0,qt=Tt.length;Wt<qt;Wt++){let At=Tt[Wt],ne=wt[At.materialIndex];ne&&ne.visible&&_.push(R,yt,ne,K,it.z,At)}}else wt.visible&&_.push(R,yt,wt,K,it.z,null)}}let ht=R.children;for(let yt=0,wt=ht.length;yt<wt;yt++)to(ht[yt],G,K,J)}function th(R,G,K,J){let $=R.opaque,ht=R.transmissive,yt=R.transparent;m.setupLightsView(K),D===!0&&lt.setGlobalState(x.clippingPlanes,K),J&&Ot.viewport(w.copy(J)),$.length>0&&xr($,G,K),ht.length>0&&xr(ht,G,K),yt.length>0&&xr(yt,G,K),Ot.buffers.depth.setTest(!0),Ot.buffers.depth.setMask(!0),Ot.buffers.color.setMask(!0),Ot.setPolygonOffset(!1)}function eh(R,G,K,J){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[J.id]===void 0&&(m.state.transmissionRenderTarget[J.id]=new jn(1,1,{generateMipmaps:!0,type:zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float")?_r:Yn,minFilter:Hi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));let ht=m.state.transmissionRenderTarget[J.id],yt=J.viewport||w;ht.setSize(yt.z,yt.w);let wt=x.getRenderTarget();x.setRenderTarget(ht),x.getClearColor(W),X=x.getClearAlpha(),X<1&&x.setClearColor(16777215,.5),x.clear(),ct&&Ft.render(K);let Tt=x.toneMapping;x.toneMapping=vi;let Wt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),m.setupLightsView(J),D===!0&&lt.setGlobalState(x.clippingPlanes,J),xr(R,K,J),I.updateMultisampleRenderTarget(ht),I.updateRenderTargetMipmap(ht),zt.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let At=0,ne=G.length;At<ne;At++){let me=G[At],ve=me.object,We=me.geometry,ie=me.material,Dt=me.group;if(ie.side===ze&&ve.layers.test(J.layers)){let Nn=ie.side;ie.side=qe,ie.needsUpdate=!0,nh(ve,K,J,We,ie,Dt),ie.side=Nn,ie.needsUpdate=!0,qt=!0}}qt===!0&&(I.updateMultisampleRenderTarget(ht),I.updateRenderTargetMipmap(ht))}x.setRenderTarget(wt),x.setClearColor(W,X),Wt!==void 0&&(J.viewport=Wt),x.toneMapping=Tt}function xr(R,G,K){let J=G.isScene===!0?G.overrideMaterial:null;for(let $=0,ht=R.length;$<ht;$++){let yt=R[$],wt=yt.object,Tt=yt.geometry,Wt=J===null?yt.material:J,qt=yt.group;wt.layers.test(K.layers)&&nh(wt,G,K,Tt,Wt,qt)}}function nh(R,G,K,J,$,ht){R.onBeforeRender(x,G,K,J,$,ht),R.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),$.onBeforeRender(x,G,K,J,R,ht),$.transparent===!0&&$.side===ze&&$.forceSinglePass===!1?($.side=qe,$.needsUpdate=!0,x.renderBufferDirect(K,G,J,$,R,ht),$.side=_i,$.needsUpdate=!0,x.renderBufferDirect(K,G,J,$,R,ht),$.side=ze):x.renderBufferDirect(K,G,J,$,R,ht),R.onAfterRender(x,G,K,J,$,ht)}function br(R,G,K){G.isScene!==!0&&(G=mt);let J=Ut.get(R),$=m.state.lights,ht=m.state.shadowsArray,yt=$.state.version,wt=It.getParameters(R,$.state,ht,G,K),Tt=It.getProgramCacheKey(wt),Wt=J.programs;J.environment=R.isMeshStandardMaterial?G.environment:null,J.fog=G.fog,J.envMap=(R.isMeshStandardMaterial?Y:A).get(R.envMap||J.environment),J.envMapRotation=J.environment!==null&&R.envMap===null?G.environmentRotation:R.envMapRotation,Wt===void 0&&(R.addEventListener("dispose",Xt),Wt=new Map,J.programs=Wt);let qt=Wt.get(Tt);if(qt!==void 0){if(J.currentProgram===qt&&J.lightsStateVersion===yt)return sh(R,wt),qt}else wt.uniforms=It.getUniforms(R),R.onBeforeCompile(wt,x),qt=It.acquireProgram(wt,Tt),Wt.set(Tt,qt),J.uniforms=wt.uniforms;let At=J.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(At.clippingPlanes=lt.uniform),sh(R,wt),J.needsLights=ef(R),J.lightsStateVersion=yt,J.needsLights&&(At.ambientLightColor.value=$.state.ambient,At.lightProbe.value=$.state.probe,At.directionalLights.value=$.state.directional,At.directionalLightShadows.value=$.state.directionalShadow,At.spotLights.value=$.state.spot,At.spotLightShadows.value=$.state.spotShadow,At.rectAreaLights.value=$.state.rectArea,At.ltc_1.value=$.state.rectAreaLTC1,At.ltc_2.value=$.state.rectAreaLTC2,At.pointLights.value=$.state.point,At.pointLightShadows.value=$.state.pointShadow,At.hemisphereLights.value=$.state.hemi,At.directionalShadowMap.value=$.state.directionalShadowMap,At.directionalShadowMatrix.value=$.state.directionalShadowMatrix,At.spotShadowMap.value=$.state.spotShadowMap,At.spotLightMatrix.value=$.state.spotLightMatrix,At.spotLightMap.value=$.state.spotLightMap,At.pointShadowMap.value=$.state.pointShadowMap,At.pointShadowMatrix.value=$.state.pointShadowMatrix),J.currentProgram=qt,J.uniformsList=null,qt}function ih(R){if(R.uniformsList===null){let G=R.currentProgram.getUniforms();R.uniformsList=Ts.seqWithValue(G.seq,R.uniforms)}return R.uniformsList}function sh(R,G){let K=Ut.get(R);K.outputColorSpace=G.outputColorSpace,K.batching=G.batching,K.batchingColor=G.batchingColor,K.instancing=G.instancing,K.instancingColor=G.instancingColor,K.instancingMorph=G.instancingMorph,K.skinning=G.skinning,K.morphTargets=G.morphTargets,K.morphNormals=G.morphNormals,K.morphColors=G.morphColors,K.morphTargetsCount=G.morphTargetsCount,K.numClippingPlanes=G.numClippingPlanes,K.numIntersection=G.numClipIntersection,K.vertexAlphas=G.vertexAlphas,K.vertexTangents=G.vertexTangents,K.toneMapping=G.toneMapping}function Qd(R,G,K,J,$){G.isScene!==!0&&(G=mt),I.resetTextureUnits();let ht=G.fog,yt=J.isMeshStandardMaterial?G.environment:null,wt=y===null?x.outputColorSpace:y.isXRRenderTarget===!0?y.texture.colorSpace:Os,Tt=(J.isMeshStandardMaterial?Y:A).get(J.envMap||yt),Wt=J.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,qt=!!K.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),At=!!K.morphAttributes.position,ne=!!K.morphAttributes.normal,me=!!K.morphAttributes.color,ve=vi;J.toneMapped&&(y===null||y.isXRRenderTarget===!0)&&(ve=x.toneMapping);let We=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ie=We!==void 0?We.length:0,Dt=Ut.get(J),Nn=m.state.lights;if(D===!0&&(z===!0||R!==g)){let rn=R===g&&J.id===p;lt.setState(J,R,rn)}let se=!1;J.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==Nn.state.version||Dt.outputColorSpace!==wt||$.isBatchedMesh&&Dt.batching===!1||!$.isBatchedMesh&&Dt.batching===!0||$.isBatchedMesh&&Dt.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Dt.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Dt.instancing===!1||!$.isInstancedMesh&&Dt.instancing===!0||$.isSkinnedMesh&&Dt.skinning===!1||!$.isSkinnedMesh&&Dt.skinning===!0||$.isInstancedMesh&&Dt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Dt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Dt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Dt.instancingMorph===!1&&$.morphTexture!==null||Dt.envMap!==Tt||J.fog===!0&&Dt.fog!==ht||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==lt.numPlanes||Dt.numIntersection!==lt.numIntersection)||Dt.vertexAlphas!==Wt||Dt.vertexTangents!==qt||Dt.morphTargets!==At||Dt.morphNormals!==ne||Dt.morphColors!==me||Dt.toneMapping!==ve||Dt.morphTargetsCount!==ie)&&(se=!0):(se=!0,Dt.__version=J.version);let dn=Dt.currentProgram;se===!0&&(dn=br(J,G,$));let Zi=!1,Ze=!1,Bs=!1,_e=dn.getUniforms(),wn=Dt.uniforms;if(Ot.useProgram(dn.program)&&(Zi=!0,Ze=!0,Bs=!0),J.id!==p&&(p=J.id,Ze=!0),Zi||g!==R){Ot.buffers.depth.getReversed()?(O.copy(R.projectionMatrix),tm(O),em(O),_e.setValue(B,"projectionMatrix",O)):_e.setValue(B,"projectionMatrix",R.projectionMatrix),_e.setValue(B,"viewMatrix",R.matrixWorldInverse);let Jn=_e.map.cameraPosition;Jn!==void 0&&Jn.setValue(B,j.setFromMatrixPosition(R.matrixWorld)),Ht.logarithmicDepthBuffer&&_e.setValue(B,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&_e.setValue(B,"isOrthographic",R.isOrthographicCamera===!0),g!==R&&(g=R,Ze=!0,Bs=!0)}if($.isSkinnedMesh){_e.setOptional(B,$,"bindMatrix"),_e.setOptional(B,$,"bindMatrixInverse");let rn=$.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),_e.setValue(B,"boneTexture",rn.boneTexture,I))}$.isBatchedMesh&&(_e.setOptional(B,$,"batchingTexture"),_e.setValue(B,"batchingTexture",$._matricesTexture,I),_e.setOptional(B,$,"batchingIdTexture"),_e.setValue(B,"batchingIdTexture",$._indirectTexture,I),_e.setOptional(B,$,"batchingColorTexture"),$._colorsTexture!==null&&_e.setValue(B,"batchingColorTexture",$._colorsTexture,I));let zs=K.morphAttributes;if((zs.position!==void 0||zs.normal!==void 0||zs.color!==void 0)&&Vt.update($,K,dn),(Ze||Dt.receiveShadow!==$.receiveShadow)&&(Dt.receiveShadow=$.receiveShadow,_e.setValue(B,"receiveShadow",$.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(wn.envMap.value=Tt,wn.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&G.environment!==null&&(wn.envMapIntensity.value=G.environmentIntensity),Ze&&(_e.setValue(B,"toneMappingExposure",x.toneMappingExposure),Dt.needsLights&&tf(wn,Bs),ht&&J.fog===!0&&vt.refreshFogUniforms(wn,ht),vt.refreshMaterialUniforms(wn,J,V,F,m.state.transmissionRenderTarget[R.id]),Ts.upload(B,ih(Dt),wn,I)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Ts.upload(B,ih(Dt),wn,I),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&_e.setValue(B,"center",$.center),_e.setValue(B,"modelViewMatrix",$.modelViewMatrix),_e.setValue(B,"normalMatrix",$.normalMatrix),_e.setValue(B,"modelMatrix",$.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let rn=J.uniformsGroups;for(let Jn=0,Qn=rn.length;Jn<Qn;Jn++){let rh=rn[Jn];H.update(rh,dn),H.bind(rh,dn)}}return dn}function tf(R,G){R.ambientLightColor.needsUpdate=G,R.lightProbe.needsUpdate=G,R.directionalLights.needsUpdate=G,R.directionalLightShadows.needsUpdate=G,R.pointLights.needsUpdate=G,R.pointLightShadows.needsUpdate=G,R.spotLights.needsUpdate=G,R.spotLightShadows.needsUpdate=G,R.rectAreaLights.needsUpdate=G,R.hemisphereLights.needsUpdate=G}function ef(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return y},this.setRenderTargetTextures=function(R,G,K){Ut.get(R.texture).__webglTexture=G,Ut.get(R.depthTexture).__webglTexture=K;let J=Ut.get(R);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=K===void 0,J.__autoAllocateDepthBuffer||zt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,G){let K=Ut.get(R);K.__webglFramebuffer=G,K.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(R,G=0,K=0){y=R,b=G,M=K;let J=!0,$=null,ht=!1,yt=!1;if(R){let Tt=Ut.get(R);if(Tt.__useDefaultFramebuffer!==void 0)Ot.bindFramebuffer(B.FRAMEBUFFER,null),J=!1;else if(Tt.__webglFramebuffer===void 0)I.setupRenderTarget(R);else if(Tt.__hasExternalTextures)I.rebindTextures(R,Ut.get(R.texture).__webglTexture,Ut.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let At=R.depthTexture;if(Tt.__boundDepthTexture!==At){if(At!==null&&Ut.has(At)&&(R.width!==At.image.width||R.height!==At.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(R)}}let Wt=R.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(yt=!0);let qt=Ut.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(qt[G])?$=qt[G][K]:$=qt[G],ht=!0):R.samples>0&&I.useMultisampledRTT(R)===!1?$=Ut.get(R).__webglMultisampledFramebuffer:Array.isArray(qt)?$=qt[K]:$=qt,w.copy(R.viewport),P.copy(R.scissor),U=R.scissorTest}else w.copy(ot).multiplyScalar(V).floor(),P.copy(pt).multiplyScalar(V).floor(),U=Lt;if(Ot.bindFramebuffer(B.FRAMEBUFFER,$)&&J&&Ot.drawBuffers(R,$),Ot.viewport(w),Ot.scissor(P),Ot.setScissorTest(U),ht){let Tt=Ut.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+G,Tt.__webglTexture,K)}else if(yt){let Tt=Ut.get(R.texture),Wt=G||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Tt.__webglTexture,K||0,Wt)}p=-1},this.readRenderTargetPixels=function(R,G,K,J,$,ht,yt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Ut.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&yt!==void 0&&(wt=wt[yt]),wt){Ot.bindFramebuffer(B.FRAMEBUFFER,wt);try{let Tt=R.texture,Wt=Tt.format,qt=Tt.type;if(!Ht.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ht.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=R.width-J&&K>=0&&K<=R.height-$&&B.readPixels(G,K,J,$,Zt.convert(Wt),Zt.convert(qt),ht)}finally{let Tt=y!==null?Ut.get(y).__webglFramebuffer:null;Ot.bindFramebuffer(B.FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(R,G,K,J,$,ht,yt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Ut.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&yt!==void 0&&(wt=wt[yt]),wt){let Tt=R.texture,Wt=Tt.format,qt=Tt.type;if(!Ht.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ht.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=R.width-J&&K>=0&&K<=R.height-$){Ot.bindFramebuffer(B.FRAMEBUFFER,wt);let At=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,At),B.bufferData(B.PIXEL_PACK_BUFFER,ht.byteLength,B.STREAM_READ),B.readPixels(G,K,J,$,Zt.convert(Wt),Zt.convert(qt),0);let ne=y!==null?Ut.get(y).__webglFramebuffer:null;Ot.bindFramebuffer(B.FRAMEBUFFER,ne);let me=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Qp(B,me,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,At),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ht),B.deleteBuffer(At),B.deleteSync(me),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,G=null,K=0){R.isTexture!==!0&&(er("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,R=arguments[1]);let J=Math.pow(2,-K),$=Math.floor(R.image.width*J),ht=Math.floor(R.image.height*J),yt=G!==null?G.x:0,wt=G!==null?G.y:0;I.setTexture2D(R,0),B.copyTexSubImage2D(B.TEXTURE_2D,K,0,0,yt,wt,$,ht),Ot.unbindTexture()},this.copyTextureToTexture=function(R,G,K=null,J=null,$=0){R.isTexture!==!0&&(er("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,R=arguments[1],G=arguments[2],$=arguments[3]||0,K=null);let ht,yt,wt,Tt,Wt,qt,At,ne,me,ve=R.isCompressedTexture?R.mipmaps[$]:R.image;K!==null?(ht=K.max.x-K.min.x,yt=K.max.y-K.min.y,wt=K.isBox3?K.max.z-K.min.z:1,Tt=K.min.x,Wt=K.min.y,qt=K.isBox3?K.min.z:0):(ht=ve.width,yt=ve.height,wt=ve.depth||1,Tt=0,Wt=0,qt=0),J!==null?(At=J.x,ne=J.y,me=J.z):(At=0,ne=0,me=0);let We=Zt.convert(G.format),ie=Zt.convert(G.type),Dt;G.isData3DTexture?(I.setTexture3D(G,0),Dt=B.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(I.setTexture2DArray(G,0),Dt=B.TEXTURE_2D_ARRAY):(I.setTexture2D(G,0),Dt=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,G.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,G.unpackAlignment);let Nn=B.getParameter(B.UNPACK_ROW_LENGTH),se=B.getParameter(B.UNPACK_IMAGE_HEIGHT),dn=B.getParameter(B.UNPACK_SKIP_PIXELS),Zi=B.getParameter(B.UNPACK_SKIP_ROWS),Ze=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,ve.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ve.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Tt),B.pixelStorei(B.UNPACK_SKIP_ROWS,Wt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,qt);let Bs=R.isDataArrayTexture||R.isData3DTexture,_e=G.isDataArrayTexture||G.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){let wn=Ut.get(R),zs=Ut.get(G),rn=Ut.get(wn.__renderTarget),Jn=Ut.get(zs.__renderTarget);Ot.bindFramebuffer(B.READ_FRAMEBUFFER,rn.__webglFramebuffer),Ot.bindFramebuffer(B.DRAW_FRAMEBUFFER,Jn.__webglFramebuffer);for(let Qn=0;Qn<wt;Qn++)Bs&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ut.get(R).__webglTexture,$,qt+Qn),R.isDepthTexture?(_e&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ut.get(G).__webglTexture,$,me+Qn),B.blitFramebuffer(Tt,Wt,ht,yt,At,ne,ht,yt,B.DEPTH_BUFFER_BIT,B.NEAREST)):_e?B.copyTexSubImage3D(Dt,$,At,ne,me+Qn,Tt,Wt,ht,yt):B.copyTexSubImage2D(Dt,$,At,ne,me+Qn,Tt,Wt,ht,yt);Ot.bindFramebuffer(B.READ_FRAMEBUFFER,null),Ot.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else _e?R.isDataTexture||R.isData3DTexture?B.texSubImage3D(Dt,$,At,ne,me,ht,yt,wt,We,ie,ve.data):G.isCompressedArrayTexture?B.compressedTexSubImage3D(Dt,$,At,ne,me,ht,yt,wt,We,ve.data):B.texSubImage3D(Dt,$,At,ne,me,ht,yt,wt,We,ie,ve):R.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,$,At,ne,ht,yt,We,ie,ve.data):R.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,$,At,ne,ve.width,ve.height,We,ve.data):B.texSubImage2D(B.TEXTURE_2D,$,At,ne,ht,yt,We,ie,ve);B.pixelStorei(B.UNPACK_ROW_LENGTH,Nn),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,se),B.pixelStorei(B.UNPACK_SKIP_PIXELS,dn),B.pixelStorei(B.UNPACK_SKIP_ROWS,Zi),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ze),$===0&&G.generateMipmaps&&B.generateMipmap(Dt),Ot.unbindTexture()},this.copyTextureToTexture3D=function(R,G,K=null,J=null,$=0){return R.isTexture!==!0&&(er("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,J=arguments[1]||null,R=arguments[2],G=arguments[3],$=arguments[4]||0),er('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,G,K,J,$)},this.initRenderTarget=function(R){Ut.get(R).__webglFramebuffer===void 0&&I.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?I.setTextureCube(R,0):R.isData3DTexture?I.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?I.setTexture2DArray(R,0):I.setTexture2D(R,0),Ot.unbindTexture()},this.resetState=function(){b=0,M=0,y=null,Ot.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};var wa=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Gt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ta=class extends He{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},cc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Xl,this.updateRanges=[],this.version=0,this.uuid=Xn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ve=new k,Aa=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=_n(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ae(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=_n(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=_n(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=_n(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=_n(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),s=ae(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),s=ae(s,this.array),r=ae(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new tn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ks=class extends yi{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},_s,Ks=new k,ys=new k,xs=new k,bs=new ut,Js=new ut,kd=new ye,na=new k,Qs=new k,ia=new k,ed=new ut,el=new ut,nd=new ut,fr=class extends He{constructor(t=new ks){if(super(),this.isSprite=!0,this.type="Sprite",_s===void 0){_s=new nn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new cc(e,5);_s.setIndex([0,1,2,0,2,3]),_s.setAttribute("position",new Aa(n,3,0,!1)),_s.setAttribute("uv",new Aa(n,2,3,!1))}this.geometry=_s,this.material=t,this.center=new ut(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ys.setFromMatrixScale(this.matrixWorld),kd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),xs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ys.multiplyScalar(-xs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;sa(na.set(-.5,-.5,0),xs,a,ys,s,r),sa(Qs.set(.5,-.5,0),xs,a,ys,s,r),sa(ia.set(.5,.5,0),xs,a,ys,s,r),ed.set(0,0),el.set(1,0),nd.set(1,1);let o=t.ray.intersectTriangle(na,Qs,ia,!1,Ks);if(o===null&&(sa(Qs.set(-.5,.5,0),xs,a,ys,s,r),el.set(0,1),o=t.ray.intersectTriangle(na,ia,Qs,!1,Ks),o===null))return;let l=t.ray.origin.distanceTo(Ks);l<t.near||l>t.far||e.push({distance:l,point:Ks.clone(),uv:mi.getInterpolation(Ks,na,Qs,ia,ed,el,nd,new ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function sa(i,t,e,n,s,r){bs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Js.x=r*bs.x-s*bs.y,Js.y=s*bs.x+r*bs.y):Js.copy(bs),i.copy(t),i.x+=Js.x,i.y+=Js.y,i.applyMatrix4(kd)}var Ra=class extends en{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ut:new k);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new k,s=[],r=[],a=[],o=new k,l=new ye;for(let f=0;f<=t;f++){let v=f/t;s[f]=this.getTangentAt(v,new k)}r[0]=new k,a[0]=new k;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(Ae(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,v))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ae(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let v=1;v<=t;v++)r[v].applyMatrix4(l.makeRotationAxis(s[v],f*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},pr=class extends hn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ut){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},hc=class extends pr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Hc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var ra=new k,nl=new Hc,il=new Hc,sl=new Hc,uc=class extends hn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new k){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(ra.subVectors(s[0],s[1]).add(s[0]),c=ra);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ra.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ra),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,v=Math.pow(c.distanceToSquared(u),f),E=Math.pow(u.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(h),f);E<1e-4&&(E=1),v<1e-4&&(v=E),_<1e-4&&(_=E),nl.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,v,E,_),il.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,v,E,_),sl.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,v,E,_)}else this.curveType==="catmullrom"&&(nl.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),il.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),sl.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(nl.calc(l),il.calc(l),sl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function id(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Z_(i,t){let e=1-i;return e*e*t}function j_(i,t){return 2*(1-i)*i*t}function K_(i,t){return i*i*t}function ar(i,t,e,n){return Z_(i,t)+j_(i,e)+K_(i,n)}function J_(i,t){let e=1-i;return e*e*e*t}function Q_(i,t){let e=1-i;return 3*e*e*i*t}function ty(i,t){return 3*(1-i)*i*i*t}function ey(i,t){return i*i*i*t}function or(i,t,e,n,s){return J_(i,t)+Q_(i,e)+ty(i,n)+ey(i,s)}var Ca=class extends hn{constructor(t=new ut,e=new ut,n=new ut,s=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ut){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(or(t,s.x,r.x,a.x,o.x),or(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},dc=class extends hn{constructor(t=new k,e=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(or(t,s.x,r.x,a.x,o.x),or(t,s.y,r.y,a.y,o.y),or(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Pa=class extends hn{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fc=class extends hn{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ia=class extends hn{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ar(t,s.x,r.x,a.x),ar(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pc=class extends hn{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ar(t,s.x,r.x,a.x),ar(t,s.y,r.y,a.y),ar(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Da=class extends hn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(id(o,l.x,c.x,h.x,u.x),id(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ut().fromArray(s))}return this}},sd=Object.freeze({__proto__:null,ArcCurve:hc,CatmullRomCurve3:uc,CubicBezierCurve:Ca,CubicBezierCurve3:dc,EllipseCurve:pr,LineCurve:Pa,LineCurve3:fc,QuadraticBezierCurve:Ia,QuadraticBezierCurve3:pc,SplineCurve:Da}),mc=class extends hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new sd[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new sd[s.type]().fromJSON(s))}return this}},gc=class extends mc{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Pa(this.currentPoint.clone(),new ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ia(this.currentPoint.clone(),new ut(t,e),new ut(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Ca(this.currentPoint.clone(),new ut(t,e),new ut(n,s),new ut(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Da(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new pr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},vc=class i extends nn{constructor(t=[new ut(0,-.5),new ut(.5,0),new ut(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ae(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new k,d=new ut,f=new k,v=new k,E=new k,_=0,m=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:_=t[S+1].x-t[S].x,m=t[S+1].y-t[S].y,f.x=m*1,f.y=-_,f.z=m*0,E.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(E.x,E.y,E.z);break;default:_=t[S+1].x-t[S].x,m=t[S+1].y-t[S].y,f.x=m*1,f.y=-_,f.z=m*0,v.copy(f),f.x+=E.x,f.y+=E.y,f.z+=E.z,f.normalize(),l.push(f.x,f.y,f.z),E.copy(v)}for(let S=0;S<=e;S++){let T=n+S*h*s,x=Math.sin(T),C=Math.cos(T);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*x,u.y=t[b].y,u.z=t[b].x*C,a.push(u.x,u.y,u.z),d.x=S/e,d.y=b/(t.length-1),o.push(d.x,d.y);let M=l[3*b+0]*x,y=l[3*b+1],p=l[3*b+0]*C;c.push(M,y,p)}}for(let S=0;S<e;S++)for(let T=0;T<t.length-1;T++){let x=T+S*t.length,C=x,b=x+t.length,M=x+t.length+1,y=x+1;r.push(C,b,y),r.push(M,y,b)}this.setIndex(r),this.setAttribute("position",new be(a,3)),this.setAttribute("uv",new be(o,2)),this.setAttribute("normal",new be(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},La=class i extends vc{constructor(t=1,e=1,n=4,s=8){let r=new gc;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}},Ua=class i extends nn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new k,h=new ut;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new be(a,3)),this.setAttribute("normal",new be(o,3)),this.setAttribute("uv",new be(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},we=class i extends nn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],v=0,E=[],_=n/2,m=0;S(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new be(u,3)),this.setAttribute("normal",new be(d,3)),this.setAttribute("uv",new be(f,2));function S(){let x=new k,C=new k,b=0,M=(e-t)/n;for(let y=0;y<=r;y++){let p=[],g=y/r,w=g*(e-t)+t;for(let P=0;P<=s;P++){let U=P/s,W=U*l+o,X=Math.sin(W),N=Math.cos(W);C.x=w*X,C.y=-g*n+_,C.z=w*N,u.push(C.x,C.y,C.z),x.set(X,M,N).normalize(),d.push(x.x,x.y,x.z),f.push(U,1-g),p.push(v++)}E.push(p)}for(let y=0;y<s;y++)for(let p=0;p<r;p++){let g=E[p][y],w=E[p+1][y],P=E[p+1][y+1],U=E[p][y+1];(t>0||p!==0)&&(h.push(g,w,U),b+=3),(e>0||p!==r-1)&&(h.push(w,P,U),b+=3)}c.addGroup(m,b,0),m+=b}function T(x){let C=v,b=new ut,M=new k,y=0,p=x===!0?t:e,g=x===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,_*g,0),d.push(0,g,0),f.push(.5,.5),v++;let w=v;for(let P=0;P<=s;P++){let W=P/s*l+o,X=Math.cos(W),N=Math.sin(W);M.x=p*N,M.y=_*g,M.z=p*X,u.push(M.x,M.y,M.z),d.push(0,g,0),b.x=X*.5+.5,b.y=N*.5*g+.5,f.push(b.x,b.y),v++}for(let P=0;P<s;P++){let U=C+P,W=w+P;x===!0?h.push(W,W+1,U):h.push(W+1,W,U),y+=3}c.addGroup(m,y,x===!0?1:2),m+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var mr=class i extends nn{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new k,v=new ut;for(let E=0;E<=s;E++){for(let _=0;_<=n;_++){let m=r+_/n*a;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),v.x=(f.x/e+1)/2,v.y=(f.y/e+1)/2,h.push(v.x,v.y)}u+=d}for(let E=0;E<s;E++){let _=E*(n+1);for(let m=0;m<n;m++){let S=m+_,T=S,x=S+n+1,C=S+n+2,b=S+1;o.push(T,x,b),o.push(x,C,b)}}this.setIndex(o),this.setAttribute("position",new be(l,3)),this.setAttribute("normal",new be(c,3)),this.setAttribute("uv",new be(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Sn=class i extends nn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new k,d=new k,f=[],v=[],E=[],_=[];for(let m=0;m<=n;m++){let S=[],T=m/n,x=0;m===0&&a===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let C=0;C<=e;C++){let b=C/e;u.x=-t*Math.cos(s+b*r)*Math.sin(a+T*o),u.y=t*Math.cos(a+T*o),u.z=t*Math.sin(s+b*r)*Math.sin(a+T*o),v.push(u.x,u.y,u.z),d.copy(u).normalize(),E.push(d.x,d.y,d.z),_.push(b+x,1-T),S.push(c++)}h.push(S)}for(let m=0;m<n;m++)for(let S=0;S<e;S++){let T=h[m][S+1],x=h[m][S],C=h[m+1][S],b=h[m+1][S+1];(m!==0||a>0)&&f.push(T,x,b),(m!==n-1||l<Math.PI)&&f.push(x,C,b)}this.setIndex(f),this.setAttribute("position",new be(v,3)),this.setAttribute("normal",new be(E,3)),this.setAttribute("uv",new be(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Dn=class extends yi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ed,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ka=class extends Dn{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ut(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ae(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Gt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Gt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Gt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function aa(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ny(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ns=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_c=class extends Ns{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ru,endingEnd:ru}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case au:r=t,o=2*e-n;break;case ou:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case au:a=t,l=2*n-e;break;case ou:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,v=(n-e)/(s-e),E=v*v,_=E*v,m=-d*_+2*d*E-d*v,S=(1+d)*_+(-1.5-2*d)*E+(-.5+d)*v+1,T=(-1-f)*_+(1.5+f)*E+.5*v,x=f*_-f*E;for(let C=0;C!==o;++C)r[C]=m*a[h+C]+S*a[c+C]+T*a[l+C]+x*a[u+C];return r}},yc=class extends Ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},xc=class extends Ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},En=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=aa(e,this.TimeBufferType),this.values=aa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:aa(t.times,Array),values:aa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new xc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new yc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new _c(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case da:e=this.InterpolantFactoryMethodDiscrete;break;case $l:e=this.InterpolantFactoryMethodLinear;break;case Ro:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return da;case this.InterpolantFactoryMethodLinear:return $l;case this.InterpolantFactoryMethodSmooth:return Ro}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&ny(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ro,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let v=0;v!==n;++v){let E=e[u+v];if(E!==e[d+v]||E!==e[f+v]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=$l;var Wi=class extends En{constructor(t,e,n){super(t,e,n)}};Wi.prototype.ValueTypeName="bool";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=da;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var bc=class extends En{};bc.prototype.ValueTypeName="color";var Mc=class extends En{};Mc.prototype.ValueTypeName="number";var Sc=class extends Ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)bn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Na=class extends En{InterpolantFactoryMethodLinear(t){return new Sc(this.times,this.values,this.getValueSize(),t)}};Na.prototype.ValueTypeName="quaternion";Na.prototype.InterpolantFactoryMethodSmooth=void 0;var $i=class extends En{constructor(t,e,n){super(t,e,n)}};$i.prototype.ValueTypeName="string";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=da;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var Ec=class extends En{};Ec.prototype.ValueTypeName="vector";var wc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],v=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return v}return null}}},iy=new wc,Tc=class{constructor(t){this.manager=t!==void 0?t:iy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Tc.DEFAULT_MATERIAL_NAME="__DEFAULT";var gr=class extends He{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Oa=class extends gr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},rl=new ye,rd=new k,ad=new k,Fa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.map=null,this.mapPass=null,this.matrix=new ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dr,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;rd.setFromMatrixPosition(t.matrixWorld),e.position.copy(rd),ad.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ad),e.updateMatrixWorld(),rl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(rl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var od=new ye,tr=new k,al=new k,Ac=class extends Fa{constructor(){super(new Be(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ut(4,2),this._viewportCount=6,this._viewports=[new ce(2,1,1,1),new ce(0,1,1,1),new ce(3,1,1,1),new ce(1,1,1,1),new ce(3,0,1,1),new ce(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),tr.setFromMatrixPosition(t.matrixWorld),n.position.copy(tr),al.copy(n.position),al.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(al),n.updateMatrixWorld(),s.makeTranslation(-tr.x,-tr.y,-tr.z),od.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(od)}},Ba=class extends gr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ac}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Rc=class extends Fa{constructor(){super(new ba(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},za=class extends gr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.target=new He,this.shadow=new Rc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ha=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=ld(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=ld();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function ld(){return performance.now()}var Vc="\\[\\]\\.:\\/",sy=new RegExp("["+Vc+"]","g"),Gc="[^"+Vc+"]",ry="[^"+Vc.replace("\\.","")+"]",ay=/((?:WC+[\/:])*)/.source.replace("WC",Gc),oy=/(WCOD+)?/.source.replace("WCOD",ry),ly=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gc),cy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gc),hy=new RegExp("^"+ay+oy+ly+cy+"$"),uy=["material","materials","bones","map"],Cc=class{constructor(t,e,n){let s=n||xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},xe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(sy,"")}static parseTrackName(t){let e=hy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);uy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xe.Composite=Cc;xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xe.prototype.GetterByBindingType=[xe.prototype._getValue_direct,xe.prototype._getValue_array,xe.prototype._getValue_arrayElement,xe.prototype._getValue_toArray];xe.prototype.SetterByBindingTypeAndVersioning=[[xe.prototype._setValue_direct,xe.prototype._setValue_direct_setNeedsUpdate,xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_array,xe.prototype._setValue_array_setNeedsUpdate,xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_arrayElement,xe.prototype._setValue_arrayElement_setNeedsUpdate,xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_fromArray,xe.prototype._setValue_fromArray_setNeedsUpdate,xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Vx=new Float32Array(1);var cd=new ye,Va=class{constructor(t,e,n=0,s=1/0){this.ray=new Ls(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ur,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return cd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cd),this}intersectObject(t,e=!0,n=[]){return Pc(t,this,n,e),n.sort(hd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Pc(t[s],this,n,e);return n.sort(hd),n}};function hd(i,t){return i.distance-t.distance}function Pc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Pc(r[a],t,e,!0)}}var vr=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ae(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ga=class extends Zn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Od={type:"change"},$c={type:"start"},Bd={type:"end"},qa=new Ls,Fd=new vn,dy=Math.cos(70*Td.DEG2RAD),Ie=new k,Ye=2*Math.PI,he={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Wc=1e-6,Ya=class extends Ga{constructor(t,e=null){super(t,e),this.state=he.NONE,this.enabled=!0,this.target=new k,this.cursor=new k,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Xi.ROTATE,MIDDLE:Xi.DOLLY,RIGHT:Xi.PAN},this.touches={ONE:qi.ROTATE,TWO:qi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new k,this._lastQuaternion=new bn,this._lastTargetPosition=new k,this._quat=new bn().setFromUnitVectors(t.up,new k(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new vr,this._sphericalDelta=new vr,this._scale=1,this._panOffset=new k,this._rotateStart=new ut,this._rotateEnd=new ut,this._rotateDelta=new ut,this._panStart=new ut,this._panEnd=new ut,this._panDelta=new ut,this._dollyStart=new ut,this._dollyEnd=new ut,this._dollyDelta=new ut,this._dollyDirection=new k,this._mouse=new ut,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=py.bind(this),this._onPointerDown=fy.bind(this),this._onPointerUp=my.bind(this),this._onContextMenu=My.bind(this),this._onMouseWheel=_y.bind(this),this._onKeyDown=yy.bind(this),this._onTouchStart=xy.bind(this),this._onTouchMove=by.bind(this),this._onMouseDown=gy.bind(this),this._onMouseMove=vy.bind(this),this._interceptControlDown=Sy.bind(this),this._interceptControlUp=Ey.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Od),this.update(),this.state=he.NONE}update(t=null){let e=this.object.position;Ie.copy(e).sub(this.target),Ie.applyQuaternion(this._quat),this._spherical.setFromVector3(Ie),this.autoRotate&&this.state===he.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Ye:n>Math.PI&&(n-=Ye),s<-Math.PI?s+=Ye:s>Math.PI&&(s-=Ye),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Ie.setFromSpherical(this._spherical),Ie.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ie),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Ie.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new k(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new k(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Ie.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(qa.origin.copy(this.object.position),qa.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(qa.direction))<dy?this.object.lookAt(this.target):(Fd.setFromNormalAndCoplanarPoint(this.object.up,this.target),qa.intersectPlane(Fd,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Wc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Wc||this._lastTargetPosition.distanceToSquared(this.target)>Wc?(this.dispatchEvent(Od),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Ye/60*this.autoRotateSpeed*t:Ye/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ie.setFromMatrixColumn(e,0),Ie.multiplyScalar(-t),this._panOffset.add(Ie)}_panUp(t,e){this.screenSpacePanning===!0?Ie.setFromMatrixColumn(e,1):(Ie.setFromMatrixColumn(e,0),Ie.crossVectors(this.object.up,Ie)),Ie.multiplyScalar(t),this._panOffset.add(Ie)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ie.copy(s).sub(this.target);let r=Ie.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Ye*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ye*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(Ye*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-Ye*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(Ye*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-Ye*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Ye*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ye*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ut,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function fy(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function py(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function my(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Bd),this.state=he.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function gy(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Xi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=he.DOLLY;break;case Xi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=he.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=he.ROTATE}break;case Xi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=he.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=he.PAN}break;default:this.state=he.NONE}this.state!==he.NONE&&this.dispatchEvent($c)}function vy(i){switch(this.state){case he.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case he.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case he.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function _y(i){this.enabled===!1||this.enableZoom===!1||this.state!==he.NONE||(i.preventDefault(),this.dispatchEvent($c),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Bd))}function yy(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function xy(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case qi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=he.TOUCH_ROTATE;break;case qi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=he.TOUCH_PAN;break;default:this.state=he.NONE}break;case 2:switch(this.touches.TWO){case qi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=he.TOUCH_DOLLY_PAN;break;case qi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=he.TOUCH_DOLLY_ROTATE;break;default:this.state=he.NONE}break;default:this.state=he.NONE}this.state!==he.NONE&&this.dispatchEvent($c)}function by(i){switch(this._trackPointer(i),this.state){case he.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case he.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case he.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case he.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=he.NONE}}function My(i){this.enabled!==!1&&i.preventDefault()}function Sy(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ey(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var wy=15055505,Ty=3090725,Ay=3686732,Ry=2762274,zd=[15055505,14263420,12880998,15649189],Xc=new Map;function Gd(i,t){let e=i+(t?JSON.stringify(t):"");return Xc.has(e)||Xc.set(e,new Dn({color:i,roughness:.78,metalness:0,...t||{}})),Xc.get(e)}var qc=new Map;function sn(i,t,e){let n=[i,t,e].join("/");if(qc.has(n))return qc.get(n);let s=Math.min(i,t,e)*.22,r=new ge(i,t,e,3,3,3),a=r.attributes.position,o=new k,l=new k;for(let c=0;c<a.count;c++)l.fromBufferAttribute(a,c),o.set(Math.max(-i/2+s,Math.min(i/2-s,l.x)),Math.max(-t/2+s,Math.min(t/2-s,l.y)),Math.max(-e/2+s,Math.min(e/2-s,l.z))),l.sub(o).normalize().multiplyScalar(s).add(o),a.setXYZ(c,l.x,l.y,l.z);return r.computeVertexNormals(),qc.set(n,r),r}var bi=new Sn(1,12,9),jc=new Sn(1,18,12,0,Math.PI*2,0,Math.PI*.6),Yc=new Map;function Ee(i,t,e,n,s,r,a=!1){let o=new Nt(i,typeof t=="number"?Gd(t):t);return o.position.set(e,n,s),o.castShadow=a,r.add(o),o}function Ln(i,t,e,n,s,r,a,o){let l=Ee(bi,n,s,r,a,o);return l.scale.set(i/2,t/2,e/2),l}function Za(i,t,e,n,s,r,a){let o=new fe;return o.position.set(t,e,n),i.add(o),Ee(sn(r,s,r*.92),a,0,-s/2,0,o,!0),o}var Cy=i=>Gd(i,{roughness:.9,side:ze});function Un(i,t,e,n,s,r,a){let o=new Nt(i,Cy(t));return o.position.set(e,n,s),o.scale.set(...a),r.add(o),o}var Kn=(i,t,e=1)=>{Un(jc,t,0,.07,-.02,i,[.375*e,.37*e,.345*e]).rotation.x=-.6};function Zc(i,t,e,n){let s=e+"/"+n;Yc.has(s)||Yc.set(s,new we(1,n,e,18,1,!0,1.1,Math.PI*2-2.2).translate(0,-e/2,0)),Un(Yc.get(s),t,0,.12,-.01,i,[.37,1,.345])}var Py=(i,t)=>Un(bi,t,0,.24,.2,i,[.3,.11,.13]),Iy={crop:(i,t)=>Kn(i,t),buzz:(i,t)=>Kn(i,new Gt(t).lerp(new Gt(wy),.35).getHex(),.97),sidepart:(i,t)=>{Kn(i,t),Un(bi,t,-.06,.37,.12,i,[.27,.09,.2]).rotation.z=.25},quiff:(i,t)=>{Kn(i,t),Un(bi,t,0,.38,.16,i,[.2,.12,.17]).rotation.x=-.5},curly:(i,t)=>{Kn(i,t);for(let e=0;e<9;e++){let n=e/9*Math.PI*2;Un(bi,t,Math.cos(n)*.25,.33,Math.sin(n)*.22-.03,i,[.1,.1,.1])}},bob:(i,t)=>(Kn(i,t),Zc(i,t,.42,1.1),Py(i,t),!0),long:(i,t)=>(Kn(i,t),Zc(i,t,.7,1.05),!0),ponytail:(i,t)=>{Kn(i,t),Un(bi,t,0,.2,-.35,i,[.09,.09,.08]),Un(bi,t,0,.02,-.45,i,[.1,.22,.09]).rotation.x=.35},bun:(i,t)=>{Kn(i,t),Un(bi,t,0,.36,-.22,i,[.15,.14,.14])},hijab:(i,t)=>(Un(jc,t,0,.05,-.02,i,[.4,.42,.37]).rotation.x=-.35,Zc(i,t,.62,1.25),!0)},Dy={female:["bob","long","ponytail","bun","hijab","hijab"],male:["crop","sidepart","quiff","curly","buzz"]},Hd=[3090725,1841174,4863014,7031347,1841174],Vd=[1013358,10295117,1981066,11817737,7153881,3359061],Ly=i=>[...String(i)].reduce((t,e)=>Math.imul(t^e.charCodeAt(0),16777619)>>>0,2166136261);function Yi({seed:i="x",shirt:t=3900150,gender:e,role:n="tamu"}={}){let s=Ly(i);e=e||(s%2?"female":"male");let r=zd[(s>>>4)%zd.length],a=new fe,o=new fe;a.add(o);let l=new fe;l.position.y=.88,o.add(l);let c=n==="koki"?4674921:Ay;Ee(sn(.55,.17,.35),c,0,.015,0,l,!0),Ee(sn(.62,.7,.4),t,0,.38,0,l,!0),Ee(sn(.13,.14,.13),r,0,.75,0,l),(n==="pelayan"||n==="koki"||n==="kasir")&&Ee(sn(.5,.62,.04),n==="koki"?16317180:8138002,0,.2,.2,l),n==="pelayan"&&Ee(sn(.16,.08,.05),1120295,0,.72,.19,l);let h=new fe;h.position.y=1.02,l.add(h),Ln(.68,.7,.61,r,0,.03,0,h).castShadow=!0;let u=[];for(let M of[-1,1])u.push(Ln(.12,.19,.13,r,M*.33,0,0,h)),Ln(.058,.088,.03,Ty,M*.13,.025,.293,h),Ln(.016,.023,.012,16777215,M*.13-.01,.043,.31,h),Ln(.1,.04,.016,13998720,M*.19,-.09,.275,h);Ln(.085,.065,.08,r,0,-.04,.3,h),Ln(.09,.026,.02,9002316,0,-.15,.286,h);let d=new fe;h.add(d);let f=Dy[e],v=f[(s>>>8)%f.length];(n==="koki"||n==="kurir")&&(v=e==="female"?"bun":"crop");let E=v==="hijab"?Vd[(s>>>12)%Vd.length]:Hd[(s>>>12)%Hd.length],_=Iy[v](d,E);if(u.forEach(M=>{M.visible=!_}),n==="koki"&&(Ee(new we(.3,.3,.22,16),16777215,0,.36,-.02,h),Ln(.7,.36,.66,16777215,0,.55,-.02,h)),n==="kurir"){let M=Ee(jc,1483594,0,.07,-.02,h);M.scale.set(.4,.42,.38),M.rotation.x=-.4,Ee(sn(.5,.06,.2),988970,0,.12,.27,h).rotation.x=.3}let m=[-1,1].map(M=>{let y=Za(l,M*.155,-.03,0,.38,.25,c),p=Za(y,0,-.38,0,.39,.24,c);return Ee(sn(.27,.12,.38),Ry,0,-.41,.055,p),{thigh:y,knee:p}}),S=n==="koki"?16317180:t,T=[-1,1].map(M=>{let y=Za(l,M*.425,.65,0,.33,.23,S),p=Za(y,0,-.33,0,.29,.2,r);return Ln(.23,.22,.23,r,0,-.31,0,p),{shoulder:y,elbow:p}}),x={},C=T[1].elbow;return x.phone=Ee(sn(.045,.25,.14),1120295,-.1,-.34,0,C),x.spoon=Ee(new we(.02,.02,.36,6),13358561,0,-.38,.12,C),x.spoon.rotation.x=1.2,x.note=Ee(sn(.2,.26,.03),16708551,-.05,-.36,.1,T[0].elbow),x.cloth=Ee(sn(.24,.05,.2),3718648,0,-.42,.05,C),x.pan=new fe,x.pan.position.set(0,-.42,.15),C.add(x.pan),Ee(new we(.22,.2,.06,16),2042167,0,0,.3,x.pan),Ee(new we(.025,.025,.3,6),2042167,0,0,.08,x.pan).rotation.x=Math.PI/2,x.tray=new fe,x.tray.position.set(.18,.5,.48),l.add(x.tray),Ee(new we(.34,.34,.03,20),9741240,0,0,0,x.tray),Ee(new we(.15,.12,.04,14),16777215,-.1,.035,0,x.tray),Ln(.18,.1,.18,14251782,-.1,.08,0,x.tray),Ee(new we(.05,.045,.16,10),10146047,.15,.09,.05,x.tray),x.box=new fe,x.box.position.set(0,.42,-.34),l.add(x.box),Ee(sn(.62,.6,.4),1483594,0,0,0,x.box,!0),Ee(sn(.4,.14,.02),16436245,0,.05,-.21,x.box),Object.values(x).forEach(M=>{M.visible=!1}),n==="kurir"&&(x.box.visible=!0),{figure:a,body:o,hips:l,head:h,legs:m,arms:T,props:x,role:n,posed:!1,phase:s%1e3/160}}function Uy(i,t,e,n,s,r,a,o=0){let l=i.posed?1-Math.exp(-a*12):1;i.posed=!0;let c=(h,u,d)=>{h[u]+=(d-h[u])*l};i.legs.forEach(({thigh:h,knee:u},d)=>{c(h.rotation,"x",t[d][0]),c(u.rotation,"x",t[d][1])}),i.arms.forEach(({shoulder:h,elbow:u},d)=>{c(h.rotation,"x",e[d][0]),c(h.rotation,"z",(d?1:-1)*e[d][1]),c(u.rotation,"x",e[d][2])}),c(i.body.position,"y",n),c(i.body.position,"z",s),c(i.hips.rotation,"x",r),c(i.hips.rotation,"z",o)}function ja(i,t,e,n,s=.21){e+=i.phase;let r=[[0,0],[0,0]],a=[[.02,.07,-.15],[.02,.07,-.15]],o=0,l=0,c=0,h=Math.sin(e*1.4)*.008,u=Math.sin(e*.9)*.04,d=0,f=i.props,v=t==="walk"||t==="carry",E=t==="sit"||t==="eat"||t==="phone"||t==="chat";if(v){let _=e*8;r=[[Math.sin(_)*.5,Math.max(0,Math.sin(_+1.3))*.75],[-Math.sin(_)*.5,Math.max(0,-Math.sin(_+1.3))*.75]],a=[[-Math.sin(_)*.4,.07,-.25],[Math.sin(_)*.4,.07,-.25]],o=Math.abs(Math.sin(_))*.03,h=Math.sin(_)*.035,t==="carry"&&(a=[[-1.1,.1,-.7],[-1.1,.1,-.7]])}else if(E){if(r=[[-Math.PI/2,Math.PI/2],[-Math.PI/2,Math.PI/2]],o=-.29+s,l=.2,a=[[-.35,.1,-.95],[-.35,.1,-.95]],t==="eat"){let _=(Math.sin(e*2.2)+1)/2;a[1]=[-.6-_*.7,.12,-1-_*.9],c=.08,u=_*.12}if(t==="phone"&&(a[1]=[-.9,.05,-1.5],u=.25),t==="chat"){let _=Math.sin(e*3);a[1]=[-.7+_*.2,.2,-1.2],d=Math.sin(e*.7)*.4}}else if(t==="note")a=[[-1,.05,-1.3],[-.9+Math.sin(e*9)*.05,-.1,-1.4]],u=.18,c=.05;else if(t==="wipe"){let _=Math.sin(e*6);a[1]=[-1.2,.25+_*.25,-.4],a[0]=[-.5,.1,-.6],c=.38,u=.2}else if(t==="cook"){let _=Math.sin(e*5);a=[[-.9,.1,-.8],[-1+_*.15,.05,-.7-_*.2]],c=.1,u=.15}else if(t==="till"){let _=Math.sin(e*9)*.08;a=[[-.85+_,.1,-.6],[-.85-_,.1,-.6]],c=.08}else t==="pay"?a[1]=[-1.2,.08,-.35]:t==="hp"?(a[1]=[-.9,.05,-1.5],u=.25):t==="wave"&&(a[1]=[-2.6,.3+Math.sin(e*8)*.25,-.5]);Uy(i,r,a,o,l,c,n,h),i.head.rotation.x+=(u-i.head.rotation.x)*Math.min(1,n*6),i.head.rotation.y+=(d-i.head.rotation.y)*Math.min(1,n*4),f.phone.visible=t==="phone"||t==="hp",f.spoon.visible=t==="eat",f.note.visible=t==="note",f.cloth.visible=t==="wipe",f.pan.visible=t==="cook"&&i.role==="koki",f.tray.visible=t==="carry",f.pan.visible&&(f.pan.rotation.z=Math.sin(e*5)*.15)}var ky=i=>Math.atan2(Math.sin(i),Math.cos(i)),Ka=class{constructor(t,e,n,s,r=0){this.rig=t,this.g=new fe,this.g.add(t.figure),t.figure.scale.setScalar(e),this.g.position.set(n,0,s),this.g.rotation.y=r,this.heading=r,this.path=[],this.then=null,this.mode="stand",this.speed=2.2,this.walkPose="walk",this.wait=0}walk(t,e,n="walk"){this.path=t.map(([s,r])=>new k(s,0,r)),this.then=e||null,this.walkPose=n}get busy(){return this.path.length>0}step(t,e){if(this.path.length){let n=e*this.speed;for(;this.path.length&&n>0;){let s=this.path[0],r=this.g.position,a=r.distanceTo(s);a>.001&&(this.heading=Math.atan2(s.x-r.x,s.z-r.z)),a<=n?(r.copy(s),n-=a,this.path.shift()):(r.addScaledVector(s.clone().sub(r),n/a),n=0)}if(ja(this.rig,this.walkPose,t,e),!this.path.length&&this.then){let s=this.then;this.then=null,s()}}else ja(this.rig,this.mode,t,e);this.g.rotation.y+=ky(this.heading-this.g.rotation.y)*Math.min(1,e*8)}};var Wd=.72,Ny=.19,Oy={iso:{pos:[11,17,18],target:[0,0,0]},top:{pos:[0,31,.01],target:[0,0,0]},front:{pos:[0,7.5,23],target:[0,.5,0]}},$d=[15680580,3900150,1096065,16096779,9133302,15485081,1357990,16347926],Fy=i=>{let t=0;for(let e=0;e<i.length;e++)t=t*31+i.charCodeAt(e)|0;return Math.abs(t)};function yr(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Ra(n);return s.colorSpace=Xe,s.anisotropy=4,s}function Ja(i,t,e,n,s,r){i.beginPath(),i.moveTo(t+r,e),i.arcTo(t+n,e,t+n,e+s,r),i.arcTo(t+n,e+s,t,e+s,r),i.arcTo(t,e+s,t,e,r),i.arcTo(t,e,t+n,e,r),i.closePath()}var Qa=class{constructor(t,{onPick:e,onHover:n}={}){this.host=t,this.onPick=e,this.onHover=n,this.tables=new Map,this.filter=null,this.selected=null,this.hoverId=null,this.state=null,this.disposed=!1,this.tween=null,this.renderer=new Ea({antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Ic,this.renderer.toneMapping=Dc,this.renderer.toneMappingExposure=1.05,t.appendChild(this.renderer.domElement),this.renderer.domElement.className="mon-canvas",this.scene=new Ta,this.scene.background=new Gt(660016),this.scene.fog=new wa(660016,40,90),this.camera=new Be(42,1,.1,200),this.controls=new Ya(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.08,this.controls.maxPolarAngle=Math.PI/2.05,this.controls.minDistance=6,this.controls.maxDistance=44,this.controls.autoRotateSpeed=.7,this.setView("iso",!1),this.matCache=new Map,this.geo={chairSeat:new ge(.55,.08,.55),chairBack:new ge(.55,.55,.07),chairLeg:new we(.05,.05,.42,8),body:new La(.19,.42,4,10),head:new Sn(.15,14,12),plate:new we(.24,.2,.035,18),food:new Sn(.13,12,8),glass:new we(.06,.05,.16,10),steam:new Sn(.06,8,6),coin:new we(.1,.1,.03,14)},this.buildLights(),this.buildRoom(),this.buildStaff(),this.clock=new Ha,this.prevT=0,this.ray=new Va,this.ptr=new ut,this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(t),this.resize(),this.bindPointer(),this.renderer.setAnimationLoop(()=>this.frame())}mat(t,e={}){let n=t+JSON.stringify(e);return this.matCache.has(n)||this.matCache.set(n,new Dn({color:t,roughness:.7,metalness:.05,...e})),this.matCache.get(n)}buildLights(){this.scene.add(new Oa(13622527,2367290,1.25));let t=new za(16773597,2.4);t.position.set(9,18,9),t.castShadow=!0,t.shadow.mapSize.set(2048,2048);let e=t.shadow.camera;e.left=-15,e.right=15,e.top=11,e.bottom=-11,e.near=1,e.far=50,t.shadow.bias=-4e-4,t.shadow.normalBias=.03,this.scene.add(t);let n=new Ba(16758896,18,22,1.6);n.position.set(-4,4,1),this.scene.add(n)}buildRoom(){let t=(u,{cast:d=!0,receive:f=!0}={})=>(u.castShadow=d,u.receiveShadow=f,this.scene.add(u),u);t(new Nt(new ge(25,.6,17),this.mat(1779028,{roughness:.9})),{cast:!1}).position.set(0,-.32,0);let e=yr(512,512,(u,d,f)=>{u.fillStyle="#b98a5b",u.fillRect(0,0,d,f);for(let v=0;v<f;v+=64){u.fillStyle=`hsl(${28+v/64%3*3},42%,${46+v/64%2*4}%)`,u.fillRect(0,v,d,62),u.strokeStyle="rgba(60,35,15,.35)",u.lineWidth=2,u.beginPath(),u.moveTo(0,v+63),u.lineTo(d,v+63),u.stroke();for(let E=0;E<4;E++)u.fillStyle="rgba(60,35,15,.10)",u.fillRect(Math.random()*d,v+8+Math.random()*40,60+Math.random()*120,2)}});e.wrapS=e.wrapT=Ps,e.repeat.set(4,3);let n=yr(256,256,(u,d,f)=>{u.fillStyle="#8d97a3",u.fillRect(0,0,d,f),u.strokeStyle="rgba(40,50,60,.45)",u.lineWidth=3;for(let v=0;v<=d;v+=128)u.beginPath(),u.moveTo(v,0),u.lineTo(v,f),u.stroke(),u.beginPath(),u.moveTo(0,v),u.lineTo(d,v),u.stroke()});n.wrapS=n.wrapT=Ps,n.repeat.set(3,4);let s=t(new Nt(new xi(17.2,16),new Dn({map:e,roughness:.75})),{cast:!1});s.rotation.x=-Math.PI/2,s.position.set(-3.4,0,0);let r=t(new Nt(new xi(6.8,16),new Dn({map:n,roughness:.9})),{cast:!1});r.rotation.x=-Math.PI/2,r.position.set(8.6,0,0);let a=this.mat(15260870,{roughness:.9});t(new Nt(new ge(17.4,2.8,.3),a)).position.set(-3.3,1.4,-8.1),t(new Nt(new ge(.3,2.8,16.4),a)).position.set(-12.1,1.4,0),t(new Nt(new ge(6.8,.9,.2),this.mat(13357788))).position.set(8.6,.45,-8.05);let o=new ka({color:11195647,transparent:!0,opacity:.18,roughness:.05,side:ze});t(new Nt(new ge(.06,1.7,14),o),{cast:!1}).position.set(5.2,.85,-.6);for(let u of[-7.6,-4,-.6,2.8,6.2])t(new Nt(new ge(.14,1.8,.14),this.mat(3359061,{metalness:.6}))).position.set(5.2,.9,u);t(new Nt(new ge(8.6,1,1.1),this.mat(11450564,{metalness:.5,roughness:.35}))).position.set(-7.4,.5,-6.7),t(new Nt(new ge(8.6,.06,1.2),this.mat(4674921,{metalness:.6,roughness:.3}))).position.set(-7.4,1.02,-6.7);for(let u=0;u<4;u++)t(new Nt(new ge(1.4,.5,.9),this.mat(6583435,{metalness:.7,roughness:.3}))).position.set(-10.2+u*2.2,2.5,-7.55);this.addSign("DAPUR",-7.4,3.15,-7.9,16486972,2.6);for(let u=0;u<5;u++){t(new Nt(this.geo.plate,this.mat(16317180,{roughness:.3}))).position.set(-9.6+u*1.1,1.07,-6.45);let f=t(new Nt(this.geo.food,this.mat([14251782,14427686,6660877][u%3])));f.scale.y=.6,f.position.set(-9.6+u*1.1,1.13,-6.45)}t(new Nt(new ge(3.2,1,1.1),this.mat(8145450))).position.set(2.6,.5,6.9),t(new Nt(new ge(.5,.35,.4),this.mat(1976635))).position.set(3.3,1.2,6.9),this.addSign("KASIR",2.6,2,6.9,3003583,1.8),t(new Nt(new ge(2.6,.04,1.2),this.mat(8330525)),{cast:!1}).position.set(-3.8,.03,7.4),this.addSign("PINTU MASUK",-3.8,.9,8,9684477,2.4);let h=(u,d,f=1)=>{t(new Nt(new we(.35*f,.28*f,.5*f,12),this.mat(11817737))).position.set(u,.25*f,d);for(let v=0;v<3;v++)t(new Nt(new Sn((.45-v*.08)*f,12,10),this.mat(3114330,{roughness:.9}))).position.set(u+(v-1)*.12,(.85+v*.28)*f,d)};h(-11.3,-7.2),h(-11.3,7.2),h(11.3,-7.2,1.2),h(11.3,7.2,1.2),h(5.2,7.3,.9),this.addFloorLabel("INDOOR",-9.5,7.3),this.addFloorLabel("TERAS",10.4,-7.3)}addSign(t,e,n,s,r,a){let o=yr(512,128,(c,h,u)=>{c.fillStyle="rgba(10,18,48,.85)",Ja(c,4,4,h-8,u-8,24),c.fill(),c.strokeStyle="#"+r.toString(16).padStart(6,"0"),c.lineWidth=6,Ja(c,4,4,h-8,u-8,24),c.stroke(),c.fillStyle="#fff",c.font="700 64px system-ui, sans-serif",c.textAlign="center",c.textBaseline="middle",c.fillText(t,h/2,u/2+4)}),l=new fr(new ks({map:o,depthWrite:!1}));l.scale.set(a,a/4,1),l.position.set(e,n,s),this.scene.add(l)}addFloorLabel(t,e,n){let s=yr(256,64,(a,o,l)=>{a.fillStyle="rgba(255,255,255,.55)",a.font="800 44px system-ui, sans-serif",a.textAlign="center",a.textBaseline="middle",a.fillText(t.split("").join(" "),o/2,l/2)}),r=new Nt(new xi(4,1),new Mn({map:s,transparent:!0,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.position.set(e,.02,n),this.scene.add(r)}chairSlots(t){let e=t.seats,n=[];if(t.shape==="round")for(let s=0;s<e;s++){let r=s/e*Math.PI*2+Math.PI/2;n.push([Math.cos(r)*1.3,Math.sin(r)*1.3])}else if(t.shape==="square"){let s=[[0,1.3],[0,-1.3],[-1.3,0],[1.3,0]];for(let r=0;r<Math.min(e,4);r++)n.push(s[r]);for(let r=4;r<e;r++)n.push([r%2?.6:-.6,r%4<2?1.3:-1.3])}else{let s=Math.ceil(e/2),r=e-s,a=(o,l)=>{for(let c=0;c<o;c++)n.push([o===1?0:-1.25+2.5*c/(o-1),l])};a(s,1.05),a(r,-1.05)}return n}makeTable(t){let e=new fe;e.userData.tableId=t.id;let n=this.mat(9067061,{roughness:.55}),s;t.shape==="round"?s=new Nt(new we(.95,.95,.08,36),n):t.shape==="square"?s=new Nt(new ge(1.8,.08,1.8),n):s=new Nt(new ge(3.4,.08,1.4),n),s.position.y=.8,s.castShadow=s.receiveShadow=!0,e.add(s);let r=this.mat(2830138,{metalness:.4});if(t.shape==="long")for(let X of[-1.3,1.3]){let N=new Nt(new ge(.12,.78,1),r);N.position.set(X,.39,0),N.castShadow=!0,e.add(N)}else{let X=new Nt(new we(.1,.18,.78,12),r);X.position.y=.39,X.castShadow=!0,e.add(X)}let a=this.mat(3883602,{roughness:.6}),o=this.chairSlots(t),l=[];o.forEach(([X,N])=>{let F=new fe,V=new Nt(this.geo.chairSeat,a);V.position.y=.48,F.add(V);let et=new Nt(this.geo.chairBack,a);et.position.set(0,.78,-.24),F.add(et);let Z=new Nt(this.geo.chairLeg,r);Z.position.y=.24,F.add(Z),F.children.forEach(ot=>{ot.castShadow=!0,ot.receiveShadow=!0}),F.position.set(X,0,N),F.rotation.y=Math.atan2(-X,-N),e.add(F),l.push({x:X,z:N,ry:F.rotation.y})});let c=new fe;e.add(c);let h=Fy(t.id),u=[];l.forEach((X,N)=>{let F=new fe,V=Yi({seed:t.id+":"+N,shirt:$d[(h+N*3)%$d.length]});V.figure.scale.setScalar(Wd),F.add(V.figure),F.position.set(X.x,0,X.z),F.rotation.y=X.ry,F.visible=!1,c.add(F),u.push(V)});let d=new fe;d.position.y=.85,e.add(d);let f=[14251782,9584654,14427686,6660877];l.forEach((X,N)=>{let F=new fe,V=new Nt(this.geo.plate,this.mat(16317180,{roughness:.3}));F.add(V);let et=new Nt(this.geo.food,this.mat(f[(h+N)%4]));et.scale.y=.6,et.position.y=.06,F.add(et);let Z=new Nt(this.geo.glass,new Dn({color:10146047,transparent:!0,opacity:.55,roughness:.1}));Z.position.set(.25,.09,-.12),F.add(Z),F.position.set(X.x*.42,0,X.z*.42),F.children.forEach(ot=>{ot.castShadow=!0}),F.visible=!1,d.add(F)});let v=new fe;v.position.set(0,.88,0);for(let X=0;X<4;X++){let N=new Nt(this.geo.coin,this.mat(16436245,{metalness:.8,roughness:.25}));N.position.y=X*.032,v.add(N)}v.visible=!1,e.add(v);let E=new fe,_=new Nt(new Sn(.28,18,12,0,Math.PI*2,0,Math.PI/2),this.mat(16436245,{metalness:.9,roughness:.2,emissive:8018432,emissiveIntensity:.6})),m=new Nt(new we(.34,.34,.05,18),this.mat(16436245,{metalness:.9,roughness:.2}));m.position.y=-.02,E.add(_,m),E.visible=!1,e.add(E);let S=new fe;S.position.set(0,1,0);let T=new Mn({color:16769218,transparent:!0,opacity:.5,depthWrite:!1});for(let X=0;X<5;X++){let N=new Nt(this.geo.steam,T);N.userData.phase=X/5,S.add(N)}S.visible=!1,e.add(S);let x=t.shape==="long"?2.3:t.shape==="square"?2.05:1.95,C=new Mn({color:9741240,transparent:!0,opacity:.9,side:ze,depthWrite:!1}),b=new Nt(new mr(x-.14,x,56),C);b.rotation.x=-Math.PI/2,b.position.y=.035;let M=new Mn({color:9741240,transparent:!0,opacity:.16,side:ze,depthWrite:!1}),y=new Nt(new Ua(x-.14,56),M);y.rotation.x=-Math.PI/2,y.position.y=.03,t.shape==="long"&&(b.scale.x=1.45,y.scale.x=1.45),e.add(b,y);let p=new Mn({color:16777215,transparent:!0,opacity:.95,side:ze,depthWrite:!1}),g=new Nt(new mr(x+.12,x+.3,56,1,0,Math.PI*1.5),p);g.rotation.x=-Math.PI/2,g.position.y=.045,g.visible=!1,t.shape==="long"&&(g.scale.x=1.45),e.add(g);let w=new ks({transparent:!0,depthWrite:!1,depthTest:!1}),P=new fr(w);P.scale.set(1.9,.95,1),P.position.y=2.45,P.renderOrder=10,e.add(P);let U=t.shape==="long"?new ge(4.4,2.2,2.8):new we(1.8,1.8,2.2,14),W=new Nt(U,new Mn({transparent:!0,opacity:0,depthWrite:!1}));return W.position.y=1.1,W.userData.hit=!0,e.add(W),e.position.set(t.x,0,t.z),e.rotation.y=-t.rot*Math.PI/180,this.scene.add(e),{g:e,t,guests:c,rigs:u,dishes:d,coins:v,bell:E,steam:S,ring:b,glow:y,sel:g,label:P,hb:W,key:"",n:o.length}}labelTexture(t,e,n){let s=e.since?Math.floor((Date.now()-e.since)/6e4):null;return yr(320,160,(r,a,o)=>{r.fillStyle="rgba(8,14,40,.92)",Ja(r,6,6,a-12,o-12,28),r.fill(),r.fillStyle=n.color,Ja(r,6,6,a-12,34,28),r.fill(),r.fillRect(6,24,a-12,16),r.fillStyle="#0b1230",r.font="800 24px system-ui, sans-serif",r.textAlign="center",r.textBaseline="middle",r.fillText(n.label.toUpperCase(),a/2,24),r.fillStyle="#fff",r.font="800 54px system-ui, sans-serif",r.fillText("Meja "+t.no,a/2,86),r.fillStyle="#c7d2fe",r.font="600 26px system-ui, sans-serif";let l=[];s!=null&&l.push("\u23F1 "+s+" mnt"),e.unpaid.length?l.push("belum bayar"):e.orders.length&&l.push("lunas"),r.fillText(l.join(" \xB7 ")||t.seats+" kursi",a/2,132)})}setState(t){this.state=t;let e=new Set(t.tables.map(n=>n.id));for(let[n,s]of this.tables)e.has(n)||(this.scene.remove(s.g),this.tables.delete(n));for(let n of t.tables){let s=this.tables.get(n.id),r=[n.shape,n.seats,n.x,n.z,n.rot].join();s&&s.sig!==r&&(this.scene.remove(s.g),this.tables.delete(n.id),s=null),s||(s=this.makeTable(n),s.sig=r,this.tables.set(n.id,s)),s.t=n}this.refresh()}refresh(){if(this.state)for(let t of this.tables.values()){let e=an(this.state,t.t),n=fn[e.status];t.status=e.status,t.info=e;let s=new Gt(n.color);t.ring.material.color.copy(s),t.glow.material.color.copy(s);let a=["seated","ordered","paid","cooking","ready","served"].includes(e.status)?Math.max(1,Math.min(t.n,e.pax||Math.ceil(t.t.seats*.6))):0;t.guests.children.forEach((h,u)=>{h.visible=u<a});let o=e.status==="served"||e.status==="dirty";t.dishes.children.forEach((h,u)=>{h.visible=o&&u<Math.max(1,a||Math.ceil(t.t.seats*.6));let d=h.children[0],f=h.children[1];f.visible=e.status==="served",d.material=e.status==="dirty"?this.mat(13358561,{roughness:.5}):this.mat(16317180,{roughness:.3})}),t.coins.visible=e.status==="paid",t.bell.visible=e.hasReady,t.steam.visible=e.status==="cooking";let l=e.since?Math.floor((Date.now()-e.since)/6e4):-1,c=[t.t.no,e.status,l,e.unpaid.length,e.orders.length].join("|");if(c!==t.key){t.key=c;let h=t.label.material.map;t.label.material.map=this.labelTexture(t.t,e,n),t.label.material.needsUpdate=!0,h&&h.dispose()}}}buildStaff(){let t=(e,n,s,r)=>{let a=new Ka(e,Wd,n,s,r);return a.g.traverse(o=>{o.isMesh&&o.castShadow&&(o.receiveShadow=!0)}),this.scene.add(a.g),a};this.cooks=[-9.9,-7.4,-4.9].map((e,n)=>{let s=t(Yi({seed:"koki"+n,role:"koki",shirt:16777215}),e,-7.55,0);return s.mode="cook",s}),this.home=[[-6.6,-5.5],[-4.2,-5.5]],this.waiters=this.home.map(([e,n],s)=>{let r=t(Yi({seed:"pelayan"+s,role:"pelayan",shirt:1120295,gender:s?"female":"male"}),e,n,Math.PI);return r.idx=s,r.speed=2.4,r.cool=s*1.5,r}),this.busser=t(Yi({seed:"bersih",role:"pembersih",shirt:959977,gender:"male"}),-1.6,-5.5,Math.PI),this.busser.cool=2,this.busserHome=[-1.6,-5.5],this.cashier=t(Yi({seed:"kasir",role:"kasir",shirt:889992,gender:"female"}),2.6,7.75,Math.PI),this.cashier.mode="till",this.courier=t(Yi({seed:"kurir",role:"kurir",shirt:1409085,gender:"male"}),-2.4,7.2,0),this.courier.mode="hp",this.courier.cool=6,this.claimed=new Set,this.lastVisit=new Map}routeTo(t){let e=Math.max(-5.2,Math.min(6.2,t.z));if(t.x>5.2)return[[.9,-5.5],[.9,6],[4.6,6],[4.6,6.75],[5.9,6.75],[5.9,e]];let n=[-7.3,-3.5,.9].filter(r=>Math.abs(r-t.x)>=1.4),s=(n.length?n:[.9]).reduce((r,a)=>Math.abs(a-t.x)<Math.abs(r-t.x)?a:r);return[[s,-5.5],[s,e]]}goJob(t,e,n,s){let r=this.routeTo(e.t),a=r[r.length-1];this.claimed.add(e.t.id+n),t.walk([[t.g.position.x,-5.5],...r],()=>{t.heading=Math.atan2(e.t.x-a[0],e.t.z-a[1]),t.mode=n==="antar"?"pay":n==="catat"?"note":"wipe",t.wait=n==="bersih"?4.5:2.8,t.after=()=>{let o=[...r].reverse();t.mode="walk",t.walk([...o,[s[0],-5.5],s],()=>{t.mode="stand",t.heading=Math.PI,t.cool=1.2,this.claimed.delete(e.t.id+n)})}},n==="antar"?"carry":"walk"),this.lastVisit.set(e.t.id+n,this.prevT)}pickJob(t){let e=null,n=-1;for(let s of this.tables.values())for(let[r,a]of t){if(!a(s)||this.claimed.has(s.t.id+r))continue;let o=this.prevT-(this.lastVisit.get(s.t.id+r)??-99);o<(r==="antar"?6:14)||o>n&&(e=[s,r],n=o)}return e}stepStaff(t,e){if(!this.waiters)return;let n=o=>!o.busy&&o.wait<=0,s=o=>{if(o.wait>0){if(o.wait-=e,o.wait<=0&&o.after){let l=o.after;o.after=null,l()}}else o.busy||(o.cool-=e)};for(let o of this.waiters){if(s(o),n(o)&&o.cool<=0&&this.state){let l=this.pickJob([["antar",c=>c.info&&c.info.hasReady],["catat",c=>c.status==="seated"]]);l?this.goJob(o,l[0],l[1],this.home[o.idx]):o.cool=1.5}o.step(t,e)}let r=this.busser;if(s(r),n(r)&&r.cool<=0){let o=this.pickJob([["bersih",l=>l.status==="dirty"]]);o?this.goJob(r,o[0],"bersih",this.busserHome):r.cool=2}r.step(t,e);for(let o of this.cooks)o.step(t,e);this.cashier.step(t,e);let a=this.courier;s(a),n(a)&&a.cool<=0&&a.walk([[-2.4,6.6],[.8,6.6],[.8,6],[2.6,6]],()=>{a.heading=0,a.mode="pay",a.wait=3,a.after=()=>a.walk([[.8,6],[.8,6.6],[-2.4,6.6],[-2.4,7.2]],()=>{a.mode="hp",a.heading=0,a.cool=9})}),a.step(t,e)}setFilter(t){this.filter=t}setZone(t){this.zone=t||null}setSelected(t){this.selected=t}setAutoRotate(t){this.controls.autoRotate=t}setView(t,e=!0){let n=Oy[t];if(n){if(!e){this.camera.position.set(...n.pos),this.controls.target.set(...n.target),this.controls.update();return}this.tween={t0:performance.now(),dur:700,fromP:this.camera.position.clone(),fromT:this.controls.target.clone(),toP:new k(...n.pos),toT:new k(...n.target)}}}focusTable(t){let e=this.tables.get(t);if(!e)return;let n=e.t;this.tween={t0:performance.now(),dur:650,fromP:this.camera.position.clone(),fromT:this.controls.target.clone(),toP:new k(n.x+4.5,8.5,n.z+8),toT:new k(n.x,.6,n.z)}}bindPointer(){let t=this.renderer.domElement,e=null;this.onDown=n=>{e={x:n.clientX,y:n.clientY,t:performance.now()}},this.onUp=n=>{if(!e)return;let s=Math.hypot(n.clientX-e.x,n.clientY-e.y),r=performance.now()-e.t;if(e=null,s<6&&r<600){let a=this.pick(n);this.onPick&&this.onPick(a)}},this.onMove=n=>{if(n.buttons)return;let s=this.pick(n);s!==this.hoverId&&(this.hoverId=s,t.style.cursor=s?"pointer":"grab",this.onHover&&this.onHover(s))},t.addEventListener("pointerdown",this.onDown),t.addEventListener("pointerup",this.onUp),t.addEventListener("pointermove",this.onMove)}pick(t){let e=this.renderer.domElement.getBoundingClientRect();this.ptr.set((t.clientX-e.left)/e.width*2-1,-((t.clientY-e.top)/e.height)*2+1),this.ray.setFromCamera(this.ptr,this.camera);let n=this.ray.intersectObjects([...this.tables.values()].map(s=>s.hb),!1);return n.length?n[0].object.parent.userData.tableId:null}resize(){let t=this.host.clientWidth||800,e=this.host.clientHeight||500;this.renderer.setSize(t,e,!1),this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",this.camera.aspect=t/e,this.camera.fov=t/e<1?62:42,this.camera.updateProjectionMatrix()}frame(){if(this.disposed)return;let t=this.clock.getElapsedTime(),e=Math.min(.1,t-this.prevT);if(this.prevT=t,this.tween){let n=Math.min(1,(performance.now()-this.tween.t0)/this.tween.dur),s=n<.5?2*n*n:1-Math.pow(-2*n+2,2)/2;this.camera.position.lerpVectors(this.tween.fromP,this.tween.toP,s),this.controls.target.lerpVectors(this.tween.fromT,this.tween.toT,s),n>=1&&(this.tween=null)}for(let n of this.tables.values()){let s=this.filter&&this.filter!==n.status||this.zone&&n.t.zone!==this.zone,r=this.hoverId===n.t.id,a=1,o=.9;n.status==="cooking"?a=1+.05*Math.sin(t*5):n.status==="ready"?a=1+.08*Math.sin(t*7):n.status==="dirty"&&(a=1+.03*Math.sin(t*2.5));let l=n.t.shape==="long"?1.45:1;n.ring.scale.set(a*l*(r?1.04:1),a*(r?1.04:1),1),n.ring.material.opacity=s?.15:r?1:o,n.glow.material.opacity=s?.04:r?.3:n.status==="free"?.07:.17,n.label.material.opacity=s?.3:1,n.label.position.y=2.45+(r?.12:0),n.bell.visible&&(n.bell.position.set(0,1.55+Math.abs(Math.sin(t*4))*.28,0),n.bell.rotation.z=Math.sin(t*16)*.12),n.steam.visible&&n.steam.children.forEach(c=>{let h=(t*.45+c.userData.phase)%1;c.position.set(Math.sin(h*9+c.userData.phase*6)*.18,h*1.1,Math.cos(h*7+c.userData.phase*4)*.18),c.scale.setScalar(.7+h*1.4)}),n.coins.visible&&(n.coins.rotation.y=t*1.4),n.rigs.forEach((c,h)=>{if(!n.guests.children[h].visible)return;let u=n.status,d=u==="served"?h%3===2?"chat":"eat":u==="seated"?h%2?"chat":"sit":h%3===1?"phone":h%3===2?"chat":"sit";ja(c,d,t,e,Ny)}),n.sel.visible=this.selected===n.t.id,n.sel.visible&&(n.sel.rotation.z=t*1.2)}this.stepStaff(t,e),this.controls.update(),this.renderer.render(this.scene,this.camera)}dispose(){this.disposed=!0,this.renderer.setAnimationLoop(null),this.ro.disconnect();let t=this.renderer.domElement;t.removeEventListener("pointerdown",this.onDown),t.removeEventListener("pointerup",this.onUp),t.removeEventListener("pointermove",this.onMove),this.controls.dispose(),this.scene.traverse(e=>{e.geometry&&e.geometry.dispose(),(e.material?Array.isArray(e.material)?e.material:[e.material]:[]).forEach(s=>{s.map&&s.map.dispose(),s.dispose()})}),this.renderer.dispose(),t.remove()}};var Xd={title:"Monitor Meja",theme:"dark",layout:"shell",staff:!0,mount(i){let t=()=>kt.state,e=null,n="auto",s=null,r=null,a=null,o=!1;Rt(i,L`<div class="mon">
      <div class="mon-stage" id="stage"></div>
      <div class="mon-top"><div id="legend" class="legend"></div>
        <div class="mon-tools"><div class="seg" id="seg-mode"><button data-a="mode" data-v="3d">3D</button><button data-a="mode" data-v="2d">2D</button></div>
          <div class="seg" id="seg-view"><button data-a="view" data-v="iso">Miring</button><button data-a="view" data-v="top">Atas</button><button data-a="view" data-v="front">Depan</button></div>
          <button class="seg-b" id="rot" data-a="rot" title="Putar otomatis">⟳</button></div></div>
      <div class="mon-hint" id="hint"></div>
      <aside id="panel" class="mon-panel" hidden></aside></div>`);function l(S){n=S,e&&(e.dispose(),e=null);let T=dt("#stage");T.innerHTML="";let x=S!=="2d";if(x)try{let C=document.createElement("canvas");if(!(C.getContext("webgl2")||C.getContext("webgl")))throw new Error("no webgl");e=new Qa(T,{onPick:u,onHover:b=>{let M=dt("#hint");M&&(M.textContent=b?"Meja "+te(t(),b).no+" \u2014 klik untuk detail":c)}}),e.setState(t()),e.setFilter(s),e.setZone(r),e.setSelected(a),e.setAutoRotate(o)}catch(C){console.warn("3D tidak tersedia:",C),x=!1,S==="3d"&&Et("WebGL tidak tersedia di perangkat ini \u2014 memakai denah 2D","err")}i.querySelectorAll("#seg-mode button").forEach(C=>C.classList.toggle("on",C.dataset.v===(x?"3d":"2d"))),dt("#seg-view").hidden=!x,dt("#rot").hidden=!x,x||h()}let c="Klik meja untuk detail \xB7 seret untuk memutar \xB7 gulir untuk zoom";function h(){e||Rt(dt("#stage"),L`<div class="denah-wrap">${Ur(t(),{selected:a,filter:s,zone:r})}</div>`)}function u(S){a=S,e&&(e.setSelected(S),S&&e.focusTable(S)),E(),h()}function d(){let S=t(),T=Lh(S),x=S.tables.length-T.free;Rt(dt("#legend"),[...dh.map(C=>L`<button class="lg ${s===C?"on":""} ${s&&s!==C?"dim":""}" data-a="filter" data-v="${C}" style="--c:${fn[C].color}"><i></i>${fn[C].label}<b>${T[C]}</b></button>`),L`<span class="lg occ">Terisi <b>${x}/${S.tables.length}</b></span>`,...ti(S).filter(C=>S.tables.some(b=>b.zone===C.name)).map(C=>L`<button class="lg zone-f ${r===C.name?"on":""}" data-a="zone" data-v="${C.name}" title="Sorot zona ${C.name}">${C.icon} ${C.name}<b>${S.tables.filter(b=>b.zone===C.name).length}</b></button>`)])}let f=S=>{let T=[["Order",S.ts.created],["Bayar",S.ts.paid],["Masak",S.ts.cooking],["Siap",S.ts.ready],["Tersaji",S.ts.served]].filter(x=>x[1]);return L`<div class="mp-tl">${T.map(([x,C])=>L`<span><em>${x}</em>${on(C)}</span>`)}</div>`};function v(S,T){let x=Mr(S,T.settings);return S.status==="ordered"?L`${x?L`<button class="btn warn sm" data-a="cook" data-id="${S.id}">🔥 Mulai Masak</button>`:""}${S.paid?"":L`<a class="btn primary sm" href="#/kasir?pay=${S.id}">💳 Ke Kasir</a>`}`:S.status==="cooking"?L`<button class="btn ok sm" data-a="ready" data-id="${S.id}">✓ Siap Saji</button>`:S.status==="ready"?L`<button class="btn ok sm" data-a="serve" data-id="${S.id}">🍽️ Sudah Disajikan</button>`:S.status==="served"?S.paid?L`<button class="btn primary sm" data-a="done" data-id="${S.id}">Tamu Selesai</button>`:L`<a class="btn primary sm" href="#/kasir?pay=${S.id}">💳 Ke Kasir</a>`:""}function E(){let S=dt("#panel"),T=t(),x=a&&te(T,a);if(!x){S.hidden=!0;return}S.hidden=!1;let C=an(T,x),b=fn[C.status];Rt(S,L`<div class="mp-h"><div><h2>Meja ${x.no}</h2><small>${x.zone} · ${x.seats} kursi${C.pax?" \xB7 "+C.pax+" tamu":""}</small></div><button class="x" data-a="close" aria-label="Tutup">✕</button></div>
        <div class="mp-s">${Ph(b)}${C.since?L`<span class="hint">sejak ${$e(C.since)}</span>`:""}</div>
        ${x.hold?L`<p class="msg">🙋 ${x.hold.name} (${x.hold.pax} orang) sudah duduk — menunggu memesan.</p>`:""}
        ${C.orders.map(M=>{let y=ke([M],null,T.settings.rounding),p=fn[no(M)];return L`<div class="mp-o"><div class="mp-oh"><b>${M.no}</b><span class="badge sm" style="--c:${p.color}"><i></i>${p.label}</span><span class="paid ${M.paid?"y":"n"}">${M.paid?"\u2713 Lunas":"Belum bayar"}</span></div>
            ${_o(M)}<ul class="mp-items">${M.items.map(g=>L`<li><span>${g.qty}× ${g.name}${g.note?L` <em>(${g.note})</em>`:""}</span></li>`)}</ul>
            ${f(M)}<div class="mp-ot"><span>Total</span><b>${Kt(y.total)}</b></div><div class="mp-btns">${v(M,T)}</div></div>`})}
        <div class="mp-btns main">${x.dirty?L`<button class="btn rose" data-a="clean" data-id="${x.id}">🧹 Sudah Bersih</button>`:""}
          ${x.hold&&!C.orders.length?L`<button class="btn ghost" data-a="release" data-id="${x.id}">Lepas meja</button>`:""}
          ${x.dirty?"":L`<a class="btn ghost" href="#/order?staff=1&meja=${x.id}">＋ Pesanan baru</a>`}</div>`)}let _=[Me(i,"click","[data-a]",async(S,T)=>{let x=T.dataset.a,C=T.dataset.id;if(x==="mode")return l(T.dataset.v);if(x==="view"){e&&e.setView(T.dataset.v),i.querySelectorAll("#seg-view button").forEach(M=>M.classList.toggle("on",M===T)),o=!1,e&&e.setAutoRotate(!1),dt("#rot").classList.remove("on");return}if(x==="rot"){o=!o,e&&e.setAutoRotate(o),T.classList.toggle("on",o);return}if(x==="zone"){r=r===T.dataset.v?null:T.dataset.v,e&&e.setZone(r),d(),h();return}if(x==="filter"){s=s===T.dataset.v?null:T.dataset.v,e&&e.setFilter(s),d(),h();return}if(x==="close"){u(null);return}let b;x==="cook"?b=await $t({type:"ORDER_STATUS",id:C,to:"cooking"}):x==="ready"?b=await $t({type:"ORDER_STATUS",id:C,to:"ready"}):x==="serve"?b=await $t({type:"ORDER_STATUS",id:C,to:"served"}):x==="done"?b=await $t({type:"ORDER_STATUS",id:C,to:"done"}):x==="clean"?b=await $t({type:"TABLE_CLEAN",tableId:C}):x==="release"&&(b=await $t({type:"TABLE_RELEASE",tableId:C})),b&&!b.ok&&Et(b.error,"err")}),Me(i,"click","[data-tid]",(S,T)=>u(T.dataset.tid))];l("auto"),d(),dt("#hint").textContent=c;let m=setInterval(()=>{e&&e.refresh()},15e3);return{update(S){e?e.setState(S):h(),d(),a&&(te(S,a)||(a=null,e&&e.setSelected(null)),E())},destroy(){clearInterval(m),_.forEach(S=>S()),e&&e.dispose()}}}};var qd=[["laporan","\u{1F4CA} Laporan"],["menu","\u{1F35C} Menu"],["meja","\u{1FA91} Meja"],["qr","\u{1F533} QR Meja"],["set","\u2699\uFE0F Pengaturan"]],By=i=>{let t=String(i??"");return/^[=+\-@\t\r]/.test(t)&&(t="'"+t),/[",\n]/.test(t)?'"'+t.replace(/"/g,'""')+'"':t};function Yd(i,t,e){let n=URL.createObjectURL(new Blob([t],{type:e})),s=document.createElement("a");s.href=n,s.download=i,document.body.appendChild(s),s.click(),s.remove(),setTimeout(()=>URL.revokeObjectURL(n),2e3)}var Kc=i=>i.length?i.reduce((t,e)=>t+e,0)/i.length:0,Zd={title:"Admin",theme:"light",layout:"shell",staff:!0,mount(i,{query:t}){let e=()=>kt.state,n=qd.some(b=>b[0]===t.tab)?t.tab:"laporan",s=wi(e()),r=null;Rt(i,L`<div class="adm"><div class="tabs adm-tabs">${qd.map(([b,M])=>L`<button data-a="tab" data-v="${b}">${M}</button>`)}</div><div id="adm-body"></div></div>`);function a(){let b=e(),M=b.orders.filter(D=>oi(b,D.ts.created)===s),y=M.filter(D=>D.status!=="cancelled"),p=b.payments.filter(D=>oi(b,D.ts)===s),g=p.reduce((D,z)=>D+z.total,0),w=b.settings.targetMin*6e4,P=y.filter(D=>D.ts.ready).map(D=>D.ts.ready-ii(D,b)),U=y.filter(D=>D.ts.served||D.type==="take"&&D.ts.done).map(D=>(D.ts.served||D.ts.done)-ii(D,b)),W=U.filter(D=>D<=w).length,X=b.guests.filter(D=>oi(b,D.ts.created)===s),N=X.filter(D=>D.ts.seated).map(D=>D.ts.seated-D.ts.created),F={};y.forEach(D=>D.items.forEach(z=>{F[z.name]=F[z.name]||{qty:0,sum:0,emoji:z.emoji},F[z.name].qty+=z.qty,F[z.name].sum+=z.qty*z.price}));let V=Object.entries(F).sort((D,z)=>z[1].qty-D[1].qty).slice(0,6),et={};p.forEach(D=>{et[D.method]=(et[D.method]||0)+D.total});let Z=Array(24).fill(0);p.forEach(D=>{Z[new Date(D.ts+b.settings.tzOffsetMin*6e4).getUTCHours()]+=D.total});let ot=Math.max(1,...Z),pt=Math.max(0,Z.findIndex(D=>D>0)-1),Lt=Math.min(23,23-[...Z].reverse().findIndex(D=>D>0)+1),Q=D=>D?Math.round(D/6e4)+" mnt":"\u2014";Rt(dt("#adm-body"),L`<div class="rep"><div class="rep-h"><h2>Laporan Harian</h2><input class="input sm" type="date" id="rdate" value="${s}"><button class="btn ghost sm" data-a="csv">⬇ Ekspor CSV</button></div>
        <div class="kpis"><div class="kpi"><small>Pendapatan</small><b>${Kt(g)}</b></div><div class="kpi"><small>Transaksi</small><b>${p.length}</b></div>
          <div class="kpi"><small>Rata-rata / transaksi</small><b>${Kt(p.length?g/p.length:0)}</b></div><div class="kpi"><small>Pesanan (batal ${M.length-y.length})</small><b>${y.length}</b></div>
          <div class="kpi"><small>Waktu dapur (rata-rata)</small><b>${Q(Kc(P))}</b></div><div class="kpi"><small>Sampai tersaji · tepat target</small><b>${Q(Kc(U))} · ${U.length?Math.round(W/U.length*100):0}%</b></div>
          <div class="kpi"><small>Tamu antri · rata-rata tunggu</small><b>${X.length} · ${Q(Kc(N))}</b></div></div>
        <div class="rep-g"><div class="card"><h3>Menu Terlaris</h3>${V.length?L`<table class="tbl"><tbody>${V.map(([D,z])=>L`<tr><td>${z.emoji} ${D}</td><td class="r">${z.qty}×</td><td class="r">${Kt(z.sum)}</td></tr>`)}</tbody></table>`:L`<p class="empty">Belum ada data.</p>`}</div>
          <div class="card"><h3>Metode Pembayaran</h3><table class="tbl"><tbody>${Object.keys(Ke).map(D=>L`<tr><td>${Ke[D]}</td><td class="r">${Kt(et[D]||0)}</td></tr>`)}</tbody></table></div></div>
        <div class="card"><h3>Pendapatan per Jam</h3>${g?L`<div class="bars">${Z.slice(pt,Lt+1).map((D,z)=>L`<div class="bar" title="${Kt(D)}"><i style="height:${D/ot*100}%"></i><span>${pt+z}</span></div>`)}</div>`:L`<p class="empty">Belum ada pembayaran pada tanggal ini.</p>`}</div></div>`)}function o(){let b=e(),M=[["Tanggal","Jam","No Pesanan","Jenis","Meja","Nama","Status","Item","Subtotal","Total Dibayar","Metode","Menit ke Dapur Siap","Menit ke Tersaji"]];b.orders.filter(y=>oi(b,y.ts.created)===s).forEach(y=>{let p=b.payments.find(P=>P.id===y.payId),g=y.tableId?te(b,y.tableId):null,w=ii(y,b);M.push([s,on(y.ts.created),y.no,y.type==="dine"?"Dine-in":"Bawa pulang",g?g.no:"",y.customer,y.status,y.items.map(P=>P.qty+"x "+P.name).join("; "),y.subtotal,p?p.total:"",p?Ke[p.method]:"",y.ts.ready?Math.round((y.ts.ready-w)/6e4):"",y.ts.served?Math.round((y.ts.served-w)/6e4):""])}),Yd(`laporan-${s}.csv`,"\uFEFF"+M.map(y=>y.map(By).join(",")).join(`\r
`),"text/csv;charset=utf-8")}function l(){let b=e();Rt(dt("#adm-body"),L`<div class="card"><div class="rep-h"><h2>Menu (${b.menu.length})</h2><button class="btn primary" data-a="menu-new">＋ Tambah Menu</button></div>
        ${b.cats.map(M=>{let y=b.menu.filter(p=>p.cat===M);return y.length?L`<h4 class="zone">${M}</h4><table class="tbl menu-t"><tbody>${y.map(p=>L`<tr class="${p.avail?"":"off"}"><td>${p.emoji} <b>${p.name}</b><small>${p.desc}</small></td><td class="r">${Kt(p.price)}</td>
          <td class="r"><button class="btn ${p.avail?"ok":"ghost"} sm" data-a="avail" data-id="${p.id}">${p.avail?"Tersedia":"Habis"}</button> <button class="btn ghost sm" data-a="menu-edit" data-id="${p.id}">Ubah</button></td></tr>`)}</tbody></table>`:""})}</div>`)}async function c(b){let M=e(),y=b||{name:"",cat:M.cats[0]||"",price:"",emoji:"\u{1F37D}\uFE0F",desc:"",prep:5,avail:!0},p=await Ne({title:b?"Ubah Menu":"Tambah Menu",body:L`<form id="mf" class="form-g"><label class="field"><span>Nama</span><input class="input" name="name" maxlength="60" value="${y.name}" required autofocus></label>
          <label class="field"><span>Kategori</span><input class="input" name="cat" list="cats" value="${y.cat}" maxlength="30"><datalist id="cats">${M.cats.map(w=>L`<option value="${w}">`)}</datalist></label>
          <label class="field"><span>Harga (Rp)</span><input class="input" type="number" name="price" min="0" step="500" value="${y.price}" required></label>
          <label class="field"><span>Emoji</span><input class="input" name="emoji" maxlength="4" value="${y.emoji}"></label>
          <label class="field wide"><span>Deskripsi singkat</span><input class="input" name="desc" maxlength="100" value="${y.desc}"></label>
          <label class="field"><span>Waktu siap (menit)</span><input class="input" type="number" name="prep" min="1" max="120" value="${y.prep}"></label></form>`,actions:[...b?[{label:"Hapus",kind:"danger",value:"del"}]:[],{label:"Batal",kind:"ghost",value:null},{label:"Simpan",kind:"primary",onClick:(w,P)=>{let U=w.querySelector("#mf");if(!U.reportValidity())return!1;P(Object.fromEntries(new FormData(U)))}}]});if(!p)return;if(p==="del"){if(await ni(`Hapus "${b.name}" dari menu? Riwayat pesanan lama tetap utuh.`,{okLabel:"Hapus",kind:"danger"})){let w=await $t({type:"MENU_DELETE",id:b.id});w.ok||Et(w.error,"err")}return}let g=await $t({type:"MENU_UPSERT",item:{id:b&&b.id,name:p.name,cat:p.cat,price:Number(p.price),emoji:p.emoji,desc:p.desc,prep:Number(p.prep),avail:b?b.avail:!0}});g.ok?Et("Menu disimpan","ok"):Et(g.error,"err")}function h(){let b=e(),M=ti(b);Rt(dt("#adm-body"),L`<div class="mj"><div class="card"><div class="rep-h"><h2>Zona / Kategori Tempat</h2><button class="btn primary" data-a="zone-new">＋ Tambah Zona</button></div>
        <p class="hint">Kelompokkan meja berdasarkan tempat: Indoor, Outdoor, Halaman Depan, Rooftop, Lesehan, VIP, dll. Urutan zona dipakai di layar pesan tamu.</p>
        <div class="zone-list">${M.map((y,p)=>{let g=b.tables.filter(w=>w.zone===y.name).length;return L`<div class="zone-chip"><span class="zi">${y.icon}</span><b>${y.name}</b><small>${g} meja</small>
          <span class="zb"><button class="btn ghost sm" data-a="zone-up" data-v="${y.name}" ${p===0?"disabled":""} aria-label="Naikkan ${y.name}">↑</button><button class="btn ghost sm" data-a="zone-down" data-v="${y.name}" ${p===M.length-1?"disabled":""} aria-label="Turunkan ${y.name}">↓</button><button class="btn ghost sm" data-a="zone-edit" data-v="${y.name}">Ubah</button><button class="btn ghost sm" data-a="zone-del" data-v="${y.name}" ${g?'disabled title="Masih dipakai meja"':""}>Hapus</button></span></div>`})}</div></div>
        <div class="card"><div class="rep-h"><h2>Tata Meja</h2><button class="btn primary" data-a="tbl-new">＋ Tambah Meja</button></div>
        <p class="hint">Seret meja pada denah untuk memindahkan. Klik meja untuk mengubah jumlah kursi, bentuk, atau menghapus.</p>
        <div class="denah-wrap" id="denah">${Ur(b,{editable:!0})}</div></div></div>`)}async function u(b){let M=ti(e()),y=b||{no:String(e().tables.length+1),zone:M[0]?M[0].name:"Indoor",seats:4,shape:"square",x:0,z:0,rot:0},p=await Ne({title:b?"Ubah Meja "+b.no:"Tambah Meja",body:L`<form id="tf" class="form-g"><label class="field"><span>Nomor / nama</span><input class="input" name="no" maxlength="6" value="${y.no}" required autofocus></label>
          <label class="field"><span>Zona / tempat</span><select class="input" name="zone">${M.map(w=>L`<option value="${w.name}" ${w.name===y.zone?"selected":""}>${w.icon} ${w.name}</option>`)}</select></label>
          <label class="field"><span>Jumlah kursi</span><input class="input" type="number" name="seats" min="1" max="20" value="${y.seats}"></label>
          <label class="field"><span>Bentuk</span><select class="input" name="shape">${[["round","Bulat"],["square","Persegi"],["long","Panjang"]].map(([w,P])=>L`<option value="${w}" ${y.shape===w?"selected":""}>${P}</option>`)}</select></label>
          <label class="field"><span>Rotasi (derajat)</span><input class="input" type="number" name="rot" step="15" value="${y.rot}"></label></form>`,actions:[...b?[{label:"Hapus",kind:"danger",value:"del"}]:[],{label:"Batal",kind:"ghost",value:null},{label:"Simpan",kind:"primary",onClick:(w,P)=>{let U=w.querySelector("#tf");if(!U.reportValidity())return!1;P(Object.fromEntries(new FormData(U)))}}]});if(!p)return;if(p==="del"){if(await ni(`Hapus Meja ${b.no}?`,{okLabel:"Hapus",kind:"danger"})){let w=await $t({type:"TABLE_DELETE",id:b.id});w.ok?Et("Meja dihapus","ok"):Et(w.error,"err")}return}let g=await $t({type:"TABLE_UPSERT",table:{id:b?b.id:je("T"),no:p.no,zone:p.zone,seats:Number(p.seats),shape:p.shape,rot:Number(p.rot),x:y.x,z:y.z}});g.ok?Et("Meja disimpan","ok"):Et(g.error,"err")}let d=["\u{1F3E0}","\u{1F333}","\u2602\uFE0F","\u{1F33F}","\u2B50","\u{1F3DE}\uFE0F","\u{1F307}","\u{1FA91}","\u{1F6CB}\uFE0F","\u{1F3A4}","\u{1F6AC}","\u{1F468}\u200D\u{1F469}\u200D\u{1F467}","\u{1F30A}","\u{1F525}","\u2744\uFE0F","\u{1F4CD}"];async function f(b){let M=await Ne({title:b?"Ubah Zona "+b.name:"Tambah Zona",body:L`<form id="zf" class="form-g"><label class="field"><span>Nama zona</span><input class="input" name="name" maxlength="20" value="${b?b.name:""}" placeholder="mis. Halaman Depan, Rooftop, Lesehan" required autofocus></label>
          <fieldset class="field"><legend>Ikon</legend><div class="icon-pick">${d.map((p,g)=>L`<label><input type="radio" name="icon" value="${p}" ${(b?b.icon===p:g===0)?"checked":""}><span>${p}</span></label>`)}</div></fieldset></form>`,actions:[{label:"Batal",kind:"ghost",value:null},{label:"Simpan",kind:"primary",onClick:(p,g)=>{let w=p.querySelector("#zf");if(!w.reportValidity())return!1;g(Object.fromEntries(new FormData(w)))}}]});if(!M)return;let y=await $t({type:"ZONE_UPSERT",old:b?b.name:"",name:M.name.trim(),icon:M.icon||"\u{1F4CD}"});y.ok?Et(b&&b.name!==M.name.trim()?"Zona diganti; meja ikut dipindahkan":"Zona disimpan","ok"):Et(y.error,"err")}let v=()=>(e().settings.baseUrl||(location.protocol.startsWith("http")?location.origin:"")).replace(/\/+$/,""),E=b=>`${v()}/#/order?meja=${encodeURIComponent(b.id)}`;function _(){let b=e();Rt(dt("#adm-body"),L`<div class="card"><div class="rep-h"><h2>QR Meja</h2><button class="btn primary" data-a="qr-print">🖨️ Cetak Semua</button></div>
        <label class="field"><span>Alamat aplikasi (yang dibuka tamu saat scan)</span><div class="row"><input class="input" id="burl" value="${v()}" placeholder="https://resto.contoh.com/dinein"><button class="btn ghost" data-a="burl">Simpan</button></div></label>
        ${v()?"":L`<p class="msg bad">Alamat belum diketahui. Isi alamat situs Anda (mis. https://resto.contoh.com/dinein) agar HP tamu bisa membuka QR.</p>`}
        <div class="qr-grid">${b.tables.map(M=>L`<div class="qr-card"><b>Meja ${M.no}</b>${v()?L`<div class="qrbox sm">${Ti(E(M))}</div>`:""}<small>${E(M)}</small></div>`)}</div></div>`)}function m(){let M=e().settings,y=kt.info;Rt(dt("#adm-body"),L`<div class="set">
        <form class="card form-g" id="sf"><h2 class="wide">Restoran & Pembayaran</h2>
          <label class="field"><span>Nama restoran</span><input class="input" name="name" maxlength="40" value="${M.name}"></label>
          <label class="field"><span>Target waktu saji (menit)</span><input class="input" type="number" name="targetMin" min="1" max="120" value="${M.targetMin}"></label>
          <label class="field"><span>Service charge (%)</span><input class="input" type="number" name="service" min="0" max="30" step="0.5" value="${M.service}"></label>
          <label class="field"><span>Pajak restoran PB1 (%)</span><input class="input" type="number" name="tax" min="0" max="30" step="0.5" value="${M.tax}"></label>
          <label class="field"><span>Pembulatan total</span><select class="input" name="rounding">${[[0,"Tanpa pembulatan"],[100,"Rp 100"],[500,"Rp 500"],[1e3,"Rp 1.000"]].map(([p,g])=>L`<option value="${p}" ${M.rounding===p?"selected":""}>${g}</option>`)}</select></label>
          <fieldset class="field wide"><legend>Alur pembayaran (SOP)</legend>
            <label class="opt"><input type="radio" name="payFirst" value="1" ${M.payFirst?"checked":""}><span>Bayar di depan<small>Dapur memasak setelah pesanan lunas. Cocok untuk self-order & antrian cepat.</small></span></label>
            <label class="opt"><input type="radio" name="payFirst" value="0" ${M.payFirst?"":"checked"}><span>Bayar setelah makan<small>Pesanan langsung ke dapur; tamu membayar di kasir sebelum pulang.</small></span></label></fieldset>
          <label class="opt wide"><input type="checkbox" name="demoQris" ${M.demoQris?"checked":""}><span>Aktifkan tombol "simulasi pembayaran QRIS" di layar tamu<small>Hanya untuk demo/uji coba. Matikan saat sudah memakai payment gateway sungguhan.</small></span></label>
          <div class="wide"><button class="btn primary" type="submit">Simpan Pengaturan</button></div></form>
        <div class="card"><h2>Akun & Keamanan</h2>
          <p>Login sebagai <b>${de()?de().name:"-"}</b> (${de()?de().roleLabel:"demo lokal"}).</p>
          ${kt.mode==="server"?L`<div class="row wrap"><a class="btn ghost" href="${De().base}pages/ganti_password.php">Ganti password</a>${de()&&de().role==="admin"?L`<a class="btn ghost" href="${De().base}pages/users.php">Kelola pengguna</a><a class="btn ghost" href="${De().base}pages/audit.php">Log audit</a>`:""}${de()?L`<a class="btn ghost" href="${De().base}pages/laporan.php">Laporan lengkap (SQL)</a>`:""}</div>`:""}
          <p class="hint">Akun staf memakai username & password per orang dengan peran (admin, manajer, kasir, dapur, pelayan, host). Aksi sensitif dicatat di log audit.</p></div>
        <div class="card"><h2>Data</h2><div class="row wrap"><button class="btn ghost" data-a="backup">⬇ Cadangkan data (JSON)</button><button class="btn ghost" data-a="demo">Muat data demo</button><button class="btn danger" data-a="reset">Reset data kosong</button></div>
          <p class="hint">Reset menghapus semua pesanan, pembayaran, dan antrian. Menu & meja kembali ke bawaan.</p></div></div>`)}function S(){Sh(".adm-tabs button").forEach(b=>b.classList.toggle("on",b.dataset.v===n)),{laporan:a,menu:l,meja:h,qr:_,set:m}[n]()}let T=[Me(i,"click","[data-a]",async(b,M)=>{let y=M.dataset.a,p=M.dataset.id;if(y==="tab")n=M.dataset.v,S();else if(y==="csv")o();else if(y==="menu-new")c(null);else if(y==="menu-edit")c(e().menu.find(g=>g.id===p));else if(y==="avail"){let g=e().menu.find(P=>P.id===p),w=await $t({type:"MENU_AVAIL",id:p,avail:!g.avail});w.ok||Et(w.error,"err")}else if(y==="tbl-new")u(null);else if(y==="zone-new")f(null);else if(y==="zone-edit")f(ti(e()).find(g=>g.name===M.dataset.v));else if(y==="zone-up"||y==="zone-down"){let g=await $t({type:"ZONE_MOVE",name:M.dataset.v,dir:y==="zone-up"?-1:1});g.ok||Et(g.error,"err")}else if(y==="zone-del"){if(await ni(`Hapus zona ${M.dataset.v}?`,{okLabel:"Hapus",kind:"danger"})){let g=await $t({type:"ZONE_DELETE",name:M.dataset.v});g.ok?Et("Zona dihapus","ok"):Et(g.error,"err")}}else if(y==="burl"){let g=await $t({type:"SETTINGS_SET",patch:{baseUrl:dt("#burl").value.trim()}});g.ok?Et("Alamat disimpan","ok"):Et(g.error,"err")}else if(y==="qr-print"){let g=e();if(!v())return Et("Isi alamat aplikasi dulu","err");Ch(L`<div class="qr-print">${g.tables.map(w=>L`<div class="qr-sheet"><h2>${g.settings.name}</h2><div class="big">Meja ${w.no}</div><div class="qrbox">${Ti(E(w))}</div><p>Scan untuk memesan</p></div>`)}</div>`)}else if(y==="backup")Yd(`restoqu-dinein-${wi(e())}.json`,JSON.stringify(e(),null,2),"application/json");else if(y==="demo"){if(await ni("Muat data demo? Semua data saat ini akan diganti.",{okLabel:"Muat demo"})){let g=await $t({type:"RESET",mode:"demo",keepSettings:!0});g.ok?Et("Data demo dimuat","ok"):Et(g.error,"err")}}else if(y==="reset"&&await ni("Hapus SEMUA pesanan, pembayaran, dan antrian? Tindakan ini tidak bisa dibatalkan. Pertimbangkan cadangkan data dulu.",{okLabel:"Ya, kosongkan",kind:"danger"})){let g=await $t({type:"RESET",mode:"empty",keepSettings:!0});g.ok?Et("Data dikosongkan","ok"):Et(g.error,"err")}}),Me(i,"change","#rdate",(b,M)=>{s=M.value||wi(e()),a()}),Me(i,"submit","#sf",async(b,M)=>{b.preventDefault();let y=new FormData(M),p={name:y.get("name"),targetMin:Number(y.get("targetMin")),service:Number(y.get("service")),tax:Number(y.get("tax")),rounding:Number(y.get("rounding")),payFirst:y.get("payFirst")==="1",demoQris:y.get("demoQris")==="on"},g=await $t({type:"SETTINGS_SET",patch:p});g.ok?Et("Pengaturan disimpan","ok"):Et(g.error,"err")}),Me(i,"pointerdown","#denah .dt",(b,M)=>{let y=dt("#denah [data-room]");r={el:M,id:M.dataset.tid,room:y,moved:!1,sx:b.clientX,sy:b.clientY},M.setPointerCapture(b.pointerId),M.classList.add("drag")})],x=b=>{if(!r||!r.moved&&Math.hypot(b.clientX-r.sx,b.clientY-r.sy)<5)return;r.moved=!0;let M=r.room.getBoundingClientRect();r.px=Math.min(.96,Math.max(.04,(b.clientX-M.left)/M.width)),r.pz=Math.min(.94,Math.max(.06,(b.clientY-M.top)/M.height)),r.el.style.left=r.px*100+"%",r.el.style.top=r.pz*100+"%"},C=async()=>{if(!r)return;let b=r;r=null,b.el.classList.remove("drag");let M=te(e(),b.id);if(!M)return;if(!b.moved)return u(M);let y=Math.round((b.px*Pi.w-12)*2)/2,p=Math.round((b.pz*Pi.d-8)*2)/2,g=await $t({type:"TABLE_UPSERT",table:{...M,x:y,z:p}});g.ok||(Et(g.error,"err"),h())};return document.addEventListener("pointermove",x),document.addEventListener("pointerup",C),S(),{update(){r||(n==="laporan"?a():n==="menu"?l():n==="meja"&&h())},destroy(){T.forEach(b=>b()),document.removeEventListener("pointermove",x),document.removeEventListener("pointerup",C)}}}};var zy={"":vo,order:Vh,antrian:Yh,"ambil-antrian":Zh,tv:jh,kasir:Kh,dapur:Qh,pelayan:tu,monitor:Xd,admin:Zd},Hy=[["monitor","\u{1F9CA}","Monitor Meja"],["antrian","\u{1F465}","Antrian"],["kasir","\u{1F4B3}","Kasir"],["dapur","\u{1F373}","Dapur"],["pelayan","\u{1F6CE}\uFE0F","Pelayan"],["admin","\u2699\uFE0F","Admin"]],Mi=null,Vy="";function Gy(){let i=location.hash.replace(/^#\/?/,""),[t,e]=i.split("?");return{path:t||"",query:Object.fromEntries(new URLSearchParams(e||""))}}function Wy(i){return{kasir:ai(i).length,dapur:si(i).length,pelayan:ri(i).length+Rr(i).length,antrian:ns(i).filter(t=>t.status!=="skipped").length}}function jd(i){let t=Wy(i);document.querySelectorAll("[data-badge]").forEach(e=>{let n=t[e.dataset.badge]||0;e.textContent=n,e.hidden=!n})}function $y(){return kt.mode==="local"?["local","Mode lokal"]:kt.online?["on","Terhubung"]:["off","Terputus\u2026"]}function Kd(){let i=dt("#conn");if(!i)return;let[t,e]=$y();i.className="conn "+t,i.title=kt.mode==="local"?"Mode demo lokal: data hanya di browser ini. Buka lewat index.php di server agar sinkron.":"Tersinkron otomatis dengan server",i.innerHTML=`<i></i>${e}`}function Xy(i){let t=de(),e=Hy.filter(([r])=>$s(r)),n=De(),s=(n.antar?[[n.antar,"\u{1F6F5}","Pesan Antar"]]:[]).concat(n.printer?[[n.printer,"\u{1F5A8}\uFE0F","Printer"]]:[]).concat(t&&["admin","manajer"].includes(t.role)?[[n.base+"pages/laporan.php","\u{1F4CA}","Laporan"],[n.base+"pages/users.php","\u{1F464}","Pengguna"]].filter((r,a)=>a===0||t.role==="admin"):[]);return L`<header class="top">
    <a class="brand" href="#/" title="Beranda">${RQ.brand&&RQ.brand.logo?L`<img class="logo" src="${RQ.brand.logo}" alt="" style="background:#fff;object-fit:contain">`:L`<span class="logo">${RQ.brand&&RQ.brand.initial||"R"}</span>`}<b>${kt.state.settings.name}</b><small>Dine-In</small></a>
    <nav class="nav">${e.map(([r,a,o])=>L`<a href="#/${r}" class="${r===i?"on":""}"><span>${a}</span>${o}<em class="nb" data-badge="${r}" hidden></em></a>`)}${s.map(([r,a,o])=>L`<a href="${r}"><span>${a}</span>${o}</a>`)}</nav>
    <div class="top-r"><span id="conn" class="conn"></span><span class="clk" data-clock></span>${t?L`<span class="who" title="${t.roleLabel}">${t.name}</span><button class="btn ghost sm" id="logout">Keluar</button>`:""}</div>
  </header><main id="view"></main>`}function Jd(){let{path:i,query:t}=Gy(),e=zy[i]||vo;if(Mi&&Mi.destroy)try{Mi.destroy()}catch(r){console.error(r)}if(Mi=null,i==="login"){location.replace(kt.mode==="server"?De().login+"?next="+encodeURIComponent(location.pathname+"#/monitor"):"#/monitor");return}if(e.staff&&!Qi()){location.replace(De().login+"?next="+encodeURIComponent(location.pathname+location.hash));return}if(e.staff&&!$s(i)){Et("Peran Anda tidak memiliki akses ke halaman itu","err"),location.replace("#/"+(de()&&de().routes[0]||""));return}Vy=i,document.body.className=`theme-${e.theme||"light"} route-${i||"home"}`,document.title=`${e.title} \xB7 ${kt.state.settings.name}`;let n=dt("#app"),s=n;if(e.layout==="shell"){Rt(n,Xy(i)),s=dt("#view");let r=dt("#logout");r&&(r.onclick=()=>{location.href=De().logout}),Kd(),jd(kt.state)}else n.innerHTML="";window.scrollTo(0,0);try{Mi=e.mount(s,{query:t,state:kt.state})||{}}catch(r){console.error(r),Et("Terjadi kesalahan menampilkan halaman","err")}Rh()}gh((i,t)=>{if(document.querySelector("[data-badge]")&&jd(i),Mi&&Mi.update)try{Mi.update(i,t)}catch(e){console.error(e)}});vh(()=>{Kd(),kt.online?Et("Tersambung kembali","ok"):Et("Koneksi ke server terputus, mencoba menyambung lagi\u2026","err")});window.addEventListener("hashchange",Jd);bh().then(()=>{Jd()}).catch(i=>{console.error(i),document.getElementById("app").textContent="Gagal memuat aplikasi: "+i.message});})();
