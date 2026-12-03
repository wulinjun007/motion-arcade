// Layout only: keep existing controls and media nodes, handlers and captions intact.
window.addEventListener('load',()=>{
 const main=document.querySelector('.game-main'), stage=document.querySelector('#stage'); if(!main||!stage)return;
 const mode=document.querySelector('#mode'), cameraStatus=document.querySelector('#cameraStatus');
 const status=document.createElement('div');status.className='play-input-status';status.append(mode,cameraStatus);
 const hud=document.createElement('div');hud.className='play-hud';hud.setAttribute('aria-live','polite');hud.append(document.querySelector('#prompt'),document.querySelector('#message'));
 main.insertBefore(status,document.querySelector('.input-toolbar'));main.insertBefore(hud,document.querySelector('.input-toolbar'));
 const actions=document.querySelector('.actions'),direction=document.querySelector('.direction'),stats=document.querySelector('.stats'),feedback=document.querySelector('#feedback');
 hud.after(stage);stage.after(stats,feedback,actions,direction);
 const settings=document.createElement('details');settings.className='play-settings';settings.innerHTML='<summary>输入、校准、教程与设置</summary>';
 const toolbar=document.querySelector('.input-toolbar'), video=document.querySelector('#video'), guide=document.querySelector('.tutorial'), panel=document.querySelector('.panel');
 const toggles=[...main.querySelectorAll(':scope > button.btn.secondary')];
 settings.append(toolbar,video,...toggles,panel,guide);direction.after(settings);
 const remote=document.querySelector('#remote');if(remote&&!remote.classList.contains('hide')){const remotePanel=document.createElement('details');remotePanel.className='remote-panel';remotePanel.open=true;remotePanel.innerHTML='<summary>双端连接与恢复</summary>';remotePanel.append(remote);settings.before(remotePanel)}
});
