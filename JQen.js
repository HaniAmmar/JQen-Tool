var JQenModule=(()=>{var _scriptName=globalThis.document?.currentScript?.src;return async function(moduleArg={}){var Module=moduleArg;var q=!!globalThis.window,r=!!globalThis.WorkerGlobalScope,t=globalThis.process?.versions?.node&&globalThis.process?.type!="renderer",u=(a,b)=>{throw b;};typeof __filename!=="undefined"?_scriptName=__filename:r&&(_scriptName=self.location.href);var v="",w,x;
if(t){var fs=require("node:fs");v=__dirname+"/";x=a=>{a=y(a)?new URL(a):a;return fs.readFileSync(a)};w=async a=>{a=y(a)?new URL(a):a;return fs.readFileSync(a,void 0)};process.argv.slice(2);u=(a,b)=>{process.exitCode=a;throw b;}}else if(q||r){try{v=(new URL(".",_scriptName)).href}catch{}r&&(x=a=>{var b=new XMLHttpRequest;b.open("GET",a,!1);b.responseType="arraybuffer";b.send(null);return new Uint8Array(b.response)});w=async a=>{if(y(a))return new Promise((d,c)=>{var e=new XMLHttpRequest;e.open("GET",
a,!0);e.responseType="arraybuffer";e.onload=()=>{e.status==200||e.status==0&&e.response?d(e.response):c(e.status)};e.onerror=c;e.send(null)});var b=await fetch(a,{credentials:"same-origin"});if(b.ok)return b.arrayBuffer();throw Error(b.status+" : "+b.url);}}console.log.bind(console);var z=console.error.bind(console),A=!1,C,y=a=>a.startsWith("file://");function D(){var a=Module.preRun;a&&(typeof a==="function"&&(a=[a]),E.push(...a));for(a=E;a.length>0;)a.shift()(Module)}
function F(){var a=Module.postRun;a&&(typeof a==="function"&&(a=[a]),G.push(...a));for(a=G;a.length>0;)a.shift()(Module)}function H(a){Module.onAbort?.(a);a=`Aborted(${a})`;z(a);A=!0;throw new WebAssembly.RuntimeError(a+". Build with -sASSERTIONS for more info.");}var I;async function aa(a){try{return await w(a)}catch{}if(x)a=x(a);else throw"both async and sync fetching of the wasm failed";return a}
async function ba(a,b){try{var d=await aa(a);return await WebAssembly.instantiate(d,b)}catch(c){z(`failed to asynchronously prepare wasm: ${c}`),H(c)}}async function ca(a){var b=I;if(!y(b)&&!t)try{var d=fetch(b,{credentials:"same-origin"});return await WebAssembly.instantiateStreaming(d,a)}catch(c){z(`wasm streaming compile failed: ${c}`),z("falling back to ArrayBuffer instantiation")}return ba(b,a)}
class J{name="ExitStatus";constructor(a){this.message=`Program terminated with exit(${a})`;this.status=a}}
var G=[],E=[],L=!0,M=0,N=a=>{C=a;L||M>0||(Module.onExit?.(a),A=!0);u(a,new J(a))},O=new Map,P,da=new TextDecoder,Q=a=>{for(var b=0,d=0;d<a.length;++d){var c=a.codePointAt(d);c<=127?b++:c<=2047?b+=2:c<=65535?b+=3:(b+=4,d++)}return b},R,ea=(a,b,d,c)=>{var e={string:f=>{var k=0;if(f!==null&&f!==void 0&&f!==0){var m=Q(f)+1,g=k=T(m),l=P;if(m>0){m=g+m-1;for(var B=0;B<f.length;++B){var h=f.codePointAt(B);if(h<=127){if(g>=m)break;l[g++]=h}else if(h<=2047){if(g+1>=m)break;l[g++]=192|h>>6;l[g++]=128|h&63}else if(h<=
65535){if(g+2>=m)break;l[g++]=224|h>>12;l[g++]=128|h>>6&63;l[g++]=128|h&63}else{if(g+3>=m)break;l[g++]=240|h>>18;l[g++]=128|h>>12&63;l[g++]=128|h>>6&63;l[g++]=128|h&63;B++}}l[g]=0}}return k},array:f=>{var k=T(f.length);R.set(f,k);return k}};a=Module["_"+a];var n=[],K=0;if(c)for(var p=0;p<c.length;p++){var S=e[d[p]];S?(K||=U(),n[p]=S(c[p])):n[p]=c[p]}d=a(...n);return d=function(f){K&&V(K);if(b==="string")if(f){for(var k=f,m=P,g=k+NaN;m[k]&&!(k>=g);)++k;f=da.decode(P.subarray(f,k))}else f="";else f=
b==="boolean"?!!f:f;return f}(d)};Module.noExitRuntime&&(L=Module.noExitRuntime);Module.printErr&&(z=Module.printErr);var W=Module.preInit;if(W)for(typeof W==="function"&&(Module.preInit=W=[W]);W.length>0;)W.shift()();Module.cwrap=(a,b,d,c)=>{var e=!d||d.every(n=>n==="number"||n==="boolean");return b!=="string"&&e&&!c?Module["_"+a]:(...n)=>ea(a,b,d,n)};Module.lengthBytesUTF8=Q;
var X,V,T,U,Y,fa={d:()=>H(""),c:()=>{L=!1;M=0},a:(a,b)=>{O.has(a)&&(clearTimeout(O.get(a)),O.delete(a));if(!b)return 0;b=setTimeout(()=>{O.delete(a);var d=[a,performance.now()],c=X;if(!A)try{c(...d)}catch(e){e instanceof J||e=="unwind"||u(1,e)}finally{if(!(L||M>0))try{C=d=C,N(d)}catch(e){e instanceof J||e=="unwind"||u(1,e)}}},b);O.set(a,b);return 0},e:()=>{H("OOM")},b:N},Z;
Z=await (async function(){function a(c){c=Z=c.exports;Module._JQenRender=c.h;X=c.i;V=c.j;T=c.k;U=c.l;Y=c.f;c=Y.buffer;R=new Int8Array(c);P=new Uint8Array(c);return Z}var b={a:fa},d=Module.instantiateWasm;if(d)return new Promise(c=>{d(b,e=>c(a(e)))});I??=Module.locateFile?Module.locateFile("JQen.wasm",v):v+"JQen.wasm";return function(c){return a(c.instance)}(await ca(b))}());
await (async function(){D();var a=Module.setStatus;a&&(a("Running..."),await new Promise(b=>setTimeout(b,1)),setTimeout(a,1,""));A||(Z.g(),Module.onRuntimeInitialized?.(),F())}());
;return Module}})();if(typeof exports==="object"&&typeof module==="object"){module.exports=JQenModule;module.exports.default=JQenModule}else if(typeof define==="function"&&define["amd"])define([],()=>JQenModule);
const LoadJQenRender = () => {
    return JQenModule().then((i) => {
        i.JQenRender = i.cwrap(
            "JQenRender",
            "string",
            ["string", "number", "string", "number", "string", "number"]
        );

        const utf8Length = (str) => i.lengthBytesUTF8(str);

        return (a, b, c = "") => {
            return i.JQenRender(
                a,
                utf8Length(a),
                b,
                utf8Length(b),
                c,
                utf8Length(c)
            );
        };
    });
};
