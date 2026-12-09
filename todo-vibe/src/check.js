class UserError extends Error {}

function cleanTitle(text) {
  const title = (text || '').trim();
  if (title === '') throw new UserError('Tên việc không được rỗng.');
  return title;
}

function parseId(text) {
  if (!/^\d+$/.test(text || '')) throw new UserError(`Số việc không hợp lệ: "${text || ''}".`);
  return Number(text);
}

function isRealDate(text) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text);
  if (!match) return false;
  const [year, month, day] = [Number(match[1]), Number(match[2]), Number(match[3])];
  const date = new Date(0);
  date.setUTCHours(0, 0, 0, 0);
  date.setUTCFullYear(year, month - 1, day);
  return date.getUTCFullYear() === year
    && date.getUTCMonth() === month - 1
    && date.getUTCDate() === day;
}

module.exports = { UserError, cleanTitle, parseId, isRealDate };
