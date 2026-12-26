  function registerScreen(L) {
    if(!L.Component||!L.Component.add||!L.Activity||!L.Activity.push)return false;
    L.Component.add('torrent_lab_tv_list',function(params){
      var ctl=L.Controller, $=root.$, Screen=params.labScreen;
      if(!Screen){
        // Core can restore the activity label after Android killed its JS process.
        // Old release lists are never restored from storage or played automatically.
        Screen={title:'Поиск закрыт',rows:[{key:'to-home',t:'В каталог',f:function(){
          if(typeof L.Activity.replace==='function')L.Activity.replace({component:'main',title:'Главная',page:1,url:''},true);
          else L.Activity.backward();
        }}],meta:{rule:'Открой карточку, чтобы заново найти раздачи.'}};
      }
      var frame=$('<div class="torrent-lab-tv-full"></div>');
      var stride=4.48, currentMeta={}, releaseCount=0, extraRows=0;
      var shell=$('<div class="lab-shell"></div>'),header=$('<div class="lab-head" role="heading" aria-level="1"></div>');
      var brand=$('<div class="lab-brand"></div>').append(labIcon('sound'),'TORRENT LAB');
      var tools=$('<div class="lab-tools" role="toolbar" aria-label="Фильтры"></div>');
      var caption=$('<div class="lab-caption"><span></span><span>Источник</span><span>Размер</span><span>Сиды</span></div>');
      var viewport=$('<div class="lab-viewport"></div>'), content=$('<div class="lab-items" role="list"></div>');
      var foot=$('<div class="lab-foot"></div>'),position=$('<span class="lab-position"></span>');
      var action=$('<span></span>'),info=$('<span><b>→</b>Подробнее</span>');
      var status=$('<span class="lab-status" role="status"></span>');
      var detail=$('<div class="lab-detail" role="dialog" aria-modal="true" aria-label="Сведения о раздаче" hidden></div>');
      var description=$('<div class="lab-description" tabindex="-1"></div>');
      var sheet=$('<div class="lab-sheet"></div>').append('<strong>О раздаче</strong>',description,
        '<div class="lab-hint">↑ ↓ &nbsp; Прокрутка &nbsp; · &nbsp; OK или Назад &nbsp; Закрыть</div>');
      detail.append(sheet).on('click',function(){displayDetails(null);});
      foot.append($('<div class="lab-actions"></div>').append(action,info,'<span><b>Назад</b>К карточке</span>'),status,position);
      var economy=false;
      try{economy=L.Storage&&/^(true|1)$/.test(String(L.Storage.get('labtv_light',false)));}catch(_){}
      if(!economy)shell.append(landscape);
      shell.append(brand,header,tools);
      frame.append($('<style></style>').text(screenCSS),shell,caption,viewport.append(content),foot,detail);
      var scrollFrame=null, moved=false, painted=null, focusing=false, last=-1, lastTool=0, items=[], toolCount=0, disposed=false, started=false, lastTitle='', layoutTimer, pending=[], makeWindow=null, scrollListener, total=0;
      function keepVisible(row){
        if(!row||!row[0]||!viewport[0])return;
        var vp=viewport[0], a=vp.getBoundingClientRect(), b=row[0].getBoundingClientRect();
        if(!a.height)return;
        var pad=5;
        if(b.bottom>a.bottom-pad)vp.scrollTop+=b.bottom-a.bottom+pad;
        else if(b.top<a.top+pad)vp.scrollTop-=a.top+pad-b.top;
      }
      function layout(){
        if(disposed||!viewport[0]||!viewport[0].isConnected)return;
        var vp=viewport[0], top=vp.getBoundingClientRect().top;
        var height=Math.max(80,Math.floor(root.innerHeight-top-foot[0].getBoundingClientRect().height-4));
        viewport.css('height',height+'px');
        if(last>=toolCount)keepVisible(items[last]);
      }
      function planLayout(){
        clearTimeout(layoutTimer);layoutTimer=setTimeout(layout,0);
      }
      root.addEventListener('resize',planLayout);
      function repaint(i) {
        if(!total){position.text('');action.empty();info.hide();return;}
        last=Math.max(0,Math.min(i,total-1));
        if(last<toolCount)lastTool=last;
        var active=items[last];
        if(painted!==active){
          if(painted)painted.removeClass('lab-current');
          painted=active;
          if(active)active.addClass('lab-current');
          var row=pending[last-toolCount], ready=row&&(row.release||row.resumeRelease);
          var act=last<toolCount?'Выбрать':row&&row.resumeRelease?'Открыть':ready?(currentMeta.serial?'Серии':'Открыть'):'Выбрать';
          action.empty().append('<b>OK</b>',act);
          info.toggle(!!ready);
          var number=last-toolCount+1-extraRows;
          position.text(row&&row.release?number+' / '+releaseCount:'');
          if(detailRow&&detailRow!==active)displayDetails(null);
        }
      }
      function focus(i) {
        if(!total)return;
        i=Math.max(0,Math.min(i,total-1));
        if(i>=toolCount&&makeWindow)makeWindow(i-toolCount);
        repaint(i);
        if(!items[last])return;
        focusing=true;try{ctl.collectionFocus(items[last][0],frame);}finally{focusing=false;}
        if(last>=toolCount)keepVisible(items[last]);
      }
      function setup(){
        ctl.add('content',{
          toggle:function(){if(queuedDraw&&!detailRow){var next=queuedDraw;queuedDraw=null;draw.apply(null,next);}ctl.collectionSet(frame);focus(last);},
          up:function(){if(detailRow){description[0].scrollTop-=90;return;}moved=true;if(last===toolCount&&toolCount)focus(lastTool);else if(last>toolCount||!toolCount)focus(last-1);},
          down:function(){if(detailRow){description[0].scrollTop+=90;return;}moved=true;
            if(last<toolCount){if(total>toolCount)focus(toolCount);}
            else focus(last+1);
          },
          left:function(){moved=true;if(detailRow)displayDetails(null);else if(last<toolCount)focus(Math.max(0,last-1));else if(toolCount)focus(lastTool);},
          right:function(){
            moved=true;
            if(last<toolCount)focus(Math.min(toolCount-1,last+1));
            else if(items[last])displayDetails(detailRow?null:items[last],rowDetails(pending[last-toolCount]));
          },
          back:function(){
            if(detailRow){displayDetails(null);return;}
            if(Screen.onLeave)Screen.onLeave();
            L.Activity.backward();
            if(Screen.returnFocus)Screen.returnFocus();
          }
        });
        ctl.toggle('content');
      }
      var detailRow=null;
      function displayDetails(row,fullTitle){
        if(row&&!fullTitle)return;
        detailRow=row;
        detail.prop('hidden',!row);
        if(row){description.text(fullTitle);description[0].scrollTop=0;}
        else if(queuedDraw&&started&&Screen.isActive()){
          var next=queuedDraw;queuedDraw=null;draw.apply(null,next);ctl.collectionSet(frame);focus(last);
        }
      }
      function draw(title,rows,meta) {
        if(disposed)return;
        meta=meta||{};
        if(meta.reset)moved=false;
        var reset=!!meta.reset||lastTitle!==title||(!moved&&meta.progressive);
        var oldScroll=viewport[0].scrollTop, oldHeight=content[0].offsetHeight;
        var oldStride=pending.length?oldHeight/(pending.length+.5/stride):0;
        var oldIndex=last>=toolCount?last-toolCount:-1;
        var oldAnchor=Math.max(0,Math.floor(oldScroll/(oldStride||1)));
        function rowKey(r){return r&&(r.key||r.release&&r.release.hash);}
        var oldAnchorKey=rowKey(pending[oldAnchor]);
        var oldKey=items[last]&&items[last].attr('data-lab-key')||rowKey(pending[oldIndex]);
        lastTitle=title;
        Screen.rows=rows;Screen.meta=meta;Screen.title=title;
        header.text(meta.title||title.replace(/^Торрент Lab TV:\s*/,''));
        currentMeta=meta;
        releaseCount=rows.filter(function(r){return r.release;}).length;
        extraRows=rows.some(function(r){return r.resumeRelease;})?1:0;
        var count=typeof meta.count==='number'?meta.count:releaseCount;
        caption.children().first().text(count?'Раздачи  ·  '+count:'Действия');
        caption.toggleClass('lab-no-releases',!releaseCount);
        shell.toggleClass('lab-empty',!releaseCount&&!rows.some(function(r){return r.tool;}));
        status.text([meta.page,meta.filterText,count?'Русская озвучка':''].filter(Boolean).join('   ·   '));
        displayDetails(null);
        content.empty();tools.empty();
        var top=rows.filter(function(r){return r.tool;});
        pending=rows.filter(function(r){return !r.tool;});
        toolCount=top.length;lastTool=Math.min(lastTool,Math.max(0,toolCount-1));
        items=[];
        total=toolCount+pending.length;
        function add(r,i){
          var label=$('<div class="selector lab-button" role="button"></div>');
          if(r.key||r.release)label.attr('data-lab-key',r.key||r.release.hash);
          if(r.tool){
            label.addClass('lab-tool').append(labIcon(r.key==='season'?'season':r.key==='quality'?'quality':'more'),$('<span></span>').text(r.tool));
            if(!r.more)label.append(labIcon('down'));
            if(typeof r.selected==='boolean')label.toggleClass('lab-selected',r.selected).attr('aria-pressed',String(r.selected));
            tools.append(label);
          }else if(r.release){
            var o=r.release, m=r.measurement, summary=releaseSummary(o);
            var left=$('<div class="lab-left"></div>');
            var desc=$('<div class="lab-meta"></div>');
            var tag=$('<div class="lab-tag"></div>').text(o.resolutionLabel||o.resolution||'—');
            if(o.ultra)tag.addClass('is-uhd');
            if(!o.resolution)tag.addClass('is-unknown').attr('aria-label','Разрешение не указано');
            var note=o.fileProblem?'Нет списка файлов':r.remembered?'Вы смотрели':r.opened?'Ранее открывали':'';
            if(note)desc.append($('<span class="lab-selected-mark"></span>').text(note+'   ·   '));
            desc.append(document.createTextNode([m?m.mbps.toFixed(1)+' Мбит/с':'',summary.info].filter(Boolean).join('   ·   ')));
            left.append($('<div class="lab-title"></div>').attr('title',o.title).text(summary.heading),desc);
            var source=$('<div class="lab-src"></div>').text(summary.source||'—');
            var size=$('<div class="lab-stat lab-size"></div>').text(o.size||'—');
            var amount=seedText(o.seedKnown===false?null:o.seeds);
            var seeds=$('<div class="lab-stat lab-seeds"></div>').toggleClass('is-empty',!o.seeds).append(labIcon('seed'),amount);
            label.addClass('lab-row').attr('aria-label',[o.title,summary.source,o.size,'Сиды '+amount].join(', ')).append(tag,left,source,size,seeds);
          }else{
            label.addClass('lab-bottom');
            if(r.key==='lab-continue'){
              label.addClass('lab-continue').append($('<span class="lab-play"></span>').append(labIcon('play')),$('<span></span>').text(r.t));
              if(r.resumeRelease)label.append($('<span class="lab-tag"></span>').text(r.resumeRelease.resolutionLabel||'—'),labIcon('arrow'));
              if(r.progress>0&&r.progress<90)label.append($('<span class="lab-line"></span>').css('width',r.progress+'%'));
            }else label.text(r.t);
          }
          if(r.release||r.resumeRelease)label.on('hover:long',function(){moved=true;displayDetails(detailRow?null:label,rowDetails(r));});
          if(!r.tool){
            var next=i+1;
            while(next<Math.min(total,i+pageSize+1)&&!items[next])next++;
            if(items[next])label.insertBefore(items[next]);else content.append(label);
          }
          if(!r.tool)label.css('top',((i-toolCount)*stride)+'em');
          label.on('hover:focus',function(){if(!focusing)moved=true;if(detailRow&&detailRow!==label)displayDetails(null);if(focusing)return;repaint(i);if(i>=toolCount)keepVisible(label);});
          label.on('hover:enter',function(){if(detailRow){displayDetails(null);return;}moved=true;repaint(i);if(r.f)r.f();});
          items[i]=label;
        }
        top.forEach(add);
        var from=-1, to=-1;
        content.css('height',(pending.length*stride+.5)+'em');
        makeWindow=function(index){
          var begin=Math.max(0,Math.min(Math.floor((index-8)/8)*8,pending.length-pageSize));
          var end=Math.min(begin+pageSize,pending.length);
          if(from===begin&&to===end)return;
          for(var j=from;j>=0&&j<to;j++){
            if(j<begin||j>=end){var k=j+toolCount;if(items[k]){items[k].remove();delete items[k];}}
          }
          for(var k=begin;k<end;k++)if(!items[k+toolCount])add(pending[k],k+toolCount);
          from=begin;to=end;
        };
        if(scrollListener)viewport[0].removeEventListener('scroll',scrollListener);
        scrollListener=function(){
          if(scrollFrame!==null||disposed)return;
          scrollFrame=root.requestAnimationFrame(function(){
            scrollFrame=null;
            if(disposed||!pending.length||!makeWindow||!viewport[0].isConnected)return;
            var v=viewport[0], rowHeight=content[0].offsetHeight/(pending.length+.5/stride);
            if(!rowHeight)return;
            var index=Math.floor(v.scrollTop/rowHeight);
            if(index>=from+12||index<from)makeWindow(index+5);
          });
        };
        viewport[0].addEventListener('scroll',scrollListener,{passive:true});
        var oldTool=!reset&&oldKey?top.findIndex(function(r){return r.key===oldKey;}):-1;
        var prev=reset?-1:pending.findIndex(function(r){return rowKey(r)===oldKey;});
        var preferred=!meta.reset&&meta.preferred?pending.findIndex(function(r){return rowKey(r)===meta.preferred;}):-1;
        var chosen=prev>=0?prev:preferred>=0?preferred:0;
        makeWindow(chosen);
        last=oldTool>=0?oldTool:pending.length?toolCount+chosen:0;
        if(reset)viewport[0].scrollTop=0;
        else if(meta.progressive){
          var anchor=pending.findIndex(function(r){return oldAnchorKey&&rowKey(r)===oldAnchorKey;});
          var height=pending.length?content[0].offsetHeight/(pending.length+.5/stride):0;
          var resolvedIndex=oldIndex>=0&&prev>=0?prev:anchor;
          var priorIndex=oldIndex>=0&&prev>=0?oldIndex:oldAnchor;
          if(resolvedIndex>=0&&height&&oldStride)viewport[0].scrollTop=Math.max(0,oldScroll+(resolvedIndex-priorIndex)*height);
          else viewport[0].scrollTop=oldScroll;
        }
        repaint(last);
        planLayout();
      }
      var queuedDraw=null;
      Screen.update=function(title,rows,meta){
        var current=ctl.enabled&&ctl.enabled();
        if(meta&&meta.progressive&&(detailRow||!Screen.isActive()||current&&current.name!=='content'||
            L.Select&&typeof L.Select.opened==='function'&&L.Select.opened())){
          queuedDraw=[title,rows,meta];return;
        }
        queuedDraw=null;draw(title,rows,meta);
        if(started)setup();
      };
      Screen.isActive=function(){
        var current=L.Activity&&typeof L.Activity.active==='function'?L.Activity.active():null;
        return !disposed&&(current?current.labScreen===Screen:started);
      };
      this.create=function(){draw(Screen.title,Screen.rows,Screen.meta);return frame;};
      this.render=function(){return frame;};
      this.start=function(){started=true;layout();setup();planLayout();};
      this.pause=function(){started=false;};
      this.stop=function(){started=false;};
      this.destroy=function(){disposed=true;started=false;if(scrollFrame!==null){root.cancelAnimationFrame(scrollFrame);scrollFrame=null;}Screen.dead=true;queuedDraw=null;Screen.rows=[];Screen.update=null;pending=[];items=[];painted=null;makeWindow=null;if(scrollListener)viewport[0].removeEventListener("scroll",scrollListener);if(Screen.onDestroy)Screen.onDestroy();clearTimeout(layoutTimer);root.removeEventListener('resize',planLayout);frame.remove();};
    });
    return true;
  }
