/**
 * Is this page open inside the EduFlow app from Google Play?
 *
 * WHY IT MATTERS. Google Play's Payments policy does not let an app sell its
 * own digital service (plans, seat packs) through anything but Play Billing,
 * and does not let it point people to another way to pay. EduFlow's plans are
 * paid by UPI over WhatsApp, so inside the Play app every price, plan, seat
 * pack and "upgrade" is hidden. The website is unchanged.
 *
 * HOW IT KNOWS. The Android app (android/, a Trusted Web Activity) opens
 * `/login?src=play`, and Chrome also reports the app as the page's referrer
 * (`android-app://<package>`). Either one marks the tab in sessionStorage,
 * which belongs to that one tab, so the mark lasts while the owner moves
 * around the app and never leaks into an ordinary browser tab.
 *
 * The script runs in <head> before anything is drawn and sets
 * `data-play-app` on <html>. CSS then hides everything marked
 * `data-pay-ui` and shows everything marked `data-play-only`
 * (app/globals.css), so nothing to do with paying flashes on screen.
 */
export const PLAY_APP_PACKAGE = "in.co.nexvoratechnologies.eduflow";
export const PLAY_APP_KEY = "ef-play-app";

export const PLAY_APP_SCRIPT = `try{var s=sessionStorage;if(new URLSearchParams(location.search).get('src')==='play'||document.referrer.indexOf('android-app://${PLAY_APP_PACKAGE}')===0)s.setItem('${PLAY_APP_KEY}','1');if(s.getItem('${PLAY_APP_KEY}')==='1')document.documentElement.setAttribute('data-play-app','')}catch(e){}`;
