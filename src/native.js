// Báo hết giờ nghỉ bằng thông báo của iPhone, kể cả khi khoá màn hình
import {Capacitor} from '@capacitor/core';
import {LocalNotifications as N} from '@capacitor/local-notifications';
const ID = 60;
let turn = 0;
if (Capacitor.isNativePlatform()) window.NGHI = async (giay, bai) => {
  const mine = ++turn;
  try {
    await N.cancel({notifications: [{id: ID}]});
    if (!giay) return;
    const het = Date.now() + giay * 1000;
    if ((await N.requestPermissions()).display !== 'granted') return;
    if (mine !== turn || het <= Date.now()) return;
    await N.schedule({notifications: [{id: ID, title: 'Hết giờ nghỉ', body: 'Vào set tiếp: ' + bai, sound: 'default', schedule: {at: new Date(het)}}]});
  } catch (e) { console.warn('Không đặt được thông báo', e); }
};
