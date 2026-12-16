const form = document.querySelector('form');
const fields = [...form.querySelectorAll('input,textarea')];
const feedback = form.querySelector('[role=status]');
const instructions = feedback.textContent;
const copyButton = document.querySelector('#copy');
const copyStatus = document.querySelector('#copied');
let copyTimer;
copyButton.addEventListener('click', async () => {
  const address = document.querySelector('#email-link');
  clearTimeout(copyTimer);
  try {
    await navigator.clipboard.writeText(address.textContent);
    copyStatus.textContent = '주소를 복사했습니다.';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(address);
    getSelection().removeAllRanges();
    getSelection().addRange(range);
    copyStatus.textContent = '선택된 주소를 직접 복사해주세요.';
  }
  copyTimer = setTimeout(() => copyStatus.textContent = '', 4500);
});
const required = {name:'이름을 입력해주세요.', email:'이메일을 입력해주세요.', message:'메시지를 입력해주세요.'};

function validate(field) {
  let error = field.value.trim() ? '' : required[field.name];
  if (!error && field.type === 'email' && (!field.validity.valid || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(field.value))) {
    error = '이메일 형식을 확인해주세요.';
  }
  field.setAttribute('aria-invalid', String(Boolean(error)));
  document.getElementById(field.id + '-error').textContent = error;
  return !error;
}
fields.forEach(field => field.addEventListener('input', () => {
  feedback.textContent = instructions;
  validate(field);
}));
form.addEventListener('submit', event => {
  event.preventDefault();
  const invalid = fields.filter(field => !validate(field));
  if (invalid.length) {
    invalid[0].focus();
    return;
  }
  const {name,email,message} = Object.fromEntries(new FormData(form));
  const subject = encodeURIComponent(`[포트폴리오] ${name.trim()}님의 문의`);
  const body = encodeURIComponent(`${message.trim()}\n\n${name.trim()}\n${email.trim()}`);
  feedback.textContent = '메일 앱에서 전송을 완료해주세요. 앱이 열리지 않으면 이메일 주소를 복사해 직접 보내주세요.';
  location.href = document.querySelector('#email-link').href + '?subject=' + subject + '&body=' + body;
});
