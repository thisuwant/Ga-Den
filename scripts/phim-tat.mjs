// Dựng phím tắt GaDenSoDo cho app Phím tắt trên iPhone: đọc nhịp tim, kcal, ôxi của hôm nay rồi chép vào bảng nhớ tạm.
//   node scripts/phim-tat.mjs            ghi bản chưa ký ra tam/GaDenSoDo.plist
//   node scripts/phim-tat.mjs --ky       ký qua dịch vụ miễn phí Shortcuty rồi ghi web/GaDenSoDo.shortcut (iPhone chỉ nhận file đã ký)
// Những điều đã thử trên iPhone giả lập iOS 26.2, đừng đổi nếu chưa thử lại:
// - Tên loại số đo là tên gốc iPhone lưu: Heart Rate, Active Calories, Oxygen Saturation. "Active Energy", "Blood Oxygen" thì không nhận.
// - Bộ lọc Ngày bắt đầu chỉ lọc được theo cả ngày. Lọc 90 phút hay 3 giờ vẫn ra số của cả ngày, nên lấy cả ngày rồi để app tự tách buổi.
// - Nhóm nhịp tim theo phút hay theo ngày thì ra tổng, không ra trung bình, nên nhịp tim phải lấy từng lần đo. Kcal thì nhóm theo phút được.
// - Chép nhiều số sức khỏe cần bật công tắc trong Cài đặt của app Phím tắt, không thì iPhone chặn ("trying to share 241 Health items").
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const TEN = 'GaDenSoDo'; // iPhone đặt tên phím tắt theo tên file, nên tên file cũng là tên này
const GOC = resolve(dirname(fileURLToPath(import.meta.url)), '..'), VAT = '\ufffc';
const ma = n => `6A0DE000-0000-4000-8000-${String(n).padStart(12, '0')}`; // mã cố định để dựng lại ra đúng một file
const [NHIP, KCAL, OXY, CHU, CHEP, HET] = [1, 2, 3, 4, 5, 6].map(ma);
const lenh = (ten, ts) => ({ WFWorkflowActionIdentifier: 'is.workflow.actions.' + ten, WFWorkflowActionParameters: ts });
const tim = (UUID, loai, them) => lenh('filter.health.quantity', {
  UUID,
  WFContentItemFilter: { Value: { WFActionParameterFilterPrefix: 1, WFContentPredicateBoundedDate: false, WFActionParameterFilterTemplates: [
    { Operator: 4, Property: 'Type', Removable: false, Values: { Enumeration: { Value: loai, WFSerializationType: 'WFStringSubstitutableState' } } },
    { Operator: 1002, Property: 'Start Date', Removable: true, Values: { Number: 7, Unit: 16 } } // là hôm nay
  ] }, WFSerializationType: 'WFContentPredicateTableTemplate' }, ...them
});
// một thuộc tính của cả danh sách, mỗi mẫu một dòng, không cần lặp nên chạy nhanh
const cot = (OutputUUID, PropertyName) => ({ Type: 'ActionOutput', OutputUUID, OutputName: 'Health Samples', Aggrandizements: [
  { Type: 'WFPropertyVariableAggrandizement', PropertyName },
  ...(PropertyName === 'Start Date' ? [{ Type: 'WFDateFormatVariableAggrandizement', WFDateFormatStyle: 'ISO 8601', WFISO8601IncludeTime: true }] : [])
] });
const chu = manh => { let string = ''; const attachmentsByRange = {}; for (const m of manh) if (typeof m === 'string') string += m; else { attachmentsByRange[`{${string.length}, 1}`] = m; string += VAT } return { Value: { string, attachmentsByRange }, WFSerializationType: 'WFTextTokenString' } };

export const phimtat = {
  WFWorkflowActions: [
    tim(NHIP, 'Heart Rate', { WFContentItemSortProperty: 'Start Date', WFContentItemSortOrder: 'Oldest First' }),
    tim(KCAL, 'Active Calories', { WFHKSampleFilteringGroupBy: 'Minute', WFHKSampleFilteringFillMissing: false }),
    tim(OXY, 'Oxygen Saturation', { WFContentItemSortProperty: 'Start Date', WFContentItemSortOrder: 'Latest First', WFContentItemLimitEnabled: true, WFContentItemLimitNumber: 1 }),
    lenh('gettext', { UUID: CHU, WFTextActionText: chu(['NHIP\n', cot(NHIP, 'Value'), '\nGIO\n', cot(NHIP, 'Start Date'), '\nKCAL\n', cot(KCAL, 'Value'), '\nGIOK\n', cot(KCAL, 'Start Date'), '\nOXY\n', cot(OXY, 'Value')]) }),
    lenh('setclipboard', { UUID: CHEP, WFInput: { Value: { Type: 'ActionOutput', OutputUUID: CHU, OutputName: 'Text' }, WFSerializationType: 'WFTextTokenAttachment' } }),
    lenh('nothing', { UUID: HET }) // không trả gì ra ngoài, nên iPhone khỏi hỏi thêm một câu
  ],
  WFWorkflowClientVersion: '4046.0.2.1.102', WFWorkflowMinimumClientVersion: 900, WFWorkflowMinimumClientVersionString: '900',
  WFWorkflowIcon: { WFWorkflowIconStartColor: 463140863, WFWorkflowIconGlyphNumber: 59765 },
  WFWorkflowImportQuestions: [], WFWorkflowInputContentItemClasses: [], WFWorkflowOutputContentItemClasses: [], WFWorkflowTypes: [],
  WFWorkflowHasOutputFallback: false, WFWorkflowHasShortcutInputVariables: false
};
const an = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const xml = v => typeof v === 'boolean' ? `<${v}/>` : typeof v === 'number' ? `<integer>${v}</integer>` : typeof v === 'string' ? `<string>${an(v)}</string>` : Array.isArray(v) ? `<array>${v.map(xml).join('')}</array>` : `<dict>${Object.entries(v).map(([k, x]) => `<key>${an(k)}</key>${xml(x)}`).join('')}</dict>`;
export const plist = () => `<?xml version="1.0" encoding="UTF-8"?>\n<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">\n<plist version="1.0">${xml(phimtat)}</plist>\n`;

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (process.argv.includes('--ky')) {
    // gọi bằng curl: trang ký chặn fetch của Node, và xin đừng gọi dồn dập
    const b = execFileSync('curl', ['-sS', '-m', '60', '-H', 'Content-Type: application/json', '--data-binary', '@-', 'https://sign.shortcuty.app/sign'], { input: JSON.stringify({ shortcutName: TEN, shortcut: plist() }), maxBuffer: 1 << 24 });
    if (b.subarray(0, 4).toString() !== 'AEA1') { console.error('Ký không được:', b.subarray(0, 300).toString()); process.exit(1) }
    writeFileSync(resolve(GOC, 'web/GaDenSoDo.shortcut'), b); console.log('Đã ký', b.length, 'byte');
  } else { const D = process.env.RA || resolve(GOC, 'tam'); mkdirSync(D, { recursive: true }); writeFileSync(resolve(D, 'GaDenSoDo.plist'), plist()); console.log('Đã ghi', resolve(D, 'GaDenSoDo.plist')) }
}
