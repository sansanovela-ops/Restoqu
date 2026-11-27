(()=>{var Nd=Object.create;var $c=Object.defineProperty;var kd=Object.getOwnPropertyDescriptor;var Od=Object.getOwnPropertyNames;var Fd=Object.getPrototypeOf,Bd=Object.prototype.hasOwnProperty;var zd=(i,t)=>()=>(t||i((t={exports:{}}).exports,t),t.exports);var Hd=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Od(t))!Bd.call(i,s)&&s!==e&&$c(i,s,{get:()=>t[s],enumerable:!(n=kd(t,s))||n.enumerable});return i};var Vd=(i,t,e)=>(e=i!=null?Nd(Fd(i)):{},Hd(t||!i||!i.__esModule?$c(e,"default",{value:i,enumerable:!0}):e,i));var Sh=zd((bh,Mh)=>{var xh=(function(){var i=function(S,T){var b=236,C=17,x=S,M=e[T],_=null,p=0,g=null,E=[],P={},L=function(D,z){p=x*4+17,_=(function(O){for(var X=new Array(O),Z=0;Z<O;Z+=1){X[Z]=new Array(O);for(var it=0;it<O;it+=1)X[Z][it]=null}return X})(p),F(0,0),F(p-7,0),F(0,p-7),V(),N(),et(D,z),x>=7&&G(D),g==null&&(g=pt(x,M,E)),K(g,z)},F=function(D,z){for(var O=-1;O<=7;O+=1)if(!(D+O<=-1||p<=D+O))for(var X=-1;X<=7;X+=1)z+X<=-1||p<=z+X||(0<=O&&O<=6&&(X==0||X==6)||0<=X&&X<=6&&(O==0||O==6)||2<=O&&O<=4&&2<=X&&X<=4?_[D+O][z+X]=!0:_[D+O][z+X]=!1)},q=function(){for(var D=0,z=0,O=0;O<8;O+=1){L(!0,O);var X=s.getLostPoint(P);(O==0||D>X)&&(D=X,z=O)}return z},N=function(){for(var D=8;D<p-8;D+=1)_[D][6]==null&&(_[D][6]=D%2==0);for(var z=8;z<p-8;z+=1)_[6][z]==null&&(_[6][z]=z%2==0)},V=function(){for(var D=s.getPatternPosition(x),z=0;z<D.length;z+=1)for(var O=0;O<D.length;O+=1){var X=D[z],Z=D[O];if(_[X][Z]==null)for(var it=-2;it<=2;it+=1)for(var mt=-2;mt<=2;mt+=1)it==-2||it==2||mt==-2||mt==2||it==0&&mt==0?_[X+it][Z+mt]=!0:_[X+it][Z+mt]=!1}},G=function(D){for(var z=s.getBCHTypeNumber(x),O=0;O<18;O+=1){var X=!D&&(z>>O&1)==1;_[Math.floor(O/3)][O%3+p-8-3]=X}for(var O=0;O<18;O+=1){var X=!D&&(z>>O&1)==1;_[O%3+p-8-3][Math.floor(O/3)]=X}},et=function(D,z){for(var O=M<<3|z,X=s.getBCHTypeInfo(O),Z=0;Z<15;Z+=1){var it=!D&&(X>>Z&1)==1;Z<6?_[Z][8]=it:Z<8?_[Z+1][8]=it:_[p-15+Z][8]=it}for(var Z=0;Z<15;Z+=1){var it=!D&&(X>>Z&1)==1;Z<8?_[8][p-Z-1]=it:Z<9?_[8][15-Z-1+1]=it:_[8][15-Z-1]=it}_[p-8][8]=!D},K=function(D,z){for(var O=-1,X=p-1,Z=7,it=0,mt=s.getMaskFunction(z),ct=p-1;ct>0;ct-=2)for(ct==6&&(ct-=1);;){for(var Bt=0;Bt<2;Bt+=1)if(_[X][ct-Bt]==null){var B=!1;it<D.length&&(B=(D[it]>>>Z&1)==1);var Ct=mt(X,ct-Bt);Ct&&(B=!B),_[X][ct-Bt]=B,Z-=1,Z==-1&&(it+=1,Z=7)}if(X+=O,X<0||p<=X){X-=O,O=-O;break}}},ot=function(D,z){for(var O=0,X=0,Z=0,it=new Array(z.length),mt=new Array(z.length),ct=0;ct<z.length;ct+=1){var Bt=z[ct].dataCount,B=z[ct].totalCount-Bt;X=Math.max(X,Bt),Z=Math.max(Z,B),it[ct]=new Array(Bt);for(var Ct=0;Ct<it[ct].length;Ct+=1)it[ct][Ct]=255&D.getBuffer()[Ct+O];O+=Bt;var zt=s.getErrorCorrectPolynomial(B),Ht=a(it[ct],zt.getLength()-1),kt=Ht.mod(zt);mt[ct]=new Array(zt.getLength()-1);for(var Ct=0;Ct<mt[ct].length;Ct+=1){var oe=Ct+kt.getLength()-mt[ct].length;mt[ct][Ct]=oe>=0?kt.getAt(oe):0}}for(var Ut=0,Ct=0;Ct<z.length;Ct+=1)Ut+=z[Ct].totalCount;for(var I=new Array(Ut),A=0,Ct=0;Ct<X;Ct+=1)for(var ct=0;ct<z.length;ct+=1)Ct<it[ct].length&&(I[A]=it[ct][Ct],A+=1);for(var Ct=0;Ct<Z;Ct+=1)for(var ct=0;ct<z.length;ct+=1)Ct<mt[ct].length&&(I[A]=mt[ct][Ct],A+=1);return I},pt=function(D,z,O){for(var X=o.getRSBlocks(D,z),Z=l(),it=0;it<O.length;it+=1){var mt=O[it];Z.put(mt.getMode(),4),Z.put(mt.getLength(),s.getLengthInBits(mt.getMode(),D)),mt.write(Z)}for(var ct=0,it=0;it<X.length;it+=1)ct+=X[it].dataCount;if(Z.getLengthInBits()>ct*8)throw"code length overflow. ("+Z.getLengthInBits()+">"+ct*8+")";for(Z.getLengthInBits()+4<=ct*8&&Z.put(0,4);Z.getLengthInBits()%8!=0;)Z.putBit(!1);for(;!(Z.getLengthInBits()>=ct*8||(Z.put(b,8),Z.getLengthInBits()>=ct*8));)Z.put(C,8);return ot(Z,X)};P.addData=function(D,z){z=z||"Byte";var O=null;switch(z){case"Numeric":O=c(D);break;case"Alphanumeric":O=h(D);break;case"Byte":O=u(D);break;case"Kanji":O=d(D);break;default:throw"mode:"+z}E.push(O),g=null},P.isDark=function(D,z){if(D<0||p<=D||z<0||p<=z)throw D+","+z;return _[D][z]},P.getModuleCount=function(){return p},P.make=function(){if(x<1){for(var D=1;D<40;D++){for(var z=o.getRSBlocks(D,M),O=l(),X=0;X<E.length;X++){var Z=E[X];O.put(Z.getMode(),4),O.put(Z.getLength(),s.getLengthInBits(Z.getMode(),D)),Z.write(O)}for(var it=0,X=0;X<z.length;X++)it+=z[X].dataCount;if(O.getLengthInBits()<=it*8)break}x=D}L(!1,q())},P.createTableTag=function(D,z){D=D||2,z=typeof z>"u"?D*4:z;var O="";O+='<table style="',O+=" border-width: 0px; border-style: none;",O+=" border-collapse: collapse;",O+=" padding: 0px; margin: "+z+"px;",O+='">',O+="<tbody>";for(var X=0;X<P.getModuleCount();X+=1){O+="<tr>";for(var Z=0;Z<P.getModuleCount();Z+=1)O+='<td style="',O+=" border-width: 0px; border-style: none;",O+=" border-collapse: collapse;",O+=" padding: 0px; margin: 0px;",O+=" width: "+D+"px;",O+=" height: "+D+"px;",O+=" background-color: ",O+=P.isDark(X,Z)?"#000000":"#ffffff",O+=";",O+='"/>';O+="</tr>"}return O+="</tbody>",O+="</table>",O},P.createSvgTag=function(D,z,O,X){var Z={};typeof arguments[0]=="object"&&(Z=arguments[0],D=Z.cellSize,z=Z.margin,O=Z.alt,X=Z.title),D=D||2,z=typeof z>"u"?D*4:z,O=typeof O=="string"?{text:O}:O||{},O.text=O.text||null,O.id=O.text?O.id||"qrcode-description":null,X=typeof X=="string"?{text:X}:X||{},X.text=X.text||null,X.id=X.text?X.id||"qrcode-title":null;var it=P.getModuleCount()*D+z*2,mt,ct,Bt,B,Ct="",zt;for(zt="l"+D+",0 0,"+D+" -"+D+",0 0,-"+D+"z ",Ct+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',Ct+=Z.scalable?"":' width="'+it+'px" height="'+it+'px"',Ct+=' viewBox="0 0 '+it+" "+it+'" ',Ct+=' preserveAspectRatio="xMinYMin meet"',Ct+=X.text||O.text?' role="img" aria-labelledby="'+Lt([X.id,O.id].join(" ").trim())+'"':"",Ct+=">",Ct+=X.text?'<title id="'+Lt(X.id)+'">'+Lt(X.text)+"</title>":"",Ct+=O.text?'<description id="'+Lt(O.id)+'">'+Lt(O.text)+"</description>":"",Ct+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',Ct+='<path d="',Bt=0;Bt<P.getModuleCount();Bt+=1)for(B=Bt*D+z,mt=0;mt<P.getModuleCount();mt+=1)P.isDark(Bt,mt)&&(ct=mt*D+z,Ct+="M"+ct+","+B+zt);return Ct+='" stroke="transparent" fill="black"/>',Ct+="</svg>",Ct},P.createDataURL=function(D,z){D=D||2,z=typeof z>"u"?D*4:z;var O=P.getModuleCount()*D+z*2,X=z,Z=O-z;return m(O,O,function(it,mt){if(X<=it&&it<Z&&X<=mt&&mt<Z){var ct=Math.floor((it-X)/D),Bt=Math.floor((mt-X)/D);return P.isDark(Bt,ct)?0:1}else return 1})},P.createImgTag=function(D,z,O){D=D||2,z=typeof z>"u"?D*4:z;var X=P.getModuleCount()*D+z*2,Z="";return Z+="<img",Z+=' src="',Z+=P.createDataURL(D,z),Z+='"',Z+=' width="',Z+=X,Z+='"',Z+=' height="',Z+=X,Z+='"',O&&(Z+=' alt="',Z+=Lt(O),Z+='"'),Z+="/>",Z};var Lt=function(D){for(var z="",O=0;O<D.length;O+=1){var X=D.charAt(O);switch(X){case"<":z+="&lt;";break;case">":z+="&gt;";break;case"&":z+="&amp;";break;case'"':z+="&quot;";break;default:z+=X;break}}return z},Q=function(D){var z=1;D=typeof D>"u"?z*2:D;var O=P.getModuleCount()*z+D*2,X=D,Z=O-D,it,mt,ct,Bt,B,Ct={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},zt={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},Ht="";for(it=0;it<O;it+=2){for(ct=Math.floor((it-X)/z),Bt=Math.floor((it+1-X)/z),mt=0;mt<O;mt+=1)B="\u2588",X<=mt&&mt<Z&&X<=it&&it<Z&&P.isDark(ct,Math.floor((mt-X)/z))&&(B=" "),X<=mt&&mt<Z&&X<=it+1&&it+1<Z&&P.isDark(Bt,Math.floor((mt-X)/z))?B+=" ":B+="\u2588",Ht+=D<1&&it+1>=Z?zt[B]:Ct[B];Ht+=`
`}return O%2&&D>0?Ht.substring(0,Ht.length-O-1)+Array(O+1).join("\u2580"):Ht.substring(0,Ht.length-1)};return P.createASCII=function(D,z){if(D=D||1,D<2)return Q(z);D-=1,z=typeof z>"u"?D*2:z;var O=P.getModuleCount()*D+z*2,X=z,Z=O-z,it,mt,ct,Bt,B=Array(D+1).join("\u2588\u2588"),Ct=Array(D+1).join("  "),zt="",Ht="";for(it=0;it<O;it+=1){for(ct=Math.floor((it-X)/D),Ht="",mt=0;mt<O;mt+=1)Bt=1,X<=mt&&mt<Z&&X<=it&&it<Z&&P.isDark(ct,Math.floor((mt-X)/D))&&(Bt=0),Ht+=Bt?B:Ct;for(ct=0;ct<D;ct+=1)zt+=Ht+`
`}return zt.substring(0,zt.length-1)},P.renderTo2dContext=function(D,z){z=z||2;for(var O=P.getModuleCount(),X=0;X<O;X++)for(var Z=0;Z<O;Z++)D.fillStyle=P.isDark(X,Z)?"black":"white",D.fillRect(X*z,Z*z,z,z)},P};i.stringToBytesFuncs={default:function(S){for(var T=[],b=0;b<S.length;b+=1){var C=S.charCodeAt(b);T.push(C&255)}return T}},i.stringToBytes=i.stringToBytesFuncs.default,i.createStringToBytes=function(S,T){var b=(function(){for(var x=w(S),M=function(){var N=x.read();if(N==-1)throw"eof";return N},_=0,p={};;){var g=x.read();if(g==-1)break;var E=M(),P=M(),L=M(),F=String.fromCharCode(g<<8|E),q=P<<8|L;p[F]=q,_+=1}if(_!=T)throw _+" != "+T;return p})(),C=63;return function(x){for(var M=[],_=0;_<x.length;_+=1){var p=x.charCodeAt(_);if(p<128)M.push(p);else{var g=b[x.charAt(_)];typeof g=="number"?(g&255)==g?M.push(g):(M.push(g>>>8),M.push(g&255)):M.push(C)}}return M}};var t={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},e={L:1,M:0,Q:3,H:2},n={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},s=(function(){var S=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],T=1335,b=7973,C=21522,x={},M=function(_){for(var p=0;_!=0;)p+=1,_>>>=1;return p};return x.getBCHTypeInfo=function(_){for(var p=_<<10;M(p)-M(T)>=0;)p^=T<<M(p)-M(T);return(_<<10|p)^C},x.getBCHTypeNumber=function(_){for(var p=_<<12;M(p)-M(b)>=0;)p^=b<<M(p)-M(b);return _<<12|p},x.getPatternPosition=function(_){return S[_-1]},x.getMaskFunction=function(_){switch(_){case n.PATTERN000:return function(p,g){return(p+g)%2==0};case n.PATTERN001:return function(p,g){return p%2==0};case n.PATTERN010:return function(p,g){return g%3==0};case n.PATTERN011:return function(p,g){return(p+g)%3==0};case n.PATTERN100:return function(p,g){return(Math.floor(p/2)+Math.floor(g/3))%2==0};case n.PATTERN101:return function(p,g){return p*g%2+p*g%3==0};case n.PATTERN110:return function(p,g){return(p*g%2+p*g%3)%2==0};case n.PATTERN111:return function(p,g){return(p*g%3+(p+g)%2)%2==0};default:throw"bad maskPattern:"+_}},x.getErrorCorrectPolynomial=function(_){for(var p=a([1],0),g=0;g<_;g+=1)p=p.multiply(a([1,r.gexp(g)],0));return p},x.getLengthInBits=function(_,p){if(1<=p&&p<10)switch(_){case t.MODE_NUMBER:return 10;case t.MODE_ALPHA_NUM:return 9;case t.MODE_8BIT_BYTE:return 8;case t.MODE_KANJI:return 8;default:throw"mode:"+_}else if(p<27)switch(_){case t.MODE_NUMBER:return 12;case t.MODE_ALPHA_NUM:return 11;case t.MODE_8BIT_BYTE:return 16;case t.MODE_KANJI:return 10;default:throw"mode:"+_}else if(p<41)switch(_){case t.MODE_NUMBER:return 14;case t.MODE_ALPHA_NUM:return 13;case t.MODE_8BIT_BYTE:return 16;case t.MODE_KANJI:return 12;default:throw"mode:"+_}else throw"type:"+p},x.getLostPoint=function(_){for(var p=_.getModuleCount(),g=0,E=0;E<p;E+=1)for(var P=0;P<p;P+=1){for(var L=0,F=_.isDark(E,P),q=-1;q<=1;q+=1)if(!(E+q<0||p<=E+q))for(var N=-1;N<=1;N+=1)P+N<0||p<=P+N||q==0&&N==0||F==_.isDark(E+q,P+N)&&(L+=1);L>5&&(g+=3+L-5)}for(var E=0;E<p-1;E+=1)for(var P=0;P<p-1;P+=1){var V=0;_.isDark(E,P)&&(V+=1),_.isDark(E+1,P)&&(V+=1),_.isDark(E,P+1)&&(V+=1),_.isDark(E+1,P+1)&&(V+=1),(V==0||V==4)&&(g+=3)}for(var E=0;E<p;E+=1)for(var P=0;P<p-6;P+=1)_.isDark(E,P)&&!_.isDark(E,P+1)&&_.isDark(E,P+2)&&_.isDark(E,P+3)&&_.isDark(E,P+4)&&!_.isDark(E,P+5)&&_.isDark(E,P+6)&&(g+=40);for(var P=0;P<p;P+=1)for(var E=0;E<p-6;E+=1)_.isDark(E,P)&&!_.isDark(E+1,P)&&_.isDark(E+2,P)&&_.isDark(E+3,P)&&_.isDark(E+4,P)&&!_.isDark(E+5,P)&&_.isDark(E+6,P)&&(g+=40);for(var G=0,P=0;P<p;P+=1)for(var E=0;E<p;E+=1)_.isDark(E,P)&&(G+=1);var et=Math.abs(100*G/p/p-50)/5;return g+=et*10,g},x})(),r=(function(){for(var S=new Array(256),T=new Array(256),b=0;b<8;b+=1)S[b]=1<<b;for(var b=8;b<256;b+=1)S[b]=S[b-4]^S[b-5]^S[b-6]^S[b-8];for(var b=0;b<255;b+=1)T[S[b]]=b;var C={};return C.glog=function(x){if(x<1)throw"glog("+x+")";return T[x]},C.gexp=function(x){for(;x<0;)x+=255;for(;x>=256;)x-=255;return S[x]},C})();function a(S,T){if(typeof S.length>"u")throw S.length+"/"+T;var b=(function(){for(var x=0;x<S.length&&S[x]==0;)x+=1;for(var M=new Array(S.length-x+T),_=0;_<S.length-x;_+=1)M[_]=S[_+x];return M})(),C={};return C.getAt=function(x){return b[x]},C.getLength=function(){return b.length},C.multiply=function(x){for(var M=new Array(C.getLength()+x.getLength()-1),_=0;_<C.getLength();_+=1)for(var p=0;p<x.getLength();p+=1)M[_+p]^=r.gexp(r.glog(C.getAt(_))+r.glog(x.getAt(p)));return a(M,0)},C.mod=function(x){if(C.getLength()-x.getLength()<0)return C;for(var M=r.glog(C.getAt(0))-r.glog(x.getAt(0)),_=new Array(C.getLength()),p=0;p<C.getLength();p+=1)_[p]=C.getAt(p);for(var p=0;p<x.getLength();p+=1)_[p]^=r.gexp(r.glog(x.getAt(p))+M);return a(_,0).mod(x)},C}var o=(function(){var S=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],T=function(x,M){var _={};return _.totalCount=x,_.dataCount=M,_},b={},C=function(x,M){switch(M){case e.L:return S[(x-1)*4+0];case e.M:return S[(x-1)*4+1];case e.Q:return S[(x-1)*4+2];case e.H:return S[(x-1)*4+3];default:return}};return b.getRSBlocks=function(x,M){var _=C(x,M);if(typeof _>"u")throw"bad rs block @ typeNumber:"+x+"/errorCorrectionLevel:"+M;for(var p=_.length/3,g=[],E=0;E<p;E+=1)for(var P=_[E*3+0],L=_[E*3+1],F=_[E*3+2],q=0;q<P;q+=1)g.push(T(L,F));return g},b})(),l=function(){var S=[],T=0,b={};return b.getBuffer=function(){return S},b.getAt=function(C){var x=Math.floor(C/8);return(S[x]>>>7-C%8&1)==1},b.put=function(C,x){for(var M=0;M<x;M+=1)b.putBit((C>>>x-M-1&1)==1)},b.getLengthInBits=function(){return T},b.putBit=function(C){var x=Math.floor(T/8);S.length<=x&&S.push(0),C&&(S[x]|=128>>>T%8),T+=1},b},c=function(S){var T=t.MODE_NUMBER,b=S,C={};C.getMode=function(){return T},C.getLength=function(_){return b.length},C.write=function(_){for(var p=b,g=0;g+2<p.length;)_.put(x(p.substring(g,g+3)),10),g+=3;g<p.length&&(p.length-g==1?_.put(x(p.substring(g,g+1)),4):p.length-g==2&&_.put(x(p.substring(g,g+2)),7))};var x=function(_){for(var p=0,g=0;g<_.length;g+=1)p=p*10+M(_.charAt(g));return p},M=function(_){if("0"<=_&&_<="9")return _.charCodeAt(0)-48;throw"illegal char :"+_};return C},h=function(S){var T=t.MODE_ALPHA_NUM,b=S,C={};C.getMode=function(){return T},C.getLength=function(M){return b.length},C.write=function(M){for(var _=b,p=0;p+1<_.length;)M.put(x(_.charAt(p))*45+x(_.charAt(p+1)),11),p+=2;p<_.length&&M.put(x(_.charAt(p)),6)};var x=function(M){if("0"<=M&&M<="9")return M.charCodeAt(0)-48;if("A"<=M&&M<="Z")return M.charCodeAt(0)-65+10;switch(M){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+M}};return C},u=function(S){var T=t.MODE_8BIT_BYTE,b=S,C=i.stringToBytes(S),x={};return x.getMode=function(){return T},x.getLength=function(M){return C.length},x.write=function(M){for(var _=0;_<C.length;_+=1)M.put(C[_],8)},x},d=function(S){var T=t.MODE_KANJI,b=S,C=i.stringToBytesFuncs.SJIS;if(!C)throw"sjis not supported.";(function(_,p){var g=C(_);if(g.length!=2||(g[0]<<8|g[1])!=p)throw"sjis not supported."})("\u53CB",38726);var x=C(S),M={};return M.getMode=function(){return T},M.getLength=function(_){return~~(x.length/2)},M.write=function(_){for(var p=x,g=0;g+1<p.length;){var E=(255&p[g])<<8|255&p[g+1];if(33088<=E&&E<=40956)E-=33088;else if(57408<=E&&E<=60351)E-=49472;else throw"illegal char at "+(g+1)+"/"+E;E=(E>>>8&255)*192+(E&255),_.put(E,13),g+=2}if(g<p.length)throw"illegal char at "+(g+1)},M},f=function(){var S=[],T={};return T.writeByte=function(b){S.push(b&255)},T.writeShort=function(b){T.writeByte(b),T.writeByte(b>>>8)},T.writeBytes=function(b,C,x){C=C||0,x=x||b.length;for(var M=0;M<x;M+=1)T.writeByte(b[M+C])},T.writeString=function(b){for(var C=0;C<b.length;C+=1)T.writeByte(b.charCodeAt(C))},T.toByteArray=function(){return S},T.toString=function(){var b="";b+="[";for(var C=0;C<S.length;C+=1)C>0&&(b+=","),b+=S[C];return b+="]",b},T},v=function(){var S=0,T=0,b=0,C="",x={},M=function(p){C+=String.fromCharCode(_(p&63))},_=function(p){if(!(p<0)){if(p<26)return 65+p;if(p<52)return 97+(p-26);if(p<62)return 48+(p-52);if(p==62)return 43;if(p==63)return 47}throw"n:"+p};return x.writeByte=function(p){for(S=S<<8|p&255,T+=8,b+=1;T>=6;)M(S>>>T-6),T-=6},x.flush=function(){if(T>0&&(M(S<<6-T),S=0,T=0),b%3!=0)for(var p=3-b%3,g=0;g<p;g+=1)C+="="},x.toString=function(){return C},x},w=function(S){var T=S,b=0,C=0,x=0,M={};M.read=function(){for(;x<8;){if(b>=T.length){if(x==0)return-1;throw"unexpected end of file./"+x}var p=T.charAt(b);if(b+=1,p=="=")return x=0,-1;if(p.match(/^\s$/))continue;C=C<<6|_(p.charCodeAt(0)),x+=6}var g=C>>>x-8&255;return x-=8,g};var _=function(p){if(65<=p&&p<=90)return p-65;if(97<=p&&p<=122)return p-97+26;if(48<=p&&p<=57)return p-48+52;if(p==43)return 62;if(p==47)return 63;throw"c:"+p};return M},y=function(S,T){var b=S,C=T,x=new Array(S*T),M={};M.setPixel=function(E,P,L){x[P*b+E]=L},M.write=function(E){E.writeString("GIF87a"),E.writeShort(b),E.writeShort(C),E.writeByte(128),E.writeByte(0),E.writeByte(0),E.writeByte(0),E.writeByte(0),E.writeByte(0),E.writeByte(255),E.writeByte(255),E.writeByte(255),E.writeString(","),E.writeShort(0),E.writeShort(0),E.writeShort(b),E.writeShort(C),E.writeByte(0);var P=2,L=p(P);E.writeByte(P);for(var F=0;L.length-F>255;)E.writeByte(255),E.writeBytes(L,F,255),F+=255;E.writeByte(L.length-F),E.writeBytes(L,F,L.length-F),E.writeByte(0),E.writeString(";")};var _=function(E){var P=E,L=0,F=0,q={};return q.write=function(N,V){if(N>>>V)throw"length over";for(;L+V>=8;)P.writeByte(255&(N<<L|F)),V-=8-L,N>>>=8-L,F=0,L=0;F=N<<L|F,L=L+V},q.flush=function(){L>0&&P.writeByte(F)},q},p=function(E){for(var P=1<<E,L=(1<<E)+1,F=E+1,q=g(),N=0;N<P;N+=1)q.add(String.fromCharCode(N));q.add(String.fromCharCode(P)),q.add(String.fromCharCode(L));var V=f(),G=_(V);G.write(P,F);var et=0,K=String.fromCharCode(x[et]);for(et+=1;et<x.length;){var ot=String.fromCharCode(x[et]);et+=1,q.contains(K+ot)?K=K+ot:(G.write(q.indexOf(K),F),q.size()<4095&&(q.size()==1<<F&&(F+=1),q.add(K+ot)),K=ot)}return G.write(q.indexOf(K),F),G.write(L,F),G.flush(),V.toByteArray()},g=function(){var E={},P=0,L={};return L.add=function(F){if(L.contains(F))throw"dup key:"+F;E[F]=P,P+=1},L.size=function(){return P},L.indexOf=function(F){return E[F]},L.contains=function(F){return typeof E[F]<"u"},L};return M},m=function(S,T,b){for(var C=y(S,T),x=0;x<T;x+=1)for(var M=0;M<S;M+=1)C.setPixel(M,x,b(M,x));var _=f();C.write(_);for(var p=v(),g=_.toByteArray(),E=0;E<g.length;E+=1)p.writeByte(g[E]);return p.flush(),"data:image/gif;base64,"+p};return i})();(function(){xh.stringToBytesFuncs["UTF-8"]=function(i){function t(e){for(var n=[],s=0;s<e.length;s++){var r=e.charCodeAt(s);r<128?n.push(r):r<2048?n.push(192|r>>6,128|r&63):r<55296||r>=57344?n.push(224|r>>12,128|r>>6&63,128|r&63):(s++,r=65536+((r&1023)<<10|e.charCodeAt(s)&1023),n.push(240|r>>18,128|r>>12&63,128|r>>6&63,128|r&63))}return n}return t(i)}})();(function(i){typeof define=="function"&&define.amd?define([],i):typeof bh=="object"&&(Mh.exports=i())})(function(){return xh})});var un={free:{label:"Kosong",color:"#94A3B8",emoji:"\u{1FA91}"},seated:{label:"Tamu Duduk",color:"#A78BFA",emoji:"\u{1F64B}"},ordered:{label:"Sudah Order",color:"#60A5FA",emoji:"\u{1F4DD}"},paid:{label:"Sudah Bayar",color:"#2DD4BF",emoji:"\u{1F4B3}"},cooking:{label:"Sedang Diproses",color:"#FB923C",emoji:"\u{1F525}"},ready:{label:"Siap Diantar",color:"#FACC15",emoji:"\u{1F514}"},served:{label:"Tersaji",color:"#22C55E",emoji:"\u{1F37D}\uFE0F"},dirty:{label:"Perlu Dibersihkan",color:"#F43F5E",emoji:"\u{1F9F9}"}},Kc=["free","seated","ordered","paid","cooking","ready","served","dirty"],Xc=["ordered","paid","cooking","ready","served"],Ze={cash:"Tunai",qris:"QRIS",card:"Kartu Debit/Kredit",ewallet:"E-Wallet"};var Gd={name:"RESTOQU",tax:10,service:5,rounding:100,payFirst:!0,targetMin:15,demoQris:!0,baseUrl:"",tzOffsetMin:420},Ye=(i="x")=>i+Date.now().toString(36)+Math.random().toString(36).slice(2,7),$a=i=>String(i).padStart(3,"0"),we=(i,t)=>String(i??"").replace(/[\u0000-\u001f]/g," ").trim().slice(0,t),Us=i=>Number.isInteger(i),Wd=(i,t=420)=>new Date(i+t*6e4).toISOString().slice(0,10),qc=i=>String(i).replace("-"," ").split("").join(" ").replace(/\s+/g," ");function $d(i,t){if(!t||!t.value)return 0;let e=Number(t.value);return e>0?t.type==="pct"?Math.min(i,Math.round(i*Math.min(e,100)/100)):Math.min(i,Math.round(e)):0}function De(i,t,e=0){let n=i.reduce((h,u)=>h+u.subtotal,0),s=$d(n,t),r=0,a=0,o=0;i.forEach((h,u)=>{let d=u===i.length-1?s-r:Math.round(s*h.subtotal/(n||1));r+=d;let f=h.subtotal-d,v=Math.round(f*h.rates.service/100),w=Math.round((f+v)*h.rates.tax/100);a+=v,o+=w});let l=n-s+a+o,c=e>0?Math.round(l/e)*e:l;return{subtotal:n,discount:s,service:a,tax:o,rounding:c-l,total:c}}var ks=i=>i.status!=="done"&&i.status!=="cancelled";function Xa(i){return i.status==="ordered"?i.paid?"paid":"ordered":i.status}var mr=(i,t)=>i.status==="ordered"&&(i.paid||!t.payFirst);function nn(i,t){let e=i.orders.filter(o=>o.tableId===t.id&&ks(o)),n="free";e.length?n=e.map(Xa).reduce((o,l)=>Xc.indexOf(l)<Xc.indexOf(o)?l:o):t.dirty?n="dirty":t.hold&&(n="seated");let s=e.filter(o=>!o.paid),r=e.length?Math.min(...e.map(o=>o.ts.created)):t.hold?t.hold.ts:null,a=t.hold&&t.hold.pax||e.map(o=>o.pax||0).find(Boolean)||null;return{status:n,orders:e,since:r,pax:a,hasReady:e.some(o=>o.status==="ready"),unpaid:s,unpaidTotal:s.length?De(s,null,i.settings.rounding).total:0}}var te=(i,t)=>i.tables.find(e=>e.id===t),Jc=(i,t)=>{let e=te(i,t);return e?"Meja "+e.no:"-"},Xd=[["Nasi Goreng Spesial","Makanan Utama",28e3,"\u{1F35B}","Telur, ayam suwir, kerupuk",8],["Mie Goreng Jawa","Makanan Utama",26e3,"\u{1F35C}","Bumbu manis gurih khas Jawa",8],["Ayam Goreng Kremes","Makanan Utama",32e3,"\u{1F357}","Dengan nasi, lalapan, sambal",12],["Rendang Sapi","Makanan Utama",42e3,"\u{1F969}","Masak 4 jam, bumbu Padang",6],["Nasi Putih","Makanan Utama",6e3,"\u{1F35A}","",2],["Ayam Bakar Madu","Sate & Bakar",34e3,"\u{1F356}","Bumbu bacem, dibakar arang",14],["Sate Ayam (10 tusuk)","Sate & Bakar",3e4,"\u{1F362}","Bumbu kacang, lontong",12],["Ikan Nila Bakar","Sate & Bakar",38e3,"\u{1F41F}","Sambal dabu-dabu",15],["Soto Ayam","Sup & Sayur",24e3,"\u{1F372}","Kuah kuning, soun, telur",7],["Sop Buntut","Sup & Sayur",52e3,"\u{1F356}","Kuah bening, wortel, kentang",10],["Gado-gado","Sup & Sayur",22e3,"\u{1F957}","Sayur rebus, bumbu kacang",6],["Cap Cay Kuah","Sup & Sayur",27e3,"\u{1F96C}","Sayur segar, bakso, udang",9],["Kentang Goreng","Camilan",18e3,"\u{1F35F}","Saus sambal & mayones",6],["Pisang Goreng Keju","Camilan",17e3,"\u{1F34C}","Keju, susu kental manis",6],["Tahu Crispy","Camilan",15e3,"\u{1F95F}","Cabai garam",6],["Es Teh Manis","Minuman",7e3,"\u{1F9CB}","",2],["Es Jeruk Peras","Minuman",12e3,"\u{1F964}","Jeruk segar",3],["Kopi Susu Gula Aren","Minuman",2e4,"\u2615","",4],["Jus Alpukat","Minuman",18e3,"\u{1F951}","Dengan susu coklat",4],["Air Mineral","Minuman",5e3,"\u{1F4A7}","",1],["Es Campur","Dessert",2e4,"\u{1F367}","Kolang-kaling, alpukat, sirup",5],["Pudding Coklat","Dessert",16e3,"\u{1F36E}","Saus vanila",3]],qd=["Makanan Utama","Sate & Bakar","Sup & Sayur","Camilan","Minuman","Dessert"],Yd=[["1","Indoor",2,"round",-9,-2.5,0],["2","Indoor",2,"round",-9,1,0],["3","Indoor",4,"square",-5.5,-3,0],["4","Indoor",4,"square",-5.5,1,0],["5","Indoor",4,"square",-5.5,4.8,0],["6","Indoor",4,"square",-1.5,-3,0],["7","Indoor",6,"long",-1.5,1.2,0],["8","Indoor",4,"square",-1.5,4.8,0],["9","Teras",4,"round",8,-3,0],["10","Teras",4,"round",8,.5,0],["11","Teras",6,"long",8,4.2,0],["12","Indoor",2,"round",-9,4.8,0]],Wi=[{name:"Indoor",icon:"\u{1F3E0}"},{name:"Outdoor",icon:"\u{1F333}"},{name:"Teras",icon:"\u2602\uFE0F"},{name:"Halaman Depan",icon:"\u{1F33F}"},{name:"VIP",icon:"\u2B50"}],Gi=(i,t)=>i.findIndex(e=>e.name.toLowerCase()===String(t||"").toLowerCase());function qn(i){let t=(i.zones&&i.zones.length?i.zones:Wi).map(e=>({...e}));for(let e of i.tables||[])e.zone&&Gi(t,e.zone)<0&&t.push({name:e.zone,icon:"\u{1F4CD}"});return t}function Qc(){return{v:1,rev:0,settings:{...Gd},cats:[...qd],zones:Wi.map(i=>({...i})),menu:Xd.map(([i,t,e,n,s,r],a)=>({id:"m"+(a+1),name:i,cat:t,price:e,emoji:n,desc:s,prep:r,avail:!0})),tables:Yd.map(([i,t,e,n,s,r,a])=>({id:"T"+i,no:i,zone:t,seats:e,shape:n,x:s,z:r,rot:a,hold:null,dirty:!1})),orders:[],payments:[],guests:[],calls:[],counters:{day:"",dine:0,take:0,guest:0,call:0}}}function qa(i=Date.now()){let t=Qc(),e=6e4,n=l=>{let c=Ya(t,l);if(!c.ok)throw new Error("demo: "+l.type+" "+c.error);t=c.state},s=(l,c,h,u,d,f="",v=null)=>n({type:"ORDER_CREATE",id:l,orderType:c,tableId:h,items:u,customer:f,pax:v,ts:i-d*e}),r=(l,c,h,u)=>n({type:"ORDER_PAY",id:l,ids:c,method:h,received:1e6,ts:i-u*e}),a=(l,c,h)=>n({type:"ORDER_STATUS",id:l,to:c,ts:i-h*e}),o=(l,c=1,h="")=>({menuId:l,qty:c,note:h});return s("o1","dine","T3",[o("m1",2),o("m16",2),o("m3")],24,"",3),r("p1",["o1"],"qris",23),a("o1","cooking",22),a("o1","ready",10),a("o1","served",7),s("o2","dine","T4",[o("m9",2),o("m6",1,"Tidak pedas"),o("m17",2)],9,"",3),r("p2",["o2"],"cash",8),a("o2","cooking",6),s("o3","dine","T5",[o("m4",1),o("m5",1),o("m18",1)],3,"",2),r("p3",["o3"],"qris",2),s("o4","dine","T6",[o("m11",1),o("m12",1),o("m16",2)],1,"",2),s("o5","dine","T7",[o("m7",3),o("m2",2),o("m19",3),o("m21",1)],16,"",5),r("p5",["o5"],"card",15),a("o5","cooking",14),a("o5","ready",1),s("o6","dine","T8",[o("m1",1),o("m16",1)],50,"",1),r("p6",["o6"],"cash",49),a("o6","cooking",48),a("o6","ready",42),a("o6","served",40),a("o6","done",4),s("o7","take",null,[o("m3",2),o("m5",2)],7,"Bu Sari"),r("p7",["o7"],"qris",6),a("o7","cooking",5),s("o8","take",null,[o("m13",2),o("m17",2)],13,"Dimas"),r("p8",["o8"],"ewallet",12),a("o8","cooking",11),a("o8","ready",2),n({type:"GUEST_ADD",id:"g0",name:"Andi",pax:2,ts:i-20*e}),n({type:"GUEST_ADD",id:"g1",name:"Pak Hendra",pax:4,ts:i-12*e}),n({type:"GUEST_ADD",id:"g2",name:"Keluarga Wulan",pax:6,ts:i-8*e}),n({type:"GUEST_ADD",id:"g3",name:"Rina",pax:2,ts:i-4*e}),n({type:"GUEST_SEAT",id:"g0",tableId:"T1",ts:i-2*e}),n({type:"GUEST_CALL",id:"g1",ts:i-1*e}),t}function Yc(i,t,e,n,s,r){i.counters.call++,i.calls.push({id:"c"+i.counters.call,kind:t,text:e,spoken:n,ref:s,ts:r}),i.calls.length>30&&(i.calls=i.calls.slice(-30))}function Zc(i,t){let e=Wd(t,i.settings.tzOffsetMin);i.counters.day!==e&&(i.counters.day=e,i.counters.dine=0,i.counters.take=0,i.counters.guest=0)}var Pt=i=>({error:i}),Ns=(i,t)=>i.orders.find(e=>e.id===t),_i=(i,t)=>i.guests.find(e=>e.id===t),jc=(i,t)=>i.orders.some(e=>e.tableId===t.id&&ks(e))||t.hold||t.dirty,Zd={ordered:"cooking",cooking:"ready",ready:"served",served:"done"},jd={cooking:"ordered",ready:"cooking",served:"ready"},Kd={ORDER_CREATE(i,t){if(!t.id||typeof t.id!="string")return Pt("ID pesanan tidak valid");if(Ns(i,t.id))return{noop:!0};let e=t.orderType;if(e!=="dine"&&e!=="take")return Pt("Jenis pesanan tidak valid");let n=null;if(e==="dine"){if(n=te(i,t.tableId),!n)return Pt("Meja tidak ditemukan");if(n.dirty)return Pt("Meja "+n.no+" belum dibersihkan, pilih meja lain")}if(!Array.isArray(t.items)||!t.items.length||t.items.length>60)return Pt("Keranjang kosong");let s=[];for(let l of t.items){let c=i.menu.find(u=>u.id===l.menuId);if(!c)return Pt("Menu tidak ditemukan");if(!c.avail)return Pt(c.name+" sedang habis");let h=Number(l.qty);if(!Us(h)||h<1||h>99)return Pt("Jumlah tidak valid");s.push({menuId:c.id,name:c.name,emoji:c.emoji,price:c.price,qty:h,note:we(l.note,120)})}Zc(i,t.ts);let r=++i.counters[e==="dine"?"dine":"take"],a=s.reduce((l,c)=>l+c.price*c.qty,0),o=n?n.hold&&n.hold.pax||(Us(t.pax)&&t.pax>0&&t.pax<=30?t.pax:null):null;return i.orders.push({id:t.id,no:(e==="dine"?"D-":"T-")+$a(r),type:e,tableId:n?n.id:null,customer:we(t.customer,40),note:we(t.note,200),pax:o,items:s,subtotal:a,rates:{tax:i.settings.tax,service:i.settings.service},status:"ordered",paid:!1,payId:null,ts:{created:t.ts}}),n&&(n.hold=null),{}},ORDER_PAY(i,t){if(t.id&&i.payments.some(o=>o.id===t.id))return{noop:!0};if(t.ref&&i.payments.some(o=>o.ref===t.ref))return{noop:!0};if(!Array.isArray(t.ids)||!t.ids.length)return Pt("Pilih pesanan yang dibayar");if(!Ze[t.method])return Pt("Metode pembayaran tidak valid");let e=t.ids.map(o=>Ns(i,o));if(e.some(o=>!o))return Pt("Pesanan tidak ditemukan");if(e.some(o=>o.paid))return Pt("Pesanan sudah dibayar");if(e.some(o=>o.status==="cancelled"))return Pt("Pesanan sudah dibatalkan");if(e.length>1&&e.some(o=>o.tableId!==e[0].tableId||o.type!=="dine"))return Pt("Pembayaran gabungan hanya untuk pesanan di meja yang sama");let n=De(e,t.discount,i.settings.rounding),s=n.total,r=0;if(t.method==="cash"){if(s=Number(t.received),!(s>=n.total))return Pt("Uang diterima kurang dari total tagihan");r=s-n.total}if(t.expectedTotal!=null&&Number(t.expectedTotal)!==n.total)return Pt("Jumlah pembayaran tidak sesuai tagihan");let a=t.id||Ye("p");return i.payments.push({id:a,ids:t.ids.slice(),method:t.method,ref:we(t.ref,60),...n,received:s,change:r,discountSpec:t.discount&&t.discount.value?{type:t.discount.type==="pct"?"pct":"amt",value:Number(t.discount.value)}:null,by:we(t.by,30),ts:t.ts}),e.forEach(o=>{o.paid=!0,o.payId=a,o.ts.paid=t.ts}),{result:{paymentId:a}}},ORDER_STATUS(i,t){let e=Ns(i,t.id);if(!e)return Pt("Pesanan tidak ditemukan");if(Zd[e.status]!==t.to)return Pt("Perubahan status tidak valid");if(t.to==="cooking"&&!(e.paid||!i.settings.payFirst))return Pt("Pesanan belum dibayar");if(t.to==="done"&&!e.paid)return Pt("Pesanan belum dibayar \u2014 arahkan tamu ke kasir");if(e.type==="take"&&t.to==="served"&&!e.paid)return Pt("Bayar dulu sebelum pesanan diserahkan");if(e.status=t.to,e.ts[t.to]=t.ts,e.type==="take")t.to==="ready"&&Yc(i,"order",`Pesanan nomor ${e.no}${e.customer?" atas nama "+e.customer:""} sudah siap, silakan diambil`,`Pesanan nomor ${qc(e.no)}${e.customer?" atas nama "+e.customer:""} sudah siap, silakan diambil`,e.id,t.ts),t.to==="served"&&(e.status="done",e.ts.done=t.ts);else if(t.to==="done"&&!i.orders.some(s=>s.id!==e.id&&s.tableId===e.tableId&&ks(s))){let s=te(i,e.tableId);s&&(s.dirty=!0)}return{}},ORDER_REWIND(i,t){let e=Ns(i,t.id);if(!e)return Pt("Pesanan tidak ditemukan");let n=jd[e.status];return n?(delete e.ts[e.status],e.status=n,{}):Pt("Status tidak bisa dikembalikan")},ORDER_CANCEL(i,t){let e=Ns(i,t.id);return e?["ordered","cooking","ready"].includes(e.status)?(e.status="cancelled",e.cancel={reason:we(t.reason,100)||"Dibatalkan",ts:t.ts,refundDue:e.paid},{}):Pt("Pesanan tidak bisa dibatalkan pada tahap ini"):Pt("Pesanan tidak ditemukan")},GUEST_ADD(i,t){if(!t.id||_i(i,t.id))return _i(i,t.id)?{noop:!0}:Pt("ID tidak valid");let e=Number(t.pax);if(!Us(e)||e<1||e>30)return Pt("Jumlah tamu 1\u201330 orang");Zc(i,t.ts);let n=++i.counters.guest;return i.guests.push({id:t.id,no:"W-"+$a(n),name:we(t.name,40)||"Tamu",pax:e,phone:we(t.phone,20),status:"waiting",calls:0,tableId:null,ts:{created:t.ts}}),{result:{no:"W-"+$a(n)}}},GUEST_CALL(i,t){let e=_i(i,t.id);if(!e)return Pt("Tamu tidak ditemukan");if(!["waiting","called","skipped"].includes(e.status))return Pt("Tamu sudah tidak dalam antrian");e.status="called",e.calls++,e.ts.called=t.ts;let n=t.tableId?te(i,t.tableId):null,s=n?"meja "+n.no:"petugas penerima tamu";return Yc(i,"guest",`Nomor antrian ${e.no}, atas nama ${e.name}, ${e.pax} orang, silakan menuju ${s}`,`Nomor antrian ${qc(e.no)}, atas nama ${e.name}, ${e.pax} orang, silakan menuju ${s}`,e.id,t.ts),{}},GUEST_SEAT(i,t){let e=_i(i,t.id);if(!e)return Pt("Tamu tidak ditemukan");if(!["waiting","called","skipped"].includes(e.status))return Pt("Tamu sudah tidak dalam antrian");let n=te(i,t.tableId);return n?jc(i,n)?Pt("Meja "+n.no+" sedang tidak kosong"):(n.hold={guestId:e.id,name:e.name,pax:e.pax,ts:t.ts},e.status="seated",e.tableId=n.id,e.ts.seated=t.ts,{}):Pt("Meja tidak ditemukan")},GUEST_SKIP(i,t){let e=_i(i,t.id);return!e||!["waiting","called"].includes(e.status)?Pt("Tamu tidak bisa dilewati"):(e.status="skipped",{})},GUEST_CANCEL(i,t){let e=_i(i,t.id);return!e||!["waiting","called","skipped"].includes(e.status)?Pt("Antrian tidak bisa dibatalkan"):(e.status="cancelled",e.ts.cancelled=t.ts,{})},TABLE_RELEASE(i,t){let e=te(i,t.tableId);if(!e)return Pt("Meja tidak ditemukan");if(e.hold){let n=_i(i,e.hold.guestId);n&&n.status==="seated"&&(n.status="cancelled",n.ts.cancelled=t.ts)}return e.hold=null,{}},TABLE_CLEAN(i,t){let e=te(i,t.tableId);return e?(e.dirty=!1,{}):Pt("Meja tidak ditemukan")},TABLE_UPSERT(i,t){let e=t.table||{},n=we(e.no,6);if(!n)return Pt("Nomor meja wajib diisi");if(!["round","square","long"].includes(e.shape))return Pt("Bentuk meja tidak valid");let s=Number(e.seats);if(!Us(s)||s<1||s>20)return Pt("Jumlah kursi 1\u201320");let r=(h,u,d)=>Math.max(u,Math.min(d,Number.isFinite(Number(h))?Number(h):0));i.zones=i.zones||Wi.map(h=>({...h}));let a=we(e.zone,20)||(i.zones[0]?i.zones[0].name:"Indoor"),o=Gi(i.zones,a);if(o<0){if(i.zones.length>=30)return Pt("Maksimal 30 zona");i.zones.push({name:a,icon:"\u{1F4CD}"})}else a=i.zones[o].name;let l={no:n,zone:a,seats:s,shape:e.shape,x:r(e.x,-11,11),z:r(e.z,-7,7),rot:r(e.rot,-360,360)};if(i.tables.some(h=>h.no===n&&h.id!==e.id))return Pt("Nomor meja "+n+" sudah dipakai");let c=e.id&&te(i,e.id);return c?Object.assign(c,l):i.tables.push({id:e.id||Ye("T"),...l,hold:null,dirty:!1}),{}},ZONE_UPSERT(i,t){i.zones=i.zones||Wi.map(l=>({...l}));let e=we(t.name,20),n=we(t.icon,4)||"\u{1F4CD}",s=we(t.old,20);if(!e)return Pt("Nama zona wajib diisi");let r=Gi(i.zones,e);if(!s)return r>=0?Pt('Zona "'+e+'" sudah ada'):i.zones.length>=30?Pt("Maksimal 30 zona"):(i.zones.push({name:e,icon:n}),{});let a=Gi(i.zones,s);if(a<0)return Pt("Zona tidak ditemukan");if(r>=0&&r!==a)return Pt('Zona "'+e+'" sudah ada');let o=i.zones[a].name;i.zones[a]={name:e,icon:n};for(let l of i.tables)l.zone===o&&(l.zone=e);return{}},ZONE_DELETE(i,t){i.zones=i.zones||Wi.map(r=>({...r}));let e=Gi(i.zones,t.name);if(e<0)return Pt("Zona tidak ditemukan");let n=i.zones[e].name,s=i.tables.filter(r=>r.zone===n).length;return s>0?Pt(`Zona ${n} masih dipakai ${s} meja. Pindahkan mejanya dulu.`):i.zones.length<=1?Pt("Minimal harus ada satu zona"):(i.zones.splice(e,1),{})},ZONE_MOVE(i,t){i.zones=i.zones||Wi.map(s=>({...s}));let e=Gi(i.zones,t.name);if(e<0)return Pt("Zona tidak ditemukan");let n=e+(Number(t.dir)<0?-1:1);return!Number(t.dir)||n<0||n>=i.zones.length?{noop:!0}:([i.zones[e],i.zones[n]]=[i.zones[n],i.zones[e]],{})},TABLE_DELETE(i,t){let e=te(i,t.id);return e?jc(i,e)?Pt("Meja masih dipakai"):(i.tables=i.tables.filter(n=>n.id!==t.id),{}):Pt("Meja tidak ditemukan")},MENU_UPSERT(i,t){let e=t.item||{},n=we(e.name,60),s=Number(e.price);if(!n)return Pt("Nama menu wajib diisi");if(!Us(s)||s<0||s>1e7)return Pt("Harga tidak valid");let r=we(e.cat,30)||"Lainnya",a={name:n,cat:r,price:s,emoji:we(e.emoji,4)||"\u{1F37D}\uFE0F",desc:we(e.desc,100),prep:Math.max(1,Math.min(120,Number(e.prep)||5)),avail:e.avail!==!1},o=e.id&&i.menu.find(l=>l.id===e.id);return o?Object.assign(o,a):i.menu.push({id:e.id||Ye("m"),...a}),i.cats.includes(r)||i.cats.push(r),{}},MENU_AVAIL(i,t){let e=i.menu.find(n=>n.id===t.id);return e?(e.avail=!!t.avail,{}):Pt("Menu tidak ditemukan")},MENU_DELETE(i,t){return i.menu=i.menu.filter(e=>e.id!==t.id),{}},SETTINGS_SET(i,t){let e=t.patch||{},n={},s=(r,a,o)=>{if(r in e){let l=Number(e[r]);if(!(l>=a&&l<=o))throw new Error("Nilai "+r+" di luar batas");n[r]=l}};if("name"in e&&(n.name=we(e.name,40)||"RESTOQU"),s("tax",0,30),s("service",0,30),s("targetMin",1,120),"rounding"in e){if(![0,100,500,1e3].includes(Number(e.rounding)))return Pt("Pembulatan tidak valid");n.rounding=Number(e.rounding)}return"payFirst"in e&&(n.payFirst=!!e.payFirst),"demoQris"in e&&(n.demoQris=!!e.demoQris),"baseUrl"in e&&(n.baseUrl=we(e.baseUrl,200).replace(/\/+$/,"")),Object.assign(i.settings,n),{}},RESET(i,t){let e=t.mode==="demo"?qa(t.ts):Qc(),n=t.keepSettings?i.settings:null;for(let s of Object.keys(i))delete i[s];return Object.assign(i,e),n&&(i.settings={...e.settings,...n}),{}}};function Ya(i,t){let e=Kd[t&&t.type];if(!e)return{ok:!1,error:"Aksi tidak dikenal"};let n=structuredClone(i);try{let s=e(n,t)||{};return s.error?{ok:!1,error:s.error}:s.noop?{ok:!0,state:i,noop:!0}:(n.rev=(i.rev||0)+1,{ok:!0,state:n,result:s.result})}catch(s){return{ok:!1,error:s.message||"Terjadi kesalahan"}}}var ja="rq_state_v1",Nt={state:null,mode:"local",online:!0,user:null},Ka=new Set,Ja=new Set,vr=null,eh=i=>(Ka.add(i),()=>Ka.delete(i)),nh=i=>(Ja.add(i),()=>Ja.delete(i));function Os(i,{fromRemote:t=!0}={}){if(Nt.state&&i.rev<Nt.state.rev)return;let e=Nt.state;return Nt.state=i,Ka.forEach(n=>{try{n(i,e)}catch(s){console.error(s)}}),t}function _r(i){Nt.online!==i&&(Nt.online=i,Ja.forEach(t=>t(i)))}var ue=window.RQ||null,de=()=>ue&&ue.user||null,Ce=()=>({login:ue&&ue.loginUrl,logout:ue&&ue.logoutUrl,base:ue&&ue.base,antar:ue&&ue.antarUrl||"",pelanggan:ue&&ue.pelangganUrl||"pelanggan/index.php",printer:ue&&ue.printerUrl||""}),$i=()=>({...ue&&ue.printer||{},name:Nt.state&&Nt.state.settings&&Nt.state.settings.name||ue&&ue.printer&&ue.printer.name||"RESTOQU"}),ih=Date.now.bind(Date),sh=0;Date.now=()=>ih()+sh;var Qa=i=>{Number.isFinite(i)&&(sh=i-ih())},rh=()=>{let i=[];try{let t=JSON.parse(sessionStorage.getItem("rq_my_orders"))||[];Array.isArray(t)&&i.push(...t);let e=sessionStorage.getItem("rq_my_guest");e&&i.push(e)}catch{}return i.filter(t=>typeof t=="string").slice(-20)},Jd=(i,t)=>{if(de())return;let e=i&&i.id;if(e)try{let n=JSON.parse(sessionStorage.getItem("rq_my_orders"))||[];i.type==="ORDER_CREATE"&&t.ok&&!n.includes(e)&&(n.push(e),sessionStorage.setItem("rq_my_orders",JSON.stringify(n.slice(-12))))}catch{}};async function ah(){if(ue&&location.protocol.startsWith("http"))try{let t=await(await fetch(ue.api+"state.php?mine="+encodeURIComponent(rh().join(",")),{cache:"no-store",credentials:"same-origin"})).json().catch(()=>null);if(t&&t.ok&&t.state){Qa(t.now),Nt.state=t.state,Nt.mode="server",Nt.user=ue.user,tf();return}if(t&&t.error)throw new Error(t.error)}catch(i){if(i&&i.message&&!/fetch|network|Failed/i.test(i.message))throw i}ef()}var Za=null,gr=0,th=()=>{if(document.hidden)return 15e3;let i=de()?2e3:3e3;return Math.min(3e4,i*(1+gr))};async function Qd(){try{let i=ue.api+"state.php?rev="+(Nt.state?Nt.state.rev:0)+"&mine="+encodeURIComponent(rh().join(",")),e=await(await fetch(i,{cache:"no-store",credentials:"same-origin"})).json();if(!e.ok)throw new Error(e.error||"gagal");if(Qa(e.now),gr=0,_r(!0),e.changed&&e.state){if(de()&&e.staff===!1){location.reload();return}Os(e.state)}}catch{gr=Math.min(gr+1,6),_r(!1)}}function tf(){let i=async()=>{await Qd(),Za=setTimeout(i,th())};Za=setTimeout(i,th()),document.addEventListener("visibilitychange",()=>{document.hidden||(clearTimeout(Za),i())})}function ef(){Nt.mode="local";let i=null;try{i=JSON.parse(localStorage.getItem(ja))}catch{}(!i||!i.orders)&&(i=qa(),oh(i)),Nt.state=i;try{vr=new BroadcastChannel("rq_sync"),vr.onmessage=t=>Os(t.data)}catch{}window.addEventListener("storage",t=>{if(t.key===ja&&t.newValue)try{Os(JSON.parse(t.newValue))}catch{}})}function oh(i){try{localStorage.setItem(ja,JSON.stringify(i))}catch{}}async function Wt(i){if(Nt.mode==="server")try{let e={"content-type":"application/json"};ue.csrf&&(e["x-csrf-token"]=ue.csrf);let n=await fetch(ue.api+"dispatch.php",{method:"POST",headers:e,credentials:"same-origin",body:JSON.stringify({action:i})}),s=await n.json().catch(()=>({ok:!1,error:"Respons server tidak valid"}));return Qa(s.now),s.ok&&s.state&&(_r(!0),Os(s.state),Jd(i,s)),n.status===401&&de()?location.href=ue.loginUrl+"?next="+encodeURIComponent(location.pathname+location.hash):n.status===419&&(s.error="Sesi kedaluwarsa. Halaman dimuat ulang\u2026",setTimeout(()=>location.reload(),1200)),s}catch{return _r(!1),{ok:!1,error:"Tidak bisa terhubung ke server"}}let t=Ya(Nt.state,{...i,ts:Date.now()});return t.ok?(t.noop||(Os(t.state),oh(t.state),vr&&vr.postMessage(t.state)),{ok:!0,result:t.result,state:t.state}):{ok:!1,error:t.error}}var Xi=()=>Nt.mode==="server"?!!de():!0,Fs=i=>Nt.mode!=="server"?!0:!!de()&&(de().routes||[]).includes(i);var qi=class{constructor(t){this.s=t}toString(){return this.s}},nf={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},yr=i=>String(i??"").replace(/[&<>"']/g,t=>nf[t]),to=i=>new qi(String(i)),Yi=i=>i instanceof qi?i.s:Array.isArray(i)?i.map(Yi).join(""):i===!1||i==null||i===!0?"":yr(i),U=(i,...t)=>{let e=i[0];return t.forEach((n,s)=>{e+=Yi(n)+i[s+1]}),new qi(e)},Rt=(i,t)=>{i.innerHTML=Yi(t)},dt=(i,t=document)=>t.querySelector(i),lh=(i,t=document)=>[...t.querySelectorAll(i)];function be(i,t,e,n){let s=r=>{let a=r.target.closest(e);a&&i.contains(a)&&n(r,a)};return i.addEventListener(t,s),()=>i.removeEventListener(t,s)}var ch=new Intl.NumberFormat("id-ID"),Yn=i=>ch.format(Math.round(i||0)),Kt=i=>"Rp "+ch.format(Math.round(i||0)),sn=i=>i?new Date(i).toLocaleTimeString("id-ID",{hour:"2-digit",minute:"2-digit",hour12:!1}).replace(".",":"):"--:--",eo=i=>new Date(i).toLocaleString("id-ID",{day:"2-digit",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit",hour12:!1}).replace(/\./g,":"),hh=i=>{let t=Math.max(0,Math.floor(i/1e3)),e=Math.floor(t/3600),n=Math.floor(t%3600/60),s=t%60;return(e?e+":"+String(n).padStart(2,"0"):n)+":"+String(s).padStart(2,"0")},uh=i=>Math.max(0,Math.round(i/6e4)),Ve=(i,t)=>to(`<span class="since" data-since="${Number(i)||0}"${t?` data-target="${Number(t)}"`:""}>${hh(Date.now()-i)}</span>`);function dh(){let i=Date.now();document.querySelectorAll("[data-since]").forEach(t=>{let e=Number(t.dataset.since);if(!e)return;let n=i-e;t.textContent=hh(n);let s=Number(t.dataset.target);if(s){let r=n/(s*6e4);t.classList.toggle("ok",r<.75),t.classList.toggle("warn",r>=.75&&r<1),t.classList.toggle("late",r>=1)}}),document.querySelectorAll("[data-clock]").forEach(t=>{t.textContent=sn(i)})}setInterval(dh,1e3);var fh=dh;function Et(i,t="info"){let e=document.getElementById("toasts");e||(e=document.createElement("div"),e.id="toasts",document.body.appendChild(e));let n=document.createElement("div");n.className="toast "+t,n.textContent=i,e.appendChild(n),setTimeout(()=>{n.classList.add("out"),setTimeout(()=>n.remove(),300)},t==="err"?4500:2500)}function Le({title:i="",body:t="",actions:e=[],wide:n=!1,sheet:s=!1,onMount:r=null,dismissable:a=!0}){return new Promise(o=>{let l=document.createElement("div");l.className="modal-wrap"+(s?" sheet":""),l.innerHTML=`<div class="modal${n?" wide":""}" role="dialog" aria-modal="true">
      ${i?`<div class="modal-h"><h3>${Yi(i instanceof qi?i:yr(i))}</h3>${a?'<button class="x" data-close aria-label="Tutup">\u2715</button>':""}</div>`:""}
      <div class="modal-b">${Yi(t)}</div>
      ${e.length?`<div class="modal-f">${e.map((u,d)=>`<button class="btn ${yr(u.kind||"ghost")}" data-i="${d}">${yr(u.label)}</button>`).join("")}</div>`:""}
    </div>`,document.body.appendChild(l),document.body.classList.add("modal-open");let c=(u=null)=>{l.remove(),document.querySelector(".modal-wrap")||document.body.classList.remove("modal-open"),o(u)};l.addEventListener("click",u=>{if(a&&(u.target===l||u.target.closest("[data-close]")))return c(null);let d=u.target.closest("[data-i]");if(d){let f=e[Number(d.dataset.i)];if(!f)return;if(f.onClick){if(f.onClick(l,c)===!1)return}else c(f.value??!0)}}),r&&r(l,c);let h=l.querySelector("[autofocus],input,select,textarea");h&&setTimeout(()=>h.focus(),30)})}var Zn=(i,{okLabel:t="Ya, lanjutkan",kind:e="primary",title:n="Konfirmasi"}={})=>Le({title:n,body:U`<p class="msg">${i}</p>`,actions:[{label:"Batal",kind:"ghost",value:!1},{label:t,kind:e,value:!0}]}).then(s=>s===!0),xr=(i,t,{placeholder:e="",okLabel:n="Simpan"}={})=>Le({title:i,body:U`<label class="field"><span>${t}</span><input class="input" id="ask-in" placeholder="${e}" maxlength="100" autofocus></label>`,actions:[{label:"Batal",kind:"ghost",value:null},{label:n,kind:"primary",onClick:(s,r)=>r(s.querySelector("#ask-in").value.trim()||" ")}]}).then(s=>s==null?null:s.trim());function ph(i){let t=document.getElementById("print-root");t||(t=document.createElement("div"),t.id="print-root",document.body.appendChild(t)),t.innerHTML=Yi(i),setTimeout(()=>window.print(),50)}var Sn=null;function no(){try{Sn||(Sn=new(window.AudioContext||window.webkitAudioContext)),Sn.state==="suspended"&&Sn.resume()}catch{}}document.addEventListener("pointerdown",no,{once:!1,passive:!0});function En(i="new"){if(!Sn||Sn.state!=="running")return;(i==="ready"?[880,1175]:i==="alert"?[440,330,440]:[660,880]).forEach((e,n)=>{let s=Sn.createOscillator(),r=Sn.createGain();s.type="sine",s.frequency.value=e;let a=Sn.currentTime+n*.16;r.gain.setValueAtTime(1e-4,a),r.gain.exponentialRampToValueAtTime(.25,a+.02),r.gain.exponentialRampToValueAtTime(1e-4,a+.15),s.connect(r).connect(Sn.destination),s.start(a),s.stop(a+.16)})}function io(i){if(!("speechSynthesis"in window))return!1;try{let t=new SpeechSynthesisUtterance(i);t.lang="id-ID",t.rate=.92;let e=speechSynthesis.getVoices().find(n=>n.lang&&n.lang.toLowerCase().startsWith("id"));return e&&(t.voice=e),speechSynthesis.speak(t),!0}catch{return!1}}var mh=i=>U`<span class="badge" style="--c:${i.color}"><i></i>${i.label}</span>`;var Kn=i=>i.orders.filter(t=>mr(t,i.settings)).sort((t,e)=>jn(t,i)-jn(e,i)),gh=i=>i.orders.filter(t=>t.status==="cooking").sort((t,e)=>(t.ts.cooking||0)-(e.ts.cooking||0)),Jn=i=>i.orders.filter(t=>t.status==="ready").sort((t,e)=>(t.ts.ready||0)-(e.ts.ready||0)),vh=i=>i.orders.filter(t=>t.status==="ordered"&&!t.paid&&i.settings.payFirst).length,jn=(i,t)=>t.settings.payFirst&&i.ts.paid||i.ts.created,sf=i=>i.orders.filter(t=>ks(t)&&!t.paid).sort((t,e)=>t.ts.created-e.ts.created),Zi=i=>i.guests.filter(t=>["waiting","called","skipped"].includes(t.status)).sort((t,e)=>t.ts.created-e.ts.created),br=i=>i.tables.filter(t=>t.dirty);function Qn(i){let t=new Map;for(let e of sf(i)){let n=e.type==="dine"?"t:"+e.tableId:"o:"+e.id;t.has(n)||t.set(n,{key:n,type:e.type,tableId:e.tableId,orders:[],since:e.ts.created}),t.get(n).orders.push(e)}return[...t.values()].map(e=>({...e,label:e.type==="dine"?Jc(i,e.tableId):"Bawa Pulang "+e.orders[0].no,sub:e.type==="dine"?e.orders.map(n=>n.no).join(", "):e.orders[0].customer||"",total:De(e.orders,null,i.settings.rounding).total})).sort((e,n)=>e.since-n.since)}function Mr(i,t){return i.tables.filter(e=>nn(i,e).status==="free"&&e.seats>=t).sort((e,n)=>e.seats-n.seats||e.no.localeCompare(n.no,void 0,{numeric:!0}))[0]||null}var so=i=>i.tables.filter(t=>nn(i,t).status==="free");function _h(i){let t={free:0,seated:0,ordered:0,paid:0,cooking:0,ready:0,served:0,dirty:0};return i.tables.forEach(e=>{t[nn(i,e).status]++}),t}var ro=(i,t)=>t.type==="dine"?te(i,t.tableId)?"Meja "+te(i,t.tableId).no:"Meja ?":"Bawa Pulang",yh=i=>i.items.reduce((t,e)=>t+e.qty,0),yi=i=>new Date(Date.now()+i.settings.tzOffsetMin*6e4).toISOString().slice(0,10),ti=(i,t)=>new Date(t+i.settings.tzOffsetMin*6e4).toISOString().slice(0,10);var rf=[["@pelanggan","\u{1F6F5}","Pesan Antar","Pesan dari rumah, diantar kurir RESTOQU"],["#/order","\u{1F37D}\uFE0F","Pesan Sendiri","Self order untuk tamu: pilih meja, pesan, bayar"],["#/ambil-antrian","\u{1F3AB}","Ambil Nomor Antrian","Kios antrian tamu yang menunggu meja"],["#/tv","\u{1F4FA}","Layar Antrian (TV)","Tampilan panggilan nomor di TV ruang tunggu"]],af=[["#/monitor","\u{1F9CA}","Monitor Meja 3D","Pantau status seluruh meja secara visual"],["#/antrian","\u{1F465}","Antrian Tamu","Panggil dan dudukkan tamu yang menunggu"],["#/kasir","\u{1F4B3}","Kasir & Payment","Tagihan, tunai, QRIS, kartu, struk"],["#/dapur","\u{1F373}","Dapur (KDS)","Tiket masuk, diproses, siap saji"],["#/pelayan","\u{1F6CE}\uFE0F","Pelayan","Antar pesanan, bersihkan meja"],["#/admin","\u2699\uFE0F","Admin","Menu, meja, laporan, pengaturan, QR meja"],["@antar","\u{1F6F5}","Pesan Antar","Konfirmasi, masak, dan tugaskan kurir"]],ao={title:"Beranda",theme:"light",layout:"bare",mount(i){let t=Nt.state,e=([n,s,r,a],o)=>U`<a class="hcard" href="${n}"><span class="ic">${s}</span><b>${r}${o?U` <small class="lock">🔒</small>`:""}</b><span>${a}</span></a>`;return Rt(i,U`<div class="home">
      <div class="home-hero"><span class="logo xl">R</span><h1>${t.settings.name}</h1><p>Pesan Antar · Antrian · Self Order · Payment · Monitoring Meja 3D</p></div>
      <h2>Untuk Tamu</h2>
      <div class="hgrid">${rf.map(n=>e(n[0]==="@pelanggan"?[Ce().pelanggan,...n.slice(1)]:n,!1))}</div>
      <h2>Untuk Staf ${de()?U`<small class="lock">${de().name} · ${de().roleLabel}</small>`:U`<small class="lock">butuh login</small>`}</h2>
      <div class="hgrid">${af.filter(([n])=>n==="@antar"?!de()||!!Ce().antar:!de()||Fs(n.slice(2))).map(n=>n[0]==="@antar"?[Ce().antar||(Ce().base||"")+"pages/antar.php",...n.slice(1)]:n).map(n=>e(de()||Nt.mode!=="server"?n:[Ce().login+"?next="+encodeURIComponent(location.pathname+n[0]),...n.slice(1)],!Xi()))}</div>
      <p class="home-foot">${Nt.mode==="server"?U`Tersambung ke server — semua perangkat melihat data yang sama. ${de()?U`<a href="${Ce().logout}">Keluar</a>`:U`<a href="${Ce().login}">Masuk staf</a>`}`:"Mode demo lokal: data tersimpan di browser ini saja. Buka lewat index.php di server agar sinkron."}</p>
    </div>`),{}}};var Eh=Vd(Sh(),1);function xi(i){let t=(0,Eh.default)(0,"M");return t.addData(String(i)),t.make(),to(t.createSvgTag({cellSize:4,margin:0,scalable:!0}))}var Th="rq_my_orders",of=()=>{try{return JSON.parse(sessionStorage.getItem(Th))||[]}catch{return[]}},lf=i=>{try{sessionStorage.setItem(Th,JSON.stringify(i.slice(-12)))}catch{}},wh=[["Pesanan masuk","\u{1F4DD}"],["Dibayar","\u{1F4B3}"],["Diproses","\u{1F525}"],["Siap","\u{1F514}"],["Tersaji","\u{1F37D}\uFE0F"]];function cf(i){let t=i.status;return[!0,!!i.paid,["cooking","ready","served","done"].includes(t),["ready","served","done"].includes(t),["served","done"].includes(t)]}function oo(i){let t=cf(i),e=t.findIndex(s=>!s),n=wh.map(([s],r)=>r===4&&i.type==="take"?"Diserahkan":s);return U`<ol class="stepper">${wh.map(([,s],r)=>U`<li class="${t[r]?"done":""} ${r===e?"cur":""}"><span>${t[r]?"\u2713":s}</span><em>${n[r]}</em></li>`)}</ol>`}var Ah={title:"Pesan Sendiri",theme:"light",layout:"bare",mount(i,{query:t}){let e=!!t.staff&&Xi(),n=()=>Nt.state,s="welcome",r=null,a=null,o=null,l="Semua",c="",h=new Map,u="",d="",f="qris",v=of();if(t.meja){let N=n().tables.find(V=>V.id===t.meja||V.no===t.meja);N&&(a=N.id,r="dine",s="menu")}t.track&&(s="track");let w=()=>[...h.values()].reduce((N,V)=>N+V.qty,0),y=()=>[...h].reduce((N,[V,G])=>{let et=n().menu.find(K=>K.id===V);return N+(et?et.price*G.qty:0)},0),m=N=>De([{subtotal:N,rates:{tax:n().settings.tax,service:n().settings.service}}],null,n().settings.rounding),S=()=>v.map(N=>n().orders.find(V=>V.id===N)).filter(Boolean).reverse(),T=()=>a&&te(n(),a)?"Meja "+te(n(),a).no:"",b=()=>e?U`<div class="staffbar">Mode staf — input pesanan untuk tamu · <a href="#/kasir">← Kembali ke Kasir</a></div>`:"";function C(){let N=S().filter(V=>!["done","cancelled"].includes(V.status));Rt(i,U`<div class="so welcome">${b()}
        <div class="so-hero"><span class="logo xl">R</span><h1>Selamat datang di ${n().settings.name}</h1><p>Pesan sendiri dari meja Anda — tanpa antre.</p></div>
        <div class="so-choices">
          <button class="bigchoice" data-a="type" data-v="dine"><span>🍽️</span><b>Makan di Tempat</b><small>Pilih nomor meja</small></button>
          <button class="bigchoice" data-a="type" data-v="take"><span>🛍️</span><b>Bawa Pulang</b><small>Dipanggil saat pesanan siap</small></button>
        </div>
        ${S().length?U`<button class="btn ghost lg" data-a="track">📋 Lihat Status Pesanan Saya ${N.length?U`<span class="pill">${N.length}</span>`:""}</button>`:""}
        <p class="so-foot"><a href="#/ambil-antrian">Belum dapat meja? Ambil nomor antrian</a></p></div>`)}function x(){let N=n(),V=qn(N).filter(K=>N.tables.some(ot=>ot.zone===K.name)),G=V.map(K=>K.name),et=Object.fromEntries(V.map(K=>[K.name,K.icon]));Rt(i,U`<div class="so">${b()}
        <header class="so-h"><button class="btn ghost" data-a="home">←</button><div><b>Pilih Meja Anda</b><small>Nomor meja tertera di meja</small></div></header>
        <div class="so-body">${G.map(K=>U`<h3 class="zone">${et[K]||""} ${K}</h3><div class="tgrid">${N.tables.filter(ot=>ot.zone===K).map(ot=>{let pt=nn(N,ot),Lt=un[pt.status],Q=e?pt.status!=="dirty":["free","seated"].includes(pt.status);return U`<button class="tcard ${Q?"":"off"}" data-a="table" data-id="${ot.id}" ${Q?"":"disabled"} style="--c:${Lt.color}"><b>${ot.no}</b><small>${ot.seats} kursi</small><em>${Q&&pt.status==="free"?"Kosong":Lt.label}</em></button>`})}</div>`)}</div></div>`)}function M(){Rt(i,U`<div class="so menu">${b()}
        <header class="so-h"><button class="btn ghost" data-a="back">←</button>
          <div><b>${r==="dine"?T():"Bawa Pulang"}</b><small>${n().settings.name}</small></div>
          <button class="btn ghost sm" data-a="track">📋 Pesanan${S().length?U` <span class="pill">${S().length}</span>`:""}</button></header>
        <div class="so-tools"><input id="q" class="input" type="search" placeholder="🔍 Cari menu…" value="${c}" autocomplete="off"><div id="chips" class="chips"></div></div>
        <div id="grid" class="mgrid"></div><div id="cartbar"></div></div>`),dt("#q").oninput=N=>{c=N.target.value,p()},_(),p(),g()}function _(){let N=dt("#chips");N&&Rt(N,["Semua",...n().cats.filter(V=>n().menu.some(G=>G.cat===V))].map(V=>U`<button class="chip ${V===l?"on":""}" data-a="cat" data-v="${V}">${V}</button>`))}function p(){let N=dt("#grid");if(!N)return;let V=c.trim().toLowerCase(),G=n().menu.filter(et=>(l==="Semua"||et.cat===l)&&(!V||(et.name+" "+et.desc).toLowerCase().includes(V)));Rt(N,G.length?G.map(et=>{let K=h.get(et.id);return U`<article class="mcard ${et.avail?"":"sold"}"><div class="em">${et.emoji}</div><div class="mi"><b>${et.name}</b><small>${et.desc}</small><strong>${Kt(et.price)}</strong></div>
          ${et.avail?K?U`<div class="qty"><button data-a="dec" data-id="${et.id}" aria-label="Kurangi">−</button><span>${K.qty}</span><button data-a="inc" data-id="${et.id}" aria-label="Tambah">+</button></div>`:U`<button class="btn primary add" data-a="inc" data-id="${et.id}">+ Tambah</button>`:U`<span class="soldtag">Habis</span>`}</article>`}):U`<p class="empty">Menu tidak ditemukan.</p>`)}function g(){let N=dt("#cartbar");if(!N)return;let V=w();Rt(N,V?U`<button class="cartbar" data-a="cart"><span>🛒 ${V} item</span><b>${Kt(y())}</b><em>Lihat Pesanan →</em></button>`:"")}function E(){let N=n().orders.find(G=>G.id===o);if(!N||N.paid||N.status==="cancelled")return s="track",L();let V=De([N],null,n().settings.rounding);Rt(i,U`<div class="so pay">
        <header class="so-h"><div><b>Pembayaran QRIS</b><small>Pesanan ${N.no}${N.tableId?" \xB7 "+T():""}</small></div></header>
        <div class="so-body center">
          <div class="amt">${Kt(V.total)}</div>
          <div class="qrbox">${xi(`QRIS|${n().settings.name}|${N.no}|${V.total}`)}</div>
          <p class="hint">Scan dengan aplikasi bank atau e-wallet Anda.</p>
          ${n().settings.demoQris?U`<button class="btn ok lg" data-a="demopay">✅ Simulasikan pembayaran berhasil <small>(DEMO)</small></button>`:U`<p class="hint">Menunggu konfirmasi pembayaran… halaman ini otomatis berpindah.</p>`}
          <button class="btn ghost" data-a="track">Bayar di kasir saja</button>
        </div></div>`)}function P(){let N=S();Rt(i,U`<div class="so track">
        <header class="so-h"><button class="btn ghost" data-a="home">←</button><div><b>Status Pesanan</b><small>Diperbarui otomatis</small></div></header>
        <div class="so-body">${N.length?N.map(V=>{let G=De([V],null,n().settings.rounding),et=!V.paid&&V.status!=="cancelled";return U`<section class="tk ${V.status==="cancelled"?"cancelled":""}">
            <div class="tk-h"><div class="tk-no">${V.no}</div><div><b>${V.type==="dine"?"Meja "+(te(n(),V.tableId)||{}).no:"Bawa Pulang"}</b><small>${sn(V.ts.created)}${V.customer?" \xB7 "+V.customer:""}</small></div>
              <span class="badge" style="--c:${V.paid?"#16a34a":"#f59e0b"}"><i></i>${V.status==="cancelled"?"Dibatalkan":V.paid?"Lunas":"Belum bayar"}</span></div>
            ${V.status==="cancelled"?U`<p class="msg bad">Pesanan dibatalkan: ${V.cancel&&V.cancel.reason}. ${V.paid?"Dana akan dikembalikan oleh kasir.":""}</p>`:oo(V)}
            ${V.type==="take"&&V.status==="ready"?U`<p class="msg ok">🔔 Pesanan Anda siap! Ambil di kasir dengan nomor <b>${V.no}</b>.</p>`:""}
            ${V.status==="served"?U`<p class="msg ok">🍽️ Selamat menikmati!</p>`:""}
            <ul class="tk-items">${V.items.map(K=>U`<li><span>${K.qty}× ${K.name}${K.note?U` <em>— ${K.note}</em>`:""}</span><span>${Kt(K.price*K.qty)}</span></li>`)}</ul>
            <div class="tk-total"><span>Total (termasuk pajak & service)</span><b>${Kt(G.total)}</b></div>
            ${et?U`<div class="tk-pay">${n().settings.payFirst?U`<p>Pesanan diproses dapur setelah pembayaran.</p>`:U`<p>Bayar di kasir setelah selesai makan.</p>`}
              <div class="row"><button class="btn primary" data-a="payqris" data-id="${V.id}">📱 Bayar QRIS</button><span class="hint">atau tunjukkan nomor <b>${V.no}</b> di kasir</span></div></div>`:""}
          </section>`}):U`<p class="empty">Belum ada pesanan.</p>`}
        </div>
        <div class="so-actions"><button class="btn primary lg" data-a="more">➕ Pesan Lagi</button><button class="btn ghost lg" data-a="done">Selesai</button></div></div>`)}function L(){({welcome:C,tables:x,menu:M,pay:E,track:P})[s]()}function F(){let N=n(),V=()=>{let K=[...h].map(([pt,Lt])=>{let Q=N.menu.find(D=>D.id===pt);return Q?{id:pt,m:Q,c:Lt}:null}).filter(Boolean),ot=m(y());return{rows:K,b:ot}},G=K=>{let{rows:ot,b:pt}=V();Rt(dt("#cs-items",K),ot.length?ot.map(({id:Q,m:D,c:z})=>U`<div class="cs-row"><div class="em">${D.emoji}</div><div class="cs-i"><b>${D.name}</b><small>${Kt(D.price)}</small>
          <input class="input sm" data-note="${Q}" placeholder="Catatan (mis. tidak pedas)" maxlength="120" value="${z.note}"></div>
          <div class="qty"><button data-q="dec" data-id="${Q}" aria-label="Kurangi">−</button><span>${z.qty}</span><button data-q="inc" data-id="${Q}" aria-label="Tambah">+</button></div></div>`):U`<p class="empty">Keranjang kosong.</p>`),Rt(dt("#cs-totals",K),U`<dl class="tot"><div><dt>Subtotal</dt><dd>${Kt(pt.subtotal)}</dd></div>
          ${N.settings.service?U`<div><dt>Service ${N.settings.service}%</dt><dd>${Kt(pt.service)}</dd></div>`:""}
          ${N.settings.tax?U`<div><dt>Pajak PB1 ${N.settings.tax}%</dt><dd>${Kt(pt.tax)}</dd></div>`:""}
          ${pt.rounding?U`<div><dt>Pembulatan</dt><dd>${Kt(pt.rounding)}</dd></div>`:""}
          <div class="grand"><dt>Total</dt><dd>${Kt(pt.total)}</dd></div></dl>`);let Lt=dt("[data-send]",K);Lt&&(Lt.disabled=!ot.length)},et=!e&&N.settings.payFirst;Le({title:"Pesanan Anda",sheet:!0,wide:!0,body:U`<div id="cs-items"></div>
          <label class="field"><span>Catatan untuk dapur (opsional)</span><textarea id="cs-note" class="input" rows="2" maxlength="200">${u}</textarea></label>
          <label class="field"><span>Nama ${r==="take"?"(wajib, untuk dipanggil)":"(opsional)"}</span><input id="cs-name" class="input" maxlength="40" value="${d}" autocomplete="off"></label>
          <div id="cs-totals"></div>
          ${et?U`<div class="paychoice"><b>Pembayaran</b>
            <label class="opt"><input type="radio" name="pc" value="qris" ${f==="qris"?"checked":""}><span>📱 Bayar QRIS sekarang<small>Pesanan langsung masuk dapur setelah lunas</small></span></label>
            <label class="opt"><input type="radio" name="pc" value="cashier" ${f==="cashier"?"checked":""}><span>🧾 Bayar di kasir<small>Tunjukkan nomor pesanan ke kasir</small></span></label></div>`:e?"":U`<p class="hint">Pembayaran dilakukan di kasir setelah selesai makan.</p>`}`,actions:[{label:"Tambah Menu",kind:"ghost",value:!1},{label:e?"Kirim & Bayar di Kasir":"Kirim Pesanan",kind:"primary",onClick:async(K,ot)=>{let pt=dt(".modal-f .btn.primary",K);u=dt("#cs-note",K).value,d=dt("#cs-name",K).value.trim();let Lt=K.querySelector("input[name=pc]:checked");if(Lt&&(f=Lt.value),r==="take"&&d.length<2)return Et("Isi nama untuk dipanggil saat pesanan siap","err"),dt("#cs-name",K).focus(),!1;if(!h.size)return!1;pt.disabled=!0;let Q=Ye("o"),D=await Wt({type:"ORDER_CREATE",id:Q,orderType:r,tableId:a,customer:d,note:u,items:[...h].map(([z,O])=>({menuId:z,qty:O.qty,note:O.note}))});if(!D.ok)return pt.disabled=!1,Et(D.error,"err"),!1;if(h.clear(),u="",v.push(Q),lf(v),ot(!0),e){location.hash="#/kasir?pay="+Q;return}n().settings.payFirst&&f==="qris"?(o=Q,s="pay"):s="track",Et("Pesanan terkirim \u2713","ok"),L()}}],onMount:K=>{G(K),K.addEventListener("click",ot=>{let pt=ot.target.closest("[data-q]");if(!pt)return;let Lt=h.get(pt.dataset.id);Lt&&(Lt.qty+=pt.dataset.q==="inc"?1:-1,Lt.qty>99&&(Lt.qty=99),Lt.qty<=0&&h.delete(pt.dataset.id),G(K),p(),g(),h.size||setTimeout(()=>K.querySelector("[data-close]")&&K.querySelector("[data-close]").click(),150))}),K.addEventListener("input",ot=>{let pt=ot.target.closest("[data-note]");pt&&h.get(pt.dataset.note)&&(h.get(pt.dataset.note).note=pt.value)})}})}let q=be(i,"click","[data-a]",async(N,V)=>{let G=V.dataset.a,et=V.dataset.id;if(G==="type")r=V.dataset.v,r==="dine"?a?s="menu":s="tables":(a=null,s="menu"),L();else if(G==="table")a=et,s="menu",L();else if(G==="home")e?location.hash="#/kasir":(s="welcome",L());else if(G==="back")s=r==="dine"&&!t.meja?"tables":"welcome",L();else if(G==="cat")l=V.dataset.v,_(),p();else if(G==="inc"){let K=n().menu.find(pt=>pt.id===et);if(!K||!K.avail)return;let ot=h.get(et)||{qty:0,note:""};ot.qty=Math.min(99,ot.qty+1),h.set(et,ot),p(),g()}else if(G==="dec"){let K=h.get(et);if(!K)return;K.qty--,K.qty<=0&&h.delete(et),p(),g()}else if(G==="cart")F();else if(G==="track")s="track",L();else if(G==="payqris")o=et,s="pay",L();else if(G==="demopay"){V.disabled=!0;let K=await Wt({type:"ORDER_PAY",id:Ye("p"),ids:[o],method:"qris",demo:!0,by:"self-order"});K.ok?(s="track",L(),Et("Pembayaran berhasil \u2713","ok")):(V.disabled=!1,Et(K.error,"err"))}else if(G==="more"){let K=S()[0];K&&!r&&(r=K.type,a=K.tableId),s=r?"menu":"welcome",L()}else G==="done"&&(s="welcome",r=t.meja?"dine":null,t.meja||(a=null),L())});return L(),{update(){s==="menu"?(_(),p(),g()):s==="pay"?E():s==="track"?P():s==="tables"&&x()},destroy(){q()}}}};var hf="rq_printer",Sr={mode:"browser",paper:58,copies:1,cut:!0,auto:{struk:!1,dapur:!1,antar:!1,antrian:!1},device:null};var wr=()=>{try{return window.localStorage}catch{return null}};function In(){try{let i=wr()&&wr().getItem(hf),t=i?JSON.parse(i):{};return{...Sr,...t,auto:{...Sr.auto,...t.auto||{}}}}catch{return{...Sr,auto:{...Sr.auto}}}}var uf=i=>Number(i)===80?48:32;var df={"\xD7":"x","\u2013":"-","\u2014":"-","\xB7":"-","\u2026":"...","\u2019":"'","\u2018":"'","\u201C":'"',"\u201D":'"',"\u21B3":">","\u2713":"v","\u2022":"*",\u00E9:"e",\u00E8:"e",\u00E1:"a",\u00E0:"a",\u00F3:"o",\u00FA:"u",\u00ED:"i",\u00F1:"n"};function co(i){return String(i??"").replace(/[×–—·…’‘“”↳✓•éèáàóúíñ]/g,t=>df[t]||"").replace(/[\u{1F000}-\u{1FFFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}]/gu,"").replace(/[^\x20-\x7E\n]/g,"").replace(/[ \t]+/g," ").trim()}function Er(i,t){let e=[];for(let n of co(i).split(`
`)){let s="";for(let r of n.split(" "))if(r){if(r.length>t){s&&e.push(s);let a=0;for(;a+t<r.length;a+=t)e.push(r.slice(a,a+t));s=r.slice(a);continue}(s?s.length+1:0)+r.length>t?(e.push(s),s=r):s=s?s+" "+r:r}e.push(s)}return e}function ff(i,t,e){let n=co(t),s=Er(i,Math.max(4,e-n.length-1));return s.map((r,a)=>a===s.length-1?r+" ".repeat(Math.max(1,e-r.length-n.length))+n:r)}var lo=27,Rh=29;function pf(i,{paper:t=58,cut:e=!0,copies:n=1}={}){let s=uf(t),r=[],a=(...d)=>r.push(...d),o=d=>{for(let f of co(d))a(f.charCodeAt(0))},l=()=>a(10),c=d=>a(lo,97,d),h=d=>a(lo,69,d?1:0),u=d=>a(Rh,33,d);for(let d=0;d<Math.max(1,Math.min(5,n));d++){a(lo,64);for(let f of i)if(f.t==="title"){c(1),h(!0),u(17);for(let v of Er(f.v,Math.floor(s/2)))o(v),l();u(0),h(!1),c(0)}else if(f.t==="big")c(1),h(!0),u(17),o(f.v),l(),u(0),h(!1),c(0);else if(f.t==="center"){c(1);for(let v of Er(f.v,s))o(v),l();c(0)}else if(f.t==="text")for(let v of Er(f.v,s))o(v),l();else if(f.t==="row"){f.b&&h(!0);for(let v of ff(f.l,f.r,s))o(v),l();f.b&&h(!1)}else if(f.t==="line")o("-".repeat(s)),l();else if(f.t==="feed")for(let v=0;v<(f.n||1);v++)l();a(10,10,10),e&&a(Rh,86,66,0)}return new Uint8Array(r)}var ji=i=>String(i??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function mf(i,t=58){let e=i.map(n=>n.t==="title"?`<div class="rqp-t">${ji(n.v)}</div>`:n.t==="big"?`<div class="rqp-big">${ji(n.v)}</div>`:n.t==="center"?`<div class="rqp-c">${ji(n.v)}</div>`:n.t==="text"?`<div>${ji(n.v)}</div>`:n.t==="row"?`<div class="rqp-r${n.b?" rqp-b":""}"><span>${ji(n.l)}</span><span>${ji(n.r)}</span></div>`:n.t==="line"?"<hr>":n.t==="feed"?"<br>".repeat(n.n||1):"").join("");return`<div class="rqp" style="width:${Number(t)===80?72:48}mm">${e}</div>`}var gf=`@page{margin:0;size:auto}html,body{margin:0;padding:0;background:#fff}
.rqp{font:12px/1.35 'Courier New',ui-monospace,monospace;color:#000;padding:2mm 3mm}
.rqp-t{text-align:center;font-weight:800;font-size:16px;margin-bottom:2px}.rqp-big{text-align:center;font-weight:900;font-size:28px;margin:4px 0}
.rqp-c{text-align:center}.rqp-r{display:flex;justify-content:space-between;gap:6px}.rqp-b{font-weight:800}
.rqp hr{border:0;border-top:1px dashed #000;margin:4px 0}`;function Ch(i,t){return new Promise(e=>{let n=document.createElement("iframe");n.setAttribute("aria-hidden","true"),n.style.cssText="position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden",document.body.appendChild(n);let s=n.contentWindow.document,r=Array.from({length:Math.max(1,Math.min(5,t.copies||1))},()=>mf(i,t.paper)).join('<div style="page-break-after:always"></div>');s.open(),s.write(`<!doctype html><html><head><meta charset="utf-8"><style>${gf}</style></head><body>${r}</body></html>`),s.close(),setTimeout(()=>{try{n.contentWindow.focus(),n.contentWindow.print()}catch{}setTimeout(()=>{n.remove(),e({ok:!0})},1e3)},150)})}var rn=null;async function vf(i){let t=await i.getPrimaryServices().catch(()=>[]);for(let e of t){let n=await e.getCharacteristics().catch(()=>[]),s=n.find(r=>r.properties.writeWithoutResponse)||n.find(r=>r.properties.write);if(s)return s}return null}async function Ph(i){let t=i.gatt.connected?i.gatt:await i.gatt.connect(),e=await vf(t);if(!e)throw new Error("Printer tidak menyediakan jalur tulis Bluetooth. Kemungkinan printer memakai Bluetooth klasik: pakai mode RawBT (Android).");return rn={device:i,char:e},i.addEventListener("gattserverdisconnected",()=>{rn&&rn.device===i&&(rn.char=null)},{once:!0}),rn}async function _f(){if(rn&&rn.char&&rn.device.gatt.connected)return rn;if(rn&&rn.device)return Ph(rn.device);let i=In().device;if(navigator.bluetooth&&navigator.bluetooth.getDevices&&i){let t=await navigator.bluetooth.getDevices(),e=t.find(n=>n.id===i.id)||t[0];if(e)return Ph(e)}throw new Error('Printer Bluetooth belum tersambung. Buka Pengaturan Printer lalu ketuk "Sambungkan Bluetooth".')}async function yf(i){let{char:t}=await _f(),e=100;for(let n=0;n<i.length;n+=e){let s=i.slice(n,n+e);t.writeValueWithoutResponse&&t.properties.writeWithoutResponse?await t.writeValueWithoutResponse(s):await t.writeValue(s),await new Promise(r=>setTimeout(r,20))}}var Bs=null;async function xf(i){i.opened||await i.open(),i.configuration===null&&await i.selectConfiguration(1);let t=null;for(let e of i.configuration.interfaces)for(let n of e.alternates){let s=n.endpoints.find(r=>r.direction==="out"&&r.type==="bulk");s&&(!t||n.interfaceClass===7)&&(t={iface:e.interfaceNumber,ep:s.endpointNumber,cls:n.interfaceClass})}if(!t)throw new Error("Perangkat USB ini bukan printer yang bisa ditulis langsung.");try{await i.claimInterface(t.iface)}catch{throw new Error('Printer sedang dipakai driver sistem. Di Windows, ganti driver ke WinUSB (aplikasi Zadig) atau pakai mode "Dialog cetak (driver)". Di Linux, beri izin udev.')}return Bs={device:i,...t},Bs}async function bf(){if(Bs&&Bs.device.opened)return Bs;let i=In().device,t=navigator.usb?await navigator.usb.getDevices():[],e=t.find(n=>i&&n.vendorId===i.vendorId&&n.productId===i.productId)||t[0];if(!e)throw new Error('Printer USB belum tersambung. Buka Pengaturan Printer lalu ketuk "Sambungkan USB".');return xf(e)}async function Mf(i){let t=await bf();for(let e=0;e<i.length;e+=4096)await t.device.transferOut(t.ep,i.slice(e,e+4096))}function Sf(i){let t="";for(let e=0;e<i.length;e++)t+=String.fromCharCode(i[e]);return btoa(t)}function Ef(i){window.location.href="rawbt:base64,"+Sf(i)}async function bi(i,t={}){let e={...In(),...t};try{if(e.mode==="browser")return await Ch(i,e);let n=pf(i,e);if(e.mode==="bluetooth")await yf(n);else if(e.mode==="usb")await Mf(n);else if(e.mode==="rawbt")Ef(n);else return await Ch(i,e);return{ok:!0}}catch(n){return{ok:!1,error:n&&n.message||"Gagal mencetak"}}}function Mi(i){try{let t="rq_printed",e=JSON.parse(wr().getItem(t)||"[]");return e.includes(i)?!1:(e.push(i),wr().setItem(t,JSON.stringify(e.slice(-300))),!0)}catch{return!0}}function Ih(i={}){let t=[{t:"title",v:i.name||"RESTOQU"}];return i.address&&t.push({t:"center",v:i.address}),i.phone&&t.push({t:"center",v:"Telp "+i.phone}),t}function Dh(i={}){return[{t:"line"},{t:"center",v:i.footer||"Terima kasih atas kunjungan Anda"}]}var Tr=i=>"Rp "+Math.round(Number(i)||0).toLocaleString("id-ID"),Si=i=>Math.round(Number(i)||0).toLocaleString("id-ID");var wf=(i,t,e)=>[{t:"title",v:$i().name},{t:"center",v:"Nomor Antrian"},{t:"big",v:t.no},{t:"center",v:t.name+" - "+t.pax+" orang"},{t:"center",v:new Date(t.ts.created).toLocaleString("id-ID")},{t:"center",v:"Tamu di depan Anda: "+e},{t:"line"},{t:"center",v:"Mohon perhatikan layar/pengumuman."}],fo=async(i,t)=>{let e=await bi(wf(i,t,po(i,t)));e.ok||Et("Printer: "+e.error,"err")},po=(i,t)=>Zi(i).filter(e=>e.status!=="skipped"&&e.ts.created<t.ts.created).length,Lh={title:"Antrian Tamu",theme:"light",layout:"shell",staff:!0,mount(i){let t=()=>Nt.state,e=2;Rt(i,U`<div class="qh">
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
    </div>`);function n(){let r=t(),a=Zi(r),o=a.filter(c=>c.status!=="skipped");dt("#qtitle").textContent=`Antrian (${o.length})`,dt("#qstat").textContent=o.length?`Terlama menunggu ${uh(Date.now()-o[0].ts.created)} menit`:"";let l=so(r);Rt(dt("#free"),l.length?l.map(c=>U`<span class="chip static">Meja ${c.no} · ${c.seats}</span>`):U`<span class="hint">Semua meja terisi</span>`),Rt(dt("#list"),a.length?a.map(c=>{let h=Mr(r,c.pax);return U`<article class="qg ${c.status}"><div class="qg-no">${c.no}</div>
          <div class="qg-i"><b>${c.name}</b><small>${c.pax} orang · menunggu ${Ve(c.ts.created)}</small>
            <small class="${h?"sug":"nosug"}">${h?`Saran: Meja ${h.no} (${h.seats} kursi)`:"Belum ada meja kosong yang muat"}</small></div>
          <div class="qg-s">${c.status==="called"?U`<span class="badge" style="--c:#f59e0b"><i></i>Dipanggil ×${c.calls}</span>`:c.status==="skipped"?U`<span class="badge" style="--c:#94a3b8"><i></i>Dilewati</span>`:U`<span class="badge" style="--c:#60a5fa"><i></i>Menunggu</span>`}</div>
          <div class="qg-a"><button class="btn primary sm" data-a="call" data-id="${c.id}">🔊 ${c.status==="waiting"?"Panggil":"Panggil lagi"}</button>
            <button class="btn ok sm" data-a="seat" data-id="${c.id}">🪑 Dudukkan</button>
            ${c.status!=="skipped"?U`<button class="btn ghost sm" data-a="skip" data-id="${c.id}">Lewati</button>`:""}
            <button class="btn ghost sm danger-t" data-a="cancel" data-id="${c.id}">Batal</button></div></article>`}):U`<p class="empty">Tidak ada antrian. 🎉</p>`)}dt("#gf").onsubmit=async r=>{r.preventDefault();let a=dt("#gn").value.trim(),o=await Wt({type:"GUEST_ADD",id:Ye("g"),name:a,pax:e});if(!o.ok)return Et(o.error,"err");dt("#gn").value="";let l=Nt.state.guests.find(c=>c.no===o.result.no);Et(`Nomor ${o.result.no} ditambahkan`,"ok"),l&&Le({title:"Tiket Antrian",body:U`<div class="ticket-big"><div class="tno">${l.no}</div><b>${l.name}</b><span>${l.pax} orang</span><small>Di depan: ${po(t(),l)} tamu</small></div>`,actions:[{label:"Tutup",kind:"ghost"},{label:"\u{1F5A8}\uFE0F Cetak Tiket",kind:"primary",onClick:()=>(fo(t(),l),!1)}]})};let s=be(i,"click","[data-a]",async(r,a)=>{let o=a.dataset.a,l=a.dataset.id;if(o==="pinc"){e=Math.min(30,e+1),dt("#gp").textContent=e;return}if(o==="pdec"){e=Math.max(1,e-1),dt("#gp").textContent=e;return}let c=t().guests.find(h=>h.id===l);if(c){if(o==="call"){let h=Mr(t(),c.pax),u=await Wt({type:"GUEST_CALL",id:l,tableId:h?h.id:null});u.ok?Et(`Memanggil ${c.no}\u2026`,"ok"):Et(u.error,"err")}else if(o==="seat"){let h=Mr(t(),c.pax),u=so(t());if(!u.length)return Et("Belum ada meja kosong","err");let d=await Le({title:`Dudukkan ${c.no} \u2014 ${c.name} (${c.pax} orang)`,wide:!0,body:U`<div class="tgrid pick">${u.map(v=>U`<button class="tcard ${h&&h.id===v.id?"rec":""} ${v.seats<c.pax?"small":""}" data-pick="${v.id}"><b>${v.no}</b><small>${v.seats} kursi · ${v.zone}</small><em>${h&&h.id===v.id?"Disarankan":v.seats<c.pax?"Kurang kursi":""}</em></button>`)}</div>`,onMount:(v,w)=>{v.addEventListener("click",y=>{let m=y.target.closest("[data-pick]");m&&w(m.dataset.pick)})}});if(!d)return;let f=await Wt({type:"GUEST_SEAT",id:l,tableId:d});f.ok?Et(`${c.name} \u2192 Meja ${te(t(),d).no}`,"ok"):Et(f.error,"err")}else if(o==="skip"){let h=await Wt({type:"GUEST_SKIP",id:l});h.ok||Et(h.error,"err")}else if(o==="cancel"&&await Zn(`Batalkan antrian ${c.no} (${c.name})?`,{okLabel:"Batalkan antrian",kind:"danger"})){let h=await Wt({type:"GUEST_CANCEL",id:l});h.ok||Et(h.error,"err")}}});return n(),{update:n,destroy:s}}},uo="rq_my_guest",Uh={title:"Ambil Antrian",theme:"light",layout:"bare",mount(i){let t=()=>Nt.state,e=2,n="",s=()=>{try{return sessionStorage.getItem(uo)}catch{return null}},r=h=>{try{h?sessionStorage.setItem(uo,h):sessionStorage.removeItem(uo)}catch{}};function a(){Rt(i,U`<div class="so kiosk"><div class="so-hero"><span class="logo xl">R</span><h1>Ambil Nomor Antrian</h1><p>${t().settings.name} · Berapa orang yang datang?</p></div>
        <div class="paxgrid">${[1,2,3,4,5,6,7,8].map(h=>U`<button class="pax ${h===e?"on":""}" data-a="pax" data-v="${h}">${h}</button>`)}<button class="pax ${e>8?"on":""}" data-a="paxmore">${e>8?e:"9+"}</button></div>
        <label class="field"><span>Nama (opsional)</span><input id="kn" class="input lg" maxlength="40" placeholder="Agar mudah dipanggil" value="${n}" autocomplete="off"></label>
        <button class="btn primary xl" data-a="take">🎫 Ambil Nomor (${e} orang)</button>
        <p class="so-foot"><a href="#/">← Beranda</a></p></div>`)}function o(){let h=t(),u=h.guests.find(w=>w.id===s());if(!u)return r(null),a();let d=po(h,u),f=u.tableId?te(h,u.tableId):null,v=u.status==="seated"?U`<div class="msg ok">✅ Silakan menuju <b>Meja ${f?f.no:"-"}</b>. Selamat menikmati!</div>`:u.status==="cancelled"?U`<div class="msg bad">Antrian dibatalkan.</div>`:u.status==="called"?U`<div class="msg call">📣 Nomor Anda dipanggil! Silakan menuju petugas penerima tamu.</div>`:u.status==="skipped"?U`<div class="msg bad">Nomor Anda terlewat. Temui petugas penerima tamu.</div>`:U`<div class="msg">Tamu di depan Anda: <b>${d}</b>${d?` \xB7 perkiraan \xB1 ${d*5} menit`:" \u2014 Anda berikutnya!"}</div>`;Rt(i,U`<div class="so kiosk"><div class="so-hero"><h1>Nomor Antrian Anda</h1></div>
        <div class="ticket-big"><div class="tno">${u.no}</div><b>${u.name}</b><span>${u.pax} orang</span></div>${v}
        <div class="so-actions"><button class="btn ghost lg" data-a="print">🖨️ Cetak Tiket</button><button class="btn primary lg" data-a="new">Ambil nomor lain</button></div></div>`)}let l=()=>s()?o():a(),c=be(i,"click","[data-a]",async(h,u)=>{let d=u.dataset.a,f=dt("#kn");if(f&&(n=f.value),d==="pax")e=Number(u.dataset.v),a();else if(d==="paxmore"){let v=await Le({title:"Jumlah orang",body:U`<input id="pn" class="input lg" type="number" min="9" max="30" value="10" autofocus>`,actions:[{label:"Batal",kind:"ghost",value:null},{label:"OK",kind:"primary",onClick:(w,y)=>y(Number(w.querySelector("#pn").value))}]});v>=1&&v<=30&&(e=v,a())}else if(d==="take"){u.disabled=!0;let v=Ye("g"),w=await Wt({type:"GUEST_ADD",id:v,name:n,pax:e});if(!w.ok)return u.disabled=!1,Et(w.error,"err");r(v),n="",o();let y=t().guests.find(m=>m.id===v);y&&In().auto.antrian&&Mi("antrian-"+v)&&fo(t(),y)}else if(d==="print"){let v=t().guests.find(w=>w.id===s());v&&fo(t(),v)}else d==="new"&&(r(null),e=2,a())});return l(),{update(){s()&&o()},destroy:c}}},Nh={title:"Layar Antrian",theme:"dark",layout:"bare",mount(i){let t=()=>Nt.state,e=new Set(t().calls.map(o=>o.id)),n=!1,s=null,r=null;Rt(i,U`<div class="tv">
      <header class="tv-h"><div class="brand"><span class="logo">R</span><b>${t().settings.name}</b></div><div class="tv-t" data-clock></div></header>
      <div class="tv-g"><section class="tv-call" id="tv-call"></section>
        <section class="tv-q"><h2>Antrian Menunggu</h2><div id="tv-q"></div></section>
        <section class="tv-o"><h2>Pesanan Bawa Pulang</h2><div id="tv-o"></div></section></div>
      <button class="btn primary tv-voice" id="tv-voice">🔊 Aktifkan suara panggilan</button></div>`),dt("#tv-voice").onclick=o=>{no(),n=!0,o.target.remove(),io("Suara panggilan aktif")};function a(){let o=t(),l=o.calls[o.calls.length-1],c=l&&(l.kind==="guest"?o.guests.find(v=>v.id===l.ref):o.orders.find(v=>v.id===l.ref));Rt(dt("#tv-call"),l?U`<div class="tv-lbl">${l.kind==="guest"?"MEMANGGIL ANTRIAN":"PESANAN SIAP DIAMBIL"}</div>
        <div class="tv-no ${s===l.id?"flash":""}">${c?c.no:""}</div><div class="tv-tx">${l.text}</div>`:U`<div class="tv-lbl">SELAMAT DATANG</div><div class="tv-tx">Silakan ambil nomor antrian</div>`);let h=Zi(o).filter(v=>v.status!=="skipped");Rt(dt("#tv-q"),h.length?[...h.slice(0,8).map(v=>U`<div class="tv-row ${v.status}"><b>${v.no}</b><span>${v.name}</span><em>${v.pax} org</em></div>`),h.length>8?U`<div class="tv-more">+ ${h.length-8} antrian lainnya</div>`:""]:U`<p class="tv-empty">Tidak ada antrian</p>`);let u=o.orders.filter(v=>v.type==="take"&&["ordered","cooking","ready"].includes(v.status)&&(v.paid||!o.settings.payFirst)),d=u.filter(v=>v.status==="ready"),f=u.filter(v=>v.status!=="ready");Rt(dt("#tv-o"),U`<h3 class="g">SIAP DIAMBIL</h3><div class="tv-nums g">${d.length?d.map(v=>U`<b>${v.no}</b>`):U`<span class="tv-empty">—</span>`}</div>
        <h3 class="a">SEDANG DISIAPKAN</h3><div class="tv-nums a">${f.length?f.map(v=>U`<b>${v.no}</b>`):U`<span class="tv-empty">—</span>`}</div>`)}return a(),{update(o){let l=o.calls.filter(c=>!e.has(c.id));l.forEach(c=>e.add(c.id)),l.length&&(s=l[l.length-1].id,clearTimeout(r),r=setTimeout(()=>{s=null,a()},8e3),En("ready"),n&&l.forEach(c=>setTimeout(()=>io(c.spoken||c.text),900))),a()},destroy(){clearTimeout(r),"speechSynthesis"in window&&speechSynthesis.cancel()}}}};var mo={cash:"\u{1F4B5}",qris:"\u{1F4F1}",card:"\u{1F4B3}",ewallet:"\u{1F45B}"};function Tf(i,t){let e=t.ids.map(a=>i.orders.find(o=>o.id===a)).filter(Boolean),n=e[0]&&e[0].tableId?te(i,e[0].tableId):null,s=$i(),r=[...Ih(s),{t:"center",v:"STRUK PEMBAYARAN"},{t:"center",v:eo(t.ts)},{t:"center",v:(n?"Meja "+n.no+(n.zone?" ("+n.zone+")":""):"Bawa Pulang")+" - "+e.map(a=>a.no).join(", ")},{t:"line"}];for(let a of e)for(let o of a.items)r.push({t:"row",l:o.qty+"x "+o.name,r:Si(o.price*o.qty)}),o.note&&r.push({t:"text",v:"  > "+o.note});return r.push({t:"line"},{t:"row",l:"Subtotal",r:Si(t.subtotal)}),t.discount&&r.push({t:"row",l:"Diskon",r:"-"+Si(t.discount)}),t.service&&r.push({t:"row",l:"Service",r:Si(t.service)}),t.tax&&r.push({t:"row",l:"Pajak (PB1)",r:Si(t.tax)}),t.rounding&&r.push({t:"row",l:"Pembulatan",r:Si(t.rounding)}),r.push({t:"row",l:"TOTAL",r:Tr(t.total),b:!0},{t:"line"},{t:"row",l:"Metode",r:Ze[t.method]}),t.method==="cash"&&r.push({t:"row",l:"Diterima",r:Tr(t.received)},{t:"row",l:"Kembali",r:Tr(t.change)}),t.ref&&r.push({t:"row",l:"Ref",r:t.ref}),[...r,...Dh(s)]}async function go(i,t){let e=await bi(Tf(i,t));e.ok||Et("Printer: "+e.error,"err")}function Af(i,t){let e=t.ids.map(r=>i.orders.find(a=>a.id===r)).filter(Boolean),n=e[0]&&e[0].tableId?te(i,e[0].tableId):null,s=(r,a,o="")=>U`<div class="r ${o}"><span>${r}</span><span>${a}</span></div>`;return U`<div class="receipt"><h3>${i.settings.name}</h3><p class="c">STRUK PEMBAYARAN</p>
    <p class="c small">${eo(t.ts)}</p><p class="c small">${n?"Meja "+n.no:"Bawa Pulang"} · ${e.map(r=>r.no).join(", ")}</p><hr>
    ${e.map(r=>r.items.map(a=>U`<div class="r"><span>${a.qty}× ${a.name}</span><span>${Yn(a.price*a.qty)}</span></div>${a.note?U`<div class="r small"><span>&nbsp;&nbsp;↳ ${a.note}</span></div>`:""}`))}<hr>
    ${s("Subtotal",Yn(t.subtotal))}
    ${t.discount?s("Diskon","-"+Yn(t.discount)):""}
    ${t.service?s("Service",Yn(t.service)):""}
    ${t.tax?s("Pajak (PB1)",Yn(t.tax)):""}
    ${t.rounding?s("Pembulatan",Yn(t.rounding)):""}
    ${s("TOTAL",Kt(t.total),"b")}<hr>
    ${s("Metode",Ze[t.method])}
    ${t.method==="cash"?U`${s("Diterima",Kt(t.received))}${s("Kembali",Kt(t.change))}`:""}
    ${t.ref?s("Ref",t.ref):""}
    <p class="c small">Terima kasih atas kunjungan Anda 🙏</p></div>`}var kh={title:"Kasir",theme:"light",layout:"shell",staff:!0,mount(i,{query:t}){let e=()=>Nt.state,n="unpaid",s=null,r="cash",a="pct",o="",l="",c="",h="",u=Qn(e()).length;Rt(i,U`<div class="ks">
      <section class="card ks-l"><div class="tabs"><button data-a="tab" data-v="unpaid">Belum Bayar <em id="cnt"></em></button><button data-a="tab" data-v="hist">Riwayat Hari Ini</button><a class="btn primary sm" href="#/order?staff=1">＋ Pesanan Baru</a></div><div id="kl"></div></section>
      <section class="card ks-r" id="kr"></section></div>`);let d=()=>Qn(e()).find(M=>M.key===s)||null,f=()=>({type:a,value:Number(o)||0}),v=M=>M?M.orders.map(_=>_.id+_.status).join("|"):"";if(t.pay||t.order){let M=t.pay||t.order,_=Qn(e()).find(p=>p.orders.some(g=>g.id===M));_&&(s=_.key)}function w(){let M=e(),_=Qn(M);if(dt("#cnt").textContent=_.length||"",i.querySelectorAll(".tabs [data-a=tab]").forEach(p=>p.classList.toggle("on",p.dataset.v===n)),n==="unpaid")Rt(dt("#kl"),_.length?_.map(p=>U`<button class="kg ${p.key===s?"on":""}" data-a="sel" data-k="${p.key}">
          <div><b>${p.label}</b><small>${p.sub} · ${p.orders.reduce((g,E)=>g+yh(E),0)} item · ${Ve(p.since)}</small></div><strong>${Kt(p.total)}</strong></button>`):U`<p class="empty">Tidak ada tagihan. ✨</p>`);else{let p=y().slice().reverse();Rt(dt("#kl"),p.length?p.map(g=>{let E=g.ids.map(L=>M.orders.find(F=>F.id===L)).filter(Boolean),P=E[0]&&E[0].tableId?te(M,E[0].tableId):null;return U`<div class="kg hist"><div><b>${P?"Meja "+P.no:"Bawa Pulang"} · ${E.map(L=>L.no).join(", ")}</b><small>${sn(g.ts)} · ${mo[g.method]} ${Ze[g.method]}${g.by?" \xB7 "+g.by:""}</small></div><div class="r"><strong>${Kt(g.total)}</strong><button class="btn ghost sm" data-a="reprint" data-id="${g.id}">🖨️</button></div></div>`}):U`<p class="empty">Belum ada transaksi hari ini.</p>`)}}let y=()=>e().payments.filter(M=>ti(e(),M.ts)===yi(e()));function m(){let M=e();if(n==="hist"){let p=y(),g={};p.forEach(P=>{g[P.method]=g[P.method]||{n:0,sum:0},g[P.method].n++,g[P.method].sum+=P.total});let E=M.orders.filter(P=>P.cancel&&P.cancel.refundDue&&ti(M,P.cancel.ts)===yi(M));Rt(dt("#kr"),U`<h2>Ringkasan Shift</h2><div class="kpis"><div class="kpi"><small>Total penerimaan</small><b>${Kt(p.reduce((P,L)=>P+L.total,0))}</b></div><div class="kpi"><small>Transaksi</small><b>${p.length}</b></div></div>
          <table class="tbl"><thead><tr><th>Metode</th><th>Transaksi</th><th class="r">Jumlah</th></tr></thead><tbody>${Object.keys(Ze).map(P=>U`<tr><td>${mo[P]} ${Ze[P]}</td><td>${(g[P]||{n:0}).n}</td><td class="r">${Kt((g[P]||{sum:0}).sum)}</td></tr>`)}</tbody></table>
          ${E.length?U`<p class="msg bad">⚠ ${E.length} pesanan lunas dibatalkan hari ini — dana perlu dikembalikan: ${E.map(P=>P.no).join(", ")}</p>`:""}`),h="";return}let _=d();if(!_){s=null,h="",Rt(dt("#kr"),U`<div class="ks-empty"><span>💳</span><p>Pilih tagihan di sebelah kiri untuk menerima pembayaran.</p></div>`);return}h=v(_),Rt(dt("#kr"),U`<div class="bill-h"><h2>${_.label}</h2><small>${_.sub}</small></div>
        <div class="bill-orders">${_.orders.map(p=>U`<div class="bo"><div class="bo-h"><b>${p.no}</b><span>${sn(p.ts.created)}${p.customer?" \xB7 "+p.customer:""}</span><button class="btn ghost sm danger-t" data-a="cancelorder" data-id="${p.id}">Batalkan</button></div>
          <ul>${p.items.map(g=>U`<li><span>${g.qty}× ${g.name}${g.note?U` <em>(${g.note})</em>`:""}</span><span>${Kt(g.price*g.qty)}</span></li>`)}</ul>${p.note?U`<p class="hint">Catatan: ${p.note}</p>`:""}</div>`)}</div>
        <div class="disc"><span>Diskon</span><select id="dt" class="input sm"><option value="pct" ${a==="pct"?"selected":""}>%</option><option value="amt" ${a==="amt"?"selected":""}>Rp</option></select><input id="dv" class="input sm" type="number" min="0" inputmode="numeric" placeholder="0" value="${o}"></div>
        <div id="totals"></div>
        <div class="methods">${Object.keys(Ze).map(p=>U`<button class="mbtn ${p===r?"on":""}" data-a="method" data-m="${p}"><span>${mo[p]}</span>${Ze[p]}</button>`)}</div>
        <div id="mblock"></div>
        <button class="btn ok xl" id="paybtn" data-a="pay">✓ Terima Pembayaran</button>`),S(),T()}function S(){let M=d();if(!M)return;let _=De(M.orders,f(),e().settings.rounding);Rt(dt("#totals"),U`<dl class="tot"><div><dt>Subtotal</dt><dd>${Kt(_.subtotal)}</dd></div>
        ${_.discount?U`<div class="disc-r"><dt>Diskon</dt><dd>−${Kt(_.discount)}</dd></div>`:""}
        ${_.service?U`<div><dt>Service</dt><dd>${Kt(_.service)}</dd></div>`:""}
        ${_.tax?U`<div><dt>Pajak PB1</dt><dd>${Kt(_.tax)}</dd></div>`:""}
        ${_.rounding?U`<div><dt>Pembulatan</dt><dd>${Kt(_.rounding)}</dd></div>`:""}
        <div class="grand"><dt>TOTAL</dt><dd>${Kt(_.total)}</dd></div></dl>`),b()}function T(){let M=d();if(!M)return;let _=De(M.orders,f(),e().settings.rounding),p;r==="cash"?p=U`<div class="cashbox"><label class="field"><span>Uang diterima</span><input id="rv" class="input lg" type="number" min="0" inputmode="numeric" value="${l}" placeholder="0"></label>
          <div class="quick"><button class="btn ghost sm" data-a="amt" data-v="exact">Uang Pas</button>${[5e4,1e5,2e5].map(g=>U`<button class="btn ghost sm" data-a="amt" data-v="${g}">${Yn(g)}</button>`)}</div>
          <div id="change" class="change"></div></div>`:r==="qris"?p=U`<div class="qrpay"><div class="qrbox sm">${xi(`QRIS|${e().settings.name}|${M.label}|${_.total}`)}</div><p class="hint">Tunjukkan ke tamu. Konfirmasi hanya setelah dana terlihat masuk di aplikasi bank/merchant.<br><b>Demo:</b> QR ini contoh, belum terhubung payment gateway.</p></div>`:p=U`<label class="field"><span>No. referensi / approval (opsional)</span><input id="rf" class="input" maxlength="60" value="${c}" placeholder="${r==="card"?"6 digit kode approval EDC":"ID transaksi e-wallet"}"></label>`,Rt(dt("#mblock"),p),b()}function b(){let M=d(),_=dt("#paybtn");if(!M||!_)return;let p=De(M.orders,f(),e().settings.rounding);if(r==="cash"){let g=Number(l)||0,E=dt("#change");E&&(E.className="change "+(g>=p.total?"ok":g?"bad":""),E.textContent=g>=p.total?`Kembalian ${Kt(g-p.total)}`:g?`Kurang ${Kt(p.total-g)}`:"Masukkan uang yang diterima"),_.disabled=!(g>=p.total)}else _.disabled=!1}function C(){w(),m()}let x=[be(i,"click","[data-a]",async(M,_)=>{let p=_.dataset.a;if(p==="tab")n=_.dataset.v,s=null,C();else if(p==="sel")s=_.dataset.k,l="",c="",C(),dt("#kr").scrollIntoView({behavior:"smooth",block:"start"});else if(p==="method")r=_.dataset.m,i.querySelectorAll(".mbtn").forEach(g=>g.classList.toggle("on",g.dataset.m===r)),T();else if(p==="amt"){let g=d();if(!g)return;let E=De(g.orders,f(),e().settings.rounding);l=String(_.dataset.v==="exact"?E.total:_.dataset.v),dt("#rv").value=l,b()}else if(p==="cancelorder"){let g=await xr("Batalkan pesanan","Alasan pembatalan",{placeholder:"mis. tamu berubah pikiran",okLabel:"Batalkan pesanan"});if(!g)return;let E=await Wt({type:"ORDER_CANCEL",id:_.dataset.id,reason:g});E.ok?Et("Pesanan dibatalkan","ok"):Et(E.error,"err")}else if(p==="reprint"){let g=e().payments.find(E=>E.id===_.dataset.id);g&&go(e(),g)}else if(p==="pay"){let g=d();if(!g)return;let E=De(g.orders,f(),e().settings.rounding);_.disabled=!0;let P=await Wt({type:"ORDER_PAY",id:Ye("p"),ids:g.orders.map(F=>F.id),method:r,received:r==="cash"?Number(l):void 0,discount:f(),ref:r==="cash"||r==="qris"?"":dt("#rf")?dt("#rf").value:"",by:"kasir",expectedTotal:E.total});if(!P.ok)return _.disabled=!1,Et(P.error,"err");let L=P.state.payments.find(F=>F.id===P.result.paymentId);s=null,l="",c="",o="",C(),En("new"),L&&In().auto.struk&&Mi("struk-"+L.id)&&go(e(),L),L&&Le({title:"Pembayaran Berhasil \u2713",body:U`<div class="receipt-wrap">${Af(e(),L)}</div>${L.method==="cash"?U`<p class="change ok big">Kembalian ${Kt(L.change)}</p>`:""}`,actions:[{label:"Tutup",kind:"ghost"},{label:"\u{1F5A8}\uFE0F Cetak Struk",kind:"primary",onClick:()=>(go(e(),L),!1)}]})}}),be(i,"input","#dv",(M,_)=>{o=_.value,S()}),be(i,"change","#dt",(M,_)=>{a=_.value,S()}),be(i,"input","#rv",(M,_)=>{l=_.value,b()}),be(i,"input","#rf",(M,_)=>{c=_.value})];return C(),{update(M){let _=Qn(M).length;_>u&&(En("new"),Et("Tagihan baru menunggu pembayaran","info")),u=_,w();let p=d();(n==="hist"||v(p)!==h||!p&&s)&&m()},destroy(){x.forEach(M=>M())}}}};function Oh(i,t){let e=[{t:"center",v:$i().name},{t:"big",v:t.no},{t:"center",v:ro(i,t)},{t:"center",v:new Date(t.ts.created).toLocaleString("id-ID")},{t:"line"}];for(let n of t.items)e.push({t:"text",v:n.qty+"x "+n.name}),n.note&&e.push({t:"text",v:"   > "+n.note});return t.note&&e.push({t:"line"},{t:"text",v:"Catatan: "+t.note}),t.customer&&e.push({t:"text",v:"a.n. "+t.customer}),e}var Fh={title:"Dapur",theme:"dark",layout:"shell",staff:!0,mount(i){let t=()=>Nt.state,e=Kn(t()).length;for(let l of Kn(t()))Mi("dapur-"+l.id);let n=()=>{if(In().auto.dapur)for(let l of Kn(t()))Mi("dapur-"+l.id)&&bi(Oh(t(),l)).then(c=>{c.ok||Et("Printer: "+c.error,"err")})};Rt(i,U`<div class="kd">
      <div class="kd-bar"><div id="kd-stats"></div><button class="btn ghost" data-a="stock">📦 Stok Menu</button></div>
      <div class="kd-cols">
        <section class="kd-col"><h2>Masuk <em id="c1"></em></h2><div id="col1" class="kd-list"></div></section>
        <section class="kd-col"><h2>Diproses <em id="c2"></em></h2><div id="col2" class="kd-list"></div></section>
        <section class="kd-col"><h2>Siap Diantar <em id="c3"></em></h2><div id="col3" class="kd-list"></div></section>
      </div></div>`);let s=(l,c)=>{let h=t();return U`<article class="kt ${c}"><header><b>${l.no}</b><span class="where ${l.type}">${ro(h,l)}</span><span class="t">${Ve(jn(l,h),h.settings.targetMin)}</span></header>
        <ul>${l.items.map(u=>U`<li><b>${u.qty}×</b> ${u.emoji} ${u.name}${u.note?U`<em class="inote">${u.note}</em>`:""}</li>`)}</ul>
        ${l.note?U`<p class="onote">📝 ${l.note}</p>`:""}${l.customer?U`<p class="cust">a.n. ${l.customer}</p>`:""}
        <footer>${c==="c1"?U`<button class="btn warn lg" data-a="cook" data-id="${l.id}">🔥 Mulai Masak</button><button class="btn ghost sm" data-a="cancel" data-id="${l.id}">Batalkan</button><button class="btn ghost sm" data-a="print" data-id="${l.id}" aria-label="Cetak tiket ${l.no}">🖨️</button>`:c==="c2"?U`<button class="btn ok lg" data-a="ready" data-id="${l.id}">✓ Siap Saji</button><button class="btn ghost sm" data-a="back" data-id="${l.id}">↩</button>`:U`<span class="hint">Menunggu ${l.type==="take"?"diambil tamu":"diantar pelayan"}</span><button class="btn ghost sm" data-a="back" data-id="${l.id}">↩ Kembalikan</button>`}</footer></article>`};function r(){let l=t(),c=Kn(l),h=gh(l),u=Jn(l);dt("#c1").textContent=c.length,dt("#c2").textContent=h.length,dt("#c3").textContent=u.length;let d=vh(l);Rt(dt("#kd-stats"),U`<span class="kd-pill">Target saji <b>${l.settings.targetMin} mnt</b></span>${l.settings.payFirst?U`<span class="kd-pill ${d?"a":""}">💳 Menunggu pembayaran <b>${d}</b></span>`:""}
        <span class="kd-pill">Mode: <b>${l.settings.payFirst?"Bayar di depan":"Bayar setelah makan"}</b></span>`),Rt(dt("#col1"),c.length?c.map(f=>s(f,"c1")):U`<p class="kd-empty">Tidak ada tiket masuk</p>`),Rt(dt("#col2"),h.length?h.map(f=>s(f,"c2")):U`<p class="kd-empty">Belum ada yang dimasak</p>`),Rt(dt("#col3"),u.length?u.map(f=>s(f,"c3")):U`<p class="kd-empty">—</p>`)}let a=be(i,"click","[data-a]",async(l,c)=>{let h=c.dataset.a,u=c.dataset.id,d;if(h==="cook")d=await Wt({type:"ORDER_STATUS",id:u,to:"cooking"});else if(h==="ready")d=await Wt({type:"ORDER_STATUS",id:u,to:"ready"}),d.ok&&En("ready");else if(h==="back")d=await Wt({type:"ORDER_REWIND",id:u});else if(h==="cancel"){let f=await xr("Batalkan pesanan","Alasan (mis. bahan habis)",{okLabel:"Batalkan pesanan"});if(!f)return;d=await Wt({type:"ORDER_CANCEL",id:u,reason:"Dapur: "+f})}else{if(h==="stock")return o();if(h==="print"){let f=t().orders.find(v=>v.id===u);if(f){let v=await bi(Oh(t(),f));v.ok||Et("Printer: "+v.error,"err")}return}}d&&!d.ok&&Et(d.error,"err")});function o(){let l=t();Le({title:"Stok Menu \u2014 tandai yang habis",wide:!0,body:U`<div class="stock">${l.cats.map(c=>{let h=l.menu.filter(u=>u.cat===c);return h.length?U`<h4>${c}</h4><div class="stock-g">${h.map(u=>U`<button class="stk ${u.avail?"":"off"}" data-id="${u.id}"><span>${u.emoji} ${u.name}</span><b>${u.avail?"Tersedia":"HABIS"}</b></button>`)}</div>`:""})}</div>`,actions:[{label:"Selesai",kind:"primary"}],onMount:c=>c.addEventListener("click",async h=>{let u=h.target.closest(".stk");if(!u)return;let d=t().menu.find(w=>w.id===u.dataset.id);if(!d)return;let f=await Wt({type:"MENU_AVAIL",id:d.id,avail:!d.avail});if(!f.ok)return Et(f.error,"err");let v=t().menu.find(w=>w.id===d.id);u.classList.toggle("off",!v.avail),u.querySelector("b").textContent=v.avail?"Tersedia":"HABIS"})})}return r(),{update(l){let c=Kn(l).length;c>e&&En("new"),e=c,r(),n()},destroy:a}}};var Bh={title:"Pelayan",theme:"light",layout:"shell",staff:!0,mount(i){let t=()=>Nt.state,e=Jn(t()).length;Rt(i,U`<div class="pl">
      <section><h2>🔔 Siap Diantar <em id="n1"></em></h2><div id="s1" class="pl-grid"></div></section>
      <section><h2>🛍️ Bawa Pulang Siap <em id="n2"></em></h2><div id="s2" class="pl-grid"></div></section>
      <section><h2>🍽️ Sedang Makan <em id="n3"></em></h2><div id="s3" class="pl-grid"></div></section>
      <section><h2>🧹 Perlu Dibersihkan <em id="n4"></em></h2><div id="s4" class="pl-grid"></div></section></div>`);let n=a=>U`<ul class="pl-items">${a.items.map(o=>U`<li><b>${o.qty}×</b> ${o.name}${o.note?U` <em>(${o.note})</em>`:""}</li>`)}</ul>`;function s(){let a=t(),o=Jn(a),l=o.filter(d=>d.type==="dine"),c=o.filter(d=>d.type==="take"),h=a.orders.filter(d=>d.type==="dine"&&d.status==="served").sort((d,f)=>d.ts.served-f.ts.served),u=br(a);dt("#n1").textContent=l.length||"",dt("#n2").textContent=c.length||"",dt("#n3").textContent=h.length||"",dt("#n4").textContent=u.length||"",Rt(dt("#s1"),l.length?l.map(d=>U`<article class="plc ready"><header><b>Meja ${te(a,d.tableId).no}</b><span>${d.no} · siap ${Ve(d.ts.ready)}</span></header>${n(d)}<button class="btn ok lg" data-a="serve" data-id="${d.id}">✓ Sudah Disajikan</button></article>`):U`<p class="empty">Tidak ada pesanan yang menunggu diantar.</p>`),Rt(dt("#s2"),c.length?c.map(d=>U`<article class="plc take"><header><b>${d.no}</b><span>${d.customer||"Tanpa nama"} · siap ${Ve(d.ts.ready)}</span></header>${n(d)}${d.paid?"":U`<p class="msg bad">Belum dibayar — arahkan ke kasir</p>`}<button class="btn ok lg" data-a="serve" data-id="${d.id}" ${d.paid?"":"disabled"}>✓ Diserahkan ke Tamu</button></article>`):U`<p class="empty">—</p>`),Rt(dt("#s3"),h.length?h.map(d=>U`<article class="plc eat"><header><b>Meja ${te(a,d.tableId).no}</b><span>${d.no} · tersaji ${sn(d.ts.served)} (${Ve(d.ts.served)})</span></header>
        ${d.paid?U`<button class="btn primary" data-a="done" data-id="${d.id}">Tamu Selesai & Meja Ditinggalkan</button>`:U`<p class="msg bad">Belum dibayar</p><a class="btn ghost" href="#/kasir?pay=${d.id}">Ke Kasir →</a>`}</article>`):U`<p class="empty">—</p>`),Rt(dt("#s4"),u.length?u.map(d=>U`<button class="btn rose xl" data-a="clean" data-id="${d.id}">🧹 Meja ${d.no} sudah bersih</button>`):U`<p class="empty">Semua meja bersih. ✨</p>`)}let r=be(i,"click","[data-a]",async(a,o)=>{let l=o.dataset.a,c=o.dataset.id;o.disabled=!0;let h;l==="serve"?h=await Wt({type:"ORDER_STATUS",id:c,to:"served"}):l==="done"?h=await Wt({type:"ORDER_STATUS",id:c,to:"done"}):l==="clean"&&(h=await Wt({type:"TABLE_CLEAN",tableId:c})),h&&!h.ok&&(Et(h.error,"err"),o.disabled=!1)});return s(),{update(a){let o=Jn(a).length;o>e&&En("ready"),e=o,s()},destroy:r}}};var Ei={w:24,d:16},Rf={round:[1.9,1.9],square:[1.9,1.9],long:[3.5,1.5]},Cf=(i,t)=>[(i+12)/Ei.w*100,(t+8)/Ei.d*100];function Ar(i,{selected:t=null,filter:e=null,zone:n=null,editable:s=!1}={}){return U`<div class="denah ${s?"edit":""}" data-room>
    <div class="dz indoor"><span>INDOOR</span></div><div class="dz teras"><span>TERAS</span></div>
    <div class="dk">🍳 DAPUR</div><div class="dc">💳 KASIR</div><div class="dd">⬇ PINTU MASUK</div>
    ${i.tables.map(r=>{let a=nn(i,r),o=un[a.status],[l,c]=Rf[r.shape],[h,u]=Cf(r.x,r.z),d=e&&e!==a.status||n&&r.zone!==n,f=(i.zones||[]).find(v=>v.name===r.zone);return U`<button class="dt ${r.shape} ${t===r.id?"sel":""} ${d?"dim":""} ${a.hasReady?"bell":""}" data-tid="${r.id}" title="Meja ${r.no} · ${r.zone}"
        style="left:${h}%;top:${u}%;width:${l/Ei.w*100}%;height:${c/Ei.d*100}%;--c:${o.color};transform:translate(-50%,-50%) rotate(${r.rot}deg)">
        <b>${r.no}</b><small>${s?(f?f.icon+" ":"")+r.seats+" kursi":o.emoji}</small>${!s&&a.since?U`<em>${Ve(a.since)}</em>`:""}</button>`})}</div>`}var zi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Hi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Pf=0,zh=1,If=2;var ju=1,bc=2,On=3,ui=0,$e=1,We=2,ci=0,gs=1,Hh=2,Vh=3,Gh=4,Df=5,Di=100,Lf=101,Uf=102,Nf=103,kf=104,Of=200,Ff=201,Bf=202,zf=203,Ko=204,Jo=205,Hf=206,Vf=207,Gf=208,Wf=209,$f=210,Xf=211,qf=212,Yf=213,Zf=214,Qo=0,tl=1,el=2,xs=3,nl=4,il=5,sl=6,rl=7,Ku=0,jf=1,Kf=2,hi=0,Jf=1,Qf=2,tp=3,Mc=4,ep=5,np=6,ip=7;var Ju=300,bs=301,Ms=302,al=303,ol=304,Oa=306,Ss=1e3,Ui=1001,ll=1002,_n=1003,sp=1004;var Rr=1005;var Tn=1006,vo=1007;var Ni=1008;var Vn=1009,Qu=1010,td=1011,er=1012,Sc=1013,ki=1014,Fn=1015,ur=1016,Ec=1017,wc=1018,Es=1020,ed=35902,nd=1021,id=1022,vn=1023,sd=1024,rd=1025,vs=1026,ws=1027,ad=1028,Tc=1029,od=1030,Ac=1031;var Rc=1033,ta=33776,ea=33777,na=33778,ia=33779,cl=35840,hl=35841,ul=35842,dl=35843,fl=36196,pl=37492,ml=37496,gl=37808,vl=37809,_l=37810,yl=37811,xl=37812,bl=37813,Ml=37814,Sl=37815,El=37816,wl=37817,Tl=37818,Al=37819,Rl=37820,Cl=37821,sa=36492,Pl=36494,Il=36495,ld=36283,Dl=36284,Ll=36285,Ul=36286;var ra=2300,Nl=2301,_o=2302,Wh=2400,$h=2401,Xh=2402;var rp=3200,ap=3201;var cd=0,op=1,oi="",Ge="srgb",Ps="srgb-linear",Fa="linear",le="srgb";var Ki=7680;var qh=519,lp=512,cp=513,hp=514,hd=515,up=516,dp=517,fp=518,pp=519,kl=35044;var Yh="300 es",Bn=2e3,aa=2001,Gn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ue=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zh=1234567,js=Math.PI/180,nr=180/Math.PI;function zn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ue[i&255]+Ue[i>>8&255]+Ue[i>>16&255]+Ue[i>>24&255]+"-"+Ue[t&255]+Ue[t>>8&255]+"-"+Ue[t>>16&15|64]+Ue[t>>24&255]+"-"+Ue[e&63|128]+Ue[e>>8&255]+"-"+Ue[e>>16&255]+Ue[e>>24&255]+Ue[n&255]+Ue[n>>8&255]+Ue[n>>16&255]+Ue[n>>24&255]).toLowerCase()}function Ee(i,t,e){return Math.max(t,Math.min(e,i))}function Cc(i,t){return(i%t+t)%t}function mp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function gp(i,t,e){return i!==t?(e-i)/(t-i):0}function Ks(i,t,e){return(1-e)*i+e*t}function vp(i,t,e,n){return Ks(i,t,1-Math.exp(-e*n))}function _p(i,t=1){return t-Math.abs(Cc(i,t*2)-t)}function yp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function xp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function bp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Mp(i,t){return i+Math.random()*(t-i)}function Sp(i){return i*(.5-Math.random())}function Ep(i){i!==void 0&&(Zh=i);let t=Zh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function wp(i){return i*js}function Tp(i){return i*nr}function Ap(i){return(i&i-1)===0&&i!==0}function Rp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Cp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Pp(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),f=r((n-t)/2),v=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*v,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*v,o*c);break;case"ZYZ":i.set(l*v,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function gn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ae(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ud={DEG2RAD:js,RAD2DEG:nr,generateUUID:zn,clamp:Ee,euclideanModulo:Cc,mapLinear:mp,inverseLerp:gp,lerp:Ks,damp:vp,pingpong:_p,smoothstep:yp,smootherstep:xp,randInt:bp,randFloat:Mp,randFloatSpread:Sp,seededRandom:Ep,degToRad:wp,radToDeg:Tp,isPowerOfTwo:Ap,ceilPowerOfTwo:Rp,floorPowerOfTwo:Cp,setQuaternionFromProperEuler:Pp,normalize:ae,denormalize:gn},ut=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Yt=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],v=n[8],w=s[0],y=s[3],m=s[6],S=s[1],T=s[4],b=s[7],C=s[2],x=s[5],M=s[8];return r[0]=a*w+o*S+l*C,r[3]=a*y+o*T+l*x,r[6]=a*m+o*b+l*M,r[1]=c*w+h*S+u*C,r[4]=c*y+h*T+u*x,r[7]=c*m+h*b+u*M,r[2]=d*w+f*S+v*C,r[5]=d*y+f*T+v*x,r[8]=d*m+f*b+v*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,v=e*u+n*d+s*f;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/v;return t[0]=u*w,t[1]=(s*c-h*n)*w,t[2]=(o*n-s*a)*w,t[3]=d*w,t[4]=(h*e-s*l)*w,t[5]=(s*r-o*e)*w,t[6]=f*w,t[7]=(n*l-c*e)*w,t[8]=(a*e-n*r)*w,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(yo.makeScale(t,e)),this}rotate(t){return this.premultiply(yo.makeRotation(-t)),this}translate(t,e){return this.premultiply(yo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},yo=new Yt;function dd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function oa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ip(){let i=oa("canvas");return i.style.display="block",i}var jh={};function Ys(i){i in jh||(jh[i]=!0,console.warn(i))}function Dp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Lp(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Up(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ee={enabled:!0,workingColorSpace:Ps,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===le&&(i.r=Hn(i.r),i.g=Hn(i.g),i.b=Hn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===le&&(i.r=_s(i.r),i.g=_s(i.g),i.b=_s(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===oi?Fa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Hn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function _s(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Kh=[.64,.33,.3,.6,.15,.06],Jh=[.2126,.7152,.0722],Qh=[.3127,.329],tu=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),eu=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ee.define({[Ps]:{primaries:Kh,whitePoint:Qh,transfer:Fa,toXYZ:tu,fromXYZ:eu,luminanceCoefficients:Jh,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:Kh,whitePoint:Qh,transfer:le,toXYZ:tu,fromXYZ:eu,luminanceCoefficients:Jh,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}});var Ji,Ol=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ji===void 0&&(Ji=oa("canvas")),Ji.width=t.width,Ji.height=t.height;let n=Ji.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ji}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=oa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Hn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Hn(e[n]/255)*255):e[n]=Hn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Np=0,la=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=zn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(xo(s[a].image)):r.push(xo(s[a]))}else r=xo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function xo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ol.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var kp=0,Qe=class i extends Gn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ui,s=Ui,r=Tn,a=Ni,o=vn,l=Vn,c=i.DEFAULT_ANISOTROPY,h=oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=zn(),this.name="",this.source=new la(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ju)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ss:t.x=t.x-Math.floor(t.x);break;case Ui:t.x=t.x<0?0:1;break;case ll:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ss:t.y=t.y-Math.floor(t.y);break;case Ui:t.y=t.y<0?0:1;break;case ll:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=Ju;Qe.DEFAULT_ANISOTROPY=1;var ce=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],v=l[9],w=l[2],y=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-w)<.01&&Math.abs(v-y)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+w)<.1&&Math.abs(v+y)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,b=(f+1)/2,C=(m+1)/2,x=(h+d)/4,M=(u+w)/4,_=(v+y)/4;return T>b&&T>C?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=x/n,r=M/n):b>C?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=x/s,r=_/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=M/r,s=_/r),this.set(n,s,r,e),this}let S=Math.sqrt((y-v)*(y-v)+(u-w)*(u-w)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(y-v)/S,this.y=(u-w)/S,this.z=(d-h)/S,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fl=class extends Gn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ce(0,0,t,e),this.scissorTest=!1,this.viewport=new ce(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Qe(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new la(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wn=class extends Fl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ca=class extends Qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Bl=class extends Qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],v=r[a+2],w=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=v,t[e+3]=w;return}if(u!==w||l!==d||c!==f||h!==v){let y=1-o,m=l*d+c*f+h*v+u*w,S=m>=0?1:-1,T=1-m*m;if(T>Number.EPSILON){let C=Math.sqrt(T),x=Math.atan2(C,m*S);y=Math.sin(y*x)/C,o=Math.sin(o*x)/C}let b=o*S;if(l=l*y+d*b,c=c*y+f*b,h=h*y+v*b,u=u*y+w*b,y===1-o){let C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],v=r[a+3];return t[e]=o*v+h*u+l*f-c*d,t[e+1]=l*v+h*d+c*u-o*f,t[e+2]=c*v+h*f+o*d-l*u,t[e+3]=h*v-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*v,this._y=c*f*u-d*h*v,this._z=c*h*v+d*f*u,this._w=c*h*u-d*f*v;break;case"YXZ":this._x=d*h*u+c*f*v,this._y=c*f*u-d*h*v,this._z=c*h*v-d*f*u,this._w=c*h*u+d*f*v;break;case"ZXY":this._x=d*h*u-c*f*v,this._y=c*f*u+d*h*v,this._z=c*h*v+d*f*u,this._w=c*h*u-d*f*v;break;case"ZYX":this._x=d*h*u-c*f*v,this._y=c*f*u+d*h*v,this._z=c*h*v-d*f*u,this._w=c*h*u+d*f*v;break;case"YZX":this._x=d*h*u+c*f*v,this._y=c*f*u+d*h*v,this._z=c*h*v-d*f*u,this._w=c*h*u-d*f*v;break;case"XZY":this._x=d*h*u-c*f*v,this._y=c*f*u-d*h*v,this._z=c*h*v+d*f*u,this._w=c*h*u+d*f*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return bo.copy(this).projectOnVector(t),this.sub(bo)}reflect(t){return this.sub(bo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bo=new k,nu=new yn,Oi=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,dn):dn.fromBufferAttribute(r,a),dn.applyMatrix4(t.matrixWorld),this.expandByPoint(dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Cr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Cr.copy(n.boundingBox)),Cr.applyMatrix4(t.matrixWorld),this.union(Cr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,dn),dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zs),Pr.subVectors(this.max,zs),Qi.subVectors(t.a,zs),ts.subVectors(t.b,zs),es.subVectors(t.c,zs),ei.subVectors(ts,Qi),ni.subVectors(es,ts),wi.subVectors(Qi,es);let e=[0,-ei.z,ei.y,0,-ni.z,ni.y,0,-wi.z,wi.y,ei.z,0,-ei.x,ni.z,0,-ni.x,wi.z,0,-wi.x,-ei.y,ei.x,0,-ni.y,ni.x,0,-wi.y,wi.x,0];return!Mo(e,Qi,ts,es,Pr)||(e=[1,0,0,0,1,0,0,0,1],!Mo(e,Qi,ts,es,Pr))?!1:(Ir.crossVectors(ei,ni),e=[Ir.x,Ir.y,Ir.z],Mo(e,Qi,ts,es,Pr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Dn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Dn=[new k,new k,new k,new k,new k,new k,new k,new k],dn=new k,Cr=new Oi,Qi=new k,ts=new k,es=new k,ei=new k,ni=new k,wi=new k,zs=new k,Pr=new k,Ir=new k,Ti=new k;function Mo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ti.fromArray(i,r);let o=s.x*Math.abs(Ti.x)+s.y*Math.abs(Ti.y)+s.z*Math.abs(Ti.z),l=t.dot(Ti),c=e.dot(Ti),h=n.dot(Ti);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Op=new Oi,Hs=new k,So=new k,ir=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Op.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hs.subVectors(t,this.center);let e=Hs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Hs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(So.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hs.copy(t.center).add(So)),this.expandByPoint(Hs.copy(t.center).sub(So))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ln=new k,Eo=new k,Dr=new k,ii=new k,wo=new k,Lr=new k,To=new k,Ts=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ln)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ln.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ln.copy(this.origin).addScaledVector(this.direction,e),Ln.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Eo.copy(t).add(e).multiplyScalar(.5),Dr.copy(e).sub(t).normalize(),ii.copy(this.origin).sub(Eo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Dr),o=ii.dot(this.direction),l=-ii.dot(Dr),c=ii.lengthSq(),h=Math.abs(1-a*a),u,d,f,v;if(h>0)if(u=a*l-o,d=a*o-l,v=r*h,u>=0)if(d>=-v)if(d<=v){let w=1/h;u*=w,d*=w,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-v?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=v?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Eo).addScaledVector(Dr,d),f}intersectSphere(t,e){Ln.subVectors(t.center,this.origin);let n=Ln.dot(this.direction),s=Ln.dot(Ln)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ln)!==null}intersectTriangle(t,e,n,s,r){wo.subVectors(e,t),Lr.subVectors(n,t),To.crossVectors(wo,Lr);let a=this.direction.dot(To),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ii.subVectors(this.origin,t);let l=o*this.direction.dot(Lr.crossVectors(ii,Lr));if(l<0)return null;let c=o*this.direction.dot(wo.cross(ii));if(c<0||l+c>a)return null;let h=-o*ii.dot(To);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ve=class i{constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,v,w,y){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,v,w,y)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,v,w,y){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=v,m[11]=w,m[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ns.setFromMatrixColumn(t,0).length(),r=1/ns.setFromMatrixColumn(t,1).length(),a=1/ns.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,v=o*h,w=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+v*c,e[5]=d-w*c,e[9]=-o*l,e[2]=w-d*c,e[6]=v+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,v=c*h,w=c*u;e[0]=d+w*o,e[4]=v*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-v,e[6]=w+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,v=c*h,w=c*u;e[0]=d-w*o,e[4]=-a*u,e[8]=v+f*o,e[1]=f+v*o,e[5]=a*h,e[9]=w-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,v=o*h,w=o*u;e[0]=l*h,e[4]=v*c-f,e[8]=d*c+w,e[1]=l*u,e[5]=w*c+d,e[9]=f*c-v,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,v=o*l,w=o*c;e[0]=l*h,e[4]=w-d*u,e[8]=v*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+v,e[10]=d-w*u}else if(t.order==="XZY"){let d=a*l,f=a*c,v=o*l,w=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+w,e[5]=a*h,e[9]=f*u-v,e[2]=v*u-f,e[6]=o*h,e[10]=w*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Fp,t,Bp)}lookAt(t,e,n){let s=this.elements;return je.subVectors(t,e),je.lengthSq()===0&&(je.z=1),je.normalize(),si.crossVectors(n,je),si.lengthSq()===0&&(Math.abs(n.z)===1?je.x+=1e-4:je.z+=1e-4,je.normalize(),si.crossVectors(n,je)),si.normalize(),Ur.crossVectors(je,si),s[0]=si.x,s[4]=Ur.x,s[8]=je.x,s[1]=si.y,s[5]=Ur.y,s[9]=je.y,s[2]=si.z,s[6]=Ur.z,s[10]=je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],v=n[2],w=n[6],y=n[10],m=n[14],S=n[3],T=n[7],b=n[11],C=n[15],x=s[0],M=s[4],_=s[8],p=s[12],g=s[1],E=s[5],P=s[9],L=s[13],F=s[2],q=s[6],N=s[10],V=s[14],G=s[3],et=s[7],K=s[11],ot=s[15];return r[0]=a*x+o*g+l*F+c*G,r[4]=a*M+o*E+l*q+c*et,r[8]=a*_+o*P+l*N+c*K,r[12]=a*p+o*L+l*V+c*ot,r[1]=h*x+u*g+d*F+f*G,r[5]=h*M+u*E+d*q+f*et,r[9]=h*_+u*P+d*N+f*K,r[13]=h*p+u*L+d*V+f*ot,r[2]=v*x+w*g+y*F+m*G,r[6]=v*M+w*E+y*q+m*et,r[10]=v*_+w*P+y*N+m*K,r[14]=v*p+w*L+y*V+m*ot,r[3]=S*x+T*g+b*F+C*G,r[7]=S*M+T*E+b*q+C*et,r[11]=S*_+T*P+b*N+C*K,r[15]=S*p+T*L+b*V+C*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],v=t[3],w=t[7],y=t[11],m=t[15];return v*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*f-n*l*f)+w*(+e*l*f-e*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+y*(+e*c*u-e*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+m*(-s*o*h-e*l*u+e*o*d+s*a*u-n*a*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],v=t[12],w=t[13],y=t[14],m=t[15],S=u*y*c-w*d*c+w*l*f-o*y*f-u*l*m+o*d*m,T=v*d*c-h*y*c-v*l*f+a*y*f+h*l*m-a*d*m,b=h*w*c-v*u*c+v*o*f-a*w*f-h*o*m+a*u*m,C=v*u*l-h*w*l-v*o*d+a*w*d+h*o*y-a*u*y,x=e*S+n*T+s*b+r*C;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let M=1/x;return t[0]=S*M,t[1]=(w*d*r-u*y*r-w*s*f+n*y*f+u*s*m-n*d*m)*M,t[2]=(o*y*r-w*l*r+w*s*c-n*y*c-o*s*m+n*l*m)*M,t[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*f-n*l*f)*M,t[4]=T*M,t[5]=(h*y*r-v*d*r+v*s*f-e*y*f-h*s*m+e*d*m)*M,t[6]=(v*l*r-a*y*r-v*s*c+e*y*c+a*s*m-e*l*m)*M,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*f+e*l*f)*M,t[8]=b*M,t[9]=(v*u*r-h*w*r-v*n*f+e*w*f+h*n*m-e*u*m)*M,t[10]=(a*w*r-v*o*r+v*n*c-e*w*c-a*n*m+e*o*m)*M,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*f-e*o*f)*M,t[12]=C*M,t[13]=(h*w*s-v*u*s+v*n*d-e*w*d-h*n*y+e*u*y)*M,t[14]=(v*o*s-a*w*s-v*n*l+e*w*l+a*n*y-e*o*y)*M,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*d+e*o*d)*M,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,v=r*u,w=a*h,y=a*u,m=o*u,S=l*c,T=l*h,b=l*u,C=n.x,x=n.y,M=n.z;return s[0]=(1-(w+m))*C,s[1]=(f+b)*C,s[2]=(v-T)*C,s[3]=0,s[4]=(f-b)*x,s[5]=(1-(d+m))*x,s[6]=(y+S)*x,s[7]=0,s[8]=(v+T)*M,s[9]=(y-S)*M,s[10]=(1-(d+w))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ns.set(s[0],s[1],s[2]).length(),a=ns.set(s[4],s[5],s[6]).length(),o=ns.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],fn.copy(this);let c=1/r,h=1/a,u=1/o;return fn.elements[0]*=c,fn.elements[1]*=c,fn.elements[2]*=c,fn.elements[4]*=h,fn.elements[5]*=h,fn.elements[6]*=h,fn.elements[8]*=u,fn.elements[9]*=u,fn.elements[10]*=u,e.setFromRotationMatrix(fn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Bn){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),f,v;if(o===Bn)f=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===aa)f=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Bn){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),d=(e+t)*c,f=(n+s)*h,v,w;if(o===Bn)v=(a+r)*u,w=-2*u;else if(o===aa)v=r*u,w=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=w,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ns=new k,fn=new ve,Fp=new k(0,0,0),Bp=new k(1,1,1),si=new k,Ur=new k,je=new k,iu=new ve,su=new yn,An=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ee(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return iu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(iu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return su.setFromEuler(this),this.setFromQuaternion(su,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};An.DEFAULT_ORDER="XYZ";var sr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},zp=0,ru=new k,is=new yn,Un=new ve,Nr=new k,Vs=new k,Hp=new k,Vp=new yn,au=new k(1,0,0),ou=new k(0,1,0),lu=new k(0,0,1),cu={type:"added"},Gp={type:"removed"},ss={type:"childadded",child:null},Ao={type:"childremoved",child:null},Fe=class i extends Gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new An,n=new yn,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new Yt}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.multiply(is),this}rotateOnWorldAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.premultiply(is),this}rotateX(t){return this.rotateOnAxis(au,t)}rotateY(t){return this.rotateOnAxis(ou,t)}rotateZ(t){return this.rotateOnAxis(lu,t)}translateOnAxis(t,e){return ru.copy(t).applyQuaternion(this.quaternion),this.position.add(ru.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(au,t)}translateY(t){return this.translateOnAxis(ou,t)}translateZ(t){return this.translateOnAxis(lu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Un.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Nr.copy(t):Nr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Un.lookAt(Vs,Nr,this.up):Un.lookAt(Nr,Vs,this.up),this.quaternion.setFromRotationMatrix(Un),s&&(Un.extractRotation(s.matrixWorld),is.setFromRotationMatrix(Un),this.quaternion.premultiply(is.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(cu),ss.child=t,this.dispatchEvent(ss),ss.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Gp),Ao.child=t,this.dispatchEvent(Ao),Ao.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Un.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Un.multiply(t.parent.matrixWorld)),t.applyMatrix4(Un),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(cu),ss.child=t,this.dispatchEvent(ss),ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,t,Hp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,Vp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),v=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Fe.DEFAULT_UP=new k(0,1,0);Fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pn=new k,Nn=new k,Ro=new k,kn=new k,rs=new k,as=new k,hu=new k,Co=new k,Po=new k,Io=new k,Do=new ce,Lo=new ce,Uo=new ce,li=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),pn.subVectors(t,e),s.cross(pn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){pn.subVectors(s,e),Nn.subVectors(n,e),Ro.subVectors(t,e);let a=pn.dot(pn),o=pn.dot(Nn),l=pn.dot(Ro),c=Nn.dot(Nn),h=Nn.dot(Ro),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,v=(a*h-o*l)*d;return r.set(1-f-v,v,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,kn)===null?!1:kn.x>=0&&kn.y>=0&&kn.x+kn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,kn.x),l.addScaledVector(a,kn.y),l.addScaledVector(o,kn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Do.setScalar(0),Lo.setScalar(0),Uo.setScalar(0),Do.fromBufferAttribute(t,e),Lo.fromBufferAttribute(t,n),Uo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Do,r.x),a.addScaledVector(Lo,r.y),a.addScaledVector(Uo,r.z),a}static isFrontFacing(t,e,n,s){return pn.subVectors(n,e),Nn.subVectors(t,e),pn.cross(Nn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pn.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),pn.cross(Nn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;rs.subVectors(s,n),as.subVectors(r,n),Co.subVectors(t,n);let l=rs.dot(Co),c=as.dot(Co);if(l<=0&&c<=0)return e.copy(n);Po.subVectors(t,s);let h=rs.dot(Po),u=as.dot(Po);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(rs,a);Io.subVectors(t,r);let f=rs.dot(Io),v=as.dot(Io);if(v>=0&&f<=v)return e.copy(r);let w=f*c-l*v;if(w<=0&&c>=0&&v<=0)return o=c/(c-v),e.copy(n).addScaledVector(as,o);let y=h*v-f*u;if(y<=0&&u-h>=0&&f-v>=0)return hu.subVectors(r,s),o=(u-h)/(u-h+(f-v)),e.copy(s).addScaledVector(hu,o);let m=1/(y+w+d);return a=w*m,o=d*m,e.copy(n).addScaledVector(rs,a).addScaledVector(as,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},fd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},kr={h:0,s:0,l:0};function No(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var $t=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ee.workingColorSpace){if(t=Cc(t,1),e=Ee(e,0,1),n=Ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=No(a,r,t+1/3),this.g=No(a,r,t),this.b=No(a,r,t-1/3)}return ee.toWorkingColorSpace(this,s),this}setStyle(t,e=Ge){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){let n=fd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hn(t.r),this.g=Hn(t.g),this.b=Hn(t.b),this}copyLinearToSRGB(t){return this.r=_s(t.r),this.g=_s(t.g),this.b=_s(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return ee.fromWorkingColorSpace(Ne.copy(this),t),Math.round(Ee(Ne.r*255,0,255))*65536+Math.round(Ee(Ne.g*255,0,255))*256+Math.round(Ee(Ne.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.fromWorkingColorSpace(Ne.copy(this),e);let n=Ne.r,s=Ne.g,r=Ne.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.fromWorkingColorSpace(Ne.copy(this),e),t.r=Ne.r,t.g=Ne.g,t.b=Ne.b,t}getStyle(t=Ge){ee.fromWorkingColorSpace(Ne.copy(this),t);let e=Ne.r,n=Ne.g,s=Ne.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ri),this.setHSL(ri.h+t,ri.s+e,ri.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ri),t.getHSL(kr);let n=Ks(ri.h,kr.h,e),s=Ks(ri.s,kr.s,e),r=Ks(ri.l,kr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ne=new $t;$t.NAMES=fd;var Wp=0,di=class extends Gn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=zn(),this.name="",this.blending=gs,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ko,this.blendDst=Jo,this.blendEquation=Di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ki,this.stencilZFail=Ki,this.stencilZPass=Ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==gs&&(n.blending=this.blending),this.side!==ui&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ko&&(n.blendSrc=this.blendSrc),this.blendDst!==Jo&&(n.blendDst=this.blendDst),this.blendEquation!==Di&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==xs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ki&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ki&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ki&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},xn=class extends di{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Ku,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Se=new k,Or=new ut,Je=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=kl,this.updateRanges=[],this.gpuType=Fn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Or.fromBufferAttribute(this,e),Or.applyMatrix3(t),this.setXY(e,Or.x,Or.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=gn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ae(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=gn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=gn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=gn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=gn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),s=ae(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),s=ae(s,this.array),r=ae(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==kl&&(t.usage=this.usage),t}};var ha=class extends Je{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ua=class extends Je{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ye=class extends Je{constructor(t,e,n){super(new Float32Array(t),e,n)}},$p=0,an=new ve,ko=new Fe,os=new k,Ke=new Oi,Gs=new Oi,Pe=new k,tn=class i extends Gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(dd(t)?ua:ha)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return an.makeRotationFromQuaternion(t),this.applyMatrix4(an),this}rotateX(t){return an.makeRotationX(t),this.applyMatrix4(an),this}rotateY(t){return an.makeRotationY(t),this.applyMatrix4(an),this}rotateZ(t){return an.makeRotationZ(t),this.applyMatrix4(an),this}translate(t,e,n){return an.makeTranslation(t,e,n),this.applyMatrix4(an),this}scale(t,e,n){return an.makeScale(t,e,n),this.applyMatrix4(an),this}lookAt(t){return ko.lookAt(t),ko.updateMatrix(),this.applyMatrix4(ko.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ye(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ke.setFromBufferAttribute(r),this.morphTargetsRelative?(Pe.addVectors(this.boundingBox.min,Ke.min),this.boundingBox.expandByPoint(Pe),Pe.addVectors(this.boundingBox.max,Ke.max),this.boundingBox.expandByPoint(Pe)):(this.boundingBox.expandByPoint(Ke.min),this.boundingBox.expandByPoint(Ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ir);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(Ke.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Gs.setFromBufferAttribute(o),this.morphTargetsRelative?(Pe.addVectors(Ke.min,Gs.min),Ke.expandByPoint(Pe),Pe.addVectors(Ke.max,Gs.max),Ke.expandByPoint(Pe)):(Ke.expandByPoint(Gs.min),Ke.expandByPoint(Gs.max))}Ke.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Pe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Pe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Pe.fromBufferAttribute(o,c),l&&(os.fromBufferAttribute(t,c),Pe.add(os)),s=Math.max(s,n.distanceToSquared(Pe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Je(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let _=0;_<n.count;_++)o[_]=new k,l[_]=new k;let c=new k,h=new k,u=new k,d=new ut,f=new ut,v=new ut,w=new k,y=new k;function m(_,p,g){c.fromBufferAttribute(n,_),h.fromBufferAttribute(n,p),u.fromBufferAttribute(n,g),d.fromBufferAttribute(r,_),f.fromBufferAttribute(r,p),v.fromBufferAttribute(r,g),h.sub(c),u.sub(c),f.sub(d),v.sub(d);let E=1/(f.x*v.y-v.x*f.y);isFinite(E)&&(w.copy(h).multiplyScalar(v.y).addScaledVector(u,-f.y).multiplyScalar(E),y.copy(u).multiplyScalar(f.x).addScaledVector(h,-v.x).multiplyScalar(E),o[_].add(w),o[p].add(w),o[g].add(w),l[_].add(y),l[p].add(y),l[g].add(y))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let _=0,p=S.length;_<p;++_){let g=S[_],E=g.start,P=g.count;for(let L=E,F=E+P;L<F;L+=3)m(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let T=new k,b=new k,C=new k,x=new k;function M(_){C.fromBufferAttribute(s,_),x.copy(C);let p=o[_];T.copy(p),T.sub(C.multiplyScalar(C.dot(p))).normalize(),b.crossVectors(x,p);let E=b.dot(l[_])<0?-1:1;a.setXYZW(_,T.x,T.y,T.z,E)}for(let _=0,p=S.length;_<p;++_){let g=S[_],E=g.start,P=g.count;for(let L=E,F=E+P;L<F;L+=3)M(t.getX(L+0)),M(t.getX(L+1)),M(t.getX(L+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Je(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,h=new k,u=new k;if(t)for(let d=0,f=t.count;d<f;d+=3){let v=t.getX(d+0),w=t.getX(d+1),y=t.getX(d+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,w),a.fromBufferAttribute(e,y),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,w),c.fromBufferAttribute(n,y),o.add(h),l.add(h),c.add(h),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(w,l.x,l.y,l.z),n.setXYZ(y,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Pe.fromBufferAttribute(t,e),Pe.normalize(),t.setXYZ(e,Pe.x,Pe.y,Pe.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,v=0;for(let w=0,y=l.length;w<y;w++){o.isInterleavedBufferAttribute?f=l[w]*o.data.stride+o.offset:f=l[w]*h;for(let m=0;m<h;m++)d[v++]=c[f++]}return new Je(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},uu=new ve,Ai=new Ts,Fr=new ir,du=new k,Br=new k,zr=new k,Hr=new k,Oo=new k,Vr=new k,fu=new k,Gr=new k,Ot=class extends Fe{constructor(t=new tn,e=new xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Vr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Oo.fromBufferAttribute(u,t),a?Vr.addScaledVector(Oo,h):Vr.addScaledVector(Oo.sub(e),h))}e.add(Vr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fr.copy(n.boundingSphere),Fr.applyMatrix4(r),Ai.copy(t.ray).recast(t.near),!(Fr.containsPoint(Ai.origin)===!1&&(Ai.intersectSphere(Fr,du)===null||Ai.origin.distanceToSquared(du)>(t.far-t.near)**2))&&(uu.copy(r).invert(),Ai.copy(t.ray).applyMatrix4(uu),!(n.boundingBox!==null&&Ai.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ai)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,w=d.length;v<w;v++){let y=d[v],m=a[y.materialIndex],S=Math.max(y.start,f.start),T=Math.min(o.count,Math.min(y.start+y.count,f.start+f.count));for(let b=S,C=T;b<C;b+=3){let x=o.getX(b),M=o.getX(b+1),_=o.getX(b+2);s=Wr(this,m,t,n,c,h,u,x,M,_),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{let v=Math.max(0,f.start),w=Math.min(o.count,f.start+f.count);for(let y=v,m=w;y<m;y+=3){let S=o.getX(y),T=o.getX(y+1),b=o.getX(y+2);s=Wr(this,a,t,n,c,h,u,S,T,b),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,w=d.length;v<w;v++){let y=d[v],m=a[y.materialIndex],S=Math.max(y.start,f.start),T=Math.min(l.count,Math.min(y.start+y.count,f.start+f.count));for(let b=S,C=T;b<C;b+=3){let x=b,M=b+1,_=b+2;s=Wr(this,m,t,n,c,h,u,x,M,_),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{let v=Math.max(0,f.start),w=Math.min(l.count,f.start+f.count);for(let y=v,m=w;y<m;y+=3){let S=y,T=y+1,b=y+2;s=Wr(this,a,t,n,c,h,u,S,T,b),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}}};function Xp(i,t,e,n,s,r,a,o){let l;if(t.side===$e?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ui,o),l===null)return null;Gr.copy(o),Gr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Gr);return c<e.near||c>e.far?null:{distance:c,point:Gr.clone(),object:i}}function Wr(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Br),i.getVertexPosition(l,zr),i.getVertexPosition(c,Hr);let h=Xp(i,t,e,n,Br,zr,Hr,fu);if(h){let u=new k;li.getBarycoord(fu,Br,zr,Hr,u),s&&(h.uv=li.getInterpolatedAttribute(s,o,l,c,u,new ut)),r&&(h.uv1=li.getInterpolatedAttribute(r,o,l,c,u,new ut)),a&&(h.normal=li.getInterpolatedAttribute(a,o,l,c,u,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new k,materialIndex:0};li.getNormal(Br,zr,Hr,d.normal),h.face=d,h.barycoord=u}return h}var xe=class i extends tn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;v("z","y","x",-1,-1,n,e,t,a,r,0),v("z","y","x",1,-1,n,e,-t,a,r,1),v("x","z","y",1,1,t,n,e,s,a,2),v("x","z","y",1,-1,t,n,-e,s,a,3),v("x","y","z",1,-1,t,e,n,s,r,4),v("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ye(c,3)),this.setAttribute("normal",new ye(h,3)),this.setAttribute("uv",new ye(u,2));function v(w,y,m,S,T,b,C,x,M,_,p){let g=b/M,E=C/_,P=b/2,L=C/2,F=x/2,q=M+1,N=_+1,V=0,G=0,et=new k;for(let K=0;K<N;K++){let ot=K*E-L;for(let pt=0;pt<q;pt++){let Lt=pt*g-P;et[w]=Lt*S,et[y]=ot*T,et[m]=F,c.push(et.x,et.y,et.z),et[w]=0,et[y]=0,et[m]=x>0?1:-1,h.push(et.x,et.y,et.z),u.push(pt/M),u.push(1-K/_),V+=1}}for(let K=0;K<_;K++)for(let ot=0;ot<M;ot++){let pt=d+ot+q*K,Lt=d+ot+q*(K+1),Q=d+(ot+1)+q*(K+1),D=d+(ot+1)+q*K;l.push(pt,Lt,D),l.push(Lt,Q,D),G+=6}o.addGroup(f,G,p),f+=G,d+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function As(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ze(i){let t={};for(let e=0;e<i.length;e++){let n=As(i[e]);for(let s in n)t[s]=n[s]}return t}function qp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function pd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var Yp={clone:As,merge:ze},Zp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rn=class extends di{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zp,this.fragmentShader=jp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=As(t.uniforms),this.uniformsGroups=qp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},da=class extends Fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=Bn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ai=new k,pu=new ut,mu=new ut,ke=class extends da{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=nr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(js*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return nr*2*Math.atan(Math.tan(js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ai.x,ai.y).multiplyScalar(-t/ai.z),ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ai.x,ai.y).multiplyScalar(-t/ai.z)}getViewSize(t,e){return this.getViewBounds(t,pu,mu),e.subVectors(mu,pu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(js*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ls=-90,cs=1,zl=class extends Fe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ke(ls,cs,t,e);s.layers=this.layers,this.add(s);let r=new ke(ls,cs,t,e);r.layers=this.layers,this.add(r);let a=new ke(ls,cs,t,e);a.layers=this.layers,this.add(a);let o=new ke(ls,cs,t,e);o.layers=this.layers,this.add(o);let l=new ke(ls,cs,t,e);l.layers=this.layers,this.add(l);let c=new ke(ls,cs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===aa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let w=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=w,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},fa=class extends Qe{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:bs,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Hl=class extends Wn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new fa(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Tn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xe(5,5,5),r=new Rn({name:"CubemapFromEquirect",uniforms:As(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$e,blending:ci});r.uniforms.tEquirect.value=e;let a=new Ot(s,r),o=e.minFilter;return e.minFilter===Ni&&(e.minFilter=Tn),new zl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Fo=new k,Kp=new k,Jp=new Yt,mn=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Fo.subVectors(n,e).cross(Kp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Fo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Jp.getNormalMatrix(t),s=this.coplanarPoint(Fo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ri=new ir,$r=new k,rr=class{constructor(t=new mn,e=new mn,n=new mn,s=new mn,r=new mn,a=new mn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Bn){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],v=s[9],w=s[10],y=s[11],m=s[12],S=s[13],T=s[14],b=s[15];if(n[0].setComponents(l-r,d-c,y-f,b-m).normalize(),n[1].setComponents(l+r,d+c,y+f,b+m).normalize(),n[2].setComponents(l+a,d+h,y+v,b+S).normalize(),n[3].setComponents(l-a,d-h,y-v,b-S).normalize(),n[4].setComponents(l-o,d-u,y-w,b-T).normalize(),e===Bn)n[5].setComponents(l+o,d+u,y+w,b+T).normalize();else if(e===aa)n[5].setComponents(o,u,w,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ri.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ri.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ri)}intersectsSprite(t){return Ri.center.set(0,0,0),Ri.radius=.7071067811865476,Ri.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ri)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if($r.x=s.normal.x>0?t.max.x:t.min.x,$r.y=s.normal.y>0?t.max.y:t.min.y,$r.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint($r)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function md(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Qp(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,v)=>f.start-v.start);let d=0;for(let f=1;f<u.length;f++){let v=u[d],w=u[f];w.start<=v.start+v.count+1?v.count=Math.max(v.count,w.start+w.count-v.start):(++d,u[d]=w)}u.length=d+1;for(let f=0,v=u.length;f<v;f++){let w=u[f];i.bufferSubData(c,w.start*h.BYTES_PER_ELEMENT,h,w.start,w.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var fi=class i extends tn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],v=[],w=[],y=[];for(let m=0;m<h;m++){let S=m*d-a;for(let T=0;T<c;T++){let b=T*u-r;v.push(b,-S,0),w.push(0,0,1),y.push(T/o),y.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<o;S++){let T=S+c*m,b=S+c*(m+1),C=S+1+c*(m+1),x=S+1+c*m;f.push(T,b,x),f.push(b,C,x)}this.setIndex(f),this.setAttribute("position",new ye(v,3)),this.setAttribute("normal",new ye(w,3)),this.setAttribute("uv",new ye(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},tm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,em=`#ifdef USE_ALPHAHASH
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
#endif`,nm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,im=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,am=`#ifdef USE_AOMAP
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
#endif`,om=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lm=`#ifdef USE_BATCHING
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
#endif`,cm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,um=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fm=`#ifdef USE_IRIDESCENCE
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
#endif`,pm=`#ifdef USE_BUMPMAP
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
#endif`,mm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ym=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Mm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Sm=`#define PI 3.141592653589793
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
} // validated`,Em=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,wm=`vec3 transformedNormal = objectNormal;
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
#endif`,Tm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Am=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Im=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dm=`#ifdef USE_ENVMAP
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
#endif`,Lm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Um=`#ifdef USE_ENVMAP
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
#endif`,Nm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,km=`#ifdef USE_ENVMAP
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
#endif`,Om=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hm=`#ifdef USE_GRADIENTMAP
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
}`,Vm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$m=`uniform bool receiveShadow;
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
#endif`,Xm=`#ifdef USE_ENVMAP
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
#endif`,qm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Km=`PhysicalMaterial material;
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
#endif`,Jm=`struct PhysicalMaterial {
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
}`,Qm=`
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
#endif`,tg=`#if defined( RE_IndirectDiffuse )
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
#endif`,eg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ng=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ig=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ag=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,og=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cg=`#if defined( USE_POINTS_UV )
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
#endif`,hg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ug=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,pg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mg=`#ifdef USE_MORPHTARGETS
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
#endif`,gg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_g=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Mg=`#ifdef USE_NORMALMAP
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
#endif`,Sg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Eg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ag=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ig=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ug=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ng=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Og=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fg=`float getShadowMask() {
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
}`,Bg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zg=`#ifdef USE_SKINNING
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
#endif`,Hg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vg=`#ifdef USE_SKINNING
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
#endif`,Gg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$g=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qg=`#ifdef USE_TRANSMISSION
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
#endif`,Yg=`#ifdef USE_TRANSMISSION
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
#endif`,Zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,t0=`uniform sampler2D t2D;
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
}`,e0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,i0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r0=`#include <common>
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
}`,a0=`#if DEPTH_PACKING == 3200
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
}`,o0=`#define DISTANCE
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
}`,l0=`#define DISTANCE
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
}`,c0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,h0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u0=`uniform float scale;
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
}`,d0=`uniform vec3 diffuse;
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
}`,f0=`#include <common>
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
}`,p0=`uniform vec3 diffuse;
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
}`,m0=`#define LAMBERT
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
}`,g0=`#define LAMBERT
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
}`,v0=`#define MATCAP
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
}`,_0=`#define MATCAP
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
}`,y0=`#define NORMAL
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
}`,x0=`#define NORMAL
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
}`,b0=`#define PHONG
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
}`,M0=`#define PHONG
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
}`,S0=`#define STANDARD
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
}`,E0=`#define STANDARD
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
}`,w0=`#define TOON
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
}`,T0=`#define TOON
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
}`,A0=`uniform float size;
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
}`,R0=`uniform vec3 diffuse;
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
}`,C0=`#include <common>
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
}`,P0=`uniform vec3 color;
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
}`,I0=`uniform float rotation;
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
}`,D0=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:tm,alphahash_pars_fragment:em,alphamap_fragment:nm,alphamap_pars_fragment:im,alphatest_fragment:sm,alphatest_pars_fragment:rm,aomap_fragment:am,aomap_pars_fragment:om,batching_pars_vertex:lm,batching_vertex:cm,begin_vertex:hm,beginnormal_vertex:um,bsdfs:dm,iridescence_fragment:fm,bumpmap_pars_fragment:pm,clipping_planes_fragment:mm,clipping_planes_pars_fragment:gm,clipping_planes_pars_vertex:vm,clipping_planes_vertex:_m,color_fragment:ym,color_pars_fragment:xm,color_pars_vertex:bm,color_vertex:Mm,common:Sm,cube_uv_reflection_fragment:Em,defaultnormal_vertex:wm,displacementmap_pars_vertex:Tm,displacementmap_vertex:Am,emissivemap_fragment:Rm,emissivemap_pars_fragment:Cm,colorspace_fragment:Pm,colorspace_pars_fragment:Im,envmap_fragment:Dm,envmap_common_pars_fragment:Lm,envmap_pars_fragment:Um,envmap_pars_vertex:Nm,envmap_physical_pars_fragment:Xm,envmap_vertex:km,fog_vertex:Om,fog_pars_vertex:Fm,fog_fragment:Bm,fog_pars_fragment:zm,gradientmap_pars_fragment:Hm,lightmap_pars_fragment:Vm,lights_lambert_fragment:Gm,lights_lambert_pars_fragment:Wm,lights_pars_begin:$m,lights_toon_fragment:qm,lights_toon_pars_fragment:Ym,lights_phong_fragment:Zm,lights_phong_pars_fragment:jm,lights_physical_fragment:Km,lights_physical_pars_fragment:Jm,lights_fragment_begin:Qm,lights_fragment_maps:tg,lights_fragment_end:eg,logdepthbuf_fragment:ng,logdepthbuf_pars_fragment:ig,logdepthbuf_pars_vertex:sg,logdepthbuf_vertex:rg,map_fragment:ag,map_pars_fragment:og,map_particle_fragment:lg,map_particle_pars_fragment:cg,metalnessmap_fragment:hg,metalnessmap_pars_fragment:ug,morphinstance_vertex:dg,morphcolor_vertex:fg,morphnormal_vertex:pg,morphtarget_pars_vertex:mg,morphtarget_vertex:gg,normal_fragment_begin:vg,normal_fragment_maps:_g,normal_pars_fragment:yg,normal_pars_vertex:xg,normal_vertex:bg,normalmap_pars_fragment:Mg,clearcoat_normal_fragment_begin:Sg,clearcoat_normal_fragment_maps:Eg,clearcoat_pars_fragment:wg,iridescence_pars_fragment:Tg,opaque_fragment:Ag,packing:Rg,premultiplied_alpha_fragment:Cg,project_vertex:Pg,dithering_fragment:Ig,dithering_pars_fragment:Dg,roughnessmap_fragment:Lg,roughnessmap_pars_fragment:Ug,shadowmap_pars_fragment:Ng,shadowmap_pars_vertex:kg,shadowmap_vertex:Og,shadowmask_pars_fragment:Fg,skinbase_vertex:Bg,skinning_pars_vertex:zg,skinning_vertex:Hg,skinnormal_vertex:Vg,specularmap_fragment:Gg,specularmap_pars_fragment:Wg,tonemapping_fragment:$g,tonemapping_pars_fragment:Xg,transmission_fragment:qg,transmission_pars_fragment:Yg,uv_pars_fragment:Zg,uv_pars_vertex:jg,uv_vertex:Kg,worldpos_vertex:Jg,background_vert:Qg,background_frag:t0,backgroundCube_vert:e0,backgroundCube_frag:n0,cube_vert:i0,cube_frag:s0,depth_vert:r0,depth_frag:a0,distanceRGBA_vert:o0,distanceRGBA_frag:l0,equirect_vert:c0,equirect_frag:h0,linedashed_vert:u0,linedashed_frag:d0,meshbasic_vert:f0,meshbasic_frag:p0,meshlambert_vert:m0,meshlambert_frag:g0,meshmatcap_vert:v0,meshmatcap_frag:_0,meshnormal_vert:y0,meshnormal_frag:x0,meshphong_vert:b0,meshphong_frag:M0,meshphysical_vert:S0,meshphysical_frag:E0,meshtoon_vert:w0,meshtoon_frag:T0,points_vert:A0,points_frag:R0,shadow_vert:C0,shadow_frag:P0,sprite_vert:I0,sprite_frag:D0},ft={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},wn={basic:{uniforms:ze([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:ze([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new $t(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:ze([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:ze([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:ze([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new $t(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:ze([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:ze([ft.points,ft.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:ze([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:ze([ft.common,ft.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:ze([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:ze([ft.sprite,ft.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:ze([ft.common,ft.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:ze([ft.lights,ft.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};wn.physical={uniforms:ze([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var Xr={r:0,b:0,g:0},Ci=new An,L0=new ve;function U0(i,t,e,n,s,r,a){let o=new $t(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function v(S){let T=S.isScene===!0?S.background:null;return T&&T.isTexture&&(T=(S.backgroundBlurriness>0?e:t).get(T)),T}function w(S){let T=!1,b=v(S);b===null?m(o,l):b&&b.isColor&&(m(b,1),T=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||T)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(S,T){let b=v(T);b&&(b.isCubeTexture||b.mapping===Oa)?(h===void 0&&(h=new Ot(new xe(1,1,1),new Rn({name:"BackgroundCubeMaterial",uniforms:As(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,x,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ci.copy(T.backgroundRotation),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(L0.makeRotationFromEuler(Ci)),h.material.toneMapped=ee.getTransfer(b.colorSpace)!==le,(u!==b||d!==b.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=b,d=b.version,f=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Ot(new fi(2,2),new Rn({name:"BackgroundMaterial",uniforms:As(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=ee.getTransfer(b.colorSpace)!==le,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=b,d=b.version,f=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function m(S,T){S.getRGB(Xr,pd(i)),n.buffers.color.setClear(Xr.r,Xr.g,Xr.b,T,a)}return{getClearColor:function(){return o},setClearColor:function(S,T=1){o.set(S),l=T,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,m(o,l)},render:w,addToRenderList:y}}function N0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(g,E,P,L,F){let q=!1,N=u(L,P,E);r!==N&&(r=N,c(r.object)),q=f(g,L,P,F),q&&v(g,L,P,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,b(g,E,P,L),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return i.createVertexArray()}function c(g){return i.bindVertexArray(g)}function h(g){return i.deleteVertexArray(g)}function u(g,E,P){let L=P.wireframe===!0,F=n[g.id];F===void 0&&(F={},n[g.id]=F);let q=F[E.id];q===void 0&&(q={},F[E.id]=q);let N=q[L];return N===void 0&&(N=d(l()),q[L]=N),N}function d(g){let E=[],P=[],L=[];for(let F=0;F<e;F++)E[F]=0,P[F]=0,L[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:P,attributeDivisors:L,object:g,attributes:{},index:null}}function f(g,E,P,L){let F=r.attributes,q=E.attributes,N=0,V=P.getAttributes();for(let G in V)if(V[G].location>=0){let K=F[G],ot=q[G];if(ot===void 0&&(G==="instanceMatrix"&&g.instanceMatrix&&(ot=g.instanceMatrix),G==="instanceColor"&&g.instanceColor&&(ot=g.instanceColor)),K===void 0||K.attribute!==ot||ot&&K.data!==ot.data)return!0;N++}return r.attributesNum!==N||r.index!==L}function v(g,E,P,L){let F={},q=E.attributes,N=0,V=P.getAttributes();for(let G in V)if(V[G].location>=0){let K=q[G];K===void 0&&(G==="instanceMatrix"&&g.instanceMatrix&&(K=g.instanceMatrix),G==="instanceColor"&&g.instanceColor&&(K=g.instanceColor));let ot={};ot.attribute=K,K&&K.data&&(ot.data=K.data),F[G]=ot,N++}r.attributes=F,r.attributesNum=N,r.index=L}function w(){let g=r.newAttributes;for(let E=0,P=g.length;E<P;E++)g[E]=0}function y(g){m(g,0)}function m(g,E){let P=r.newAttributes,L=r.enabledAttributes,F=r.attributeDivisors;P[g]=1,L[g]===0&&(i.enableVertexAttribArray(g),L[g]=1),F[g]!==E&&(i.vertexAttribDivisor(g,E),F[g]=E)}function S(){let g=r.newAttributes,E=r.enabledAttributes;for(let P=0,L=E.length;P<L;P++)E[P]!==g[P]&&(i.disableVertexAttribArray(P),E[P]=0)}function T(g,E,P,L,F,q,N){N===!0?i.vertexAttribIPointer(g,E,P,F,q):i.vertexAttribPointer(g,E,P,L,F,q)}function b(g,E,P,L){w();let F=L.attributes,q=P.getAttributes(),N=E.defaultAttributeValues;for(let V in q){let G=q[V];if(G.location>=0){let et=F[V];if(et===void 0&&(V==="instanceMatrix"&&g.instanceMatrix&&(et=g.instanceMatrix),V==="instanceColor"&&g.instanceColor&&(et=g.instanceColor)),et!==void 0){let K=et.normalized,ot=et.itemSize,pt=t.get(et);if(pt===void 0)continue;let Lt=pt.buffer,Q=pt.type,D=pt.bytesPerElement,z=Q===i.INT||Q===i.UNSIGNED_INT||et.gpuType===Sc;if(et.isInterleavedBufferAttribute){let O=et.data,X=O.stride,Z=et.offset;if(O.isInstancedInterleavedBuffer){for(let it=0;it<G.locationSize;it++)m(G.location+it,O.meshPerAttribute);g.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let it=0;it<G.locationSize;it++)y(G.location+it);i.bindBuffer(i.ARRAY_BUFFER,Lt);for(let it=0;it<G.locationSize;it++)T(G.location+it,ot/G.locationSize,Q,K,X*D,(Z+ot/G.locationSize*it)*D,z)}else{if(et.isInstancedBufferAttribute){for(let O=0;O<G.locationSize;O++)m(G.location+O,et.meshPerAttribute);g.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let O=0;O<G.locationSize;O++)y(G.location+O);i.bindBuffer(i.ARRAY_BUFFER,Lt);for(let O=0;O<G.locationSize;O++)T(G.location+O,ot/G.locationSize,Q,K,ot*D,ot/G.locationSize*O*D,z)}}else if(N!==void 0){let K=N[V];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(G.location,K);break;case 3:i.vertexAttrib3fv(G.location,K);break;case 4:i.vertexAttrib4fv(G.location,K);break;default:i.vertexAttrib1fv(G.location,K)}}}}S()}function C(){_();for(let g in n){let E=n[g];for(let P in E){let L=E[P];for(let F in L)h(L[F].object),delete L[F];delete E[P]}delete n[g]}}function x(g){if(n[g.id]===void 0)return;let E=n[g.id];for(let P in E){let L=E[P];for(let F in L)h(L[F].object),delete L[F];delete E[P]}delete n[g.id]}function M(g){for(let E in n){let P=n[E];if(P[g.id]===void 0)continue;let L=P[g.id];for(let F in L)h(L[F].object),delete L[F];delete P[g.id]}}function _(){p(),a=!0,r!==s&&(r=s,c(r.object))}function p(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:_,resetDefaultState:p,dispose:C,releaseStatesOfGeometry:x,releaseStatesOfProgram:M,initAttributes:w,enableAttribute:y,disableUnusedAttributes:S}}function k0(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let v=0;v<u;v++)f+=h[v];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let v=0;v<c.length;v++)a(c[v],h[v],d[v]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let v=0;for(let w=0;w<u;w++)v+=h[w]*d[w];e.update(v,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function O0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(M){return!(M!==vn&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(M){let _=M===ur&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==Vn&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&M!==Fn&&!_)}function l(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=v>0,x=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:v,maxTextureSize:w,maxCubemapSize:y,maxAttributes:m,maxVertexUniforms:S,maxVaryings:T,maxFragmentUniforms:b,vertexTextures:C,maxSamples:x}}function F0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new mn,o=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let v=u.clippingPlanes,w=u.clipIntersection,y=u.clipShadows,m=i.get(u);if(!s||v===null||v.length===0||r&&!y)r?h(null):c();else{let S=r?0:n,T=S*4,b=m.clippingState||null;l.value=b,b=h(v,d,T,f);for(let C=0;C!==T;++C)b[C]=e[C];m.clippingState=b,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,v){let w=u!==null?u.length:0,y=null;if(w!==0){if(y=l.value,v!==!0||y===null){let m=f+w*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(y===null||y.length<m)&&(y=new Float32Array(m));for(let T=0,b=f;T!==w;++T,b+=4)a.copy(u[T]).applyMatrix4(S,o),a.normal.toArray(y,b),y[b+3]=a.constant}l.value=y,l.needsUpdate=!0}return t.numPlanes=w,t.numIntersection=0,y}}function B0(i){let t=new WeakMap;function e(a,o){return o===al?a.mapping=bs:o===ol&&(a.mapping=Ms),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===al||o===ol)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Hl(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var pa=class extends da{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ms=4,gu=[.125,.215,.35,.446,.526,.582],Li=20,Bo=new pa,vu=new $t,zo=null,Ho=0,Vo=0,Go=!1,Ii=(1+Math.sqrt(5))/2,hs=1/Ii,_u=[new k(-Ii,hs,0),new k(Ii,hs,0),new k(-hs,0,Ii),new k(hs,0,Ii),new k(0,Ii,-hs),new k(0,Ii,hs),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],ma=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){zo=this._renderer.getRenderTarget(),Ho=this._renderer.getActiveCubeFace(),Vo=this._renderer.getActiveMipmapLevel(),Go=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(zo,Ho,Vo),this._renderer.xr.enabled=Go,t.scissorTest=!1,qr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===bs||t.mapping===Ms?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),zo=this._renderer.getRenderTarget(),Ho=this._renderer.getActiveCubeFace(),Vo=this._renderer.getActiveMipmapLevel(),Go=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Tn,minFilter:Tn,generateMipmaps:!1,type:ur,format:vn,colorSpace:Ps,depthBuffer:!1},s=yu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=z0(r)),this._blurMaterial=H0(r,t,e)}return s}_compileMaterial(t){let e=new Ot(this._lodPlanes[0],t);this._renderer.compile(e,Bo)}_sceneToCubeUV(t,e,n,s){let o=new ke(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(vu),h.toneMapping=hi,h.autoClear=!1;let f=new xn({name:"PMREM.Background",side:$e,depthWrite:!1,depthTest:!1}),v=new Ot(new xe,f),w=!1,y=t.background;y?y.isColor&&(f.color.copy(y),t.background=null,w=!0):(f.color.copy(vu),w=!0);for(let m=0;m<6;m++){let S=m%3;S===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):S===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));let T=this._cubeSize;qr(s,S*T,m>2?T:0,T,T),h.setRenderTarget(s),w&&h.render(v,o),h.render(t,o)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=y}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===bs||t.mapping===Ms;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=bu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ot(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;qr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Bo)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=_u[(s-r-1)%_u.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ot(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Li-1),w=r/v,y=isFinite(r)?1+Math.floor(h*w):Li;y>Li&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Li}`);let m=[],S=0;for(let M=0;M<Li;++M){let _=M/w,p=Math.exp(-_*_/2);m.push(p),M===0?S+=p:M<y&&(S+=2*p)}for(let M=0;M<m.length;M++)m[M]=m[M]/S;d.envMap.value=t.texture,d.samples.value=y,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:T}=this;d.dTheta.value=v,d.mipInt.value=T-n;let b=this._sizeLods[s],C=3*b*(s>T-ms?s-T+ms:0),x=4*(this._cubeSize-b);qr(e,C,x,3*b,2*b),l.setRenderTarget(e),l.render(u,Bo)}};function z0(i){let t=[],e=[],n=[],s=i,r=i-ms+1+gu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-ms?l=gu[a-i+ms-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,v=6,w=3,y=2,m=1,S=new Float32Array(w*v*f),T=new Float32Array(y*v*f),b=new Float32Array(m*v*f);for(let x=0;x<f;x++){let M=x%3*2/3-1,_=x>2?0:-1,p=[M,_,0,M+2/3,_,0,M+2/3,_+1,0,M,_,0,M+2/3,_+1,0,M,_+1,0];S.set(p,w*v*x),T.set(d,y*v*x);let g=[x,x,x,x,x,x];b.set(g,m*v*x)}let C=new tn;C.setAttribute("position",new Je(S,w)),C.setAttribute("uv",new Je(T,y)),C.setAttribute("faceIndex",new Je(b,m)),t.push(C),s>ms&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function yu(i,t,e){let n=new Wn(i,t,e);return n.texture.mapping=Oa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function H0(i,t,e){let n=new Float32Array(Li),s=new k(0,1,0);return new Rn({name:"SphericalGaussianBlur",defines:{n:Li,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Pc(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function xu(){return new Rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Pc(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function bu(){return new Rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function Pc(){return`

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
	`}function V0(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===al||l===ol,h=l===bs||l===Ms;if(c||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new ma(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new ma(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function G0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ys("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function W0(i,t,e,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let v in d.attributes)t.remove(d.attributes[v]);for(let v in d.morphAttributes){let w=d.morphAttributes[v];for(let y=0,m=w.length;y<m;y++)t.remove(w[y])}d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let v in d)t.update(d[v],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let v in f){let w=f[v];for(let y=0,m=w.length;y<m;y++)t.update(w[y],i.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,v=u.attributes.position,w=0;if(f!==null){let S=f.array;w=f.version;for(let T=0,b=S.length;T<b;T+=3){let C=S[T+0],x=S[T+1],M=S[T+2];d.push(C,x,x,M,M,C)}}else if(v!==void 0){let S=v.array;w=v.version;for(let T=0,b=S.length/3-1;T<b;T+=3){let C=T+0,x=T+1,M=T+2;d.push(C,x,x,M,M,C)}}else return;let y=new(dd(d)?ua:ha)(d,1);y.version=w;let m=r.get(u);m&&t.remove(m),r.set(u,y)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function $0(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),e.update(f,n,1)}function c(d,f,v){v!==0&&(i.drawElementsInstanced(n,f,r,d*a,v),e.update(f,n,v))}function h(d,f,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,v);let y=0;for(let m=0;m<v;m++)y+=f[m];e.update(y,n,1)}function u(d,f,v,w){if(v===0)return;let y=t.get("WEBGL_multi_draw");if(y===null)for(let m=0;m<d.length;m++)c(d[m]/a,f[m],w[m]);else{y.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,w,0,v);let m=0;for(let S=0;S<v;S++)m+=f[S]*w[S];e.update(m,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function X0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function q0(i,t,e){let n=new WeakMap,s=new ce;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let p=function(){M.dispose(),n.delete(o),o.removeEventListener("dispose",p)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,w=o.morphAttributes.color!==void 0,y=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],T=0;f===!0&&(T=1),v===!0&&(T=2),w===!0&&(T=3);let b=o.attributes.position.count*T,C=1;b>t.maxTextureSize&&(C=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let x=new Float32Array(b*C*4*u),M=new ca(x,b,C,u);M.type=Fn,M.needsUpdate=!0;let _=T*4;for(let g=0;g<u;g++){let E=y[g],P=m[g],L=S[g],F=b*C*4*g;for(let q=0;q<E.count;q++){let N=q*_;f===!0&&(s.fromBufferAttribute(E,q),x[F+N+0]=s.x,x[F+N+1]=s.y,x[F+N+2]=s.z,x[F+N+3]=0),v===!0&&(s.fromBufferAttribute(P,q),x[F+N+4]=s.x,x[F+N+5]=s.y,x[F+N+6]=s.z,x[F+N+7]=0),w===!0&&(s.fromBufferAttribute(L,q),x[F+N+8]=s.x,x[F+N+9]=s.y,x[F+N+10]=s.z,x[F+N+11]=L.itemSize===4?s.w:1)}}d={count:u,texture:M,size:new ut(b,C)},n.set(o,d),o.addEventListener("dispose",p)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let w=0;w<c.length;w++)f+=c[w];let v=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Y0(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var ga=class extends Qe{constructor(t,e,n,s,r,a,o,l,c,h=vs){if(h!==vs&&h!==ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===vs&&(n=ki),n===void 0&&h===ws&&(n=Es),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:_n,this.minFilter=l!==void 0?l:_n,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},gd=new Qe,Mu=new ga(1,1),vd=new ca,_d=new Bl,yd=new fa,Su=[],Eu=[],wu=new Float32Array(16),Tu=new Float32Array(9),Au=new Float32Array(4);function Is(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Su[s];if(r===void 0&&(r=new Float32Array(s),Su[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Te(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ae(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ba(i,t){let e=Eu[t];e===void 0&&(e=new Int32Array(t),Eu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Z0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function j0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2fv(this.addr,t),Ae(e,t)}}function K0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Te(e,t))return;i.uniform3fv(this.addr,t),Ae(e,t)}}function J0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4fv(this.addr,t),Ae(e,t)}}function Q0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;Au.set(n),i.uniformMatrix2fv(this.addr,!1,Au),Ae(e,n)}}function tv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;Tu.set(n),i.uniformMatrix3fv(this.addr,!1,Tu),Ae(e,n)}}function ev(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;wu.set(n),i.uniformMatrix4fv(this.addr,!1,wu),Ae(e,n)}}function nv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function iv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2iv(this.addr,t),Ae(e,t)}}function sv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;i.uniform3iv(this.addr,t),Ae(e,t)}}function rv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4iv(this.addr,t),Ae(e,t)}}function av(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ov(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2uiv(this.addr,t),Ae(e,t)}}function lv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;i.uniform3uiv(this.addr,t),Ae(e,t)}}function cv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4uiv(this.addr,t),Ae(e,t)}}function hv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Mu.compareFunction=hd,r=Mu):r=gd,e.setTexture2D(t||r,s)}function uv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||_d,s)}function dv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||yd,s)}function fv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||vd,s)}function pv(i){switch(i){case 5126:return Z0;case 35664:return j0;case 35665:return K0;case 35666:return J0;case 35674:return Q0;case 35675:return tv;case 35676:return ev;case 5124:case 35670:return nv;case 35667:case 35671:return iv;case 35668:case 35672:return sv;case 35669:case 35673:return rv;case 5125:return av;case 36294:return ov;case 36295:return lv;case 36296:return cv;case 35678:case 36198:case 36298:case 36306:case 35682:return hv;case 35679:case 36299:case 36307:return uv;case 35680:case 36300:case 36308:case 36293:return dv;case 36289:case 36303:case 36311:case 36292:return fv}}function mv(i,t){i.uniform1fv(this.addr,t)}function gv(i,t){let e=Is(t,this.size,2);i.uniform2fv(this.addr,e)}function vv(i,t){let e=Is(t,this.size,3);i.uniform3fv(this.addr,e)}function _v(i,t){let e=Is(t,this.size,4);i.uniform4fv(this.addr,e)}function yv(i,t){let e=Is(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function xv(i,t){let e=Is(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function bv(i,t){let e=Is(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Mv(i,t){i.uniform1iv(this.addr,t)}function Sv(i,t){i.uniform2iv(this.addr,t)}function Ev(i,t){i.uniform3iv(this.addr,t)}function wv(i,t){i.uniform4iv(this.addr,t)}function Tv(i,t){i.uniform1uiv(this.addr,t)}function Av(i,t){i.uniform2uiv(this.addr,t)}function Rv(i,t){i.uniform3uiv(this.addr,t)}function Cv(i,t){i.uniform4uiv(this.addr,t)}function Pv(i,t,e){let n=this.cache,s=t.length,r=Ba(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||gd,r[a])}function Iv(i,t,e){let n=this.cache,s=t.length,r=Ba(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||_d,r[a])}function Dv(i,t,e){let n=this.cache,s=t.length,r=Ba(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||yd,r[a])}function Lv(i,t,e){let n=this.cache,s=t.length,r=Ba(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||vd,r[a])}function Uv(i){switch(i){case 5126:return mv;case 35664:return gv;case 35665:return vv;case 35666:return _v;case 35674:return yv;case 35675:return xv;case 35676:return bv;case 5124:case 35670:return Mv;case 35667:case 35671:return Sv;case 35668:case 35672:return Ev;case 35669:case 35673:return wv;case 5125:return Tv;case 36294:return Av;case 36295:return Rv;case 36296:return Cv;case 35678:case 36198:case 36298:case 36306:case 35682:return Pv;case 35679:case 36299:case 36307:return Iv;case 35680:case 36300:case 36308:case 36293:return Dv;case 36289:case 36303:case 36311:case 36292:return Lv}}var Vl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=pv(e.type)}},Gl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Uv(e.type)}},Wl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Wo=/(\w+)(\])?(\[|\.)?/g;function Ru(i,t){i.seq.push(t),i.map[t.id]=t}function Nv(i,t,e){let n=i.name,s=n.length;for(Wo.lastIndex=0;;){let r=Wo.exec(n),a=Wo.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ru(e,c===void 0?new Vl(o,i,t):new Gl(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Wl(o),Ru(e,u)),e=u}}}var ys=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Nv(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Cu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var kv=37297,Ov=0;function Fv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Pu=new Yt;function Bv(i){ee._getMatrix(Pu,ee.workingColorSpace,i);let t=`mat3( ${Pu.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(i)){case Fa:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Iu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Fv(i.getShaderSource(t),a)}else return s}function zv(i,t){let e=Bv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Hv(i,t){let e;switch(t){case Jf:e="Linear";break;case Qf:e="Reinhard";break;case tp:e="Cineon";break;case Mc:e="ACESFilmic";break;case np:e="AgX";break;case ip:e="Neutral";break;case ep:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Yr=new k;function Vv(){ee.getLuminanceCoefficients(Yr);let i=Yr.x.toFixed(4),t=Yr.y.toFixed(4),e=Yr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zs).join(`
`)}function Wv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function $v(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Zs(i){return i!==""}function Du(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Lu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Xv=/^[ \t]*#include +<([\w\d./]+)>/gm;function $l(i){return i.replace(Xv,Yv)}var qv=new Map;function Yv(i,t){let e=jt[t];if(e===void 0){let n=qv.get(t);if(n!==void 0)e=jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return $l(e)}var Zv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uu(i){return i.replace(Zv,jv)}function jv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Kv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ju?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===bc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===On&&(t="SHADOWMAP_TYPE_VSM"),t}function Jv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case bs:case Ms:t="ENVMAP_TYPE_CUBE";break;case Oa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Qv(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ms:t="ENVMAP_MODE_REFRACTION";break}return t}function t_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ku:t="ENVMAP_BLENDING_MULTIPLY";break;case jf:t="ENVMAP_BLENDING_MIX";break;case Kf:t="ENVMAP_BLENDING_ADD";break}return t}function e_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function n_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Kv(e),c=Jv(e),h=Qv(e),u=t_(e),d=e_(e),f=Gv(e),v=Wv(r),w=s.createProgram(),y,m,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Zs).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Zs).join(`
`),m.length>0&&(m+=`
`)):(y=[Nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zs).join(`
`),m=[Nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hi?"#define TONE_MAPPING":"",e.toneMapping!==hi?jt.tonemapping_pars_fragment:"",e.toneMapping!==hi?Hv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,zv("linearToOutputTexel",e.outputColorSpace),Vv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zs).join(`
`)),a=$l(a),a=Du(a,e),a=Lu(a,e),o=$l(o),o=Du(o,e),o=Lu(o,e),a=Uu(a),o=Uu(o),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===Yh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let T=S+y+a,b=S+m+o,C=Cu(s,s.VERTEX_SHADER,T),x=Cu(s,s.FRAGMENT_SHADER,b);s.attachShader(w,C),s.attachShader(w,x),e.index0AttributeName!==void 0?s.bindAttribLocation(w,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(w,0,"position"),s.linkProgram(w);function M(E){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(w).trim(),L=s.getShaderInfoLog(C).trim(),F=s.getShaderInfoLog(x).trim(),q=!0,N=!0;if(s.getProgramParameter(w,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,w,C,x);else{let V=Iu(s,C,"vertex"),G=Iu(s,x,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(w,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+P+`
`+V+`
`+G)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(L===""||F==="")&&(N=!1);N&&(E.diagnostics={runnable:q,programLog:P,vertexShader:{log:L,prefix:y},fragmentShader:{log:F,prefix:m}})}s.deleteShader(C),s.deleteShader(x),_=new ys(s,w),p=$v(s,w)}let _;this.getUniforms=function(){return _===void 0&&M(this),_};let p;this.getAttributes=function(){return p===void 0&&M(this),p};let g=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return g===!1&&(g=s.getProgramParameter(w,kv)),g},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(w),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ov++,this.cacheKey=t,this.usedTimes=1,this.program=w,this.vertexShader=C,this.fragmentShader=x,this}var i_=0,Xl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ql(t),e.set(t,n)),n}},ql=class{constructor(t){this.id=i_++,this.code=t,this.usedTimes=0}};function s_(i,t,e,n,s,r,a){let o=new sr,l=new Xl,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(p){return c.add(p),p===0?"uv":`uv${p}`}function y(p,g,E,P,L){let F=P.fog,q=L.geometry,N=p.isMeshStandardMaterial?P.environment:null,V=(p.isMeshStandardMaterial?e:t).get(p.envMap||N),G=V&&V.mapping===Oa?V.image.height:null,et=v[p.type];p.precision!==null&&(f=s.getMaxPrecision(p.precision),f!==p.precision&&console.warn("THREE.WebGLProgram.getParameters:",p.precision,"not supported, using",f,"instead."));let K=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ot=K!==void 0?K.length:0,pt=0;q.morphAttributes.position!==void 0&&(pt=1),q.morphAttributes.normal!==void 0&&(pt=2),q.morphAttributes.color!==void 0&&(pt=3);let Lt,Q,D,z;if(et){let re=wn[et];Lt=re.vertexShader,Q=re.fragmentShader}else Lt=p.vertexShader,Q=p.fragmentShader,l.update(p),D=l.getVertexShaderID(p),z=l.getFragmentShaderID(p);let O=i.getRenderTarget(),X=i.state.buffers.depth.getReversed(),Z=L.isInstancedMesh===!0,it=L.isBatchedMesh===!0,mt=!!p.map,ct=!!p.matcap,Bt=!!V,B=!!p.aoMap,Ct=!!p.lightMap,zt=!!p.bumpMap,Ht=!!p.normalMap,kt=!!p.displacementMap,oe=!!p.emissiveMap,Ut=!!p.metalnessMap,I=!!p.roughnessMap,A=p.anisotropy>0,Y=p.clearcoat>0,st=p.dispersion>0,at=p.iridescence>0,nt=p.sheen>0,It=p.transmission>0,vt=A&&!!p.anisotropyMap,bt=Y&&!!p.clearcoatMap,Qt=Y&&!!p.clearcoatNormalMap,lt=Y&&!!p.clearcoatRoughnessMap,Mt=at&&!!p.iridescenceMap,Ft=at&&!!p.iridescenceThicknessMap,Vt=nt&&!!p.sheenColorMap,St=nt&&!!p.sheenRoughnessMap,Jt=!!p.specularMap,Zt=!!p.specularColorMap,fe=!!p.specularIntensityMap,H=It&&!!p.transmissionMap,gt=It&&!!p.thicknessMap,tt=!!p.gradientMap,rt=!!p.alphaMap,xt=p.alphaTest>0,_t=!!p.alphaHash,Xt=!!p.extensions,Me=hi;p.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Me=i.toneMapping);let Ie={shaderID:et,shaderType:p.type,shaderName:p.name,vertexShader:Lt,fragmentShader:Q,defines:p.defines,customVertexShaderID:D,customFragmentShaderID:z,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:f,batching:it,batchingColor:it&&L._colorsTexture!==null,instancing:Z,instancingColor:Z&&L.instanceColor!==null,instancingMorph:Z&&L.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:O===null?i.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Ps,alphaToCoverage:!!p.alphaToCoverage,map:mt,matcap:ct,envMap:Bt,envMapMode:Bt&&V.mapping,envMapCubeUVHeight:G,aoMap:B,lightMap:Ct,bumpMap:zt,normalMap:Ht,displacementMap:d&&kt,emissiveMap:oe,normalMapObjectSpace:Ht&&p.normalMapType===op,normalMapTangentSpace:Ht&&p.normalMapType===cd,metalnessMap:Ut,roughnessMap:I,anisotropy:A,anisotropyMap:vt,clearcoat:Y,clearcoatMap:bt,clearcoatNormalMap:Qt,clearcoatRoughnessMap:lt,dispersion:st,iridescence:at,iridescenceMap:Mt,iridescenceThicknessMap:Ft,sheen:nt,sheenColorMap:Vt,sheenRoughnessMap:St,specularMap:Jt,specularColorMap:Zt,specularIntensityMap:fe,transmission:It,transmissionMap:H,thicknessMap:gt,gradientMap:tt,opaque:p.transparent===!1&&p.blending===gs&&p.alphaToCoverage===!1,alphaMap:rt,alphaTest:xt,alphaHash:_t,combine:p.combine,mapUv:mt&&w(p.map.channel),aoMapUv:B&&w(p.aoMap.channel),lightMapUv:Ct&&w(p.lightMap.channel),bumpMapUv:zt&&w(p.bumpMap.channel),normalMapUv:Ht&&w(p.normalMap.channel),displacementMapUv:kt&&w(p.displacementMap.channel),emissiveMapUv:oe&&w(p.emissiveMap.channel),metalnessMapUv:Ut&&w(p.metalnessMap.channel),roughnessMapUv:I&&w(p.roughnessMap.channel),anisotropyMapUv:vt&&w(p.anisotropyMap.channel),clearcoatMapUv:bt&&w(p.clearcoatMap.channel),clearcoatNormalMapUv:Qt&&w(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&w(p.clearcoatRoughnessMap.channel),iridescenceMapUv:Mt&&w(p.iridescenceMap.channel),iridescenceThicknessMapUv:Ft&&w(p.iridescenceThicknessMap.channel),sheenColorMapUv:Vt&&w(p.sheenColorMap.channel),sheenRoughnessMapUv:St&&w(p.sheenRoughnessMap.channel),specularMapUv:Jt&&w(p.specularMap.channel),specularColorMapUv:Zt&&w(p.specularColorMap.channel),specularIntensityMapUv:fe&&w(p.specularIntensityMap.channel),transmissionMapUv:H&&w(p.transmissionMap.channel),thicknessMapUv:gt&&w(p.thicknessMap.channel),alphaMapUv:rt&&w(p.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Ht||A),vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!q.attributes.uv&&(mt||rt),fog:!!F,useFog:p.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:p.flatShading===!0,sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:X,skinning:L.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:pt,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:Me,decodeVideoTexture:mt&&p.map.isVideoTexture===!0&&ee.getTransfer(p.map.colorSpace)===le,decodeVideoTextureEmissive:oe&&p.emissiveMap.isVideoTexture===!0&&ee.getTransfer(p.emissiveMap.colorSpace)===le,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===We,flipSided:p.side===$e,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Xt&&p.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&p.extensions.multiDraw===!0||it)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Ie.vertexUv1s=c.has(1),Ie.vertexUv2s=c.has(2),Ie.vertexUv3s=c.has(3),c.clear(),Ie}function m(p){let g=[];if(p.shaderID?g.push(p.shaderID):(g.push(p.customVertexShaderID),g.push(p.customFragmentShaderID)),p.defines!==void 0)for(let E in p.defines)g.push(E),g.push(p.defines[E]);return p.isRawShaderMaterial===!1&&(S(g,p),T(g,p),g.push(i.outputColorSpace)),g.push(p.customProgramCacheKey),g.join()}function S(p,g){p.push(g.precision),p.push(g.outputColorSpace),p.push(g.envMapMode),p.push(g.envMapCubeUVHeight),p.push(g.mapUv),p.push(g.alphaMapUv),p.push(g.lightMapUv),p.push(g.aoMapUv),p.push(g.bumpMapUv),p.push(g.normalMapUv),p.push(g.displacementMapUv),p.push(g.emissiveMapUv),p.push(g.metalnessMapUv),p.push(g.roughnessMapUv),p.push(g.anisotropyMapUv),p.push(g.clearcoatMapUv),p.push(g.clearcoatNormalMapUv),p.push(g.clearcoatRoughnessMapUv),p.push(g.iridescenceMapUv),p.push(g.iridescenceThicknessMapUv),p.push(g.sheenColorMapUv),p.push(g.sheenRoughnessMapUv),p.push(g.specularMapUv),p.push(g.specularColorMapUv),p.push(g.specularIntensityMapUv),p.push(g.transmissionMapUv),p.push(g.thicknessMapUv),p.push(g.combine),p.push(g.fogExp2),p.push(g.sizeAttenuation),p.push(g.morphTargetsCount),p.push(g.morphAttributeCount),p.push(g.numDirLights),p.push(g.numPointLights),p.push(g.numSpotLights),p.push(g.numSpotLightMaps),p.push(g.numHemiLights),p.push(g.numRectAreaLights),p.push(g.numDirLightShadows),p.push(g.numPointLightShadows),p.push(g.numSpotLightShadows),p.push(g.numSpotLightShadowsWithMaps),p.push(g.numLightProbes),p.push(g.shadowMapType),p.push(g.toneMapping),p.push(g.numClippingPlanes),p.push(g.numClipIntersection),p.push(g.depthPacking)}function T(p,g){o.disableAll(),g.supportsVertexTextures&&o.enable(0),g.instancing&&o.enable(1),g.instancingColor&&o.enable(2),g.instancingMorph&&o.enable(3),g.matcap&&o.enable(4),g.envMap&&o.enable(5),g.normalMapObjectSpace&&o.enable(6),g.normalMapTangentSpace&&o.enable(7),g.clearcoat&&o.enable(8),g.iridescence&&o.enable(9),g.alphaTest&&o.enable(10),g.vertexColors&&o.enable(11),g.vertexAlphas&&o.enable(12),g.vertexUv1s&&o.enable(13),g.vertexUv2s&&o.enable(14),g.vertexUv3s&&o.enable(15),g.vertexTangents&&o.enable(16),g.anisotropy&&o.enable(17),g.alphaHash&&o.enable(18),g.batching&&o.enable(19),g.dispersion&&o.enable(20),g.batchingColor&&o.enable(21),p.push(o.mask),o.disableAll(),g.fog&&o.enable(0),g.useFog&&o.enable(1),g.flatShading&&o.enable(2),g.logarithmicDepthBuffer&&o.enable(3),g.reverseDepthBuffer&&o.enable(4),g.skinning&&o.enable(5),g.morphTargets&&o.enable(6),g.morphNormals&&o.enable(7),g.morphColors&&o.enable(8),g.premultipliedAlpha&&o.enable(9),g.shadowMapEnabled&&o.enable(10),g.doubleSided&&o.enable(11),g.flipSided&&o.enable(12),g.useDepthPacking&&o.enable(13),g.dithering&&o.enable(14),g.transmission&&o.enable(15),g.sheen&&o.enable(16),g.opaque&&o.enable(17),g.pointsUvs&&o.enable(18),g.decodeVideoTexture&&o.enable(19),g.decodeVideoTextureEmissive&&o.enable(20),g.alphaToCoverage&&o.enable(21),p.push(o.mask)}function b(p){let g=v[p.type],E;if(g){let P=wn[g];E=Yp.clone(P.uniforms)}else E=p.uniforms;return E}function C(p,g){let E;for(let P=0,L=h.length;P<L;P++){let F=h[P];if(F.cacheKey===g){E=F,++E.usedTimes;break}}return E===void 0&&(E=new n_(i,g,p,r),h.push(E)),E}function x(p){if(--p.usedTimes===0){let g=h.indexOf(p);h[g]=h[h.length-1],h.pop(),p.destroy()}}function M(p){l.remove(p)}function _(){l.dispose()}return{getParameters:y,getProgramCacheKey:m,getUniforms:b,acquireProgram:C,releaseProgram:x,releaseShaderCache:M,programs:h,dispose:_}}function r_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function a_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ku(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ou(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,f,v,w,y){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:v,renderOrder:u.renderOrder,z:w,group:y},i[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=v,m.renderOrder=u.renderOrder,m.z=w,m.group=y),t++,m}function o(u,d,f,v,w,y){let m=a(u,d,f,v,w,y);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):e.push(m)}function l(u,d,f,v,w,y){let m=a(u,d,f,v,w,y);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function c(u,d){e.length>1&&e.sort(u||a_),n.length>1&&n.sort(d||ku),s.length>1&&s.sort(d||ku)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function o_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Ou,i.set(n,[a])):s>=r.length?(a=new Ou,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function l_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new $t};break;case"SpotLight":e={position:new k,direction:new k,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function c_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var h_=0;function u_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function d_(i){let t=new l_,e=c_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let s=new k,r=new ve,a=new ve;function o(c){let h=0,u=0,d=0;for(let p=0;p<9;p++)n.probe[p].set(0,0,0);let f=0,v=0,w=0,y=0,m=0,S=0,T=0,b=0,C=0,x=0,M=0;c.sort(u_);for(let p=0,g=c.length;p<g;p++){let E=c[p],P=E.color,L=E.intensity,F=E.distance,q=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=P.r*L,u+=P.g*L,d+=P.b*L;else if(E.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(E.sh.coefficients[N],L);M++}else if(E.isDirectionalLight){let N=t.get(E);if(N.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let V=E.shadow,G=e.get(E);G.shadowIntensity=V.intensity,G.shadowBias=V.bias,G.shadowNormalBias=V.normalBias,G.shadowRadius=V.radius,G.shadowMapSize=V.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=q,n.directionalShadowMatrix[f]=E.shadow.matrix,S++}n.directional[f]=N,f++}else if(E.isSpotLight){let N=t.get(E);N.position.setFromMatrixPosition(E.matrixWorld),N.color.copy(P).multiplyScalar(L),N.distance=F,N.coneCos=Math.cos(E.angle),N.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),N.decay=E.decay,n.spot[w]=N;let V=E.shadow;if(E.map&&(n.spotLightMap[C]=E.map,C++,V.updateMatrices(E),E.castShadow&&x++),n.spotLightMatrix[w]=V.matrix,E.castShadow){let G=e.get(E);G.shadowIntensity=V.intensity,G.shadowBias=V.bias,G.shadowNormalBias=V.normalBias,G.shadowRadius=V.radius,G.shadowMapSize=V.mapSize,n.spotShadow[w]=G,n.spotShadowMap[w]=q,b++}w++}else if(E.isRectAreaLight){let N=t.get(E);N.color.copy(P).multiplyScalar(L),N.halfWidth.set(E.width*.5,0,0),N.halfHeight.set(0,E.height*.5,0),n.rectArea[y]=N,y++}else if(E.isPointLight){let N=t.get(E);if(N.color.copy(E.color).multiplyScalar(E.intensity),N.distance=E.distance,N.decay=E.decay,E.castShadow){let V=E.shadow,G=e.get(E);G.shadowIntensity=V.intensity,G.shadowBias=V.bias,G.shadowNormalBias=V.normalBias,G.shadowRadius=V.radius,G.shadowMapSize=V.mapSize,G.shadowCameraNear=V.camera.near,G.shadowCameraFar=V.camera.far,n.pointShadow[v]=G,n.pointShadowMap[v]=q,n.pointShadowMatrix[v]=E.shadow.matrix,T++}n.point[v]=N,v++}else if(E.isHemisphereLight){let N=t.get(E);N.skyColor.copy(E.color).multiplyScalar(L),N.groundColor.copy(E.groundColor).multiplyScalar(L),n.hemi[m]=N,m++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ft.LTC_FLOAT_1,n.rectAreaLTC2=ft.LTC_FLOAT_2):(n.rectAreaLTC1=ft.LTC_HALF_1,n.rectAreaLTC2=ft.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let _=n.hash;(_.directionalLength!==f||_.pointLength!==v||_.spotLength!==w||_.rectAreaLength!==y||_.hemiLength!==m||_.numDirectionalShadows!==S||_.numPointShadows!==T||_.numSpotShadows!==b||_.numSpotMaps!==C||_.numLightProbes!==M)&&(n.directional.length=f,n.spot.length=w,n.rectArea.length=y,n.point.length=v,n.hemi.length=m,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=b+C-x,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=x,n.numLightProbes=M,_.directionalLength=f,_.pointLength=v,_.spotLength=w,_.rectAreaLength=y,_.hemiLength=m,_.numDirectionalShadows=S,_.numPointShadows=T,_.numSpotShadows=b,_.numSpotMaps=C,_.numLightProbes=M,n.version=h_++)}function l(c,h){let u=0,d=0,f=0,v=0,w=0,y=h.matrixWorldInverse;for(let m=0,S=c.length;m<S;m++){let T=c[m];if(T.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(y),u++}else if(T.isSpotLight){let b=n.spot[f];b.position.setFromMatrixPosition(T.matrixWorld),b.position.applyMatrix4(y),b.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(y),f++}else if(T.isRectAreaLight){let b=n.rectArea[v];b.position.setFromMatrixPosition(T.matrixWorld),b.position.applyMatrix4(y),a.identity(),r.copy(T.matrixWorld),r.premultiply(y),a.extractRotation(r),b.halfWidth.set(T.width*.5,0,0),b.halfHeight.set(0,T.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),v++}else if(T.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(T.matrixWorld),b.position.applyMatrix4(y),d++}else if(T.isHemisphereLight){let b=n.hemi[w];b.direction.setFromMatrixPosition(T.matrixWorld),b.direction.transformDirection(y),w++}}}return{setup:o,setupView:l,state:n}}function Fu(i){let t=new d_(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function f_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Fu(i),t.set(s,[o])):r>=a.length?(o=new Fu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Yl=class extends di{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=rp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Zl=class extends di{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},p_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,m_=`uniform sampler2D shadow_pass;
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
}`;function g_(i,t,e){let n=new rr,s=new ut,r=new ut,a=new ce,o=new Yl({depthPacking:ap}),l=new Zl,c={},h=e.maxTextureSize,u={[ui]:$e,[$e]:ui,[We]:We},d=new Rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:p_,fragmentShader:m_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let v=new tn;v.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new Ot(v,d),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ju;let m=this.type;this.render=function(x,M,_){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||x.length===0)return;let p=i.getRenderTarget(),g=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),P=i.state;P.setBlending(ci),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let L=m!==On&&this.type===On,F=m===On&&this.type!==On;for(let q=0,N=x.length;q<N;q++){let V=x[q],G=V.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let et=G.getFrameExtents();if(s.multiply(et),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,G.mapSize.y=r.y)),G.map===null||L===!0||F===!0){let ot=this.type!==On?{minFilter:_n,magFilter:_n}:{};G.map!==null&&G.map.dispose(),G.map=new Wn(s.x,s.y,ot),G.map.texture.name=V.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();let K=G.getViewportCount();for(let ot=0;ot<K;ot++){let pt=G.getViewport(ot);a.set(r.x*pt.x,r.y*pt.y,r.x*pt.z,r.y*pt.w),P.viewport(a),G.updateMatrices(V,ot),n=G.getFrustum(),b(M,_,G.camera,V,this.type)}G.isPointLightShadow!==!0&&this.type===On&&S(G,_),G.needsUpdate=!1}m=this.type,y.needsUpdate=!1,i.setRenderTarget(p,g,E)};function S(x,M){let _=t.update(w);d.defines.VSM_SAMPLES!==x.blurSamples&&(d.defines.VSM_SAMPLES=x.blurSamples,f.defines.VSM_SAMPLES=x.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),x.mapPass===null&&(x.mapPass=new Wn(s.x,s.y)),d.uniforms.shadow_pass.value=x.map.texture,d.uniforms.resolution.value=x.mapSize,d.uniforms.radius.value=x.radius,i.setRenderTarget(x.mapPass),i.clear(),i.renderBufferDirect(M,null,_,d,w,null),f.uniforms.shadow_pass.value=x.mapPass.texture,f.uniforms.resolution.value=x.mapSize,f.uniforms.radius.value=x.radius,i.setRenderTarget(x.map),i.clear(),i.renderBufferDirect(M,null,_,f,w,null)}function T(x,M,_,p){let g=null,E=_.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(E!==void 0)g=E;else if(g=_.isPointLight===!0?l:o,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0){let P=g.uuid,L=M.uuid,F=c[P];F===void 0&&(F={},c[P]=F);let q=F[L];q===void 0&&(q=g.clone(),F[L]=q,M.addEventListener("dispose",C)),g=q}if(g.visible=M.visible,g.wireframe=M.wireframe,p===On?g.side=M.shadowSide!==null?M.shadowSide:M.side:g.side=M.shadowSide!==null?M.shadowSide:u[M.side],g.alphaMap=M.alphaMap,g.alphaTest=M.alphaTest,g.map=M.map,g.clipShadows=M.clipShadows,g.clippingPlanes=M.clippingPlanes,g.clipIntersection=M.clipIntersection,g.displacementMap=M.displacementMap,g.displacementScale=M.displacementScale,g.displacementBias=M.displacementBias,g.wireframeLinewidth=M.wireframeLinewidth,g.linewidth=M.linewidth,_.isPointLight===!0&&g.isMeshDistanceMaterial===!0){let P=i.properties.get(g);P.light=_}return g}function b(x,M,_,p,g){if(x.visible===!1)return;if(x.layers.test(M.layers)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&g===On)&&(!x.frustumCulled||n.intersectsObject(x))){x.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,x.matrixWorld);let L=t.update(x),F=x.material;if(Array.isArray(F)){let q=L.groups;for(let N=0,V=q.length;N<V;N++){let G=q[N],et=F[G.materialIndex];if(et&&et.visible){let K=T(x,et,p,g);x.onBeforeShadow(i,x,M,_,L,K,G),i.renderBufferDirect(_,null,L,K,x,G),x.onAfterShadow(i,x,M,_,L,K,G)}}}else if(F.visible){let q=T(x,F,p,g);x.onBeforeShadow(i,x,M,_,L,q,null),i.renderBufferDirect(_,null,L,q,x,null),x.onAfterShadow(i,x,M,_,L,q,null)}}let P=x.children;for(let L=0,F=P.length;L<F;L++)b(P[L],M,_,p,g)}function C(x){x.target.removeEventListener("dispose",C);for(let _ in c){let p=c[_],g=x.target.uuid;g in p&&(p[g].dispose(),delete p[g])}}}var v_={[Qo]:tl,[el]:sl,[nl]:rl,[xs]:il,[tl]:Qo,[sl]:el,[rl]:nl,[il]:xs};function __(i,t){function e(){let H=!1,gt=new ce,tt=null,rt=new ce(0,0,0,0);return{setMask:function(xt){tt!==xt&&!H&&(i.colorMask(xt,xt,xt,xt),tt=xt)},setLocked:function(xt){H=xt},setClear:function(xt,_t,Xt,Me,Ie){Ie===!0&&(xt*=Me,_t*=Me,Xt*=Me),gt.set(xt,_t,Xt,Me),rt.equals(gt)===!1&&(i.clearColor(xt,_t,Xt,Me),rt.copy(gt))},reset:function(){H=!1,tt=null,rt.set(-1,0,0,0)}}}function n(){let H=!1,gt=!1,tt=null,rt=null,xt=null;return{setReversed:function(_t){if(gt!==_t){let Xt=t.get("EXT_clip_control");gt?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT);let Me=xt;xt=null,this.setClear(Me)}gt=_t},getReversed:function(){return gt},setTest:function(_t){_t?O(i.DEPTH_TEST):X(i.DEPTH_TEST)},setMask:function(_t){tt!==_t&&!H&&(i.depthMask(_t),tt=_t)},setFunc:function(_t){if(gt&&(_t=v_[_t]),rt!==_t){switch(_t){case Qo:i.depthFunc(i.NEVER);break;case tl:i.depthFunc(i.ALWAYS);break;case el:i.depthFunc(i.LESS);break;case xs:i.depthFunc(i.LEQUAL);break;case nl:i.depthFunc(i.EQUAL);break;case il:i.depthFunc(i.GEQUAL);break;case sl:i.depthFunc(i.GREATER);break;case rl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=_t}},setLocked:function(_t){H=_t},setClear:function(_t){xt!==_t&&(gt&&(_t=1-_t),i.clearDepth(_t),xt=_t)},reset:function(){H=!1,tt=null,rt=null,xt=null,gt=!1}}}function s(){let H=!1,gt=null,tt=null,rt=null,xt=null,_t=null,Xt=null,Me=null,Ie=null;return{setTest:function(re){H||(re?O(i.STENCIL_TEST):X(i.STENCIL_TEST))},setMask:function(re){gt!==re&&!H&&(i.stencilMask(re),gt=re)},setFunc:function(re,cn,Cn){(tt!==re||rt!==cn||xt!==Cn)&&(i.stencilFunc(re,cn,Cn),tt=re,rt=cn,xt=Cn)},setOp:function(re,cn,Cn){(_t!==re||Xt!==cn||Me!==Cn)&&(i.stencilOp(re,cn,Cn),_t=re,Xt=cn,Me=Cn)},setLocked:function(re){H=re},setClear:function(re){Ie!==re&&(i.clearStencil(re),Ie=re)},reset:function(){H=!1,gt=null,tt=null,rt=null,xt=null,_t=null,Xt=null,Me=null,Ie=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],v=null,w=!1,y=null,m=null,S=null,T=null,b=null,C=null,x=null,M=new $t(0,0,0),_=0,p=!1,g=null,E=null,P=null,L=null,F=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,V=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(G)[1]),N=V>=1):G.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),N=V>=2);let et=null,K={},ot=i.getParameter(i.SCISSOR_BOX),pt=i.getParameter(i.VIEWPORT),Lt=new ce().fromArray(ot),Q=new ce().fromArray(pt);function D(H,gt,tt,rt){let xt=new Uint8Array(4),_t=i.createTexture();i.bindTexture(H,_t),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xt=0;Xt<tt;Xt++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(gt,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(gt+Xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return _t}let z={};z[i.TEXTURE_2D]=D(i.TEXTURE_2D,i.TEXTURE_2D,1),z[i.TEXTURE_CUBE_MAP]=D(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[i.TEXTURE_2D_ARRAY]=D(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),z[i.TEXTURE_3D]=D(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),O(i.DEPTH_TEST),a.setFunc(xs),zt(!1),Ht(zh),O(i.CULL_FACE),B(ci);function O(H){h[H]!==!0&&(i.enable(H),h[H]=!0)}function X(H){h[H]!==!1&&(i.disable(H),h[H]=!1)}function Z(H,gt){return u[H]!==gt?(i.bindFramebuffer(H,gt),u[H]=gt,H===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=gt),H===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=gt),!0):!1}function it(H,gt){let tt=f,rt=!1;if(H){tt=d.get(gt),tt===void 0&&(tt=[],d.set(gt,tt));let xt=H.textures;if(tt.length!==xt.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,Xt=xt.length;_t<Xt;_t++)tt[_t]=i.COLOR_ATTACHMENT0+_t;tt.length=xt.length,rt=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,rt=!0);rt&&i.drawBuffers(tt)}function mt(H){return v!==H?(i.useProgram(H),v=H,!0):!1}let ct={[Di]:i.FUNC_ADD,[Lf]:i.FUNC_SUBTRACT,[Uf]:i.FUNC_REVERSE_SUBTRACT};ct[Nf]=i.MIN,ct[kf]=i.MAX;let Bt={[Of]:i.ZERO,[Ff]:i.ONE,[Bf]:i.SRC_COLOR,[Ko]:i.SRC_ALPHA,[$f]:i.SRC_ALPHA_SATURATE,[Gf]:i.DST_COLOR,[Hf]:i.DST_ALPHA,[zf]:i.ONE_MINUS_SRC_COLOR,[Jo]:i.ONE_MINUS_SRC_ALPHA,[Wf]:i.ONE_MINUS_DST_COLOR,[Vf]:i.ONE_MINUS_DST_ALPHA,[Xf]:i.CONSTANT_COLOR,[qf]:i.ONE_MINUS_CONSTANT_COLOR,[Yf]:i.CONSTANT_ALPHA,[Zf]:i.ONE_MINUS_CONSTANT_ALPHA};function B(H,gt,tt,rt,xt,_t,Xt,Me,Ie,re){if(H===ci){w===!0&&(X(i.BLEND),w=!1);return}if(w===!1&&(O(i.BLEND),w=!0),H!==Df){if(H!==y||re!==p){if((m!==Di||b!==Di)&&(i.blendEquation(i.FUNC_ADD),m=Di,b=Di),re)switch(H){case gs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hh:i.blendFunc(i.ONE,i.ONE);break;case Vh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case gs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hh:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Vh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}S=null,T=null,C=null,x=null,M.set(0,0,0),_=0,y=H,p=re}return}xt=xt||gt,_t=_t||tt,Xt=Xt||rt,(gt!==m||xt!==b)&&(i.blendEquationSeparate(ct[gt],ct[xt]),m=gt,b=xt),(tt!==S||rt!==T||_t!==C||Xt!==x)&&(i.blendFuncSeparate(Bt[tt],Bt[rt],Bt[_t],Bt[Xt]),S=tt,T=rt,C=_t,x=Xt),(Me.equals(M)===!1||Ie!==_)&&(i.blendColor(Me.r,Me.g,Me.b,Ie),M.copy(Me),_=Ie),y=H,p=!1}function Ct(H,gt){H.side===We?X(i.CULL_FACE):O(i.CULL_FACE);let tt=H.side===$e;gt&&(tt=!tt),zt(tt),H.blending===gs&&H.transparent===!1?B(ci):B(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);let rt=H.stencilWrite;o.setTest(rt),rt&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),oe(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?O(i.SAMPLE_ALPHA_TO_COVERAGE):X(i.SAMPLE_ALPHA_TO_COVERAGE)}function zt(H){g!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),g=H)}function Ht(H){H!==Pf?(O(i.CULL_FACE),H!==E&&(H===zh?i.cullFace(i.BACK):H===If?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):X(i.CULL_FACE),E=H}function kt(H){H!==P&&(N&&i.lineWidth(H),P=H)}function oe(H,gt,tt){H?(O(i.POLYGON_OFFSET_FILL),(L!==gt||F!==tt)&&(i.polygonOffset(gt,tt),L=gt,F=tt)):X(i.POLYGON_OFFSET_FILL)}function Ut(H){H?O(i.SCISSOR_TEST):X(i.SCISSOR_TEST)}function I(H){H===void 0&&(H=i.TEXTURE0+q-1),et!==H&&(i.activeTexture(H),et=H)}function A(H,gt,tt){tt===void 0&&(et===null?tt=i.TEXTURE0+q-1:tt=et);let rt=K[tt];rt===void 0&&(rt={type:void 0,texture:void 0},K[tt]=rt),(rt.type!==H||rt.texture!==gt)&&(et!==tt&&(i.activeTexture(tt),et=tt),i.bindTexture(H,gt||z[H]),rt.type=H,rt.texture=gt)}function Y(){let H=K[et];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function st(){try{i.compressedTexImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function at(){try{i.compressedTexImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function nt(){try{i.texSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function It(){try{i.texSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function vt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function bt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Qt(){try{i.texStorage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function lt(){try{i.texStorage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Mt(){try{i.texImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ft(){try{i.texImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Vt(H){Lt.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),Lt.copy(H))}function St(H){Q.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),Q.copy(H))}function Jt(H,gt){let tt=c.get(gt);tt===void 0&&(tt=new WeakMap,c.set(gt,tt));let rt=tt.get(H);rt===void 0&&(rt=i.getUniformBlockIndex(gt,H.name),tt.set(H,rt))}function Zt(H,gt){let rt=c.get(gt).get(H);l.get(gt)!==rt&&(i.uniformBlockBinding(gt,rt,H.__bindingPointIndex),l.set(gt,rt))}function fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},et=null,K={},u={},d=new WeakMap,f=[],v=null,w=!1,y=null,m=null,S=null,T=null,b=null,C=null,x=null,M=new $t(0,0,0),_=0,p=!1,g=null,E=null,P=null,L=null,F=null,Lt.set(0,0,i.canvas.width,i.canvas.height),Q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:O,disable:X,bindFramebuffer:Z,drawBuffers:it,useProgram:mt,setBlending:B,setMaterial:Ct,setFlipSided:zt,setCullFace:Ht,setLineWidth:kt,setPolygonOffset:oe,setScissorTest:Ut,activeTexture:I,bindTexture:A,unbindTexture:Y,compressedTexImage2D:st,compressedTexImage3D:at,texImage2D:Mt,texImage3D:Ft,updateUBOMapping:Jt,uniformBlockBinding:Zt,texStorage2D:Qt,texStorage3D:lt,texSubImage2D:nt,texSubImage3D:It,compressedTexSubImage2D:vt,compressedTexSubImage3D:bt,scissor:Vt,viewport:St,reset:fe}}function Bu(i,t,e,n){let s=y_(n);switch(e){case nd:return i*t;case sd:return i*t;case rd:return i*t*2;case ad:return i*t/s.components*s.byteLength;case Tc:return i*t/s.components*s.byteLength;case od:return i*t*2/s.components*s.byteLength;case Ac:return i*t*2/s.components*s.byteLength;case id:return i*t*3/s.components*s.byteLength;case vn:return i*t*4/s.components*s.byteLength;case Rc:return i*t*4/s.components*s.byteLength;case ta:case ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case na:case ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hl:case dl:return Math.max(i,16)*Math.max(t,8)/4;case cl:case ul:return Math.max(i,8)*Math.max(t,8)/2;case fl:case pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case _l:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case yl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case xl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case bl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case El:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case wl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Al:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Rl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Cl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case sa:case Pl:case Il:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ld:case Dl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ll:case Ul:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function y_(i){switch(i){case Vn:case Qu:return{byteLength:1,components:1};case er:case td:case ur:return{byteLength:2,components:1};case Ec:case wc:return{byteLength:2,components:4};case ki:case Sc:case Fn:return{byteLength:4,components:1};case ed:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function x_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ut,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(I,A){return f?new OffscreenCanvas(I,A):oa("canvas")}function w(I,A,Y){let st=1,at=Ut(I);if((at.width>Y||at.height>Y)&&(st=Y/Math.max(at.width,at.height)),st<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let nt=Math.floor(st*at.width),It=Math.floor(st*at.height);u===void 0&&(u=v(nt,It));let vt=A?v(nt,It):u;return vt.width=nt,vt.height=It,vt.getContext("2d").drawImage(I,0,0,nt,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+nt+"x"+It+")."),vt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),I;return I}function y(I){return I.generateMipmaps}function m(I){i.generateMipmap(I)}function S(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(I,A,Y,st,at=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let nt=A;if(A===i.RED&&(Y===i.FLOAT&&(nt=i.R32F),Y===i.HALF_FLOAT&&(nt=i.R16F),Y===i.UNSIGNED_BYTE&&(nt=i.R8)),A===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(nt=i.R8UI),Y===i.UNSIGNED_SHORT&&(nt=i.R16UI),Y===i.UNSIGNED_INT&&(nt=i.R32UI),Y===i.BYTE&&(nt=i.R8I),Y===i.SHORT&&(nt=i.R16I),Y===i.INT&&(nt=i.R32I)),A===i.RG&&(Y===i.FLOAT&&(nt=i.RG32F),Y===i.HALF_FLOAT&&(nt=i.RG16F),Y===i.UNSIGNED_BYTE&&(nt=i.RG8)),A===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(nt=i.RG8UI),Y===i.UNSIGNED_SHORT&&(nt=i.RG16UI),Y===i.UNSIGNED_INT&&(nt=i.RG32UI),Y===i.BYTE&&(nt=i.RG8I),Y===i.SHORT&&(nt=i.RG16I),Y===i.INT&&(nt=i.RG32I)),A===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),Y===i.UNSIGNED_INT&&(nt=i.RGB32UI),Y===i.BYTE&&(nt=i.RGB8I),Y===i.SHORT&&(nt=i.RGB16I),Y===i.INT&&(nt=i.RGB32I)),A===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),Y===i.UNSIGNED_INT&&(nt=i.RGBA32UI),Y===i.BYTE&&(nt=i.RGBA8I),Y===i.SHORT&&(nt=i.RGBA16I),Y===i.INT&&(nt=i.RGBA32I)),A===i.RGB&&Y===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),A===i.RGBA){let It=at?Fa:ee.getTransfer(st);Y===i.FLOAT&&(nt=i.RGBA32F),Y===i.HALF_FLOAT&&(nt=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(nt=It===le?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function b(I,A){let Y;return I?A===null||A===ki||A===Es?Y=i.DEPTH24_STENCIL8:A===Fn?Y=i.DEPTH32F_STENCIL8:A===er&&(Y=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ki||A===Es?Y=i.DEPTH_COMPONENT24:A===Fn?Y=i.DEPTH_COMPONENT32F:A===er&&(Y=i.DEPTH_COMPONENT16),Y}function C(I,A){return y(I)===!0||I.isFramebufferTexture&&I.minFilter!==_n&&I.minFilter!==Tn?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function x(I){let A=I.target;A.removeEventListener("dispose",x),_(A),A.isVideoTexture&&h.delete(A)}function M(I){let A=I.target;A.removeEventListener("dispose",M),g(A)}function _(I){let A=n.get(I);if(A.__webglInit===void 0)return;let Y=I.source,st=d.get(Y);if(st){let at=st[A.__cacheKey];at.usedTimes--,at.usedTimes===0&&p(I),Object.keys(st).length===0&&d.delete(Y)}n.remove(I)}function p(I){let A=n.get(I);i.deleteTexture(A.__webglTexture);let Y=I.source,st=d.get(Y);delete st[A.__cacheKey],a.memory.textures--}function g(I){let A=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(A.__webglFramebuffer[st]))for(let at=0;at<A.__webglFramebuffer[st].length;at++)i.deleteFramebuffer(A.__webglFramebuffer[st][at]);else i.deleteFramebuffer(A.__webglFramebuffer[st]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[st])}else{if(Array.isArray(A.__webglFramebuffer))for(let st=0;st<A.__webglFramebuffer.length;st++)i.deleteFramebuffer(A.__webglFramebuffer[st]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let st=0;st<A.__webglColorRenderbuffer.length;st++)A.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[st]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let Y=I.textures;for(let st=0,at=Y.length;st<at;st++){let nt=n.get(Y[st]);nt.__webglTexture&&(i.deleteTexture(nt.__webglTexture),a.memory.textures--),n.remove(Y[st])}n.remove(I)}let E=0;function P(){E=0}function L(){let I=E;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),E+=1,I}function F(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function q(I,A){let Y=n.get(I);if(I.isVideoTexture&&kt(I),I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){let st=I.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(Y,I,A);return}}e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+A)}function N(I,A){let Y=n.get(I);if(I.version>0&&Y.__version!==I.version){Q(Y,I,A);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+A)}function V(I,A){let Y=n.get(I);if(I.version>0&&Y.__version!==I.version){Q(Y,I,A);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+A)}function G(I,A){let Y=n.get(I);if(I.version>0&&Y.__version!==I.version){D(Y,I,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+A)}let et={[Ss]:i.REPEAT,[Ui]:i.CLAMP_TO_EDGE,[ll]:i.MIRRORED_REPEAT},K={[_n]:i.NEAREST,[sp]:i.NEAREST_MIPMAP_NEAREST,[Rr]:i.NEAREST_MIPMAP_LINEAR,[Tn]:i.LINEAR,[vo]:i.LINEAR_MIPMAP_NEAREST,[Ni]:i.LINEAR_MIPMAP_LINEAR},ot={[lp]:i.NEVER,[pp]:i.ALWAYS,[cp]:i.LESS,[hd]:i.LEQUAL,[hp]:i.EQUAL,[fp]:i.GEQUAL,[up]:i.GREATER,[dp]:i.NOTEQUAL};function pt(I,A){if(A.type===Fn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Tn||A.magFilter===vo||A.magFilter===Rr||A.magFilter===Ni||A.minFilter===Tn||A.minFilter===vo||A.minFilter===Rr||A.minFilter===Ni)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,et[A.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,et[A.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,et[A.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,K[A.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,K[A.minFilter]),A.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,ot[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===_n||A.minFilter!==Rr&&A.minFilter!==Ni||A.type===Fn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Lt(I,A){let Y=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",x));let st=A.source,at=d.get(st);at===void 0&&(at={},d.set(st,at));let nt=F(A);if(nt!==I.__cacheKey){at[nt]===void 0&&(at[nt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),at[nt].usedTimes++;let It=at[I.__cacheKey];It!==void 0&&(at[I.__cacheKey].usedTimes--,It.usedTimes===0&&p(A)),I.__cacheKey=nt,I.__webglTexture=at[nt].texture}return Y}function Q(I,A,Y){let st=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(st=i.TEXTURE_3D);let at=Lt(I,A),nt=A.source;e.bindTexture(st,I.__webglTexture,i.TEXTURE0+Y);let It=n.get(nt);if(nt.version!==It.__version||at===!0){e.activeTexture(i.TEXTURE0+Y);let vt=ee.getPrimaries(ee.workingColorSpace),bt=A.colorSpace===oi?null:ee.getPrimaries(A.colorSpace),Qt=A.colorSpace===oi||vt===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let lt=w(A.image,!1,s.maxTextureSize);lt=oe(A,lt);let Mt=r.convert(A.format,A.colorSpace),Ft=r.convert(A.type),Vt=T(A.internalFormat,Mt,Ft,A.colorSpace,A.isVideoTexture);pt(st,A);let St,Jt=A.mipmaps,Zt=A.isVideoTexture!==!0,fe=It.__version===void 0||at===!0,H=nt.dataReady,gt=C(A,lt);if(A.isDepthTexture)Vt=b(A.format===ws,A.type),fe&&(Zt?e.texStorage2D(i.TEXTURE_2D,1,Vt,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,Vt,lt.width,lt.height,0,Mt,Ft,null));else if(A.isDataTexture)if(Jt.length>0){Zt&&fe&&e.texStorage2D(i.TEXTURE_2D,gt,Vt,Jt[0].width,Jt[0].height);for(let tt=0,rt=Jt.length;tt<rt;tt++)St=Jt[tt],Zt?H&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,St.width,St.height,Mt,Ft,St.data):e.texImage2D(i.TEXTURE_2D,tt,Vt,St.width,St.height,0,Mt,Ft,St.data);A.generateMipmaps=!1}else Zt?(fe&&e.texStorage2D(i.TEXTURE_2D,gt,Vt,lt.width,lt.height),H&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt.width,lt.height,Mt,Ft,lt.data)):e.texImage2D(i.TEXTURE_2D,0,Vt,lt.width,lt.height,0,Mt,Ft,lt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Zt&&fe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,Vt,Jt[0].width,Jt[0].height,lt.depth);for(let tt=0,rt=Jt.length;tt<rt;tt++)if(St=Jt[tt],A.format!==vn)if(Mt!==null)if(Zt){if(H)if(A.layerUpdates.size>0){let xt=Bu(St.width,St.height,A.format,A.type);for(let _t of A.layerUpdates){let Xt=St.data.subarray(_t*xt/St.data.BYTES_PER_ELEMENT,(_t+1)*xt/St.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,_t,St.width,St.height,1,Mt,Xt)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,St.width,St.height,lt.depth,Mt,St.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,tt,Vt,St.width,St.height,lt.depth,0,St.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Zt?H&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,St.width,St.height,lt.depth,Mt,Ft,St.data):e.texImage3D(i.TEXTURE_2D_ARRAY,tt,Vt,St.width,St.height,lt.depth,0,Mt,Ft,St.data)}else{Zt&&fe&&e.texStorage2D(i.TEXTURE_2D,gt,Vt,Jt[0].width,Jt[0].height);for(let tt=0,rt=Jt.length;tt<rt;tt++)St=Jt[tt],A.format!==vn?Mt!==null?Zt?H&&e.compressedTexSubImage2D(i.TEXTURE_2D,tt,0,0,St.width,St.height,Mt,St.data):e.compressedTexImage2D(i.TEXTURE_2D,tt,Vt,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Zt?H&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,St.width,St.height,Mt,Ft,St.data):e.texImage2D(i.TEXTURE_2D,tt,Vt,St.width,St.height,0,Mt,Ft,St.data)}else if(A.isDataArrayTexture)if(Zt){if(fe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,Vt,lt.width,lt.height,lt.depth),H)if(A.layerUpdates.size>0){let tt=Bu(lt.width,lt.height,A.format,A.type);for(let rt of A.layerUpdates){let xt=lt.data.subarray(rt*tt/lt.data.BYTES_PER_ELEMENT,(rt+1)*tt/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,rt,lt.width,lt.height,1,Mt,Ft,xt)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,Mt,Ft,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Vt,lt.width,lt.height,lt.depth,0,Mt,Ft,lt.data);else if(A.isData3DTexture)Zt?(fe&&e.texStorage3D(i.TEXTURE_3D,gt,Vt,lt.width,lt.height,lt.depth),H&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,Mt,Ft,lt.data)):e.texImage3D(i.TEXTURE_3D,0,Vt,lt.width,lt.height,lt.depth,0,Mt,Ft,lt.data);else if(A.isFramebufferTexture){if(fe)if(Zt)e.texStorage2D(i.TEXTURE_2D,gt,Vt,lt.width,lt.height);else{let tt=lt.width,rt=lt.height;for(let xt=0;xt<gt;xt++)e.texImage2D(i.TEXTURE_2D,xt,Vt,tt,rt,0,Mt,Ft,null),tt>>=1,rt>>=1}}else if(Jt.length>0){if(Zt&&fe){let tt=Ut(Jt[0]);e.texStorage2D(i.TEXTURE_2D,gt,Vt,tt.width,tt.height)}for(let tt=0,rt=Jt.length;tt<rt;tt++)St=Jt[tt],Zt?H&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,Mt,Ft,St):e.texImage2D(i.TEXTURE_2D,tt,Vt,Mt,Ft,St);A.generateMipmaps=!1}else if(Zt){if(fe){let tt=Ut(lt);e.texStorage2D(i.TEXTURE_2D,gt,Vt,tt.width,tt.height)}H&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,Ft,lt)}else e.texImage2D(i.TEXTURE_2D,0,Vt,Mt,Ft,lt);y(A)&&m(st),It.__version=nt.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function D(I,A,Y){if(A.image.length!==6)return;let st=Lt(I,A),at=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+Y);let nt=n.get(at);if(at.version!==nt.__version||st===!0){e.activeTexture(i.TEXTURE0+Y);let It=ee.getPrimaries(ee.workingColorSpace),vt=A.colorSpace===oi?null:ee.getPrimaries(A.colorSpace),bt=A.colorSpace===oi||It===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let Qt=A.isCompressedTexture||A.image[0].isCompressedTexture,lt=A.image[0]&&A.image[0].isDataTexture,Mt=[];for(let rt=0;rt<6;rt++)!Qt&&!lt?Mt[rt]=w(A.image[rt],!0,s.maxCubemapSize):Mt[rt]=lt?A.image[rt].image:A.image[rt],Mt[rt]=oe(A,Mt[rt]);let Ft=Mt[0],Vt=r.convert(A.format,A.colorSpace),St=r.convert(A.type),Jt=T(A.internalFormat,Vt,St,A.colorSpace),Zt=A.isVideoTexture!==!0,fe=nt.__version===void 0||st===!0,H=at.dataReady,gt=C(A,Ft);pt(i.TEXTURE_CUBE_MAP,A);let tt;if(Qt){Zt&&fe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Jt,Ft.width,Ft.height);for(let rt=0;rt<6;rt++){tt=Mt[rt].mipmaps;for(let xt=0;xt<tt.length;xt++){let _t=tt[xt];A.format!==vn?Vt!==null?Zt?H&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,xt,0,0,_t.width,_t.height,Vt,_t.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,xt,Jt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,xt,0,0,_t.width,_t.height,Vt,St,_t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,xt,Jt,_t.width,_t.height,0,Vt,St,_t.data)}}}else{if(tt=A.mipmaps,Zt&&fe){tt.length>0&&gt++;let rt=Ut(Mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Jt,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(lt){Zt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Mt[rt].width,Mt[rt].height,Vt,St,Mt[rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Jt,Mt[rt].width,Mt[rt].height,0,Vt,St,Mt[rt].data);for(let xt=0;xt<tt.length;xt++){let Xt=tt[xt].image[rt].image;Zt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,xt+1,0,0,Xt.width,Xt.height,Vt,St,Xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,xt+1,Jt,Xt.width,Xt.height,0,Vt,St,Xt.data)}}else{Zt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Vt,St,Mt[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Jt,Vt,St,Mt[rt]);for(let xt=0;xt<tt.length;xt++){let _t=tt[xt];Zt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,xt+1,0,0,Vt,St,_t.image[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,xt+1,Jt,Vt,St,_t.image[rt])}}}y(A)&&m(i.TEXTURE_CUBE_MAP),nt.__version=at.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function z(I,A,Y,st,at,nt){let It=r.convert(Y.format,Y.colorSpace),vt=r.convert(Y.type),bt=T(Y.internalFormat,It,vt,Y.colorSpace),Qt=n.get(A),lt=n.get(Y);if(lt.__renderTarget=A,!Qt.__hasExternalTextures){let Mt=Math.max(1,A.width>>nt),Ft=Math.max(1,A.height>>nt);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,nt,bt,Mt,Ft,A.depth,0,It,vt,null):e.texImage2D(at,nt,bt,Mt,Ft,0,It,vt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),Ht(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,at,lt.__webglTexture,0,zt(A)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,at,lt.__webglTexture,nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function O(I,A,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,I),A.depthBuffer){let st=A.depthTexture,at=st&&st.isDepthTexture?st.type:null,nt=b(A.stencilBuffer,at),It=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=zt(A);Ht(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt,nt,A.width,A.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt,nt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,nt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,It,i.RENDERBUFFER,I)}else{let st=A.textures;for(let at=0;at<st.length;at++){let nt=st[at],It=r.convert(nt.format,nt.colorSpace),vt=r.convert(nt.type),bt=T(nt.internalFormat,It,vt,nt.colorSpace),Qt=zt(A);Y&&Ht(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt,bt,A.width,A.height):Ht(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qt,bt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,bt,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function X(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let st=n.get(A.depthTexture);st.__renderTarget=A,(!st.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),q(A.depthTexture,0);let at=st.__webglTexture,nt=zt(A);if(A.depthTexture.format===vs)Ht(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0);else if(A.depthTexture.format===ws)Ht(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function Z(I){let A=n.get(I),Y=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){let st=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),st){let at=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,st.removeEventListener("dispose",at)};st.addEventListener("dispose",at),A.__depthDisposeCallback=at}A.__boundDepthTexture=st}if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");X(A.__webglFramebuffer,I)}else if(Y){A.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[st]),A.__webglDepthbuffer[st]===void 0)A.__webglDepthbuffer[st]=i.createRenderbuffer(),O(A.__webglDepthbuffer[st],I,!1);else{let at=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=A.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,nt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),O(A.__webglDepthbuffer,I,!1);else{let st=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,at)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function it(I,A,Y){let st=n.get(I);A!==void 0&&z(st.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&Z(I)}function mt(I){let A=I.texture,Y=n.get(I),st=n.get(A);I.addEventListener("dispose",M);let at=I.textures,nt=I.isWebGLCubeRenderTarget===!0,It=at.length>1;if(It||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=A.version,a.memory.textures++),nt){Y.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(A.mipmaps&&A.mipmaps.length>0){Y.__webglFramebuffer[vt]=[];for(let bt=0;bt<A.mipmaps.length;bt++)Y.__webglFramebuffer[vt][bt]=i.createFramebuffer()}else Y.__webglFramebuffer[vt]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){Y.__webglFramebuffer=[];for(let vt=0;vt<A.mipmaps.length;vt++)Y.__webglFramebuffer[vt]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(It)for(let vt=0,bt=at.length;vt<bt;vt++){let Qt=n.get(at[vt]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&Ht(I)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let vt=0;vt<at.length;vt++){let bt=at[vt];Y.__webglColorRenderbuffer[vt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[vt]);let Qt=r.convert(bt.format,bt.colorSpace),lt=r.convert(bt.type),Mt=T(bt.internalFormat,Qt,lt,bt.colorSpace,I.isXRRenderTarget===!0),Ft=zt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,Mt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,Y.__webglColorRenderbuffer[vt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),O(Y.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(nt){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),pt(i.TEXTURE_CUBE_MAP,A);for(let vt=0;vt<6;vt++)if(A.mipmaps&&A.mipmaps.length>0)for(let bt=0;bt<A.mipmaps.length;bt++)z(Y.__webglFramebuffer[vt][bt],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,bt);else z(Y.__webglFramebuffer[vt],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);y(A)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let vt=0,bt=at.length;vt<bt;vt++){let Qt=at[vt],lt=n.get(Qt);e.bindTexture(i.TEXTURE_2D,lt.__webglTexture),pt(i.TEXTURE_2D,Qt),z(Y.__webglFramebuffer,I,Qt,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,0),y(Qt)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let vt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(vt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(vt,st.__webglTexture),pt(vt,A),A.mipmaps&&A.mipmaps.length>0)for(let bt=0;bt<A.mipmaps.length;bt++)z(Y.__webglFramebuffer[bt],I,A,i.COLOR_ATTACHMENT0,vt,bt);else z(Y.__webglFramebuffer,I,A,i.COLOR_ATTACHMENT0,vt,0);y(A)&&m(vt),e.unbindTexture()}I.depthBuffer&&Z(I)}function ct(I){let A=I.textures;for(let Y=0,st=A.length;Y<st;Y++){let at=A[Y];if(y(at)){let nt=S(I),It=n.get(at).__webglTexture;e.bindTexture(nt,It),m(nt),e.unbindTexture()}}}let Bt=[],B=[];function Ct(I){if(I.samples>0){if(Ht(I)===!1){let A=I.textures,Y=I.width,st=I.height,at=i.COLOR_BUFFER_BIT,nt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=n.get(I),vt=A.length>1;if(vt)for(let bt=0;bt<A.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let bt=0;bt<A.length;bt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),vt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,It.__webglColorRenderbuffer[bt]);let Qt=n.get(A[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Qt,0)}i.blitFramebuffer(0,0,Y,st,0,0,Y,st,at,i.NEAREST),l===!0&&(Bt.length=0,B.length=0,Bt.push(i.COLOR_ATTACHMENT0+bt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Bt.push(nt),B.push(nt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,B)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Bt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),vt)for(let bt=0;bt<A.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,It.__webglColorRenderbuffer[bt]);let Qt=n.get(A[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,Qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let A=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function zt(I){return Math.min(s.maxSamples,I.samples)}function Ht(I){let A=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function kt(I){let A=a.render.frame;h.get(I)!==A&&(h.set(I,A),I.update())}function oe(I,A){let Y=I.colorSpace,st=I.format,at=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Y!==Ps&&Y!==oi&&(ee.getTransfer(Y)===le?(st!==vn||at!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),A}function Ut(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=P,this.setTexture2D=q,this.setTexture2DArray=N,this.setTexture3D=V,this.setTextureCube=G,this.rebindTextures=it,this.setupRenderTarget=mt,this.updateRenderTargetMipmap=ct,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=Z,this.setupFrameBufferTexture=z,this.useMultisampledRTT=Ht}function b_(i,t){function e(n,s=oi){let r,a=ee.getTransfer(s);if(n===Vn)return i.UNSIGNED_BYTE;if(n===Ec)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ed)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Qu)return i.BYTE;if(n===td)return i.SHORT;if(n===er)return i.UNSIGNED_SHORT;if(n===Sc)return i.INT;if(n===ki)return i.UNSIGNED_INT;if(n===Fn)return i.FLOAT;if(n===ur)return i.HALF_FLOAT;if(n===nd)return i.ALPHA;if(n===id)return i.RGB;if(n===vn)return i.RGBA;if(n===sd)return i.LUMINANCE;if(n===rd)return i.LUMINANCE_ALPHA;if(n===vs)return i.DEPTH_COMPONENT;if(n===ws)return i.DEPTH_STENCIL;if(n===ad)return i.RED;if(n===Tc)return i.RED_INTEGER;if(n===od)return i.RG;if(n===Ac)return i.RG_INTEGER;if(n===Rc)return i.RGBA_INTEGER;if(n===ta||n===ea||n===na||n===ia)if(a===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===cl||n===hl||n===ul||n===dl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===cl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fl||n===pl||n===ml)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fl||n===pl)return a===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ml)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===gl||n===vl||n===_l||n===yl||n===xl||n===bl||n===Ml||n===Sl||n===El||n===wl||n===Tl||n===Al||n===Rl||n===Cl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===gl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_l)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ml)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===El)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Tl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Al)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Rl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Cl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===sa||n===Pl||n===Il)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===sa)return a===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Il)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ld||n===Dl||n===Ll||n===Ul)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===sa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Dl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ll)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ul)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var jl=class extends ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Oe=class extends Fe{constructor(){super(),this.isGroup=!0,this.type="Group"}},M_={type:"move"},Js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let w of t.hand.values()){let y=e.getJointPose(w,n),m=this._getHandJoint(c,w);y!==null&&(m.matrix.fromArray(y.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=y.radius),m.visible=y!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,v=.005;c.inputState.pinching&&d>f+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(M_)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Oe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},S_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,E_=`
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

}`,Kl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Qe,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Rn({vertexShader:S_,fragmentShader:E_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ot(new fi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jl=class extends Gn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,v=null,w=new Kl,y=e.getContextAttributes(),m=null,S=null,T=[],b=[],C=new ut,x=null,M=new ke;M.viewport=new ce;let _=new ke;_.viewport=new ce;let p=[M,_],g=new jl,E=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let D=T[Q];return D===void 0&&(D=new Js,T[Q]=D),D.getTargetRaySpace()},this.getControllerGrip=function(Q){let D=T[Q];return D===void 0&&(D=new Js,T[Q]=D),D.getGripSpace()},this.getHand=function(Q){let D=T[Q];return D===void 0&&(D=new Js,T[Q]=D),D.getHandSpace()};function L(Q){let D=b.indexOf(Q.inputSource);if(D===-1)return;let z=T[D];z!==void 0&&(z.update(Q.inputSource,Q.frame,c||a),z.dispatchEvent({type:Q.type,data:Q.inputSource}))}function F(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",q);for(let Q=0;Q<T.length;Q++){let D=b[Q];D!==null&&(b[Q]=null,T[Q].disconnect(D))}E=null,P=null,w.reset(),t.setRenderTarget(m),f=null,d=null,u=null,s=null,S=null,Lt.stop(),n.isPresenting=!1,t.setPixelRatio(x),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",F),s.addEventListener("inputsourceschange",q),y.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(C),s.renderState.layers===void 0){let D={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,D),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Wn(f.framebufferWidth,f.framebufferHeight,{format:vn,type:Vn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil})}else{let D=null,z=null,O=null;y.depth&&(O=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,D=y.stencil?ws:vs,z=y.stencil?Es:ki);let X={colorFormat:e.RGBA8,depthFormat:O,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(X),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new Wn(d.textureWidth,d.textureHeight,{format:vn,type:Vn,depthTexture:new ga(d.textureWidth,d.textureHeight,z,void 0,void 0,void 0,void 0,void 0,void 0,D),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Lt.setContext(s),Lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return w.getDepthTexture()};function q(Q){for(let D=0;D<Q.removed.length;D++){let z=Q.removed[D],O=b.indexOf(z);O>=0&&(b[O]=null,T[O].disconnect(z))}for(let D=0;D<Q.added.length;D++){let z=Q.added[D],O=b.indexOf(z);if(O===-1){for(let Z=0;Z<T.length;Z++)if(Z>=b.length){b.push(z),O=Z;break}else if(b[Z]===null){b[Z]=z,O=Z;break}if(O===-1)break}let X=T[O];X&&X.connect(z)}}let N=new k,V=new k;function G(Q,D,z){N.setFromMatrixPosition(D.matrixWorld),V.setFromMatrixPosition(z.matrixWorld);let O=N.distanceTo(V),X=D.projectionMatrix.elements,Z=z.projectionMatrix.elements,it=X[14]/(X[10]-1),mt=X[14]/(X[10]+1),ct=(X[9]+1)/X[5],Bt=(X[9]-1)/X[5],B=(X[8]-1)/X[0],Ct=(Z[8]+1)/Z[0],zt=it*B,Ht=it*Ct,kt=O/(-B+Ct),oe=kt*-B;if(D.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(oe),Q.translateZ(kt),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),X[10]===-1)Q.projectionMatrix.copy(D.projectionMatrix),Q.projectionMatrixInverse.copy(D.projectionMatrixInverse);else{let Ut=it+kt,I=mt+kt,A=zt-oe,Y=Ht+(O-oe),st=ct*mt/I*Ut,at=Bt*mt/I*Ut;Q.projectionMatrix.makePerspective(A,Y,st,at,Ut,I),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function et(Q,D){D===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(D.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let D=Q.near,z=Q.far;w.texture!==null&&(w.depthNear>0&&(D=w.depthNear),w.depthFar>0&&(z=w.depthFar)),g.near=_.near=M.near=D,g.far=_.far=M.far=z,(E!==g.near||P!==g.far)&&(s.updateRenderState({depthNear:g.near,depthFar:g.far}),E=g.near,P=g.far),M.layers.mask=Q.layers.mask|2,_.layers.mask=Q.layers.mask|4,g.layers.mask=M.layers.mask|_.layers.mask;let O=Q.parent,X=g.cameras;et(g,O);for(let Z=0;Z<X.length;Z++)et(X[Z],O);X.length===2?G(g,M,_):g.projectionMatrix.copy(M.projectionMatrix),K(Q,g,O)};function K(Q,D,z){z===null?Q.matrix.copy(D.matrixWorld):(Q.matrix.copy(z.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(D.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(D.projectionMatrix),Q.projectionMatrixInverse.copy(D.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=nr*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return g},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return w.texture!==null},this.getDepthSensingMesh=function(){return w.getMesh(g)};let ot=null;function pt(Q,D){if(h=D.getViewerPose(c||a),v=D,h!==null){let z=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let O=!1;z.length!==g.cameras.length&&(g.cameras.length=0,O=!0);for(let Z=0;Z<z.length;Z++){let it=z[Z],mt=null;if(f!==null)mt=f.getViewport(it);else{let Bt=u.getViewSubImage(d,it);mt=Bt.viewport,Z===0&&(t.setRenderTargetTextures(S,Bt.colorTexture,d.ignoreDepthValues?void 0:Bt.depthStencilTexture),t.setRenderTarget(S))}let ct=p[Z];ct===void 0&&(ct=new ke,ct.layers.enable(Z),ct.viewport=new ce,p[Z]=ct),ct.matrix.fromArray(it.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(it.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(mt.x,mt.y,mt.width,mt.height),Z===0&&(g.matrix.copy(ct.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale)),O===!0&&g.cameras.push(ct)}let X=s.enabledFeatures;if(X&&X.includes("depth-sensing")){let Z=u.getDepthInformation(z[0]);Z&&Z.isValid&&Z.texture&&w.init(t,Z,s.renderState)}}for(let z=0;z<T.length;z++){let O=b[z],X=T[z];O!==null&&X!==void 0&&X.update(O,D,c||a)}ot&&ot(Q,D),D.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:D}),v=null}let Lt=new md;Lt.setAnimationLoop(pt),this.setAnimationLoop=function(Q){ot=Q},this.dispose=function(){}}},Pi=new An,w_=new ve;function T_(i,t){function e(y,m){y.matrixAutoUpdate===!0&&y.updateMatrix(),m.value.copy(y.matrix)}function n(y,m){m.color.getRGB(y.fogColor.value,pd(i)),m.isFog?(y.fogNear.value=m.near,y.fogFar.value=m.far):m.isFogExp2&&(y.fogDensity.value=m.density)}function s(y,m,S,T,b){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(y,m):m.isMeshToonMaterial?(r(y,m),u(y,m)):m.isMeshPhongMaterial?(r(y,m),h(y,m)):m.isMeshStandardMaterial?(r(y,m),d(y,m),m.isMeshPhysicalMaterial&&f(y,m,b)):m.isMeshMatcapMaterial?(r(y,m),v(y,m)):m.isMeshDepthMaterial?r(y,m):m.isMeshDistanceMaterial?(r(y,m),w(y,m)):m.isMeshNormalMaterial?r(y,m):m.isLineBasicMaterial?(a(y,m),m.isLineDashedMaterial&&o(y,m)):m.isPointsMaterial?l(y,m,S,T):m.isSpriteMaterial?c(y,m):m.isShadowMaterial?(y.color.value.copy(m.color),y.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(y,m){y.opacity.value=m.opacity,m.color&&y.diffuse.value.copy(m.color),m.emissive&&y.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(y.map.value=m.map,e(m.map,y.mapTransform)),m.alphaMap&&(y.alphaMap.value=m.alphaMap,e(m.alphaMap,y.alphaMapTransform)),m.bumpMap&&(y.bumpMap.value=m.bumpMap,e(m.bumpMap,y.bumpMapTransform),y.bumpScale.value=m.bumpScale,m.side===$e&&(y.bumpScale.value*=-1)),m.normalMap&&(y.normalMap.value=m.normalMap,e(m.normalMap,y.normalMapTransform),y.normalScale.value.copy(m.normalScale),m.side===$e&&y.normalScale.value.negate()),m.displacementMap&&(y.displacementMap.value=m.displacementMap,e(m.displacementMap,y.displacementMapTransform),y.displacementScale.value=m.displacementScale,y.displacementBias.value=m.displacementBias),m.emissiveMap&&(y.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,y.emissiveMapTransform)),m.specularMap&&(y.specularMap.value=m.specularMap,e(m.specularMap,y.specularMapTransform)),m.alphaTest>0&&(y.alphaTest.value=m.alphaTest);let S=t.get(m),T=S.envMap,b=S.envMapRotation;T&&(y.envMap.value=T,Pi.copy(b),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),y.envMapRotation.value.setFromMatrix4(w_.makeRotationFromEuler(Pi)),y.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=m.reflectivity,y.ior.value=m.ior,y.refractionRatio.value=m.refractionRatio),m.lightMap&&(y.lightMap.value=m.lightMap,y.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,y.lightMapTransform)),m.aoMap&&(y.aoMap.value=m.aoMap,y.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,y.aoMapTransform))}function a(y,m){y.diffuse.value.copy(m.color),y.opacity.value=m.opacity,m.map&&(y.map.value=m.map,e(m.map,y.mapTransform))}function o(y,m){y.dashSize.value=m.dashSize,y.totalSize.value=m.dashSize+m.gapSize,y.scale.value=m.scale}function l(y,m,S,T){y.diffuse.value.copy(m.color),y.opacity.value=m.opacity,y.size.value=m.size*S,y.scale.value=T*.5,m.map&&(y.map.value=m.map,e(m.map,y.uvTransform)),m.alphaMap&&(y.alphaMap.value=m.alphaMap,e(m.alphaMap,y.alphaMapTransform)),m.alphaTest>0&&(y.alphaTest.value=m.alphaTest)}function c(y,m){y.diffuse.value.copy(m.color),y.opacity.value=m.opacity,y.rotation.value=m.rotation,m.map&&(y.map.value=m.map,e(m.map,y.mapTransform)),m.alphaMap&&(y.alphaMap.value=m.alphaMap,e(m.alphaMap,y.alphaMapTransform)),m.alphaTest>0&&(y.alphaTest.value=m.alphaTest)}function h(y,m){y.specular.value.copy(m.specular),y.shininess.value=Math.max(m.shininess,1e-4)}function u(y,m){m.gradientMap&&(y.gradientMap.value=m.gradientMap)}function d(y,m){y.metalness.value=m.metalness,m.metalnessMap&&(y.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,y.metalnessMapTransform)),y.roughness.value=m.roughness,m.roughnessMap&&(y.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,y.roughnessMapTransform)),m.envMap&&(y.envMapIntensity.value=m.envMapIntensity)}function f(y,m,S){y.ior.value=m.ior,m.sheen>0&&(y.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),y.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(y.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,y.sheenColorMapTransform)),m.sheenRoughnessMap&&(y.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,y.sheenRoughnessMapTransform))),m.clearcoat>0&&(y.clearcoat.value=m.clearcoat,y.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(y.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,y.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(y.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===$e&&y.clearcoatNormalScale.value.negate())),m.dispersion>0&&(y.dispersion.value=m.dispersion),m.iridescence>0&&(y.iridescence.value=m.iridescence,y.iridescenceIOR.value=m.iridescenceIOR,y.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(y.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,y.iridescenceMapTransform)),m.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),m.transmission>0&&(y.transmission.value=m.transmission,y.transmissionSamplerMap.value=S.texture,y.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(y.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,y.transmissionMapTransform)),y.thickness.value=m.thickness,m.thicknessMap&&(y.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=m.attenuationDistance,y.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(y.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(y.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=m.specularIntensity,y.specularColor.value.copy(m.specularColor),m.specularColorMap&&(y.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,y.specularColorMapTransform)),m.specularIntensityMap&&(y.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,y.specularIntensityMapTransform))}function v(y,m){m.matcap&&(y.matcap.value=m.matcap)}function w(y,m){let S=t.get(m).light;y.referencePosition.value.setFromMatrixPosition(S.matrixWorld),y.nearDistance.value=S.shadow.camera.near,y.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function A_(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,T){let b=T.program;n.uniformBlockBinding(S,b)}function c(S,T){let b=s[S.id];b===void 0&&(v(S),b=h(S),s[S.id]=b,S.addEventListener("dispose",y));let C=T.program;n.updateUBOMapping(S,C);let x=t.render.frame;r[S.id]!==x&&(d(S),r[S.id]=x)}function h(S){let T=u();S.__bindingPointIndex=T;let b=i.createBuffer(),C=S.__size,x=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,C,x),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,b),b}function u(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){let T=s[S.id],b=S.uniforms,C=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let x=0,M=b.length;x<M;x++){let _=Array.isArray(b[x])?b[x]:[b[x]];for(let p=0,g=_.length;p<g;p++){let E=_[p];if(f(E,x,p,C)===!0){let P=E.__offset,L=Array.isArray(E.value)?E.value:[E.value],F=0;for(let q=0;q<L.length;q++){let N=L[q],V=w(N);typeof N=="number"||typeof N=="boolean"?(E.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,P+F,E.__data)):N.isMatrix3?(E.__data[0]=N.elements[0],E.__data[1]=N.elements[1],E.__data[2]=N.elements[2],E.__data[3]=0,E.__data[4]=N.elements[3],E.__data[5]=N.elements[4],E.__data[6]=N.elements[5],E.__data[7]=0,E.__data[8]=N.elements[6],E.__data[9]=N.elements[7],E.__data[10]=N.elements[8],E.__data[11]=0):(N.toArray(E.__data,F),F+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,T,b,C){let x=S.value,M=T+"_"+b;if(C[M]===void 0)return typeof x=="number"||typeof x=="boolean"?C[M]=x:C[M]=x.clone(),!0;{let _=C[M];if(typeof x=="number"||typeof x=="boolean"){if(_!==x)return C[M]=x,!0}else if(_.equals(x)===!1)return _.copy(x),!0}return!1}function v(S){let T=S.uniforms,b=0,C=16;for(let M=0,_=T.length;M<_;M++){let p=Array.isArray(T[M])?T[M]:[T[M]];for(let g=0,E=p.length;g<E;g++){let P=p[g],L=Array.isArray(P.value)?P.value:[P.value];for(let F=0,q=L.length;F<q;F++){let N=L[F],V=w(N),G=b%C,et=G%V.boundary,K=G+et;b+=et,K!==0&&C-K<V.storage&&(b+=C-K),P.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=b,b+=V.storage}}}let x=b%C;return x>0&&(b+=C-x),S.__size=b,S.__cache={},this}function w(S){let T={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(T.boundary=4,T.storage=4):S.isVector2?(T.boundary=8,T.storage=8):S.isVector3||S.isColor?(T.boundary=16,T.storage=12):S.isVector4?(T.boundary=16,T.storage=16):S.isMatrix3?(T.boundary=48,T.storage=48):S.isMatrix4?(T.boundary=64,T.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),T}function y(S){let T=S.target;T.removeEventListener("dispose",y);let b=a.indexOf(T.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function m(){for(let S in s)i.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}var va=class{constructor(t={}){let{canvas:e=Ip(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let v=new Uint32Array(4),w=new Int32Array(4),y=null,m=null,S=[],T=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ge,this.toneMapping=hi,this.toneMappingExposure=1;let b=this,C=!1,x=0,M=0,_=null,p=-1,g=null,E=new ce,P=new ce,L=null,F=new $t(0),q=0,N=e.width,V=e.height,G=1,et=null,K=null,ot=new ce(0,0,N,V),pt=new ce(0,0,N,V),Lt=!1,Q=new rr,D=!1,z=!1,O=new ve,X=new ve,Z=new k,it=new ce,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function Bt(){return _===null?G:1}let B=n;function Ct(R,W){return e.getContext(R,W)}try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),B===null){let W="webgl2";if(B=Ct(W,R),B===null)throw Ct(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let zt,Ht,kt,oe,Ut,I,A,Y,st,at,nt,It,vt,bt,Qt,lt,Mt,Ft,Vt,St,Jt,Zt,fe,H;function gt(){zt=new G0(B),zt.init(),Zt=new b_(B,zt),Ht=new O0(B,zt,t,Zt),kt=new __(B,zt),Ht.reverseDepthBuffer&&d&&kt.buffers.depth.setReversed(!0),oe=new X0(B),Ut=new r_,I=new x_(B,zt,kt,Ut,Ht,Zt,oe),A=new B0(b),Y=new V0(b),st=new Qp(B),fe=new N0(B,st),at=new W0(B,st,oe,fe),nt=new Y0(B,at,st,oe),Vt=new q0(B,Ht,I),lt=new F0(Ut),It=new s_(b,A,Y,zt,Ht,fe,lt),vt=new T_(b,Ut),bt=new o_,Qt=new f_(zt),Ft=new U0(b,A,Y,kt,nt,f,l),Mt=new g_(b,nt,Ht),H=new A_(B,oe,Ht,kt),St=new k0(B,zt,oe),Jt=new $0(B,zt,oe),oe.programs=It.programs,b.capabilities=Ht,b.extensions=zt,b.properties=Ut,b.renderLists=bt,b.shadowMap=Mt,b.state=kt,b.info=oe}gt();let tt=new Jl(b,B);this.xr=tt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let R=zt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=zt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(R){R!==void 0&&(G=R,this.setSize(N,V,!1))},this.getSize=function(R){return R.set(N,V)},this.setSize=function(R,W,j=!0){if(tt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=R,V=W,e.width=Math.floor(R*G),e.height=Math.floor(W*G),j===!0&&(e.style.width=R+"px",e.style.height=W+"px"),this.setViewport(0,0,R,W)},this.getDrawingBufferSize=function(R){return R.set(N*G,V*G).floor()},this.setDrawingBufferSize=function(R,W,j){N=R,V=W,G=j,e.width=Math.floor(R*j),e.height=Math.floor(W*j),this.setViewport(0,0,R,W)},this.getCurrentViewport=function(R){return R.copy(E)},this.getViewport=function(R){return R.copy(ot)},this.setViewport=function(R,W,j,J){R.isVector4?ot.set(R.x,R.y,R.z,R.w):ot.set(R,W,j,J),kt.viewport(E.copy(ot).multiplyScalar(G).round())},this.getScissor=function(R){return R.copy(pt)},this.setScissor=function(R,W,j,J){R.isVector4?pt.set(R.x,R.y,R.z,R.w):pt.set(R,W,j,J),kt.scissor(P.copy(pt).multiplyScalar(G).round())},this.getScissorTest=function(){return Lt},this.setScissorTest=function(R){kt.setScissorTest(Lt=R)},this.setOpaqueSort=function(R){et=R},this.setTransparentSort=function(R){K=R},this.getClearColor=function(R){return R.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor.apply(Ft,arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha.apply(Ft,arguments)},this.clear=function(R=!0,W=!0,j=!0){let J=0;if(R){let $=!1;if(_!==null){let ht=_.texture.format;$=ht===Rc||ht===Ac||ht===Tc}if($){let ht=_.texture.type,yt=ht===Vn||ht===ki||ht===er||ht===Es||ht===Ec||ht===wc,wt=Ft.getClearColor(),Tt=Ft.getClearAlpha(),Gt=wt.r,qt=wt.g,At=wt.b;yt?(v[0]=Gt,v[1]=qt,v[2]=At,v[3]=Tt,B.clearBufferuiv(B.COLOR,0,v)):(w[0]=Gt,w[1]=qt,w[2]=At,w[3]=Tt,B.clearBufferiv(B.COLOR,0,w))}else J|=B.COLOR_BUFFER_BIT}W&&(J|=B.DEPTH_BUFFER_BIT),j&&(J|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),bt.dispose(),Qt.dispose(),Ut.dispose(),A.dispose(),Y.dispose(),nt.dispose(),fe.dispose(),H.dispose(),It.dispose(),tt.dispose(),tt.removeEventListener("sessionstart",Oc),tt.removeEventListener("sessionend",Fc),vi.stop()};function rt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let R=oe.autoReset,W=Mt.enabled,j=Mt.autoUpdate,J=Mt.needsUpdate,$=Mt.type;gt(),oe.autoReset=R,Mt.enabled=W,Mt.autoUpdate=j,Mt.needsUpdate=J,Mt.type=$}function _t(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Xt(R){let W=R.target;W.removeEventListener("dispose",Xt),Me(W)}function Me(R){Ie(R),Ut.remove(R)}function Ie(R){let W=Ut.get(R).programs;W!==void 0&&(W.forEach(function(j){It.releaseProgram(j)}),R.isShaderMaterial&&It.releaseShaderCache(R))}this.renderBufferDirect=function(R,W,j,J,$,ht){W===null&&(W=mt);let yt=$.isMesh&&$.matrixWorld.determinant()<0,wt=Dd(R,W,j,J,$);kt.setMaterial(J,yt);let Tt=j.index,Gt=1;if(J.wireframe===!0){if(Tt=at.getWireframeAttribute(j),Tt===void 0)return;Gt=2}let qt=j.drawRange,At=j.attributes.position,ne=qt.start*Gt,pe=(qt.start+qt.count)*Gt;ht!==null&&(ne=Math.max(ne,ht.start*Gt),pe=Math.min(pe,(ht.start+ht.count)*Gt)),Tt!==null?(ne=Math.max(ne,0),pe=Math.min(pe,Tt.count)):At!=null&&(ne=Math.max(ne,0),pe=Math.min(pe,At.count));let me=pe-ne;if(me<0||me===1/0)return;fe.setup($,J,wt,j,Tt);let He,ie=St;if(Tt!==null&&(He=st.get(Tt),ie=Jt,ie.setIndex(He)),$.isMesh)J.wireframe===!0?(kt.setLineWidth(J.wireframeLinewidth*Bt()),ie.setMode(B.LINES)):ie.setMode(B.TRIANGLES);else if($.isLine){let Dt=J.linewidth;Dt===void 0&&(Dt=1),kt.setLineWidth(Dt*Bt()),$.isLineSegments?ie.setMode(B.LINES):$.isLineLoop?ie.setMode(B.LINE_LOOP):ie.setMode(B.LINE_STRIP)}else $.isPoints?ie.setMode(B.POINTS):$.isSprite&&ie.setMode(B.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)ie.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(zt.get("WEBGL_multi_draw"))ie.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Dt=$._multiDrawStarts,Pn=$._multiDrawCounts,se=$._multiDrawCount,hn=Tt?st.get(Tt).bytesPerElement:1,Vi=Ut.get(J).currentProgram.getUniforms();for(let qe=0;qe<se;qe++)Vi.setValue(B,"_gl_DrawID",qe),ie.render(Dt[qe]/hn,Pn[qe])}else if($.isInstancedMesh)ie.renderInstances(ne,me,$.count);else if(j.isInstancedBufferGeometry){let Dt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Pn=Math.min(j.instanceCount,Dt);ie.renderInstances(ne,me,Pn)}else ie.render(ne,me)};function re(R,W,j){R.transparent===!0&&R.side===We&&R.forceSinglePass===!1?(R.side=$e,R.needsUpdate=!0,pr(R,W,j),R.side=ui,R.needsUpdate=!0,pr(R,W,j),R.side=We):pr(R,W,j)}this.compile=function(R,W,j=null){j===null&&(j=R),m=Qt.get(j),m.init(W),T.push(m),j.traverseVisible(function($){$.isLight&&$.layers.test(W.layers)&&(m.pushLight($),$.castShadow&&m.pushShadow($))}),R!==j&&R.traverseVisible(function($){$.isLight&&$.layers.test(W.layers)&&(m.pushLight($),$.castShadow&&m.pushShadow($))}),m.setupLights();let J=new Set;return R.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let ht=$.material;if(ht)if(Array.isArray(ht))for(let yt=0;yt<ht.length;yt++){let wt=ht[yt];re(wt,j,$),J.add(wt)}else re(ht,j,$),J.add(ht)}),T.pop(),m=null,J},this.compileAsync=function(R,W,j=null){let J=this.compile(R,W,j);return new Promise($=>{function ht(){if(J.forEach(function(yt){Ut.get(yt).currentProgram.isReady()&&J.delete(yt)}),J.size===0){$(R);return}setTimeout(ht,10)}zt.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let cn=null;function Cn(R){cn&&cn(R)}function Oc(){vi.stop()}function Fc(){vi.start()}let vi=new md;vi.setAnimationLoop(Cn),typeof self<"u"&&vi.setContext(self),this.setAnimationLoop=function(R){cn=R,tt.setAnimationLoop(R),R===null?vi.stop():vi.start()},tt.addEventListener("sessionstart",Oc),tt.addEventListener("sessionend",Fc),this.render=function(R,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(W),W=tt.getCamera()),R.isScene===!0&&R.onBeforeRender(b,R,W,_),m=Qt.get(R,T.length),m.init(W),T.push(m),X.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),Q.setFromProjectionMatrix(X),z=this.localClippingEnabled,D=lt.init(this.clippingPlanes,z),y=bt.get(R,S.length),y.init(),S.push(y),tt.enabled===!0&&tt.isPresenting===!0){let ht=b.xr.getDepthSensingMesh();ht!==null&&Wa(ht,W,-1/0,b.sortObjects)}Wa(R,W,0,b.sortObjects),y.finish(),b.sortObjects===!0&&y.sort(et,K),ct=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,ct&&Ft.addToRenderList(y,R),this.info.render.frame++,D===!0&&lt.beginShadows();let j=m.state.shadowsArray;Mt.render(j,R,W),D===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=y.opaque,$=y.transmissive;if(m.setupLights(),W.isArrayCamera){let ht=W.cameras;if($.length>0)for(let yt=0,wt=ht.length;yt<wt;yt++){let Tt=ht[yt];zc(J,$,R,Tt)}ct&&Ft.render(R);for(let yt=0,wt=ht.length;yt<wt;yt++){let Tt=ht[yt];Bc(y,R,Tt,Tt.viewport)}}else $.length>0&&zc(J,$,R,W),ct&&Ft.render(R),Bc(y,R,W);_!==null&&(I.updateMultisampleRenderTarget(_),I.updateRenderTargetMipmap(_)),R.isScene===!0&&R.onAfterRender(b,R,W),fe.resetDefaultState(),p=-1,g=null,T.pop(),T.length>0?(m=T[T.length-1],D===!0&&lt.setGlobalState(b.clippingPlanes,m.state.camera)):m=null,S.pop(),S.length>0?y=S[S.length-1]:y=null};function Wa(R,W,j,J){if(R.visible===!1)return;if(R.layers.test(W.layers)){if(R.isGroup)j=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(W);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Q.intersectsSprite(R)){J&&it.setFromMatrixPosition(R.matrixWorld).applyMatrix4(X);let yt=nt.update(R),wt=R.material;wt.visible&&y.push(R,yt,wt,j,it.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Q.intersectsObject(R))){let yt=nt.update(R),wt=R.material;if(J&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),it.copy(R.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),it.copy(yt.boundingSphere.center)),it.applyMatrix4(R.matrixWorld).applyMatrix4(X)),Array.isArray(wt)){let Tt=yt.groups;for(let Gt=0,qt=Tt.length;Gt<qt;Gt++){let At=Tt[Gt],ne=wt[At.materialIndex];ne&&ne.visible&&y.push(R,yt,ne,j,it.z,At)}}else wt.visible&&y.push(R,yt,wt,j,it.z,null)}}let ht=R.children;for(let yt=0,wt=ht.length;yt<wt;yt++)Wa(ht[yt],W,j,J)}function Bc(R,W,j,J){let $=R.opaque,ht=R.transmissive,yt=R.transparent;m.setupLightsView(j),D===!0&&lt.setGlobalState(b.clippingPlanes,j),J&&kt.viewport(E.copy(J)),$.length>0&&fr($,W,j),ht.length>0&&fr(ht,W,j),yt.length>0&&fr(yt,W,j),kt.buffers.depth.setTest(!0),kt.buffers.depth.setMask(!0),kt.buffers.color.setMask(!0),kt.setPolygonOffset(!1)}function zc(R,W,j,J){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[J.id]===void 0&&(m.state.transmissionRenderTarget[J.id]=new Wn(1,1,{generateMipmaps:!0,type:zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float")?ur:Vn,minFilter:Ni,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));let ht=m.state.transmissionRenderTarget[J.id],yt=J.viewport||E;ht.setSize(yt.z,yt.w);let wt=b.getRenderTarget();b.setRenderTarget(ht),b.getClearColor(F),q=b.getClearAlpha(),q<1&&b.setClearColor(16777215,.5),b.clear(),ct&&Ft.render(j);let Tt=b.toneMapping;b.toneMapping=hi;let Gt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),m.setupLightsView(J),D===!0&&lt.setGlobalState(b.clippingPlanes,J),fr(R,j,J),I.updateMultisampleRenderTarget(ht),I.updateRenderTargetMipmap(ht),zt.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let At=0,ne=W.length;At<ne;At++){let pe=W[At],me=pe.object,He=pe.geometry,ie=pe.material,Dt=pe.group;if(ie.side===We&&me.layers.test(J.layers)){let Pn=ie.side;ie.side=$e,ie.needsUpdate=!0,Hc(me,j,J,He,ie,Dt),ie.side=Pn,ie.needsUpdate=!0,qt=!0}}qt===!0&&(I.updateMultisampleRenderTarget(ht),I.updateRenderTargetMipmap(ht))}b.setRenderTarget(wt),b.setClearColor(F,q),Gt!==void 0&&(J.viewport=Gt),b.toneMapping=Tt}function fr(R,W,j){let J=W.isScene===!0?W.overrideMaterial:null;for(let $=0,ht=R.length;$<ht;$++){let yt=R[$],wt=yt.object,Tt=yt.geometry,Gt=J===null?yt.material:J,qt=yt.group;wt.layers.test(j.layers)&&Hc(wt,W,j,Tt,Gt,qt)}}function Hc(R,W,j,J,$,ht){R.onBeforeRender(b,W,j,J,$,ht),R.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),$.onBeforeRender(b,W,j,J,R,ht),$.transparent===!0&&$.side===We&&$.forceSinglePass===!1?($.side=$e,$.needsUpdate=!0,b.renderBufferDirect(j,W,J,$,R,ht),$.side=ui,$.needsUpdate=!0,b.renderBufferDirect(j,W,J,$,R,ht),$.side=We):b.renderBufferDirect(j,W,J,$,R,ht),R.onAfterRender(b,W,j,J,$,ht)}function pr(R,W,j){W.isScene!==!0&&(W=mt);let J=Ut.get(R),$=m.state.lights,ht=m.state.shadowsArray,yt=$.state.version,wt=It.getParameters(R,$.state,ht,W,j),Tt=It.getProgramCacheKey(wt),Gt=J.programs;J.environment=R.isMeshStandardMaterial?W.environment:null,J.fog=W.fog,J.envMap=(R.isMeshStandardMaterial?Y:A).get(R.envMap||J.environment),J.envMapRotation=J.environment!==null&&R.envMap===null?W.environmentRotation:R.envMapRotation,Gt===void 0&&(R.addEventListener("dispose",Xt),Gt=new Map,J.programs=Gt);let qt=Gt.get(Tt);if(qt!==void 0){if(J.currentProgram===qt&&J.lightsStateVersion===yt)return Gc(R,wt),qt}else wt.uniforms=It.getUniforms(R),R.onBeforeCompile(wt,b),qt=It.acquireProgram(wt,Tt),Gt.set(Tt,qt),J.uniforms=wt.uniforms;let At=J.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(At.clippingPlanes=lt.uniform),Gc(R,wt),J.needsLights=Ud(R),J.lightsStateVersion=yt,J.needsLights&&(At.ambientLightColor.value=$.state.ambient,At.lightProbe.value=$.state.probe,At.directionalLights.value=$.state.directional,At.directionalLightShadows.value=$.state.directionalShadow,At.spotLights.value=$.state.spot,At.spotLightShadows.value=$.state.spotShadow,At.rectAreaLights.value=$.state.rectArea,At.ltc_1.value=$.state.rectAreaLTC1,At.ltc_2.value=$.state.rectAreaLTC2,At.pointLights.value=$.state.point,At.pointLightShadows.value=$.state.pointShadow,At.hemisphereLights.value=$.state.hemi,At.directionalShadowMap.value=$.state.directionalShadowMap,At.directionalShadowMatrix.value=$.state.directionalShadowMatrix,At.spotShadowMap.value=$.state.spotShadowMap,At.spotLightMatrix.value=$.state.spotLightMatrix,At.spotLightMap.value=$.state.spotLightMap,At.pointShadowMap.value=$.state.pointShadowMap,At.pointShadowMatrix.value=$.state.pointShadowMatrix),J.currentProgram=qt,J.uniformsList=null,qt}function Vc(R){if(R.uniformsList===null){let W=R.currentProgram.getUniforms();R.uniformsList=ys.seqWithValue(W.seq,R.uniforms)}return R.uniformsList}function Gc(R,W){let j=Ut.get(R);j.outputColorSpace=W.outputColorSpace,j.batching=W.batching,j.batchingColor=W.batchingColor,j.instancing=W.instancing,j.instancingColor=W.instancingColor,j.instancingMorph=W.instancingMorph,j.skinning=W.skinning,j.morphTargets=W.morphTargets,j.morphNormals=W.morphNormals,j.morphColors=W.morphColors,j.morphTargetsCount=W.morphTargetsCount,j.numClippingPlanes=W.numClippingPlanes,j.numIntersection=W.numClipIntersection,j.vertexAlphas=W.vertexAlphas,j.vertexTangents=W.vertexTangents,j.toneMapping=W.toneMapping}function Dd(R,W,j,J,$){W.isScene!==!0&&(W=mt),I.resetTextureUnits();let ht=W.fog,yt=J.isMeshStandardMaterial?W.environment:null,wt=_===null?b.outputColorSpace:_.isXRRenderTarget===!0?_.texture.colorSpace:Ps,Tt=(J.isMeshStandardMaterial?Y:A).get(J.envMap||yt),Gt=J.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,qt=!!j.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),At=!!j.morphAttributes.position,ne=!!j.morphAttributes.normal,pe=!!j.morphAttributes.color,me=hi;J.toneMapped&&(_===null||_.isXRRenderTarget===!0)&&(me=b.toneMapping);let He=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ie=He!==void 0?He.length:0,Dt=Ut.get(J),Pn=m.state.lights;if(D===!0&&(z===!0||R!==g)){let en=R===g&&J.id===p;lt.setState(J,R,en)}let se=!1;J.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==Pn.state.version||Dt.outputColorSpace!==wt||$.isBatchedMesh&&Dt.batching===!1||!$.isBatchedMesh&&Dt.batching===!0||$.isBatchedMesh&&Dt.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Dt.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Dt.instancing===!1||!$.isInstancedMesh&&Dt.instancing===!0||$.isSkinnedMesh&&Dt.skinning===!1||!$.isSkinnedMesh&&Dt.skinning===!0||$.isInstancedMesh&&Dt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Dt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Dt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Dt.instancingMorph===!1&&$.morphTexture!==null||Dt.envMap!==Tt||J.fog===!0&&Dt.fog!==ht||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==lt.numPlanes||Dt.numIntersection!==lt.numIntersection)||Dt.vertexAlphas!==Gt||Dt.vertexTangents!==qt||Dt.morphTargets!==At||Dt.morphNormals!==ne||Dt.morphColors!==pe||Dt.toneMapping!==me||Dt.morphTargetsCount!==ie)&&(se=!0):(se=!0,Dt.__version=J.version);let hn=Dt.currentProgram;se===!0&&(hn=pr(J,W,$));let Vi=!1,qe=!1,Ds=!1,ge=hn.getUniforms(),Mn=Dt.uniforms;if(kt.useProgram(hn.program)&&(Vi=!0,qe=!0,Ds=!0),J.id!==p&&(p=J.id,qe=!0),Vi||g!==R){kt.buffers.depth.getReversed()?(O.copy(R.projectionMatrix),Lp(O),Up(O),ge.setValue(B,"projectionMatrix",O)):ge.setValue(B,"projectionMatrix",R.projectionMatrix),ge.setValue(B,"viewMatrix",R.matrixWorldInverse);let $n=ge.map.cameraPosition;$n!==void 0&&$n.setValue(B,Z.setFromMatrixPosition(R.matrixWorld)),Ht.logarithmicDepthBuffer&&ge.setValue(B,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&ge.setValue(B,"isOrthographic",R.isOrthographicCamera===!0),g!==R&&(g=R,qe=!0,Ds=!0)}if($.isSkinnedMesh){ge.setOptional(B,$,"bindMatrix"),ge.setOptional(B,$,"bindMatrixInverse");let en=$.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),ge.setValue(B,"boneTexture",en.boneTexture,I))}$.isBatchedMesh&&(ge.setOptional(B,$,"batchingTexture"),ge.setValue(B,"batchingTexture",$._matricesTexture,I),ge.setOptional(B,$,"batchingIdTexture"),ge.setValue(B,"batchingIdTexture",$._indirectTexture,I),ge.setOptional(B,$,"batchingColorTexture"),$._colorsTexture!==null&&ge.setValue(B,"batchingColorTexture",$._colorsTexture,I));let Ls=j.morphAttributes;if((Ls.position!==void 0||Ls.normal!==void 0||Ls.color!==void 0)&&Vt.update($,j,hn),(qe||Dt.receiveShadow!==$.receiveShadow)&&(Dt.receiveShadow=$.receiveShadow,ge.setValue(B,"receiveShadow",$.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Mn.envMap.value=Tt,Mn.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&W.environment!==null&&(Mn.envMapIntensity.value=W.environmentIntensity),qe&&(ge.setValue(B,"toneMappingExposure",b.toneMappingExposure),Dt.needsLights&&Ld(Mn,Ds),ht&&J.fog===!0&&vt.refreshFogUniforms(Mn,ht),vt.refreshMaterialUniforms(Mn,J,G,V,m.state.transmissionRenderTarget[R.id]),ys.upload(B,Vc(Dt),Mn,I)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(ys.upload(B,Vc(Dt),Mn,I),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&ge.setValue(B,"center",$.center),ge.setValue(B,"modelViewMatrix",$.modelViewMatrix),ge.setValue(B,"normalMatrix",$.normalMatrix),ge.setValue(B,"modelMatrix",$.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let en=J.uniformsGroups;for(let $n=0,Xn=en.length;$n<Xn;$n++){let Wc=en[$n];H.update(Wc,hn),H.bind(Wc,hn)}}return hn}function Ld(R,W){R.ambientLightColor.needsUpdate=W,R.lightProbe.needsUpdate=W,R.directionalLights.needsUpdate=W,R.directionalLightShadows.needsUpdate=W,R.pointLights.needsUpdate=W,R.pointLightShadows.needsUpdate=W,R.spotLights.needsUpdate=W,R.spotLightShadows.needsUpdate=W,R.rectAreaLights.needsUpdate=W,R.hemisphereLights.needsUpdate=W}function Ud(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return x},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return _},this.setRenderTargetTextures=function(R,W,j){Ut.get(R.texture).__webglTexture=W,Ut.get(R.depthTexture).__webglTexture=j;let J=Ut.get(R);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=j===void 0,J.__autoAllocateDepthBuffer||zt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,W){let j=Ut.get(R);j.__webglFramebuffer=W,j.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(R,W=0,j=0){_=R,x=W,M=j;let J=!0,$=null,ht=!1,yt=!1;if(R){let Tt=Ut.get(R);if(Tt.__useDefaultFramebuffer!==void 0)kt.bindFramebuffer(B.FRAMEBUFFER,null),J=!1;else if(Tt.__webglFramebuffer===void 0)I.setupRenderTarget(R);else if(Tt.__hasExternalTextures)I.rebindTextures(R,Ut.get(R.texture).__webglTexture,Ut.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let At=R.depthTexture;if(Tt.__boundDepthTexture!==At){if(At!==null&&Ut.has(At)&&(R.width!==At.image.width||R.height!==At.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(R)}}let Gt=R.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(yt=!0);let qt=Ut.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(qt[W])?$=qt[W][j]:$=qt[W],ht=!0):R.samples>0&&I.useMultisampledRTT(R)===!1?$=Ut.get(R).__webglMultisampledFramebuffer:Array.isArray(qt)?$=qt[j]:$=qt,E.copy(R.viewport),P.copy(R.scissor),L=R.scissorTest}else E.copy(ot).multiplyScalar(G).floor(),P.copy(pt).multiplyScalar(G).floor(),L=Lt;if(kt.bindFramebuffer(B.FRAMEBUFFER,$)&&J&&kt.drawBuffers(R,$),kt.viewport(E),kt.scissor(P),kt.setScissorTest(L),ht){let Tt=Ut.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+W,Tt.__webglTexture,j)}else if(yt){let Tt=Ut.get(R.texture),Gt=W||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Tt.__webglTexture,j||0,Gt)}p=-1},this.readRenderTargetPixels=function(R,W,j,J,$,ht,yt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Ut.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&yt!==void 0&&(wt=wt[yt]),wt){kt.bindFramebuffer(B.FRAMEBUFFER,wt);try{let Tt=R.texture,Gt=Tt.format,qt=Tt.type;if(!Ht.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ht.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=R.width-J&&j>=0&&j<=R.height-$&&B.readPixels(W,j,J,$,Zt.convert(Gt),Zt.convert(qt),ht)}finally{let Tt=_!==null?Ut.get(_).__webglFramebuffer:null;kt.bindFramebuffer(B.FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(R,W,j,J,$,ht,yt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Ut.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&yt!==void 0&&(wt=wt[yt]),wt){let Tt=R.texture,Gt=Tt.format,qt=Tt.type;if(!Ht.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ht.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=R.width-J&&j>=0&&j<=R.height-$){kt.bindFramebuffer(B.FRAMEBUFFER,wt);let At=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,At),B.bufferData(B.PIXEL_PACK_BUFFER,ht.byteLength,B.STREAM_READ),B.readPixels(W,j,J,$,Zt.convert(Gt),Zt.convert(qt),0);let ne=_!==null?Ut.get(_).__webglFramebuffer:null;kt.bindFramebuffer(B.FRAMEBUFFER,ne);let pe=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Dp(B,pe,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,At),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ht),B.deleteBuffer(At),B.deleteSync(pe),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,W=null,j=0){R.isTexture!==!0&&(Ys("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,R=arguments[1]);let J=Math.pow(2,-j),$=Math.floor(R.image.width*J),ht=Math.floor(R.image.height*J),yt=W!==null?W.x:0,wt=W!==null?W.y:0;I.setTexture2D(R,0),B.copyTexSubImage2D(B.TEXTURE_2D,j,0,0,yt,wt,$,ht),kt.unbindTexture()},this.copyTextureToTexture=function(R,W,j=null,J=null,$=0){R.isTexture!==!0&&(Ys("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,R=arguments[1],W=arguments[2],$=arguments[3]||0,j=null);let ht,yt,wt,Tt,Gt,qt,At,ne,pe,me=R.isCompressedTexture?R.mipmaps[$]:R.image;j!==null?(ht=j.max.x-j.min.x,yt=j.max.y-j.min.y,wt=j.isBox3?j.max.z-j.min.z:1,Tt=j.min.x,Gt=j.min.y,qt=j.isBox3?j.min.z:0):(ht=me.width,yt=me.height,wt=me.depth||1,Tt=0,Gt=0,qt=0),J!==null?(At=J.x,ne=J.y,pe=J.z):(At=0,ne=0,pe=0);let He=Zt.convert(W.format),ie=Zt.convert(W.type),Dt;W.isData3DTexture?(I.setTexture3D(W,0),Dt=B.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(I.setTexture2DArray(W,0),Dt=B.TEXTURE_2D_ARRAY):(I.setTexture2D(W,0),Dt=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,W.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,W.unpackAlignment);let Pn=B.getParameter(B.UNPACK_ROW_LENGTH),se=B.getParameter(B.UNPACK_IMAGE_HEIGHT),hn=B.getParameter(B.UNPACK_SKIP_PIXELS),Vi=B.getParameter(B.UNPACK_SKIP_ROWS),qe=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,me.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,me.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Tt),B.pixelStorei(B.UNPACK_SKIP_ROWS,Gt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,qt);let Ds=R.isDataArrayTexture||R.isData3DTexture,ge=W.isDataArrayTexture||W.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){let Mn=Ut.get(R),Ls=Ut.get(W),en=Ut.get(Mn.__renderTarget),$n=Ut.get(Ls.__renderTarget);kt.bindFramebuffer(B.READ_FRAMEBUFFER,en.__webglFramebuffer),kt.bindFramebuffer(B.DRAW_FRAMEBUFFER,$n.__webglFramebuffer);for(let Xn=0;Xn<wt;Xn++)Ds&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ut.get(R).__webglTexture,$,qt+Xn),R.isDepthTexture?(ge&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ut.get(W).__webglTexture,$,pe+Xn),B.blitFramebuffer(Tt,Gt,ht,yt,At,ne,ht,yt,B.DEPTH_BUFFER_BIT,B.NEAREST)):ge?B.copyTexSubImage3D(Dt,$,At,ne,pe+Xn,Tt,Gt,ht,yt):B.copyTexSubImage2D(Dt,$,At,ne,pe+Xn,Tt,Gt,ht,yt);kt.bindFramebuffer(B.READ_FRAMEBUFFER,null),kt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else ge?R.isDataTexture||R.isData3DTexture?B.texSubImage3D(Dt,$,At,ne,pe,ht,yt,wt,He,ie,me.data):W.isCompressedArrayTexture?B.compressedTexSubImage3D(Dt,$,At,ne,pe,ht,yt,wt,He,me.data):B.texSubImage3D(Dt,$,At,ne,pe,ht,yt,wt,He,ie,me):R.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,$,At,ne,ht,yt,He,ie,me.data):R.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,$,At,ne,me.width,me.height,He,me.data):B.texSubImage2D(B.TEXTURE_2D,$,At,ne,ht,yt,He,ie,me);B.pixelStorei(B.UNPACK_ROW_LENGTH,Pn),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,se),B.pixelStorei(B.UNPACK_SKIP_PIXELS,hn),B.pixelStorei(B.UNPACK_SKIP_ROWS,Vi),B.pixelStorei(B.UNPACK_SKIP_IMAGES,qe),$===0&&W.generateMipmaps&&B.generateMipmap(Dt),kt.unbindTexture()},this.copyTextureToTexture3D=function(R,W,j=null,J=null,$=0){return R.isTexture!==!0&&(Ys("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,J=arguments[1]||null,R=arguments[2],W=arguments[3],$=arguments[4]||0),Ys('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,W,j,J,$)},this.initRenderTarget=function(R){Ut.get(R).__webglFramebuffer===void 0&&I.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?I.setTextureCube(R,0):R.isData3DTexture?I.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?I.setTexture2DArray(R,0):I.setTexture2D(R,0),kt.unbindTexture()},this.resetState=function(){x=0,M=0,_=null,kt.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};var _a=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new $t(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ya=class extends Fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ql=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=kl,this.updateRanges=[],this.version=0,this.uuid=zn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Be=new k,xa=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=gn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ae(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=gn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=gn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=gn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=gn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),s=ae(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),s=ae(s,this.array),r=ae(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Je(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Rs=class extends di{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},us,Ws=new k,ds=new k,fs=new k,ps=new ut,$s=new ut,xd=new ve,Zr=new k,Xs=new k,jr=new k,zu=new ut,$o=new ut,Hu=new ut,ar=class extends Fe{constructor(t=new Rs){if(super(),this.isSprite=!0,this.type="Sprite",us===void 0){us=new tn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ql(e,5);us.setIndex([0,1,2,0,2,3]),us.setAttribute("position",new xa(n,3,0,!1)),us.setAttribute("uv",new xa(n,2,3,!1))}this.geometry=us,this.material=t,this.center=new ut(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ds.setFromMatrixScale(this.matrixWorld),xd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),fs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ds.multiplyScalar(-fs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Kr(Zr.set(-.5,-.5,0),fs,a,ds,s,r),Kr(Xs.set(.5,-.5,0),fs,a,ds,s,r),Kr(jr.set(.5,.5,0),fs,a,ds,s,r),zu.set(0,0),$o.set(1,0),Hu.set(1,1);let o=t.ray.intersectTriangle(Zr,Xs,jr,!1,Ws);if(o===null&&(Kr(Xs.set(-.5,.5,0),fs,a,ds,s,r),$o.set(0,1),o=t.ray.intersectTriangle(Zr,jr,Xs,!1,Ws),o===null))return;let l=t.ray.origin.distanceTo(Ws);l<t.near||l>t.far||e.push({distance:l,point:Ws.clone(),uv:li.getInterpolation(Ws,Zr,Xs,jr,zu,$o,Hu,new ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Kr(i,t,e,n,s,r){ps.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?($s.x=r*ps.x-s*ps.y,$s.y=s*ps.x+r*ps.y):$s.copy(ps),i.copy(t),i.x+=$s.x,i.y+=$s.y,i.applyMatrix4(xd)}var ba=class extends Qe{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},on=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ut:new k);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new k,s=[],r=[],a=[],o=new k,l=new ve;for(let f=0;f<=t;f++){let v=f/t;s[f]=this.getTangentAt(v,new k)}r[0]=new k,a[0]=new k;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(Ee(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,v))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ee(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let v=1;v<=t;v++)r[v].applyMatrix4(l.makeRotationAxis(s[v],f*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},or=class extends on{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ut){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},tc=class extends or{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ic(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Jr=new k,Xo=new Ic,qo=new Ic,Yo=new Ic,ec=class extends on{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new k){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Jr.subVectors(s[0],s[1]).add(s[0]),c=Jr);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Jr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Jr),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,v=Math.pow(c.distanceToSquared(u),f),w=Math.pow(u.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(h),f);w<1e-4&&(w=1),v<1e-4&&(v=w),y<1e-4&&(y=w),Xo.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,v,w,y),qo.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,v,w,y),Yo.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,v,w,y)}else this.curveType==="catmullrom"&&(Xo.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),qo.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Yo.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Xo.calc(l),qo.calc(l),Yo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Vu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function R_(i,t){let e=1-i;return e*e*t}function C_(i,t){return 2*(1-i)*i*t}function P_(i,t){return i*i*t}function Qs(i,t,e,n){return R_(i,t)+C_(i,e)+P_(i,n)}function I_(i,t){let e=1-i;return e*e*e*t}function D_(i,t){let e=1-i;return 3*e*e*i*t}function L_(i,t){return 3*(1-i)*i*i*t}function U_(i,t){return i*i*i*t}function tr(i,t,e,n,s){return I_(i,t)+D_(i,e)+L_(i,n)+U_(i,s)}var Ma=class extends on{constructor(t=new ut,e=new ut,n=new ut,s=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ut){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(tr(t,s.x,r.x,a.x,o.x),tr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},nc=class extends on{constructor(t=new k,e=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(tr(t,s.x,r.x,a.x,o.x),tr(t,s.y,r.y,a.y,o.y),tr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Sa=class extends on{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ic=class extends on{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ea=class extends on{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Qs(t,s.x,r.x,a.x),Qs(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sc=class extends on{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Qs(t,s.x,r.x,a.x),Qs(t,s.y,r.y,a.y),Qs(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wa=class extends on{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Vu(o,l.x,c.x,h.x,u.x),Vu(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ut().fromArray(s))}return this}},Gu=Object.freeze({__proto__:null,ArcCurve:tc,CatmullRomCurve3:ec,CubicBezierCurve:Ma,CubicBezierCurve3:nc,EllipseCurve:or,LineCurve:Sa,LineCurve3:ic,QuadraticBezierCurve:Ea,QuadraticBezierCurve3:sc,SplineCurve:wa}),rc=class extends on{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Gu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Gu[s.type]().fromJSON(s))}return this}},ac=class extends rc{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Sa(this.currentPoint.clone(),new ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ea(this.currentPoint.clone(),new ut(t,e),new ut(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Ma(this.currentPoint.clone(),new ut(t,e),new ut(n,s),new ut(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new wa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new or(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},oc=class i extends tn{constructor(t=[new ut(0,-.5),new ut(.5,0),new ut(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ee(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new k,d=new ut,f=new k,v=new k,w=new k,y=0,m=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:y=t[S+1].x-t[S].x,m=t[S+1].y-t[S].y,f.x=m*1,f.y=-y,f.z=m*0,w.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(w.x,w.y,w.z);break;default:y=t[S+1].x-t[S].x,m=t[S+1].y-t[S].y,f.x=m*1,f.y=-y,f.z=m*0,v.copy(f),f.x+=w.x,f.y+=w.y,f.z+=w.z,f.normalize(),l.push(f.x,f.y,f.z),w.copy(v)}for(let S=0;S<=e;S++){let T=n+S*h*s,b=Math.sin(T),C=Math.cos(T);for(let x=0;x<=t.length-1;x++){u.x=t[x].x*b,u.y=t[x].y,u.z=t[x].x*C,a.push(u.x,u.y,u.z),d.x=S/e,d.y=x/(t.length-1),o.push(d.x,d.y);let M=l[3*x+0]*b,_=l[3*x+1],p=l[3*x+0]*C;c.push(M,_,p)}}for(let S=0;S<e;S++)for(let T=0;T<t.length-1;T++){let b=T+S*t.length,C=b,x=b+t.length,M=b+t.length+1,_=b+1;r.push(C,x,_),r.push(M,_,x)}this.setIndex(r),this.setAttribute("position",new ye(a,3)),this.setAttribute("uv",new ye(o,2)),this.setAttribute("normal",new ye(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Ta=class i extends oc{constructor(t=1,e=1,n=4,s=8){let r=new ac;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}},Aa=class i extends tn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new k,h=new ut;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ye(a,3)),this.setAttribute("normal",new ye(o,3)),this.setAttribute("uv",new ye(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ln=class i extends tn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],v=0,w=[],y=n/2,m=0;S(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new ye(u,3)),this.setAttribute("normal",new ye(d,3)),this.setAttribute("uv",new ye(f,2));function S(){let b=new k,C=new k,x=0,M=(e-t)/n;for(let _=0;_<=r;_++){let p=[],g=_/r,E=g*(e-t)+t;for(let P=0;P<=s;P++){let L=P/s,F=L*l+o,q=Math.sin(F),N=Math.cos(F);C.x=E*q,C.y=-g*n+y,C.z=E*N,u.push(C.x,C.y,C.z),b.set(q,M,N).normalize(),d.push(b.x,b.y,b.z),f.push(L,1-g),p.push(v++)}w.push(p)}for(let _=0;_<s;_++)for(let p=0;p<r;p++){let g=w[p][_],E=w[p+1][_],P=w[p+1][_+1],L=w[p][_+1];(t>0||p!==0)&&(h.push(g,E,L),x+=3),(e>0||p!==r-1)&&(h.push(E,P,L),x+=3)}c.addGroup(m,x,0),m+=x}function T(b){let C=v,x=new ut,M=new k,_=0,p=b===!0?t:e,g=b===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,y*g,0),d.push(0,g,0),f.push(.5,.5),v++;let E=v;for(let P=0;P<=s;P++){let F=P/s*l+o,q=Math.cos(F),N=Math.sin(F);M.x=p*N,M.y=y*g,M.z=p*q,u.push(M.x,M.y,M.z),d.push(0,g,0),x.x=q*.5+.5,x.y=N*.5*g+.5,f.push(x.x,x.y),v++}for(let P=0;P<s;P++){let L=C+P,F=E+P;b===!0?h.push(F,F+1,L):h.push(F+1,F,L),_+=3}c.addGroup(m,_,b===!0?1:2),m+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var lr=class i extends tn{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new k,v=new ut;for(let w=0;w<=s;w++){for(let y=0;y<=n;y++){let m=r+y/n*a;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),v.x=(f.x/e+1)/2,v.y=(f.y/e+1)/2,h.push(v.x,v.y)}u+=d}for(let w=0;w<s;w++){let y=w*(n+1);for(let m=0;m<n;m++){let S=m+y,T=S,b=S+n+1,C=S+n+2,x=S+1;o.push(T,b,x),o.push(b,C,x)}}this.setIndex(o),this.setAttribute("position",new ye(l,3)),this.setAttribute("normal",new ye(c,3)),this.setAttribute("uv",new ye(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var pi=class i extends tn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new k,d=new k,f=[],v=[],w=[],y=[];for(let m=0;m<=n;m++){let S=[],T=m/n,b=0;m===0&&a===0?b=.5/e:m===n&&l===Math.PI&&(b=-.5/e);for(let C=0;C<=e;C++){let x=C/e;u.x=-t*Math.cos(s+x*r)*Math.sin(a+T*o),u.y=t*Math.cos(a+T*o),u.z=t*Math.sin(s+x*r)*Math.sin(a+T*o),v.push(u.x,u.y,u.z),d.copy(u).normalize(),w.push(d.x,d.y,d.z),y.push(x+b,1-T),S.push(c++)}h.push(S)}for(let m=0;m<n;m++)for(let S=0;S<e;S++){let T=h[m][S+1],b=h[m][S],C=h[m+1][S],x=h[m+1][S+1];(m!==0||a>0)&&f.push(T,b,x),(m!==n-1||l<Math.PI)&&f.push(b,C,x)}this.setIndex(f),this.setAttribute("position",new ye(v,3)),this.setAttribute("normal",new ye(w,3)),this.setAttribute("uv",new ye(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var mi=class extends di{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cd,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ra=class extends mi{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ut(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ee(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new $t(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new $t(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new $t(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Qr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function N_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Cs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},lc=class extends Cs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wh,endingEnd:Wh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case $h:r=t,o=2*e-n;break;case Xh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case $h:a=t,l=2*n-e;break;case Xh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,v=(n-e)/(s-e),w=v*v,y=w*v,m=-d*y+2*d*w-d*v,S=(1+d)*y+(-1.5-2*d)*w+(-.5+d)*v+1,T=(-1-f)*y+(1.5+f)*w+.5*v,b=f*y-f*w;for(let C=0;C!==o;++C)r[C]=m*a[h+C]+S*a[c+C]+T*a[l+C]+b*a[u+C];return r}},cc=class extends Cs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},hc=class extends Cs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},bn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Qr(e,this.TimeBufferType),this.values=Qr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Qr(t.times,Array),values:Qr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new hc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new cc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new lc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ra:e=this.InterpolantFactoryMethodDiscrete;break;case Nl:e=this.InterpolantFactoryMethodLinear;break;case _o:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ra;case this.InterpolantFactoryMethodLinear:return Nl;case this.InterpolantFactoryMethodSmooth:return _o}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&N_(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===_o,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let v=0;v!==n;++v){let w=e[u+v];if(w!==e[d+v]||w!==e[f+v]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=Nl;var Fi=class extends bn{constructor(t,e,n){super(t,e,n)}};Fi.prototype.ValueTypeName="bool";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=ra;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var uc=class extends bn{};uc.prototype.ValueTypeName="color";var dc=class extends bn{};dc.prototype.ValueTypeName="number";var fc=class extends Cs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)yn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ca=class extends bn{InterpolantFactoryMethodLinear(t){return new fc(this.times,this.values,this.getValueSize(),t)}};Ca.prototype.ValueTypeName="quaternion";Ca.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends bn{constructor(t,e,n){super(t,e,n)}};Bi.prototype.ValueTypeName="string";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=ra;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var pc=class extends bn{};pc.prototype.ValueTypeName="vector";var mc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],v=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return v}return null}}},k_=new mc,gc=class{constructor(t){this.manager=t!==void 0?t:k_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};gc.DEFAULT_MATERIAL_NAME="__DEFAULT";var cr=class extends Fe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Pa=class extends cr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Zo=new ve,Wu=new k,$u=new k,Ia=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rr,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Wu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wu),$u.setFromMatrixPosition(t.target.matrixWorld),e.lookAt($u),e.updateMatrixWorld(),Zo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Zo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Xu=new ve,qs=new k,jo=new k,vc=class extends Ia{constructor(){super(new ke(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ut(4,2),this._viewportCount=6,this._viewports=[new ce(2,1,1,1),new ce(0,1,1,1),new ce(3,1,1,1),new ce(1,1,1,1),new ce(3,0,1,1),new ce(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),qs.setFromMatrixPosition(t.matrixWorld),n.position.copy(qs),jo.copy(n.position),jo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(jo),n.updateMatrixWorld(),s.makeTranslation(-qs.x,-qs.y,-qs.z),Xu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xu)}},Da=class extends cr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new vc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},_c=class extends Ia{constructor(){super(new pa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},La=class extends cr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.target=new Fe,this.shadow=new _c}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ua=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=qu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=qu();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function qu(){return performance.now()}var Dc="\\[\\]\\.:\\/",O_=new RegExp("["+Dc+"]","g"),Lc="[^"+Dc+"]",F_="[^"+Dc.replace("\\.","")+"]",B_=/((?:WC+[\/:])*)/.source.replace("WC",Lc),z_=/(WCOD+)?/.source.replace("WCOD",F_),H_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lc),V_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lc),G_=new RegExp("^"+B_+z_+H_+V_+"$"),W_=["material","materials","bones","map"],yc=class{constructor(t,e,n){let s=n||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},_e=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(O_,"")}static parseTrackName(t){let e=G_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);W_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=yc;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hx=new Float32Array(1);var Yu=new ve,Na=class{constructor(t,e,n=0,s=1/0){this.ray=new Ts(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new sr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Yu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yu),this}intersectObject(t,e=!0,n=[]){return xc(t,this,n,e),n.sort(Zu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)xc(t[s],this,n,e);return n.sort(Zu),n}};function Zu(i,t){return i.distance-t.distance}function xc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)xc(r[a],t,e,!0)}}var hr=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ee(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var ka=class extends Gn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var bd={type:"change"},Nc={type:"start"},Sd={type:"end"},za=new Ts,Md=new mn,X_=Math.cos(70*ud.DEG2RAD),Re=new k,Xe=2*Math.PI,he={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Uc=1e-6,Ha=class extends ka{constructor(t,e=null){super(t,e),this.state=he.NONE,this.enabled=!0,this.target=new k,this.cursor=new k,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:zi.ROTATE,MIDDLE:zi.DOLLY,RIGHT:zi.PAN},this.touches={ONE:Hi.ROTATE,TWO:Hi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new k,this._lastQuaternion=new yn,this._lastTargetPosition=new k,this._quat=new yn().setFromUnitVectors(t.up,new k(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new hr,this._sphericalDelta=new hr,this._scale=1,this._panOffset=new k,this._rotateStart=new ut,this._rotateEnd=new ut,this._rotateDelta=new ut,this._panStart=new ut,this._panEnd=new ut,this._panDelta=new ut,this._dollyStart=new ut,this._dollyEnd=new ut,this._dollyDelta=new ut,this._dollyDirection=new k,this._mouse=new ut,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Y_.bind(this),this._onPointerDown=q_.bind(this),this._onPointerUp=Z_.bind(this),this._onContextMenu=ny.bind(this),this._onMouseWheel=J_.bind(this),this._onKeyDown=Q_.bind(this),this._onTouchStart=ty.bind(this),this._onTouchMove=ey.bind(this),this._onMouseDown=j_.bind(this),this._onMouseMove=K_.bind(this),this._interceptControlDown=iy.bind(this),this._interceptControlUp=sy.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(bd),this.update(),this.state=he.NONE}update(t=null){let e=this.object.position;Re.copy(e).sub(this.target),Re.applyQuaternion(this._quat),this._spherical.setFromVector3(Re),this.autoRotate&&this.state===he.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Xe:n>Math.PI&&(n-=Xe),s<-Math.PI?s+=Xe:s>Math.PI&&(s-=Xe),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Re.setFromSpherical(this._spherical),Re.applyQuaternion(this._quatInverse),e.copy(this.target).add(Re),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Re.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new k(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new k(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Re.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(za.origin.copy(this.object.position),za.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(za.direction))<X_?this.object.lookAt(this.target):(Md.setFromNormalAndCoplanarPoint(this.object.up,this.target),za.intersectPlane(Md,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Uc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Uc||this._lastTargetPosition.distanceToSquared(this.target)>Uc?(this.dispatchEvent(bd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Xe/60*this.autoRotateSpeed*t:Xe/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Re.setFromMatrixColumn(e,0),Re.multiplyScalar(-t),this._panOffset.add(Re)}_panUp(t,e){this.screenSpacePanning===!0?Re.setFromMatrixColumn(e,1):(Re.setFromMatrixColumn(e,0),Re.crossVectors(this.object.up,Re)),Re.multiplyScalar(t),this._panOffset.add(Re)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Re.copy(s).sub(this.target);let r=Re.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Xe*this._rotateDelta.x/e.clientHeight),this._rotateUp(Xe*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(Xe*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-Xe*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(Xe*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-Xe*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Xe*this._rotateDelta.x/e.clientHeight),this._rotateUp(Xe*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ut,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function q_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Y_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Z_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Sd),this.state=he.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function j_(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case zi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=he.DOLLY;break;case zi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=he.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=he.ROTATE}break;case zi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=he.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=he.PAN}break;default:this.state=he.NONE}this.state!==he.NONE&&this.dispatchEvent(Nc)}function K_(i){switch(this.state){case he.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case he.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case he.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function J_(i){this.enabled===!1||this.enableZoom===!1||this.state!==he.NONE||(i.preventDefault(),this.dispatchEvent(Nc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Sd))}function Q_(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function ty(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Hi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=he.TOUCH_ROTATE;break;case Hi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=he.TOUCH_PAN;break;default:this.state=he.NONE}break;case 2:switch(this.touches.TWO){case Hi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=he.TOUCH_DOLLY_PAN;break;case Hi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=he.TOUCH_DOLLY_ROTATE;break;default:this.state=he.NONE}break;default:this.state=he.NONE}this.state!==he.NONE&&this.dispatchEvent(Nc)}function ey(i){switch(this._trackPointer(i),this.state){case he.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case he.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case he.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case he.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=he.NONE}}function ny(i){this.enabled!==!1&&i.preventDefault()}function iy(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function sy(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var ry={iso:{pos:[11,17,18],target:[0,0,0]},top:{pos:[0,31,.01],target:[0,0,0]},front:{pos:[0,7.5,23],target:[0,.5,0]}},Ed=[15680580,3900150,1096065,16096779,9133302,15485081,1357990,16347926],ay=i=>{let t=0;for(let e=0;e<i.length;e++)t=t*31+i.charCodeAt(e)|0;return Math.abs(t)};function dr(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new ba(n);return s.colorSpace=Ge,s.anisotropy=4,s}function Va(i,t,e,n,s,r){i.beginPath(),i.moveTo(t+r,e),i.arcTo(t+n,e,t+n,e+s,r),i.arcTo(t+n,e+s,t,e+s,r),i.arcTo(t,e+s,t,e,r),i.arcTo(t,e,t+n,e,r),i.closePath()}var Ga=class{constructor(t,{onPick:e,onHover:n}={}){this.host=t,this.onPick=e,this.onHover=n,this.tables=new Map,this.filter=null,this.selected=null,this.hoverId=null,this.state=null,this.disposed=!1,this.tween=null,this.renderer=new va({antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=bc,this.renderer.toneMapping=Mc,this.renderer.toneMappingExposure=1.05,t.appendChild(this.renderer.domElement),this.renderer.domElement.className="mon-canvas",this.scene=new ya,this.scene.background=new $t(660016),this.scene.fog=new _a(660016,40,90),this.camera=new ke(42,1,.1,200),this.controls=new Ha(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.08,this.controls.maxPolarAngle=Math.PI/2.05,this.controls.minDistance=6,this.controls.maxDistance=44,this.controls.autoRotateSpeed=.7,this.setView("iso",!1),this.matCache=new Map,this.geo={chairSeat:new xe(.55,.08,.55),chairBack:new xe(.55,.55,.07),chairLeg:new ln(.05,.05,.42,8),body:new Ta(.19,.42,4,10),head:new pi(.15,14,12),plate:new ln(.24,.2,.035,18),food:new pi(.13,12,8),glass:new ln(.06,.05,.16,10),steam:new pi(.06,8,6),coin:new ln(.1,.1,.03,14)},this.buildLights(),this.buildRoom(),this.clock=new Ua,this.ray=new Na,this.ptr=new ut,this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(t),this.resize(),this.bindPointer(),this.renderer.setAnimationLoop(()=>this.frame())}mat(t,e={}){let n=t+JSON.stringify(e);return this.matCache.has(n)||this.matCache.set(n,new mi({color:t,roughness:.7,metalness:.05,...e})),this.matCache.get(n)}buildLights(){this.scene.add(new Pa(13622527,2367290,1.25));let t=new La(16773597,2.4);t.position.set(9,18,9),t.castShadow=!0,t.shadow.mapSize.set(2048,2048);let e=t.shadow.camera;e.left=-15,e.right=15,e.top=11,e.bottom=-11,e.near=1,e.far=50,t.shadow.bias=-4e-4,t.shadow.normalBias=.03,this.scene.add(t);let n=new Da(16758896,18,22,1.6);n.position.set(-4,4,1),this.scene.add(n)}buildRoom(){let t=(u,{cast:d=!0,receive:f=!0}={})=>(u.castShadow=d,u.receiveShadow=f,this.scene.add(u),u);t(new Ot(new xe(25,.6,17),this.mat(1779028,{roughness:.9})),{cast:!1}).position.set(0,-.32,0);let e=dr(512,512,(u,d,f)=>{u.fillStyle="#b98a5b",u.fillRect(0,0,d,f);for(let v=0;v<f;v+=64){u.fillStyle=`hsl(${28+v/64%3*3},42%,${46+v/64%2*4}%)`,u.fillRect(0,v,d,62),u.strokeStyle="rgba(60,35,15,.35)",u.lineWidth=2,u.beginPath(),u.moveTo(0,v+63),u.lineTo(d,v+63),u.stroke();for(let w=0;w<4;w++)u.fillStyle="rgba(60,35,15,.10)",u.fillRect(Math.random()*d,v+8+Math.random()*40,60+Math.random()*120,2)}});e.wrapS=e.wrapT=Ss,e.repeat.set(4,3);let n=dr(256,256,(u,d,f)=>{u.fillStyle="#8d97a3",u.fillRect(0,0,d,f),u.strokeStyle="rgba(40,50,60,.45)",u.lineWidth=3;for(let v=0;v<=d;v+=128)u.beginPath(),u.moveTo(v,0),u.lineTo(v,f),u.stroke(),u.beginPath(),u.moveTo(0,v),u.lineTo(d,v),u.stroke()});n.wrapS=n.wrapT=Ss,n.repeat.set(3,4);let s=t(new Ot(new fi(17.2,16),new mi({map:e,roughness:.75})),{cast:!1});s.rotation.x=-Math.PI/2,s.position.set(-3.4,0,0);let r=t(new Ot(new fi(6.8,16),new mi({map:n,roughness:.9})),{cast:!1});r.rotation.x=-Math.PI/2,r.position.set(8.6,0,0);let a=this.mat(15260870,{roughness:.9});t(new Ot(new xe(17.4,2.8,.3),a)).position.set(-3.3,1.4,-8.1),t(new Ot(new xe(.3,2.8,16.4),a)).position.set(-12.1,1.4,0),t(new Ot(new xe(6.8,.9,.2),this.mat(13357788))).position.set(8.6,.45,-8.05);let o=new Ra({color:11195647,transparent:!0,opacity:.18,roughness:.05,side:We});t(new Ot(new xe(.06,1.7,14),o),{cast:!1}).position.set(5.2,.85,-.6);for(let u of[-7.6,-4,-.6,2.8,6.2])t(new Ot(new xe(.14,1.8,.14),this.mat(3359061,{metalness:.6}))).position.set(5.2,.9,u);t(new Ot(new xe(8.6,1,1.1),this.mat(11450564,{metalness:.5,roughness:.35}))).position.set(-7.4,.5,-7.2),t(new Ot(new xe(8.6,.06,1.2),this.mat(4674921,{metalness:.6,roughness:.3}))).position.set(-7.4,1.02,-7.2);for(let u=0;u<4;u++)t(new Ot(new xe(1.4,.5,.9),this.mat(6583435,{metalness:.7,roughness:.3}))).position.set(-10.2+u*2.2,2.2,-7.5);this.addSign("DAPUR",-7.4,2.9,-7.9,16486972,2.6),t(new Ot(new xe(3.2,1,1.1),this.mat(8145450))).position.set(2.6,.5,6.9),t(new Ot(new xe(.5,.35,.4),this.mat(1976635))).position.set(3.3,1.2,6.9),this.addSign("KASIR",2.6,2,6.9,3003583,1.8),t(new Ot(new xe(2.6,.04,1.2),this.mat(8330525)),{cast:!1}).position.set(-3.8,.03,7.4),this.addSign("PINTU MASUK",-3.8,.9,8,9684477,2.4);let h=(u,d,f=1)=>{t(new Ot(new ln(.35*f,.28*f,.5*f,12),this.mat(11817737))).position.set(u,.25*f,d);for(let v=0;v<3;v++)t(new Ot(new pi((.45-v*.08)*f,12,10),this.mat(3114330,{roughness:.9}))).position.set(u+(v-1)*.12,(.85+v*.28)*f,d)};h(-11.3,-7.2),h(-11.3,7.2),h(11.3,-7.2,1.2),h(11.3,7.2,1.2),h(5.2,7.3,.9),this.addFloorLabel("INDOOR",-9.5,7.3),this.addFloorLabel("TERAS",10.4,-7.3)}addSign(t,e,n,s,r,a){let o=dr(512,128,(c,h,u)=>{c.fillStyle="rgba(10,18,48,.85)",Va(c,4,4,h-8,u-8,24),c.fill(),c.strokeStyle="#"+r.toString(16).padStart(6,"0"),c.lineWidth=6,Va(c,4,4,h-8,u-8,24),c.stroke(),c.fillStyle="#fff",c.font="700 64px system-ui, sans-serif",c.textAlign="center",c.textBaseline="middle",c.fillText(t,h/2,u/2+4)}),l=new ar(new Rs({map:o,depthWrite:!1}));l.scale.set(a,a/4,1),l.position.set(e,n,s),this.scene.add(l)}addFloorLabel(t,e,n){let s=dr(256,64,(a,o,l)=>{a.fillStyle="rgba(255,255,255,.55)",a.font="800 44px system-ui, sans-serif",a.textAlign="center",a.textBaseline="middle",a.fillText(t.split("").join(" "),o/2,l/2)}),r=new Ot(new fi(4,1),new xn({map:s,transparent:!0,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.position.set(e,.02,n),this.scene.add(r)}chairSlots(t){let e=t.seats,n=[];if(t.shape==="round")for(let s=0;s<e;s++){let r=s/e*Math.PI*2+Math.PI/2;n.push([Math.cos(r)*1.3,Math.sin(r)*1.3])}else if(t.shape==="square"){let s=[[0,1.3],[0,-1.3],[-1.3,0],[1.3,0]];for(let r=0;r<Math.min(e,4);r++)n.push(s[r]);for(let r=4;r<e;r++)n.push([r%2?.6:-.6,r%4<2?1.3:-1.3])}else{let s=Math.ceil(e/2),r=e-s,a=(o,l)=>{for(let c=0;c<o;c++)n.push([o===1?0:-1.25+2.5*c/(o-1),l])};a(s,1.05),a(r,-1.05)}return n}makeTable(t){let e=new Oe;e.userData.tableId=t.id;let n=this.mat(9067061,{roughness:.55}),s;t.shape==="round"?s=new Ot(new ln(.95,.95,.08,36),n):t.shape==="square"?s=new Ot(new xe(1.8,.08,1.8),n):s=new Ot(new xe(3.4,.08,1.4),n),s.position.y=.8,s.castShadow=s.receiveShadow=!0,e.add(s);let r=this.mat(2830138,{metalness:.4});if(t.shape==="long")for(let F of[-1.3,1.3]){let q=new Ot(new xe(.12,.78,1),r);q.position.set(F,.39,0),q.castShadow=!0,e.add(q)}else{let F=new Ot(new ln(.1,.18,.78,12),r);F.position.y=.39,F.castShadow=!0,e.add(F)}let a=this.mat(3883602,{roughness:.6}),o=this.chairSlots(t),l=[];o.forEach(([F,q])=>{let N=new Oe,V=new Ot(this.geo.chairSeat,a);V.position.y=.48,N.add(V);let G=new Ot(this.geo.chairBack,a);G.position.set(0,.78,-.24),N.add(G);let et=new Ot(this.geo.chairLeg,r);et.position.y=.24,N.add(et),N.children.forEach(K=>{K.castShadow=!0,K.receiveShadow=!0}),N.position.set(F,0,q),N.rotation.y=Math.atan2(-F,-q),e.add(N),l.push({x:F,z:q,ry:N.rotation.y})});let c=new Oe;e.add(c);let h=ay(t.id);l.forEach((F,q)=>{let N=new Oe,V=new Ot(this.geo.body,this.mat(Ed[(h+q*3)%Ed.length],{roughness:.8}));V.position.y=.95,V.castShadow=!0,N.add(V);let G=new Ot(this.geo.head,this.mat(14724228+(h+q)%3*657925,{roughness:.9}));G.position.y=1.5,G.castShadow=!0,N.add(G),N.position.set(F.x*.88,0,F.z*.88),N.visible=!1,c.add(N)});let u=new Oe;u.position.y=.85,e.add(u);let d=[14251782,9584654,14427686,6660877];l.forEach((F,q)=>{let N=new Oe,V=new Ot(this.geo.plate,this.mat(16317180,{roughness:.3}));N.add(V);let G=new Ot(this.geo.food,this.mat(d[(h+q)%4]));G.scale.y=.6,G.position.y=.06,N.add(G);let et=new Ot(this.geo.glass,new mi({color:10146047,transparent:!0,opacity:.55,roughness:.1}));et.position.set(.25,.09,-.12),N.add(et),N.position.set(F.x*.42,0,F.z*.42),N.children.forEach(K=>{K.castShadow=!0}),N.visible=!1,u.add(N)});let f=new Oe;f.position.set(0,.88,0);for(let F=0;F<4;F++){let q=new Ot(this.geo.coin,this.mat(16436245,{metalness:.8,roughness:.25}));q.position.y=F*.032,f.add(q)}f.visible=!1,e.add(f);let v=new Oe,w=new Ot(new pi(.28,18,12,0,Math.PI*2,0,Math.PI/2),this.mat(16436245,{metalness:.9,roughness:.2,emissive:8018432,emissiveIntensity:.6})),y=new Ot(new ln(.34,.34,.05,18),this.mat(16436245,{metalness:.9,roughness:.2}));y.position.y=-.02,v.add(w,y),v.visible=!1,e.add(v);let m=new Oe;m.position.set(0,1,0);let S=new xn({color:16769218,transparent:!0,opacity:.5,depthWrite:!1});for(let F=0;F<5;F++){let q=new Ot(this.geo.steam,S);q.userData.phase=F/5,m.add(q)}m.visible=!1,e.add(m);let T=t.shape==="long"?2.3:t.shape==="square"?2.05:1.95,b=new xn({color:9741240,transparent:!0,opacity:.9,side:We,depthWrite:!1}),C=new Ot(new lr(T-.14,T,56),b);C.rotation.x=-Math.PI/2,C.position.y=.035;let x=new xn({color:9741240,transparent:!0,opacity:.16,side:We,depthWrite:!1}),M=new Ot(new Aa(T-.14,56),x);M.rotation.x=-Math.PI/2,M.position.y=.03,t.shape==="long"&&(C.scale.x=1.45,M.scale.x=1.45),e.add(C,M);let _=new xn({color:16777215,transparent:!0,opacity:.95,side:We,depthWrite:!1}),p=new Ot(new lr(T+.12,T+.3,56,1,0,Math.PI*1.5),_);p.rotation.x=-Math.PI/2,p.position.y=.045,p.visible=!1,t.shape==="long"&&(p.scale.x=1.45),e.add(p);let g=new Rs({transparent:!0,depthWrite:!1,depthTest:!1}),E=new ar(g);E.scale.set(1.9,.95,1),E.position.y=2.45,E.renderOrder=10,e.add(E);let P=t.shape==="long"?new xe(4.4,2.2,2.8):new ln(1.8,1.8,2.2,14),L=new Ot(P,new xn({transparent:!0,opacity:0,depthWrite:!1}));return L.position.y=1.1,L.userData.hit=!0,e.add(L),e.position.set(t.x,0,t.z),e.rotation.y=-t.rot*Math.PI/180,this.scene.add(e),{g:e,t,guests:c,dishes:u,coins:f,bell:v,steam:m,ring:C,glow:M,sel:p,label:E,hb:L,key:"",n:o.length}}labelTexture(t,e,n){let s=e.since?Math.floor((Date.now()-e.since)/6e4):null;return dr(320,160,(r,a,o)=>{r.fillStyle="rgba(8,14,40,.92)",Va(r,6,6,a-12,o-12,28),r.fill(),r.fillStyle=n.color,Va(r,6,6,a-12,34,28),r.fill(),r.fillRect(6,24,a-12,16),r.fillStyle="#0b1230",r.font="800 24px system-ui, sans-serif",r.textAlign="center",r.textBaseline="middle",r.fillText(n.label.toUpperCase(),a/2,24),r.fillStyle="#fff",r.font="800 54px system-ui, sans-serif",r.fillText("Meja "+t.no,a/2,86),r.fillStyle="#c7d2fe",r.font="600 26px system-ui, sans-serif";let l=[];s!=null&&l.push("\u23F1 "+s+" mnt"),e.unpaid.length?l.push("belum bayar"):e.orders.length&&l.push("lunas"),r.fillText(l.join(" \xB7 ")||t.seats+" kursi",a/2,132)})}setState(t){this.state=t;let e=new Set(t.tables.map(n=>n.id));for(let[n,s]of this.tables)e.has(n)||(this.scene.remove(s.g),this.tables.delete(n));for(let n of t.tables){let s=this.tables.get(n.id),r=[n.shape,n.seats,n.x,n.z,n.rot].join();s&&s.sig!==r&&(this.scene.remove(s.g),this.tables.delete(n.id),s=null),s||(s=this.makeTable(n),s.sig=r,this.tables.set(n.id,s)),s.t=n}this.refresh()}refresh(){if(this.state)for(let t of this.tables.values()){let e=nn(this.state,t.t),n=un[e.status];t.status=e.status,t.info=e;let s=new $t(n.color);t.ring.material.color.copy(s),t.glow.material.color.copy(s);let a=["seated","ordered","paid","cooking","ready","served"].includes(e.status)?Math.max(1,Math.min(t.n,e.pax||Math.ceil(t.t.seats*.6))):0;t.guests.children.forEach((h,u)=>{h.visible=u<a});let o=e.status==="served"||e.status==="dirty";t.dishes.children.forEach((h,u)=>{h.visible=o&&u<Math.max(1,a||Math.ceil(t.t.seats*.6));let d=h.children[0],f=h.children[1];f.visible=e.status==="served",d.material=e.status==="dirty"?this.mat(13358561,{roughness:.5}):this.mat(16317180,{roughness:.3})}),t.coins.visible=e.status==="paid",t.bell.visible=e.hasReady,t.steam.visible=e.status==="cooking";let l=e.since?Math.floor((Date.now()-e.since)/6e4):-1,c=[t.t.no,e.status,l,e.unpaid.length,e.orders.length].join("|");if(c!==t.key){t.key=c;let h=t.label.material.map;t.label.material.map=this.labelTexture(t.t,e,n),t.label.material.needsUpdate=!0,h&&h.dispose()}}}setFilter(t){this.filter=t}setZone(t){this.zone=t||null}setSelected(t){this.selected=t}setAutoRotate(t){this.controls.autoRotate=t}setView(t,e=!0){let n=ry[t];if(n){if(!e){this.camera.position.set(...n.pos),this.controls.target.set(...n.target),this.controls.update();return}this.tween={t0:performance.now(),dur:700,fromP:this.camera.position.clone(),fromT:this.controls.target.clone(),toP:new k(...n.pos),toT:new k(...n.target)}}}focusTable(t){let e=this.tables.get(t);if(!e)return;let n=e.t;this.tween={t0:performance.now(),dur:650,fromP:this.camera.position.clone(),fromT:this.controls.target.clone(),toP:new k(n.x+4.5,8.5,n.z+8),toT:new k(n.x,.6,n.z)}}bindPointer(){let t=this.renderer.domElement,e=null;this.onDown=n=>{e={x:n.clientX,y:n.clientY,t:performance.now()}},this.onUp=n=>{if(!e)return;let s=Math.hypot(n.clientX-e.x,n.clientY-e.y),r=performance.now()-e.t;if(e=null,s<6&&r<600){let a=this.pick(n);this.onPick&&this.onPick(a)}},this.onMove=n=>{if(n.buttons)return;let s=this.pick(n);s!==this.hoverId&&(this.hoverId=s,t.style.cursor=s?"pointer":"grab",this.onHover&&this.onHover(s))},t.addEventListener("pointerdown",this.onDown),t.addEventListener("pointerup",this.onUp),t.addEventListener("pointermove",this.onMove)}pick(t){let e=this.renderer.domElement.getBoundingClientRect();this.ptr.set((t.clientX-e.left)/e.width*2-1,-((t.clientY-e.top)/e.height)*2+1),this.ray.setFromCamera(this.ptr,this.camera);let n=this.ray.intersectObjects([...this.tables.values()].map(s=>s.hb),!1);return n.length?n[0].object.parent.userData.tableId:null}resize(){let t=this.host.clientWidth||800,e=this.host.clientHeight||500;this.renderer.setSize(t,e,!1),this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",this.camera.aspect=t/e,this.camera.fov=t/e<1?62:42,this.camera.updateProjectionMatrix()}frame(){if(this.disposed)return;let t=this.clock.getElapsedTime();if(this.tween){let e=Math.min(1,(performance.now()-this.tween.t0)/this.tween.dur),n=e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2;this.camera.position.lerpVectors(this.tween.fromP,this.tween.toP,n),this.controls.target.lerpVectors(this.tween.fromT,this.tween.toT,n),e>=1&&(this.tween=null)}for(let e of this.tables.values()){let n=this.filter&&this.filter!==e.status||this.zone&&e.t.zone!==this.zone,s=this.hoverId===e.t.id,r=1,a=.9;e.status==="cooking"?r=1+.05*Math.sin(t*5):e.status==="ready"?r=1+.08*Math.sin(t*7):e.status==="dirty"&&(r=1+.03*Math.sin(t*2.5));let o=e.t.shape==="long"?1.45:1;e.ring.scale.set(r*o*(s?1.04:1),r*(s?1.04:1),1),e.ring.material.opacity=n?.15:s?1:a,e.glow.material.opacity=n?.04:s?.3:e.status==="free"?.07:.17,e.label.material.opacity=n?.3:1,e.label.position.y=2.45+(s?.12:0),e.bell.visible&&(e.bell.position.set(0,1.55+Math.abs(Math.sin(t*4))*.28,0),e.bell.rotation.z=Math.sin(t*16)*.12),e.steam.visible&&e.steam.children.forEach(l=>{let c=(t*.45+l.userData.phase)%1;l.position.set(Math.sin(c*9+l.userData.phase*6)*.18,c*1.1,Math.cos(c*7+l.userData.phase*4)*.18),l.scale.setScalar(.7+c*1.4)}),e.coins.visible&&(e.coins.rotation.y=t*1.4),e.sel.visible=this.selected===e.t.id,e.sel.visible&&(e.sel.rotation.z=t*1.2)}this.controls.update(),this.renderer.render(this.scene,this.camera)}dispose(){this.disposed=!0,this.renderer.setAnimationLoop(null),this.ro.disconnect();let t=this.renderer.domElement;t.removeEventListener("pointerdown",this.onDown),t.removeEventListener("pointerup",this.onUp),t.removeEventListener("pointermove",this.onMove),this.controls.dispose(),this.scene.traverse(e=>{e.geometry&&e.geometry.dispose(),(e.material?Array.isArray(e.material)?e.material:[e.material]:[]).forEach(s=>{s.map&&s.map.dispose(),s.dispose()})}),this.renderer.dispose(),t.remove()}};var wd={title:"Monitor Meja",theme:"dark",layout:"shell",staff:!0,mount(i){let t=()=>Nt.state,e=null,n="auto",s=null,r=null,a=null,o=!1;Rt(i,U`<div class="mon">
      <div class="mon-stage" id="stage"></div>
      <div class="mon-top"><div id="legend" class="legend"></div>
        <div class="mon-tools"><div class="seg" id="seg-mode"><button data-a="mode" data-v="3d">3D</button><button data-a="mode" data-v="2d">2D</button></div>
          <div class="seg" id="seg-view"><button data-a="view" data-v="iso">Miring</button><button data-a="view" data-v="top">Atas</button><button data-a="view" data-v="front">Depan</button></div>
          <button class="seg-b" id="rot" data-a="rot" title="Putar otomatis">⟳</button></div></div>
      <div class="mon-hint" id="hint"></div>
      <aside id="panel" class="mon-panel" hidden></aside></div>`);function l(S){n=S,e&&(e.dispose(),e=null);let T=dt("#stage");T.innerHTML="";let b=S!=="2d";if(b)try{let C=document.createElement("canvas");if(!(C.getContext("webgl2")||C.getContext("webgl")))throw new Error("no webgl");e=new Ga(T,{onPick:u,onHover:x=>{let M=dt("#hint");M&&(M.textContent=x?"Meja "+te(t(),x).no+" \u2014 klik untuk detail":c)}}),e.setState(t()),e.setFilter(s),e.setZone(r),e.setSelected(a),e.setAutoRotate(o)}catch(C){console.warn("3D tidak tersedia:",C),b=!1,S==="3d"&&Et("WebGL tidak tersedia di perangkat ini \u2014 memakai denah 2D","err")}i.querySelectorAll("#seg-mode button").forEach(C=>C.classList.toggle("on",C.dataset.v===(b?"3d":"2d"))),dt("#seg-view").hidden=!b,dt("#rot").hidden=!b,b||h()}let c="Klik meja untuk detail \xB7 seret untuk memutar \xB7 gulir untuk zoom";function h(){e||Rt(dt("#stage"),U`<div class="denah-wrap">${Ar(t(),{selected:a,filter:s,zone:r})}</div>`)}function u(S){a=S,e&&(e.setSelected(S),S&&e.focusTable(S)),w(),h()}function d(){let S=t(),T=_h(S),b=S.tables.length-T.free;Rt(dt("#legend"),[...Kc.map(C=>U`<button class="lg ${s===C?"on":""} ${s&&s!==C?"dim":""}" data-a="filter" data-v="${C}" style="--c:${un[C].color}"><i></i>${un[C].label}<b>${T[C]}</b></button>`),U`<span class="lg occ">Terisi <b>${b}/${S.tables.length}</b></span>`,...qn(S).filter(C=>S.tables.some(x=>x.zone===C.name)).map(C=>U`<button class="lg zone-f ${r===C.name?"on":""}" data-a="zone" data-v="${C.name}" title="Sorot zona ${C.name}">${C.icon} ${C.name}<b>${S.tables.filter(x=>x.zone===C.name).length}</b></button>`)])}let f=S=>{let T=[["Order",S.ts.created],["Bayar",S.ts.paid],["Masak",S.ts.cooking],["Siap",S.ts.ready],["Tersaji",S.ts.served]].filter(b=>b[1]);return U`<div class="mp-tl">${T.map(([b,C])=>U`<span><em>${b}</em>${sn(C)}</span>`)}</div>`};function v(S,T){let b=mr(S,T.settings);return S.status==="ordered"?U`${b?U`<button class="btn warn sm" data-a="cook" data-id="${S.id}">🔥 Mulai Masak</button>`:""}${S.paid?"":U`<a class="btn primary sm" href="#/kasir?pay=${S.id}">💳 Ke Kasir</a>`}`:S.status==="cooking"?U`<button class="btn ok sm" data-a="ready" data-id="${S.id}">✓ Siap Saji</button>`:S.status==="ready"?U`<button class="btn ok sm" data-a="serve" data-id="${S.id}">🍽️ Sudah Disajikan</button>`:S.status==="served"?S.paid?U`<button class="btn primary sm" data-a="done" data-id="${S.id}">Tamu Selesai</button>`:U`<a class="btn primary sm" href="#/kasir?pay=${S.id}">💳 Ke Kasir</a>`:""}function w(){let S=dt("#panel"),T=t(),b=a&&te(T,a);if(!b){S.hidden=!0;return}S.hidden=!1;let C=nn(T,b),x=un[C.status];Rt(S,U`<div class="mp-h"><div><h2>Meja ${b.no}</h2><small>${b.zone} · ${b.seats} kursi${C.pax?" \xB7 "+C.pax+" tamu":""}</small></div><button class="x" data-a="close" aria-label="Tutup">✕</button></div>
        <div class="mp-s">${mh(x)}${C.since?U`<span class="hint">sejak ${Ve(C.since)}</span>`:""}</div>
        ${b.hold?U`<p class="msg">🙋 ${b.hold.name} (${b.hold.pax} orang) sudah duduk — menunggu memesan.</p>`:""}
        ${C.orders.map(M=>{let _=De([M],null,T.settings.rounding),p=un[Xa(M)];return U`<div class="mp-o"><div class="mp-oh"><b>${M.no}</b><span class="badge sm" style="--c:${p.color}"><i></i>${p.label}</span><span class="paid ${M.paid?"y":"n"}">${M.paid?"\u2713 Lunas":"Belum bayar"}</span></div>
            ${oo(M)}<ul class="mp-items">${M.items.map(g=>U`<li><span>${g.qty}× ${g.name}${g.note?U` <em>(${g.note})</em>`:""}</span></li>`)}</ul>
            ${f(M)}<div class="mp-ot"><span>Total</span><b>${Kt(_.total)}</b></div><div class="mp-btns">${v(M,T)}</div></div>`})}
        <div class="mp-btns main">${b.dirty?U`<button class="btn rose" data-a="clean" data-id="${b.id}">🧹 Sudah Bersih</button>`:""}
          ${b.hold&&!C.orders.length?U`<button class="btn ghost" data-a="release" data-id="${b.id}">Lepas meja</button>`:""}
          ${b.dirty?"":U`<a class="btn ghost" href="#/order?staff=1&meja=${b.id}">＋ Pesanan baru</a>`}</div>`)}let y=[be(i,"click","[data-a]",async(S,T)=>{let b=T.dataset.a,C=T.dataset.id;if(b==="mode")return l(T.dataset.v);if(b==="view"){e&&e.setView(T.dataset.v),i.querySelectorAll("#seg-view button").forEach(M=>M.classList.toggle("on",M===T)),o=!1,e&&e.setAutoRotate(!1),dt("#rot").classList.remove("on");return}if(b==="rot"){o=!o,e&&e.setAutoRotate(o),T.classList.toggle("on",o);return}if(b==="zone"){r=r===T.dataset.v?null:T.dataset.v,e&&e.setZone(r),d(),h();return}if(b==="filter"){s=s===T.dataset.v?null:T.dataset.v,e&&e.setFilter(s),d(),h();return}if(b==="close"){u(null);return}let x;b==="cook"?x=await Wt({type:"ORDER_STATUS",id:C,to:"cooking"}):b==="ready"?x=await Wt({type:"ORDER_STATUS",id:C,to:"ready"}):b==="serve"?x=await Wt({type:"ORDER_STATUS",id:C,to:"served"}):b==="done"?x=await Wt({type:"ORDER_STATUS",id:C,to:"done"}):b==="clean"?x=await Wt({type:"TABLE_CLEAN",tableId:C}):b==="release"&&(x=await Wt({type:"TABLE_RELEASE",tableId:C})),x&&!x.ok&&Et(x.error,"err")}),be(i,"click","[data-tid]",(S,T)=>u(T.dataset.tid))];l("auto"),d(),dt("#hint").textContent=c;let m=setInterval(()=>{e&&e.refresh()},15e3);return{update(S){e?e.setState(S):h(),d(),a&&(te(S,a)||(a=null,e&&e.setSelected(null)),w())},destroy(){clearInterval(m),y.forEach(S=>S()),e&&e.dispose()}}}};var Td=[["laporan","\u{1F4CA} Laporan"],["menu","\u{1F35C} Menu"],["meja","\u{1FA91} Meja"],["qr","\u{1F533} QR Meja"],["set","\u2699\uFE0F Pengaturan"]],oy=i=>{let t=String(i??"");return/^[=+\-@\t\r]/.test(t)&&(t="'"+t),/[",\n]/.test(t)?'"'+t.replace(/"/g,'""')+'"':t};function Ad(i,t,e){let n=URL.createObjectURL(new Blob([t],{type:e})),s=document.createElement("a");s.href=n,s.download=i,document.body.appendChild(s),s.click(),s.remove(),setTimeout(()=>URL.revokeObjectURL(n),2e3)}var kc=i=>i.length?i.reduce((t,e)=>t+e,0)/i.length:0,Rd={title:"Admin",theme:"light",layout:"shell",staff:!0,mount(i,{query:t}){let e=()=>Nt.state,n=Td.some(x=>x[0]===t.tab)?t.tab:"laporan",s=yi(e()),r=null;Rt(i,U`<div class="adm"><div class="tabs adm-tabs">${Td.map(([x,M])=>U`<button data-a="tab" data-v="${x}">${M}</button>`)}</div><div id="adm-body"></div></div>`);function a(){let x=e(),M=x.orders.filter(D=>ti(x,D.ts.created)===s),_=M.filter(D=>D.status!=="cancelled"),p=x.payments.filter(D=>ti(x,D.ts)===s),g=p.reduce((D,z)=>D+z.total,0),E=x.settings.targetMin*6e4,P=_.filter(D=>D.ts.ready).map(D=>D.ts.ready-jn(D,x)),L=_.filter(D=>D.ts.served||D.type==="take"&&D.ts.done).map(D=>(D.ts.served||D.ts.done)-jn(D,x)),F=L.filter(D=>D<=E).length,q=x.guests.filter(D=>ti(x,D.ts.created)===s),N=q.filter(D=>D.ts.seated).map(D=>D.ts.seated-D.ts.created),V={};_.forEach(D=>D.items.forEach(z=>{V[z.name]=V[z.name]||{qty:0,sum:0,emoji:z.emoji},V[z.name].qty+=z.qty,V[z.name].sum+=z.qty*z.price}));let G=Object.entries(V).sort((D,z)=>z[1].qty-D[1].qty).slice(0,6),et={};p.forEach(D=>{et[D.method]=(et[D.method]||0)+D.total});let K=Array(24).fill(0);p.forEach(D=>{K[new Date(D.ts+x.settings.tzOffsetMin*6e4).getUTCHours()]+=D.total});let ot=Math.max(1,...K),pt=Math.max(0,K.findIndex(D=>D>0)-1),Lt=Math.min(23,23-[...K].reverse().findIndex(D=>D>0)+1),Q=D=>D?Math.round(D/6e4)+" mnt":"\u2014";Rt(dt("#adm-body"),U`<div class="rep"><div class="rep-h"><h2>Laporan Harian</h2><input class="input sm" type="date" id="rdate" value="${s}"><button class="btn ghost sm" data-a="csv">⬇ Ekspor CSV</button></div>
        <div class="kpis"><div class="kpi"><small>Pendapatan</small><b>${Kt(g)}</b></div><div class="kpi"><small>Transaksi</small><b>${p.length}</b></div>
          <div class="kpi"><small>Rata-rata / transaksi</small><b>${Kt(p.length?g/p.length:0)}</b></div><div class="kpi"><small>Pesanan (batal ${M.length-_.length})</small><b>${_.length}</b></div>
          <div class="kpi"><small>Waktu dapur (rata-rata)</small><b>${Q(kc(P))}</b></div><div class="kpi"><small>Sampai tersaji · tepat target</small><b>${Q(kc(L))} · ${L.length?Math.round(F/L.length*100):0}%</b></div>
          <div class="kpi"><small>Tamu antri · rata-rata tunggu</small><b>${q.length} · ${Q(kc(N))}</b></div></div>
        <div class="rep-g"><div class="card"><h3>Menu Terlaris</h3>${G.length?U`<table class="tbl"><tbody>${G.map(([D,z])=>U`<tr><td>${z.emoji} ${D}</td><td class="r">${z.qty}×</td><td class="r">${Kt(z.sum)}</td></tr>`)}</tbody></table>`:U`<p class="empty">Belum ada data.</p>`}</div>
          <div class="card"><h3>Metode Pembayaran</h3><table class="tbl"><tbody>${Object.keys(Ze).map(D=>U`<tr><td>${Ze[D]}</td><td class="r">${Kt(et[D]||0)}</td></tr>`)}</tbody></table></div></div>
        <div class="card"><h3>Pendapatan per Jam</h3>${g?U`<div class="bars">${K.slice(pt,Lt+1).map((D,z)=>U`<div class="bar" title="${Kt(D)}"><i style="height:${D/ot*100}%"></i><span>${pt+z}</span></div>`)}</div>`:U`<p class="empty">Belum ada pembayaran pada tanggal ini.</p>`}</div></div>`)}function o(){let x=e(),M=[["Tanggal","Jam","No Pesanan","Jenis","Meja","Nama","Status","Item","Subtotal","Total Dibayar","Metode","Menit ke Dapur Siap","Menit ke Tersaji"]];x.orders.filter(_=>ti(x,_.ts.created)===s).forEach(_=>{let p=x.payments.find(P=>P.id===_.payId),g=_.tableId?te(x,_.tableId):null,E=jn(_,x);M.push([s,sn(_.ts.created),_.no,_.type==="dine"?"Dine-in":"Bawa pulang",g?g.no:"",_.customer,_.status,_.items.map(P=>P.qty+"x "+P.name).join("; "),_.subtotal,p?p.total:"",p?Ze[p.method]:"",_.ts.ready?Math.round((_.ts.ready-E)/6e4):"",_.ts.served?Math.round((_.ts.served-E)/6e4):""])}),Ad(`laporan-${s}.csv`,"\uFEFF"+M.map(_=>_.map(oy).join(",")).join(`\r
`),"text/csv;charset=utf-8")}function l(){let x=e();Rt(dt("#adm-body"),U`<div class="card"><div class="rep-h"><h2>Menu (${x.menu.length})</h2><button class="btn primary" data-a="menu-new">＋ Tambah Menu</button></div>
        ${x.cats.map(M=>{let _=x.menu.filter(p=>p.cat===M);return _.length?U`<h4 class="zone">${M}</h4><table class="tbl menu-t"><tbody>${_.map(p=>U`<tr class="${p.avail?"":"off"}"><td>${p.emoji} <b>${p.name}</b><small>${p.desc}</small></td><td class="r">${Kt(p.price)}</td>
          <td class="r"><button class="btn ${p.avail?"ok":"ghost"} sm" data-a="avail" data-id="${p.id}">${p.avail?"Tersedia":"Habis"}</button> <button class="btn ghost sm" data-a="menu-edit" data-id="${p.id}">Ubah</button></td></tr>`)}</tbody></table>`:""})}</div>`)}async function c(x){let M=e(),_=x||{name:"",cat:M.cats[0]||"",price:"",emoji:"\u{1F37D}\uFE0F",desc:"",prep:5,avail:!0},p=await Le({title:x?"Ubah Menu":"Tambah Menu",body:U`<form id="mf" class="form-g"><label class="field"><span>Nama</span><input class="input" name="name" maxlength="60" value="${_.name}" required autofocus></label>
          <label class="field"><span>Kategori</span><input class="input" name="cat" list="cats" value="${_.cat}" maxlength="30"><datalist id="cats">${M.cats.map(E=>U`<option value="${E}">`)}</datalist></label>
          <label class="field"><span>Harga (Rp)</span><input class="input" type="number" name="price" min="0" step="500" value="${_.price}" required></label>
          <label class="field"><span>Emoji</span><input class="input" name="emoji" maxlength="4" value="${_.emoji}"></label>
          <label class="field wide"><span>Deskripsi singkat</span><input class="input" name="desc" maxlength="100" value="${_.desc}"></label>
          <label class="field"><span>Waktu siap (menit)</span><input class="input" type="number" name="prep" min="1" max="120" value="${_.prep}"></label></form>`,actions:[...x?[{label:"Hapus",kind:"danger",value:"del"}]:[],{label:"Batal",kind:"ghost",value:null},{label:"Simpan",kind:"primary",onClick:(E,P)=>{let L=E.querySelector("#mf");if(!L.reportValidity())return!1;P(Object.fromEntries(new FormData(L)))}}]});if(!p)return;if(p==="del"){if(await Zn(`Hapus "${x.name}" dari menu? Riwayat pesanan lama tetap utuh.`,{okLabel:"Hapus",kind:"danger"})){let E=await Wt({type:"MENU_DELETE",id:x.id});E.ok||Et(E.error,"err")}return}let g=await Wt({type:"MENU_UPSERT",item:{id:x&&x.id,name:p.name,cat:p.cat,price:Number(p.price),emoji:p.emoji,desc:p.desc,prep:Number(p.prep),avail:x?x.avail:!0}});g.ok?Et("Menu disimpan","ok"):Et(g.error,"err")}function h(){let x=e(),M=qn(x);Rt(dt("#adm-body"),U`<div class="mj"><div class="card"><div class="rep-h"><h2>Zona / Kategori Tempat</h2><button class="btn primary" data-a="zone-new">＋ Tambah Zona</button></div>
        <p class="hint">Kelompokkan meja berdasarkan tempat: Indoor, Outdoor, Halaman Depan, Rooftop, Lesehan, VIP, dll. Urutan zona dipakai di layar pesan tamu.</p>
        <div class="zone-list">${M.map((_,p)=>{let g=x.tables.filter(E=>E.zone===_.name).length;return U`<div class="zone-chip"><span class="zi">${_.icon}</span><b>${_.name}</b><small>${g} meja</small>
          <span class="zb"><button class="btn ghost sm" data-a="zone-up" data-v="${_.name}" ${p===0?"disabled":""} aria-label="Naikkan ${_.name}">↑</button><button class="btn ghost sm" data-a="zone-down" data-v="${_.name}" ${p===M.length-1?"disabled":""} aria-label="Turunkan ${_.name}">↓</button><button class="btn ghost sm" data-a="zone-edit" data-v="${_.name}">Ubah</button><button class="btn ghost sm" data-a="zone-del" data-v="${_.name}" ${g?'disabled title="Masih dipakai meja"':""}>Hapus</button></span></div>`})}</div></div>
        <div class="card"><div class="rep-h"><h2>Tata Meja</h2><button class="btn primary" data-a="tbl-new">＋ Tambah Meja</button></div>
        <p class="hint">Seret meja pada denah untuk memindahkan. Klik meja untuk mengubah jumlah kursi, bentuk, atau menghapus.</p>
        <div class="denah-wrap" id="denah">${Ar(x,{editable:!0})}</div></div></div>`)}async function u(x){let M=qn(e()),_=x||{no:String(e().tables.length+1),zone:M[0]?M[0].name:"Indoor",seats:4,shape:"square",x:0,z:0,rot:0},p=await Le({title:x?"Ubah Meja "+x.no:"Tambah Meja",body:U`<form id="tf" class="form-g"><label class="field"><span>Nomor / nama</span><input class="input" name="no" maxlength="6" value="${_.no}" required autofocus></label>
          <label class="field"><span>Zona / tempat</span><select class="input" name="zone">${M.map(E=>U`<option value="${E.name}" ${E.name===_.zone?"selected":""}>${E.icon} ${E.name}</option>`)}</select></label>
          <label class="field"><span>Jumlah kursi</span><input class="input" type="number" name="seats" min="1" max="20" value="${_.seats}"></label>
          <label class="field"><span>Bentuk</span><select class="input" name="shape">${[["round","Bulat"],["square","Persegi"],["long","Panjang"]].map(([E,P])=>U`<option value="${E}" ${_.shape===E?"selected":""}>${P}</option>`)}</select></label>
          <label class="field"><span>Rotasi (derajat)</span><input class="input" type="number" name="rot" step="15" value="${_.rot}"></label></form>`,actions:[...x?[{label:"Hapus",kind:"danger",value:"del"}]:[],{label:"Batal",kind:"ghost",value:null},{label:"Simpan",kind:"primary",onClick:(E,P)=>{let L=E.querySelector("#tf");if(!L.reportValidity())return!1;P(Object.fromEntries(new FormData(L)))}}]});if(!p)return;if(p==="del"){if(await Zn(`Hapus Meja ${x.no}?`,{okLabel:"Hapus",kind:"danger"})){let E=await Wt({type:"TABLE_DELETE",id:x.id});E.ok?Et("Meja dihapus","ok"):Et(E.error,"err")}return}let g=await Wt({type:"TABLE_UPSERT",table:{id:x?x.id:Ye("T"),no:p.no,zone:p.zone,seats:Number(p.seats),shape:p.shape,rot:Number(p.rot),x:_.x,z:_.z}});g.ok?Et("Meja disimpan","ok"):Et(g.error,"err")}let d=["\u{1F3E0}","\u{1F333}","\u2602\uFE0F","\u{1F33F}","\u2B50","\u{1F3DE}\uFE0F","\u{1F307}","\u{1FA91}","\u{1F6CB}\uFE0F","\u{1F3A4}","\u{1F6AC}","\u{1F468}\u200D\u{1F469}\u200D\u{1F467}","\u{1F30A}","\u{1F525}","\u2744\uFE0F","\u{1F4CD}"];async function f(x){let M=await Le({title:x?"Ubah Zona "+x.name:"Tambah Zona",body:U`<form id="zf" class="form-g"><label class="field"><span>Nama zona</span><input class="input" name="name" maxlength="20" value="${x?x.name:""}" placeholder="mis. Halaman Depan, Rooftop, Lesehan" required autofocus></label>
          <fieldset class="field"><legend>Ikon</legend><div class="icon-pick">${d.map((p,g)=>U`<label><input type="radio" name="icon" value="${p}" ${(x?x.icon===p:g===0)?"checked":""}><span>${p}</span></label>`)}</div></fieldset></form>`,actions:[{label:"Batal",kind:"ghost",value:null},{label:"Simpan",kind:"primary",onClick:(p,g)=>{let E=p.querySelector("#zf");if(!E.reportValidity())return!1;g(Object.fromEntries(new FormData(E)))}}]});if(!M)return;let _=await Wt({type:"ZONE_UPSERT",old:x?x.name:"",name:M.name.trim(),icon:M.icon||"\u{1F4CD}"});_.ok?Et(x&&x.name!==M.name.trim()?"Zona diganti; meja ikut dipindahkan":"Zona disimpan","ok"):Et(_.error,"err")}let v=()=>(e().settings.baseUrl||(location.protocol.startsWith("http")?location.origin:"")).replace(/\/+$/,""),w=x=>`${v()}/#/order?meja=${encodeURIComponent(x.id)}`;function y(){let x=e();Rt(dt("#adm-body"),U`<div class="card"><div class="rep-h"><h2>QR Meja</h2><button class="btn primary" data-a="qr-print">🖨️ Cetak Semua</button></div>
        <label class="field"><span>Alamat aplikasi (yang dibuka tamu saat scan)</span><div class="row"><input class="input" id="burl" value="${v()}" placeholder="https://resto.contoh.com/dinein"><button class="btn ghost" data-a="burl">Simpan</button></div></label>
        ${v()?"":U`<p class="msg bad">Alamat belum diketahui. Isi alamat situs Anda (mis. https://resto.contoh.com/dinein) agar HP tamu bisa membuka QR.</p>`}
        <div class="qr-grid">${x.tables.map(M=>U`<div class="qr-card"><b>Meja ${M.no}</b>${v()?U`<div class="qrbox sm">${xi(w(M))}</div>`:""}<small>${w(M)}</small></div>`)}</div></div>`)}function m(){let M=e().settings,_=Nt.info;Rt(dt("#adm-body"),U`<div class="set">
        <form class="card form-g" id="sf"><h2 class="wide">Restoran & Pembayaran</h2>
          <label class="field"><span>Nama restoran</span><input class="input" name="name" maxlength="40" value="${M.name}"></label>
          <label class="field"><span>Target waktu saji (menit)</span><input class="input" type="number" name="targetMin" min="1" max="120" value="${M.targetMin}"></label>
          <label class="field"><span>Service charge (%)</span><input class="input" type="number" name="service" min="0" max="30" step="0.5" value="${M.service}"></label>
          <label class="field"><span>Pajak restoran PB1 (%)</span><input class="input" type="number" name="tax" min="0" max="30" step="0.5" value="${M.tax}"></label>
          <label class="field"><span>Pembulatan total</span><select class="input" name="rounding">${[[0,"Tanpa pembulatan"],[100,"Rp 100"],[500,"Rp 500"],[1e3,"Rp 1.000"]].map(([p,g])=>U`<option value="${p}" ${M.rounding===p?"selected":""}>${g}</option>`)}</select></label>
          <fieldset class="field wide"><legend>Alur pembayaran (SOP)</legend>
            <label class="opt"><input type="radio" name="payFirst" value="1" ${M.payFirst?"checked":""}><span>Bayar di depan<small>Dapur memasak setelah pesanan lunas. Cocok untuk self-order & antrian cepat.</small></span></label>
            <label class="opt"><input type="radio" name="payFirst" value="0" ${M.payFirst?"":"checked"}><span>Bayar setelah makan<small>Pesanan langsung ke dapur; tamu membayar di kasir sebelum pulang.</small></span></label></fieldset>
          <label class="opt wide"><input type="checkbox" name="demoQris" ${M.demoQris?"checked":""}><span>Aktifkan tombol "simulasi pembayaran QRIS" di layar tamu<small>Hanya untuk demo/uji coba. Matikan saat sudah memakai payment gateway sungguhan.</small></span></label>
          <div class="wide"><button class="btn primary" type="submit">Simpan Pengaturan</button></div></form>
        <div class="card"><h2>Akun & Keamanan</h2>
          <p>Login sebagai <b>${de()?de().name:"-"}</b> (${de()?de().roleLabel:"demo lokal"}).</p>
          ${Nt.mode==="server"?U`<div class="row wrap"><a class="btn ghost" href="${Ce().base}pages/ganti_password.php">Ganti password</a>${de()&&de().role==="admin"?U`<a class="btn ghost" href="${Ce().base}pages/users.php">Kelola pengguna</a><a class="btn ghost" href="${Ce().base}pages/audit.php">Log audit</a>`:""}${de()?U`<a class="btn ghost" href="${Ce().base}pages/laporan.php">Laporan lengkap (SQL)</a>`:""}</div>`:""}
          <p class="hint">Akun staf memakai username & password per orang dengan peran (admin, manajer, kasir, dapur, pelayan, host). Aksi sensitif dicatat di log audit.</p></div>
        <div class="card"><h2>Data</h2><div class="row wrap"><button class="btn ghost" data-a="backup">⬇ Cadangkan data (JSON)</button><button class="btn ghost" data-a="demo">Muat data demo</button><button class="btn danger" data-a="reset">Reset data kosong</button></div>
          <p class="hint">Reset menghapus semua pesanan, pembayaran, dan antrian. Menu & meja kembali ke bawaan.</p></div></div>`)}function S(){lh(".adm-tabs button").forEach(x=>x.classList.toggle("on",x.dataset.v===n)),{laporan:a,menu:l,meja:h,qr:y,set:m}[n]()}let T=[be(i,"click","[data-a]",async(x,M)=>{let _=M.dataset.a,p=M.dataset.id;if(_==="tab")n=M.dataset.v,S();else if(_==="csv")o();else if(_==="menu-new")c(null);else if(_==="menu-edit")c(e().menu.find(g=>g.id===p));else if(_==="avail"){let g=e().menu.find(P=>P.id===p),E=await Wt({type:"MENU_AVAIL",id:p,avail:!g.avail});E.ok||Et(E.error,"err")}else if(_==="tbl-new")u(null);else if(_==="zone-new")f(null);else if(_==="zone-edit")f(qn(e()).find(g=>g.name===M.dataset.v));else if(_==="zone-up"||_==="zone-down"){let g=await Wt({type:"ZONE_MOVE",name:M.dataset.v,dir:_==="zone-up"?-1:1});g.ok||Et(g.error,"err")}else if(_==="zone-del"){if(await Zn(`Hapus zona ${M.dataset.v}?`,{okLabel:"Hapus",kind:"danger"})){let g=await Wt({type:"ZONE_DELETE",name:M.dataset.v});g.ok?Et("Zona dihapus","ok"):Et(g.error,"err")}}else if(_==="burl"){let g=await Wt({type:"SETTINGS_SET",patch:{baseUrl:dt("#burl").value.trim()}});g.ok?Et("Alamat disimpan","ok"):Et(g.error,"err")}else if(_==="qr-print"){let g=e();if(!v())return Et("Isi alamat aplikasi dulu","err");ph(U`<div class="qr-print">${g.tables.map(E=>U`<div class="qr-sheet"><h2>${g.settings.name}</h2><div class="big">Meja ${E.no}</div><div class="qrbox">${xi(w(E))}</div><p>Scan untuk memesan</p></div>`)}</div>`)}else if(_==="backup")Ad(`restoqu-dinein-${yi(e())}.json`,JSON.stringify(e(),null,2),"application/json");else if(_==="demo"){if(await Zn("Muat data demo? Semua data saat ini akan diganti.",{okLabel:"Muat demo"})){let g=await Wt({type:"RESET",mode:"demo",keepSettings:!0});g.ok?Et("Data demo dimuat","ok"):Et(g.error,"err")}}else if(_==="reset"&&await Zn("Hapus SEMUA pesanan, pembayaran, dan antrian? Tindakan ini tidak bisa dibatalkan. Pertimbangkan cadangkan data dulu.",{okLabel:"Ya, kosongkan",kind:"danger"})){let g=await Wt({type:"RESET",mode:"empty",keepSettings:!0});g.ok?Et("Data dikosongkan","ok"):Et(g.error,"err")}}),be(i,"change","#rdate",(x,M)=>{s=M.value||yi(e()),a()}),be(i,"submit","#sf",async(x,M)=>{x.preventDefault();let _=new FormData(M),p={name:_.get("name"),targetMin:Number(_.get("targetMin")),service:Number(_.get("service")),tax:Number(_.get("tax")),rounding:Number(_.get("rounding")),payFirst:_.get("payFirst")==="1",demoQris:_.get("demoQris")==="on"},g=await Wt({type:"SETTINGS_SET",patch:p});g.ok?Et("Pengaturan disimpan","ok"):Et(g.error,"err")}),be(i,"pointerdown","#denah .dt",(x,M)=>{let _=dt("#denah [data-room]");r={el:M,id:M.dataset.tid,room:_,moved:!1,sx:x.clientX,sy:x.clientY},M.setPointerCapture(x.pointerId),M.classList.add("drag")})],b=x=>{if(!r||!r.moved&&Math.hypot(x.clientX-r.sx,x.clientY-r.sy)<5)return;r.moved=!0;let M=r.room.getBoundingClientRect();r.px=Math.min(.96,Math.max(.04,(x.clientX-M.left)/M.width)),r.pz=Math.min(.94,Math.max(.06,(x.clientY-M.top)/M.height)),r.el.style.left=r.px*100+"%",r.el.style.top=r.pz*100+"%"},C=async()=>{if(!r)return;let x=r;r=null,x.el.classList.remove("drag");let M=te(e(),x.id);if(!M)return;if(!x.moved)return u(M);let _=Math.round((x.px*Ei.w-12)*2)/2,p=Math.round((x.pz*Ei.d-8)*2)/2,g=await Wt({type:"TABLE_UPSERT",table:{...M,x:_,z:p}});g.ok||(Et(g.error,"err"),h())};return document.addEventListener("pointermove",b),document.addEventListener("pointerup",C),S(),{update(){r||(n==="laporan"?a():n==="menu"?l():n==="meja"&&h())},destroy(){T.forEach(x=>x()),document.removeEventListener("pointermove",b),document.removeEventListener("pointerup",C)}}}};var ly={"":ao,order:Ah,antrian:Lh,"ambil-antrian":Uh,tv:Nh,kasir:kh,dapur:Fh,pelayan:Bh,monitor:wd,admin:Rd},cy=[["monitor","\u{1F9CA}","Monitor Meja"],["antrian","\u{1F465}","Antrian"],["kasir","\u{1F4B3}","Kasir"],["dapur","\u{1F373}","Dapur"],["pelayan","\u{1F6CE}\uFE0F","Pelayan"],["admin","\u2699\uFE0F","Admin"]],gi=null,hy="";function uy(){let i=location.hash.replace(/^#\/?/,""),[t,e]=i.split("?");return{path:t||"",query:Object.fromEntries(new URLSearchParams(e||""))}}function dy(i){return{kasir:Qn(i).length,dapur:Kn(i).length,pelayan:Jn(i).length+br(i).length,antrian:Zi(i).filter(t=>t.status!=="skipped").length}}function Cd(i){let t=dy(i);document.querySelectorAll("[data-badge]").forEach(e=>{let n=t[e.dataset.badge]||0;e.textContent=n,e.hidden=!n})}function fy(){return Nt.mode==="local"?["local","Mode lokal"]:Nt.online?["on","Terhubung"]:["off","Terputus\u2026"]}function Pd(){let i=dt("#conn");if(!i)return;let[t,e]=fy();i.className="conn "+t,i.title=Nt.mode==="local"?"Mode demo lokal: data hanya di browser ini. Buka lewat index.php di server agar sinkron.":"Tersinkron otomatis dengan server",i.innerHTML=`<i></i>${e}`}function py(i){let t=de(),e=cy.filter(([r])=>Fs(r)),n=Ce(),s=(n.antar?[[n.antar,"\u{1F6F5}","Pesan Antar"]]:[]).concat(n.printer?[[n.printer,"\u{1F5A8}\uFE0F","Printer"]]:[]).concat(t&&["admin","manajer"].includes(t.role)?[[n.base+"pages/laporan.php","\u{1F4CA}","Laporan"],[n.base+"pages/users.php","\u{1F464}","Pengguna"]].filter((r,a)=>a===0||t.role==="admin"):[]);return U`<header class="top">
    <a class="brand" href="#/" title="Beranda">${RQ.brand&&RQ.brand.logo?U`<img class="logo" src="${RQ.brand.logo}" alt="" style="background:#fff;object-fit:contain">`:U`<span class="logo">${RQ.brand&&RQ.brand.initial||"R"}</span>`}<b>${Nt.state.settings.name}</b><small>Dine-In</small></a>
    <nav class="nav">${e.map(([r,a,o])=>U`<a href="#/${r}" class="${r===i?"on":""}"><span>${a}</span>${o}<em class="nb" data-badge="${r}" hidden></em></a>`)}${s.map(([r,a,o])=>U`<a href="${r}"><span>${a}</span>${o}</a>`)}</nav>
    <div class="top-r"><span id="conn" class="conn"></span><span class="clk" data-clock></span>${t?U`<span class="who" title="${t.roleLabel}">${t.name}</span><button class="btn ghost sm" id="logout">Keluar</button>`:""}</div>
  </header><main id="view"></main>`}function Id(){let{path:i,query:t}=uy(),e=ly[i]||ao;if(gi&&gi.destroy)try{gi.destroy()}catch(r){console.error(r)}if(gi=null,i==="login"){location.replace(Nt.mode==="server"?Ce().login+"?next="+encodeURIComponent(location.pathname+"#/monitor"):"#/monitor");return}if(e.staff&&!Xi()){location.replace(Ce().login+"?next="+encodeURIComponent(location.pathname+location.hash));return}if(e.staff&&!Fs(i)){Et("Peran Anda tidak memiliki akses ke halaman itu","err"),location.replace("#/"+(de()&&de().routes[0]||""));return}hy=i,document.body.className=`theme-${e.theme||"light"} route-${i||"home"}`,document.title=`${e.title} \xB7 ${Nt.state.settings.name}`;let n=dt("#app"),s=n;if(e.layout==="shell"){Rt(n,py(i)),s=dt("#view");let r=dt("#logout");r&&(r.onclick=()=>{location.href=Ce().logout}),Pd(),Cd(Nt.state)}else n.innerHTML="";window.scrollTo(0,0);try{gi=e.mount(s,{query:t,state:Nt.state})||{}}catch(r){console.error(r),Et("Terjadi kesalahan menampilkan halaman","err")}fh()}eh((i,t)=>{if(document.querySelector("[data-badge]")&&Cd(i),gi&&gi.update)try{gi.update(i,t)}catch(e){console.error(e)}});nh(()=>{Pd(),Nt.online?Et("Tersambung kembali","ok"):Et("Koneksi ke server terputus, mencoba menyambung lagi\u2026","err")});window.addEventListener("hashchange",Id);ah().then(()=>{Id()}).catch(i=>{console.error(i),document.getElementById("app").textContent="Gagal memuat aplikasi: "+i.message});})();
