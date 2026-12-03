// Optional no-server invitation layer. The existing WebRTC state machine stays authoritative.
const $ = (id) => document.getElementById(id);
const offer = $('offer');
const answer = $('answer');
const input = $('incoming');
const output = $('outgoing');
const copyInvite = $('copyInvite');
const copyAnswer = $('copyAnswer');
const inviteText = $('inviteLink');
const info = $('inviteStatus');
const loopback = () => ['localhost', '127.0.0.1', '[::1]', '::1'].includes(location.hostname);

function readSignal(text, expected = 'offer') {
  if (typeof text !== 'string' || text.length > 20000 || !/^[A-Za-z0-9+/=]+$/.test(text)) throw new Error('邀请信息无效或太长');
  const value = JSON.parse(decodeURIComponent(escape(atob(text))));
  if (value.type !== expected || typeof value.sdp !== 'string' || !value.sdp || value.sdp.length > 15000 || typeof value.generation !== 'string' || !value.generation || value.generation.length > 128) throw new Error('连接信息不完整');
  return value;
}

const createOffer = offer.onclick;
offer.onclick = async (event) => {
  copyInvite.disabled = true;
  inviteText.value = '';
  output.value = '';
  offer.disabled = true;
  info.textContent = '正在生成连接信息，请保持本页打开。';
  try {
    await createOffer.call(offer, event);
    readSignal(output.value);
    const url = new URL(location.href);
    url.hash = new URLSearchParams({invite: output.value}).toString();
    inviteText.value = url.href;
    copyInvite.disabled = false;
    info.textContent = loopback() ? '当前地址只在本机可用；异机请先使用双方均可访问的 HTTPS 页面。保持本页打开。' : '邀请链接已生成。复制给对方，并保持本页打开，等待对方发回应答。';
  } catch {
    info.textContent = '邀请链接未生成。请查看下方连接状态，或重试。';
  } finally { offer.disabled = false; }
};

const createAnswer = answer.onclick;
answer.onclick = async (event) => {
  copyAnswer.disabled = true;
  output.value = '';
  answer.disabled = true;
  try {
    await createAnswer.call(answer, event);
    readSignal(output.value, 'answer');
    copyAnswer.disabled = false;
    info.textContent = '应答已生成。复制应答并私下发给发起方，等待双方连接。';
  } catch {
    info.textContent = '应答未生成。请查看下方连接状态，或请对方重新发送邀请。';
  } finally { answer.disabled = false; }
};

copyAnswer.onclick = async () => {
  if (!output.value) return;
  try {
    await navigator.clipboard.writeText(output.value);
    info.textContent = '应答已复制。请私下发回发起方，并保持本页打开。';
  } catch {
    output.focus();
    output.select();
    info.textContent = '无法自动复制，请手动复制已选中的应答并发回发起方。';
  }
};

copyInvite.onclick = async () => {
  if (!inviteText.value) return;
  try {
    await navigator.clipboard.writeText(inviteText.value);
    info.textContent = loopback() ? '已复制，但当前地址只在本机可用；异机请先使用双方均可访问的 HTTPS 页面。' : '已复制。请私下发给对方；保持本页打开，等待对方发回应答。';
  } catch {
    inviteText.focus();
    inviteText.select();
    info.textContent = loopback() ? '无法自动复制，请手动复制已选内容。当前地址只在本机可用；异机请先使用双方均可访问的 HTTPS 页面。' : '无法自动复制，请手动复制已选中的邀请链接并私下发送。';
  }
};

// Remove signal from the address immediately, then require a deliberate click before connecting.
function handleInvite() {
 const params = new URLSearchParams(location.hash.slice(1));
 if (params.has('invite')) {
  const incoming = params.get('invite');
  params.delete('invite');
  const remaining = params.toString();
  history.replaceState(null, '', location.pathname + location.search + (remaining ? '#' + remaining : ''));
  copyAnswer.disabled = true;
  copyInvite.disabled = true;
  inviteText.value = '';
  output.value = '';
  try {
    readSignal(incoming);
    input.value = incoming;
    const details = $('remote').closest('details');
    if (details) details.open = true;
    info.textContent = '已填入邀请信息。请点击“粘贴信息并生成应答”，把应答私下发回发起方；对方需要保持原页面打开。';
    answer.focus();
  } catch {
    input.value = '';
    info.textContent = '邀请链接无效，请对方重新生成并发送。';
  }
 }
}
handleInvite();
window.addEventListener('hashchange', handleInvite);
