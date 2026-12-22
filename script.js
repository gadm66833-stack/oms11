let total = 0;
const count = document.getElementById('count');
document.getElementById('countBtn').addEventListener('click', () => {
  total += 1;
  count.textContent = total;
});
document.getElementById('resetBtn').addEventListener('click', () => {
  total = 0;
  count.textContent = total;
});
document.getElementById('shareBtn').addEventListener('click', async () => {
  const note = document.getElementById('shareNote');
  const shareData = {title: document.title, text: 'صدقة جارية على روح هاني المحفوضي وأحمد هاني المحفوضي'};
  try {
    if (navigator.share) {
      await navigator.share(shareData);
    } else {
      await navigator.clipboard.writeText(window.location.href);
      note.textContent = 'تم نسخ رابط الموقع. يمكنك إرساله لمن تحب.';
    }
  } catch (e) {
    note.textContent = 'يمكنك نسخ رابط الموقع ومشاركته مع الآخرين.';
  }
});
