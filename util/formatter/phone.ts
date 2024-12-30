export function formatPhoneNumber(phoneNumberString: string, locale?: string) {
  const match = phoneNumberString.match(/^(0|)?(9)(\d{2})(\d{3})(\d{4})$/);
  if (match) {
    if (locale) {
      return [
        Number(match[1]).toLocaleString(locale).replaceAll('٬', ''),
        Number(match[2]).toLocaleString(locale).replaceAll('٬', ''),
        Number(match[3]).toLocaleString(locale).replaceAll('٬', ''),
        '-',
        Number(match[4]).toLocaleString(locale).replaceAll('٬', ''),
        '-',
        Number(match[5]).toLocaleString(locale).replaceAll('٬', ''),
      ].join('');
    } else {
      return [match[1], match[2], '-', match[3], '-', match[4]].join('');
    }
  }
  return null;
}
