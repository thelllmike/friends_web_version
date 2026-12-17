__d(function(g,r,i,a,m,_e,_d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),_e.loadFaceModel=async function(){await e.ready(),e.enableProdMode();const t='undefined'!=typeof location?`${location.origin}/app`:'';return(0,o.load)({modelUrl:`${t}/models/blazeface/model.json`,maxFaces:1,scoreThreshold:.75})};var e=(function(e){if(e&&e.__esModule)return e;var o={};return e&&Object.keys(e).forEach(function(t){if('default'!==t){var n=Object.getOwnPropertyDescriptor(e,t);Object.defineProperty(o,t,n.get?n:{enumerable:!0,get:function(){return e[t]}})}}),o.default=e,o})(r(_d[0])),o=r(_d[1])},890,[893,892]);
__d(function(_g2,r,_i,_a2,m,_e2,_d2){"use strict";function t(t){if(t&&t.__esModule)return t;var e={};return t&&Object.keys(t).forEach(function(n){if('default'!==n){var i=Object.getOwnPropertyDescriptor(t,n);Object.defineProperty(e,n,i.get?i:{enumerable:!0,get:function(){return t[n]}})}}),e.default=t,e}Object.defineProperty(_e2,'__esModule',{value:!0}),Object.defineProperty(_e2,"BlazeFaceModel",{enumerable:!0,get:function(){return f}}),Object.defineProperty(_e2,"load",{enumerable:!0,get:function(){return b}});var e=t(r(_d2[0])),n=t(r(_d2[1]));
/**
   * @license
   * Copyright 2023 Google LLC.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   */
/*! *****************************************************************************
  Copyright (c) Microsoft Corporation.
  
  Permission to use, copy, modify, and/or distribute this software for any
  purpose with or without fee is hereby granted.
  
  THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
  REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
  AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
  INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
  LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
  OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
  PERFORMANCE OF THIS SOFTWARE.
  ***************************************************************************** */
function i(t,e,n,i){return new(n||(n=Promise))(function(o,s){function a(t){try{c(i.next(t))}catch(t){s(t)}}function u(t){try{c(i.throw(t))}catch(t){s(t)}}function c(t){var e;t.done?o(t.value):(e=t.value,e instanceof n?e:new n(function(t){t(e)})).then(a,u)}c((i=i.apply(t,e||[])).next())})}function o(t,e){var n,i,o,s,a={label:0,sent:function(){if(1&o[0])throw o[1];return o[1]},trys:[],ops:[]};return s={next:u(0),throw:u(1),return:u(2)},"function"==typeof Symbol&&(s[Symbol.iterator]=function(){return this}),s;function u(t){return function(e){return c([t,e])}}function c(s){if(n)throw new TypeError("Generator is already executing.");for(;a;)try{if(n=1,i&&(o=2&s[0]?i.return:s[0]?i.throw||((o=i.return)&&o.call(i),0):i.next)&&!(o=o.call(i,s[1])).done)return o;switch(i=0,o&&(s=[2&s[0],o.value]),s[0]){case 0:case 1:o=s;break;case 4:return a.label++,{value:s[1],done:!1};case 5:a.label++,i=s[1],s=[0];continue;case 7:s=a.ops.pop(),a.trys.pop();continue;default:if(!(o=a.trys,(o=o.length>0&&o[o.length-1])||6!==s[0]&&2!==s[0])){a=0;continue}if(3===s[0]&&(!o||s[1]>o[0]&&s[1]<o[3])){a.label=s[1];break}if(6===s[0]&&a.label<o[1]){a.label=o[1],o=s;break}if(o&&a.label<o[2]){a.label=o[2],a.ops.push(s);break}o[2]&&a.ops.pop(),a.trys.pop();continue}s=e.call(t,a)}catch(t){s=[6,t],i=0}finally{n=o=0}if(5&s[0])throw s[1];return{value:s[0]?s[1]:void 0,done:!0}}}
/**
   * @license
   * Copyright 2019 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * https://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   */var s=function(t){return{startEndTensor:t,startPoint:n.slice(t,[0,0],[-1,2]),endPoint:n.slice(t,[0,2],[-1,2])}},a=function(t,e){var i=n.mul(t.startPoint,e),o=n.mul(t.endPoint,e),a=n.concat2d([i,o],1);return s(a)},u={strides:[8,16],anchors:[2,6]};function c(t,e,n){for(var i=[],o=0;o<n.strides.length;o++)for(var s=n.strides[o],a=Math.floor((e+s-1)/s),u=Math.floor((t+s-1)/s),c=n.anchors[o],l=0;l<a;l++)for(var d=s*(l+.5),h=0;h<u;h++)for(var f=s*(h+.5),p=0;p<c;p++)i.push([f,d]);return i}function l(t){return t instanceof n.Tensor?[t.shape[0],t.shape[1]]:[t.height,t.width]}function d(t,e){var i,o,s;if(t.topLeft instanceof n.Tensor&&t.bottomRight instanceof n.Tensor){var a=n.tidy(function(){return[n.concat([n.slice(n.sub(e-1,t.topLeft),0,1),n.slice(t.topLeft,1,1)]),n.concat([n.sub(e-1,n.slice(t.bottomRight,0,1)),n.slice(t.bottomRight,1,1)])]});i=a[0],o=a[1],null!=t.landmarks&&(s=n.tidy(function(){var i=n.sub(n.tensor1d([e-1,0]),t.landmarks),o=n.tensor1d([1,-1]);return n.mul(i,o)}))}else{var u=t.topLeft,c=u[0],l=u[1],d=t.bottomRight,h=d[0],f=d[1];i=[e-1-c,l],o=[e-1-h,f],null!=t.landmarks&&(s=t.landmarks.map(function(t){return[e-1-t[0],t[1]]}))}var p={topLeft:i,bottomRight:o};return null!=s&&(p.landmarks=s),null!=t.probability&&(p.probability=t.probability instanceof n.Tensor?t.probability.clone():t.probability),p}function h(t,e){return n.tidy(function(){var i;return i=t.hasOwnProperty('box')?t.box:t,n.squeeze(a(i,e).startEndTensor)})}var f=(function(){function t(t,e,i,o,s,a){this.blazeFaceModel=t,this.width=e,this.height=i,this.maxFaces=o,this.anchorsData=c(e,i,u),this.anchors=n.tensor2d(this.anchorsData),this.inputSizeData=[e,i],this.inputSize=n.tensor1d([e,i]),this.iouThreshold=s,this.scoreThreshold=a}return t.prototype.getBoundingBoxes=function(t,e,a){return void 0===a&&(a=!0),i(this,void 0,void 0,function(){var u,c,l,d,h,f,p,b,v,y,g,w,x,z,P=this;return o(this,function(T){switch(T.label){case 0:return u=n.tidy(function(){var e,i,o,s,a,u,c,l,d,h,f,p,b,v=n.image.resizeBilinear(t,[P.width,P.height]),y=n.mul(n.sub(n.div(v,255),.5),2),g=P.blazeFaceModel.predict(y),w=n.squeeze(g),x=(e=w,i=P.anchors,o=P.inputSize,s=n.slice(e,[0,1],[-1,2]),a=n.add(s,i),u=n.slice(e,[0,3],[-1,2]),c=n.div(u,o),l=n.div(a,o),d=n.div(c,2),h=n.sub(l,d),f=n.add(l,d),p=n.mul(h,o),b=n.mul(f,o),n.concat2d([p,b],1)),z=n.slice(w,[0,0],[-1,1]);return[w,x,n.squeeze(n.sigmoid(z))]}),c=u[0],l=u[1],d=u[2],h=console.warn,console.warn=function(){},f=n.image.nonMaxSuppression(l,d,this.maxFaces,this.iouThreshold,this.scoreThreshold),console.warn=h,[4,f.array()];case 1:return p=T.sent(),f.dispose(),b=p.map(function(t){return n.slice(l,[t,0],[1,-1])}),e?[3,3]:[4,Promise.all(b.map(function(t){return i(P,void 0,void 0,function(){var e;return o(this,function(n){switch(n.label){case 0:return[4,t.array()];case 1:return e=n.sent(),t.dispose(),[2,e]}})})}))];case 2:b=T.sent(),T.label=3;case 3:for(v=t.shape[1],y=t.shape[2],g=e?n.div([y,v],this.inputSize):[y/this.inputSizeData[0],v/this.inputSizeData[1]],w=[],x=function(t){var i=b[t],o=n.tidy(function(){var o=i instanceof n.Tensor?s(i):s(n.tensor2d(i));if(!a)return o;var u,l=p[t];return u=e?n.slice(P.anchors,[l,0],[1,2]):P.anchorsData[l],{box:o,landmarks:n.reshape(n.squeeze(n.slice(c,[l,5],[1,-1])),[6,-1]),probability:n.slice(d,[l],[1]),anchor:u}});w.push(o)},z=0;z<b.length;z++)x(z);return l.dispose(),d.dispose(),c.dispose(),[2,{boxes:w,scaleFactor:g}]}})})},t.prototype.estimateFaces=function(t,e,s,a){return void 0===e&&(e=!1),void 0===s&&(s=!1),void 0===a&&(a=!0),i(this,void 0,void 0,function(){var u,c,f,p,b,v,y=this;return o(this,function(g){switch(g.label){case 0:return u=l(t),c=u[1],f=n.tidy(function(){return t instanceof n.Tensor||(t=n.browser.fromPixels(t)),n.expandDims(n.cast(t,'float32'),0)}),[4,this.getBoundingBoxes(f,e,a)];case 1:return p=g.sent(),b=p.boxes,v=p.scaleFactor,f.dispose(),e?[2,b.map(function(t){var e=h(t,v),i={topLeft:n.slice(e,[0],[2]),bottomRight:n.slice(e,[2],[2])};if(a){var o=t,u=o.landmarks,l=o.probability,f=o.anchor,p=n.mul(n.add(u,f),v);i.landmarks=p,i.probability=l}return s&&(i=d(i,c)),i})]:[2,Promise.all(b.map(function(t){return i(y,void 0,void 0,function(){var e,n,u,l,f,p,b,y,g,w,x,z=this;return o(this,function(P){switch(P.label){case 0:return e=h(t,v),a?[3,2]:[4,e.array()];case 1:return f=P.sent(),n={topLeft:f.slice(0,2),bottomRight:f.slice(2)},[3,4];case 2:return[4,Promise.all([t.landmarks,e,t.probability].map(function(t){return i(z,void 0,void 0,function(){return o(this,function(e){return[2,t.array()]})})}))];case 3:u=P.sent(),l=u[0],f=u[1],p=u[2],b=t.anchor,g=(y=v)[0],w=y[1],x=l.map(function(t){return[(t[0]+b[0])*g,(t[1]+b[1])*w]}),n={topLeft:f.slice(0,2),bottomRight:f.slice(2),landmarks:x,probability:p},(T=t.box).startEndTensor.dispose(),T.startPoint.dispose(),T.endPoint.dispose(),t.landmarks.dispose(),t.probability.dispose(),P.label=4;case 4:return e.dispose(),s&&(n=d(n,c)),[2,n]}var T})})}))]}})})},t.prototype.dispose=function(){this.blazeFaceModel.dispose(),this.anchors.dispose(),this.inputSize.dispose()},t})(),p='https://tfhub.dev/tensorflow/tfjs-model/blazeface/1/default/1';
/**
   * @license
   * Copyright 2019 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * https://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   */function b(t){var n=void 0===t?{}:t,s=n.maxFaces,a=void 0===s?10:s,u=n.inputWidth,c=void 0===u?128:u,l=n.inputHeight,d=void 0===l?128:l,h=n.iouThreshold,b=void 0===h?.3:h,v=n.scoreThreshold,y=void 0===v?.75:v,g=n.modelUrl;return i(this,void 0,void 0,function(){var t;return o(this,function(n){switch(n.label){case 0:return null==g?[3,2]:[4,e.loadGraphModel(g)];case 1:return t=n.sent(),[3,4];case 2:return[4,e.loadGraphModel(p,{fromTFHub:!0})];case 3:t=n.sent(),n.label=4;case 4:return[2,new f(t,c,d,a,b,y)]}})})}},892,[894,895]);