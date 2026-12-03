// Eye direction is preview only; only a distinct long-close-and-reopen can confirm.
export function createEyeSignal(){let since=null,ready=false,side='',sideAt=0,preview='';return {
 reset(){since=null;ready=false;side='';sideAt=0;preview=''},
 update({now,tracked,closed,direction}){if(!tracked){this.reset();return {lost:true}};if(closed===null){since=null;ready=false;return {}};if(closed){if(since===null)since=now;if(now-since>=450)ready=true;return {}}let confirm=ready;since=null;ready=false;if(direction!==side){side=direction;sideAt=now}let selected='';if(side&&side!==preview&&now-sideAt>=700){preview=side;selected=side}return {preview:selected,confirm}}
}}
