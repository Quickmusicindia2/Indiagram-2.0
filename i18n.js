const LANG_STORAGE_KEY = 'qg_app_lang';

const EN_TO_HI = {
  // Navigation & Top Headers
  'Home': 'होम',
  'Reels': 'रील्स',
  'Messages': 'संदेश',
  'Search': 'खोजें',
  'Profile': 'प्रोफ़ाइल',
  'Activity': 'गतिविधि',
  'Discover': 'खोजें',
  'Create': 'बनाएँ',
  'Settings': 'सेटिंग्स',
  'Settings and privacy': 'सेटिंग्स और गोपनीयता',
  'Account': 'अकाउंट',
  'Account privacy': 'अकाउंट गोपनीयता',
  'About': 'परिचय',
  'Language': 'भाषा',
  'App display language (English / Hindi)': 'ऐप की भाषा चुनें (अंग्रेज़ी / हिन्दी)',
  'Choose your preferred app language': 'अपनी पसंदीदा ऐप भाषा चुनें',

  // Auth & Login
  'Log in': 'लॉग इन',
  'Log out': 'लॉग आउट',
  'Create an account': 'नया अकाउंट बनाएँ',
  'Create new account': 'नया अकाउंट बनाएँ',
  'Continue with Google': 'Google से जारी रखें',
  'Forgot password?': 'पासवर्ड भूल गए?',
  'Back to log in': 'लॉग इन पर वापस जाएँ',
  'Already have an account? Log in': 'क्या पहले से अकाउंट है? लॉग इन करें',
  'Already have an account? Log in.': 'क्या पहले से अकाउंट है? लॉग इन करें।',
  "Don't have an account? Create an account.": 'अकाउंट नहीं है? नया अकाउंट बनाएँ।',
  'Log in to see photos and stories from your friends.': 'अपने दोस्तों की फ़ोटो और स्टोरी देखने के लिए लॉग इन करें।',
  'Log in to see photos, reels and stories from your friends.': 'अपने दोस्तों की फ़ोटो, रील्स और स्टोरी देखने के लिए लॉग इन करें।',
  'Create an account to see photos and stories from your friends.': 'दोस्तों की फ़ोटो और स्टोरी देखने के लिए अकाउंट बनाएँ।',
  'Sign up to see photos and reels from your friends.': 'दोस्तों की फ़ोटो और रील्स देखने के लिए साइन अप करें।',
  'Email address': 'ईमेल पता',
  'Email address or Username': 'ईमेल पता या यूज़रनेम',
  'Username or email address': 'यूज़रनेम या ईमेल पता',
  'Password': 'पासवर्ड',
  'Password (min 8 chars)': 'पासवर्ड (कम से कम 8 अक्षर)',
  'Full Name': 'पूरा नाम',
  'Your full name': 'आपका पूरा नाम',
  'Username': 'यूज़रनेम',
  'OR': 'या',
  'Trouble logging in?': 'लॉग इन में समस्या?',
  'Send Reset Verification': 'रीसेट लिंक भेजें',
  'Logging in...': 'लॉग इन हो रहा है...',
  'Continue to IndiaGram →': 'IndiaGram में आगे बढ़ें →',

  // Settings & Sub-menus
  'VIP Support, Privacy, Trust Shield, Blocked, Disable & Delete': 'वीआईपी सपोर्ट, गोपनीयता, ट्रस्ट शील्ड, ब्लॉक, बंद व हटाना',
  'Share IndiaGram App': 'IndiaGram ऐप साझा करें',
  'Invite friends with direct APK & Web Download link': 'सीधे APK व वेब डाउनलोड लिंक से दोस्तों को आमंत्रित करें',
  'Share Link': 'लिंक साझा करें',
  'Subscription Plans': 'सदस्यता प्लान',
  'Standard Account': 'सामान्य अकाउंट',
  'View Plans': 'प्लान देखें',
  'Appearance (Theme)': 'दिखावट (थीम)',
  '☀️ Light Mode': '☀️ लाइट मोड',
  '🌙 Dark Mode': '🌙 डार्क मोड',
  'Light Mode': 'लाइट मोड',
  'Dark Mode': 'डार्क मोड',
  'Report a problem': 'समस्या की रिपोर्ट करें',
  'Report': 'रिपोर्ट करें',
  'Archive': 'संग्रह (आर्काइव)',
  'Close Friends': 'करीबी दोस्त',
  'Saved Collections': 'सहेजे गए संग्रह',
  'QR / Nametag': 'क्यूआर / नेमटैग',
  'Privacy Policy, Terms, Data Deletion & App Version': 'गोपनीयता नीति, शर्तें, डेटा हटाना व ऐप संस्करण',
  'Priority VIP Support': 'प्राथमिकता वीआईपी सपोर्ट',
  'Direct 1-on-1 support chat with Admin': 'एडमिन के साथ सीधी 1-ऑन-1 सपोर्ट चैट',
  'Chat Now': 'अभी चैट करें',
  'Choose Public or Private account': 'सार्वजनिक या निजी अकाउंट चुनें',
  'Public': 'सार्वजनिक',
  'Private': 'निजी',
  'Public 🌐': 'सार्वजनिक 🌐',
  'Private 🔒': 'निजी 🔒',
  'Public 🌐 ›': 'सार्वजनिक 🌐 ›',
  'Private 🔒 ›': 'निजी 🔒 ›',
  'Anyone on IndiaGram can view your posts, reels, and follow you directly.': 'IndiaGram पर कोई भी आपकी पोस्ट और रील्स देख सकता है तथा आपको सीधे फ़ॉलो कर सकता है।',
  'Only approved followers can see your photos, reels, and stories.': 'केवल आपके द्वारा स्वीकृत फ़ॉलोअर्स ही आपकी फ़ोटो, रील्स और स्टोरी देख सकते हैं।',
  'Selected ✓': 'चयनित ✓',
  'Select': 'चुनें',
  'Identity & Trust Shield': 'पहचान और ट्रस्ट शील्ड',
  'Verification status & account protection': 'सत्यापन स्थिति और अकाउंट सुरक्षा',
  'Check': 'जाँचें',
  'Deactivation or deletion': 'निष्क्रिय करना या स्थायी रूप से हटाना',
  'Temporarily disable or permanently delete account': 'अकाउंट अस्थायी रूप से बंद करें या हमेशा के लिए हटाएँ',
  'Manage': 'प्रबंधित करें',
  'Blocked accounts': 'ब्लॉक किए गए अकाउंट',
  'Privacy Policy': 'गोपनीयता नीति',
  'Terms of Service': 'सेवा की शर्तें',
  'Data Deletion Policy': 'डेटा हटाने की नीति',
  'Version': 'संस्करण',
  'Open': 'खोलें',
  'Open ›': 'खोलें ›',
  'View': 'देखें',
  'View ↗': 'देखें ↗',
  'Show': 'दिखाएँ',

  // Deactivation / Deletion Modal
  '⏸️ Deactivation or Deletion': '⏸️ निष्क्रिय करना या हटाना',
  'Choose whether to temporarily disable your IndiaGram account or permanently delete it, just like Instagram.': 'चुनें कि आप अपना IndiaGram अकाउंट अस्थायी रूप से बंद करना चाहते हैं या स्थायी रूप से हटाना चाहते हैं।',
  'Deactivate account': 'अकाउंट निष्क्रिय करें',
  'Temporary': 'अस्थायी',
  'Deactivating your account is temporary. Your profile, posts, reels, and stories will be hidden until you log back in to reactivate anytime.': 'अकाउंट निष्क्रिय करना अस्थायी है। जब तक आप दोबारा लॉग इन नहीं करते, आपकी प्रोफ़ाइल, पोस्ट, रील्स और स्टोरी सभी से छुपी रहेंगी।',
  'Reason: Just need a break': 'कारण: बस थोड़ा ब्रेक चाहिए',
  'Reason: Too busy / distracting': 'कारण: बहुत व्यस्त / ध्यान भटकता है',
  'Reason: Privacy concerns': 'कारण: गोपनीयता की चिंता',
  'Reason: Want to remove something': 'कारण: कुछ हटाना चाहता हूँ',
  'Reason: Something else': 'कारण: कोई अन्य कारण',
  'Temporarily Disable Account': 'अकाउंट अस्थायी रूप से बंद करें',
  'Disabling account...': 'अकाउंट बंद हो रहा है...',
  'Delete account': 'अकाउंट हटाएँ',
  'Permanent': 'स्थायी',
  'Deleting your account is permanent. When you delete your IndiaGram account, your profile, photos, reels, stories, and login access will be permanently removed.': 'अकाउंट हटाना स्थायी है। इसके बाद आपकी प्रोफ़ाइल, फ़ोटो, रील्स, स्टोरी और लॉग इन एक्सेस हमेशा के लिए हट जाएँगे।',
  'Delete Account Permanently': 'अकाउंट स्थायी रूप से हटाएँ',
  'Deleting account...': 'अकाउंट हटाया जा रहा है...',

  // Verified Plans & Insights
  '✓ IndiaGram Subscription Plans': '✓ IndiaGram सदस्यता प्लान',
  'Free Review': 'निःशुल्क समीक्षा',
  'Starter Verified Badge': 'स्टार्टर सत्यापित बैज',
  'Free Application': 'निःशुल्क आवेदन',
  'Identity & creator authenticity badge reviewed by IndiaGram team': 'IndiaGram टीम द्वारा पहचान व क्रिएटर प्रामाणिकता बैज की समीक्षा',
  'Apply for Starter Verification': 'स्टार्टर सत्यापन के लिए आवेदन करें',
  'Application Submitted ✓': 'आवेदन सबमिट हो गया ✓',
  'Play Billing Ready': 'Play बिलिंग तैयार',
  'Creator Pro Program': 'क्रिएटर प्रो प्रोग्राम',
  'Google Play Billing': 'Google Play बिलिंग',
  'Request Creator Pro Review': 'क्रिएटर प्रो समीक्षा का अनुरोध करें',
  'Remove / Cancel Verified Status': 'सत्यापित स्थिति हटाएँ / रद्द करें',
  'Apply for Creator Pro': 'क्रिएटर प्रो के लिए आवेदन करें',

  // Home Feed, Stories, Reels, Explore
  'Following': 'फ़ॉलो कर रहे हैं',
  'For you': 'आपके लिए',
  'Favorites': 'पसंदीदा',
  'Your story': 'आपकी स्टोरी',
  'Suggested for you': 'आपके लिए सुझाव',
  'See all': 'सभी देखें',
  'Follow': 'फ़ॉलो करें',
  'Follow back': 'वापस फ़ॉलो करें',
  'Requested': 'अनुरोध भेजा गया',
  'Unfollow': 'अनफ़ॉलो करें',
  'Friends': 'दोस्त',
  'Likes': 'पसंद',
  'Original Audio': 'मूल ऑडियो',
  'Tap to open in Reels': 'रील्स में खोलने के लिए टैप करें',
  'Watch Again': 'फिर से देखें',
  'Watch More Reels': 'और रील्स देखें',
  'Loading Reels...': 'रील्स लोड हो रही हैं...',
  'No Reels Yet': 'अभी कोई रील नहीं है',
  'No Friends Reels Yet': 'दोस्तों की अभी कोई रील नहीं है',
  'EXPLORE PUBLIC POSTS & REELS': 'सार्वजनिक पोस्ट व रील्स खोजें',
  'Search users or #hashtags...': 'यूज़र या #हैशटैग खोजें...',
  'No users found.': 'कोई यूज़र नहीं मिला।',
  'Follows you': 'आपको फ़ॉलो करता है',

  // Profile & Edit Profile
  'posts': 'पोस्ट',
  'followers': 'फ़ॉलोअर्स',
  'following': 'फ़ॉलोइंग',
  'Edit profile': 'प्रोफ़ाइल संपादित करें',
  'Share profile': 'प्रोफ़ाइल साझा करें',
  'Insights': 'इनसाइट्स',
  'Message': 'संदेश',
  'Block': 'ब्लॉक करें',
  'Unblock': 'अनब्लॉक करें',
  'New Highlight': 'नई हाइलाइट',
  'Highlight': 'हाइलाइट',
  'Edit picture or avatar': 'फ़ोटो या अवतार बदलें',
  'Name': 'नाम',
  'Bio': 'बायो',
  'Add pronouns (e.g. he/him)': 'सर्वनाम जोड़ें',
  'Link / Website': 'लिंक / वेबसाइट',
  'Links': 'लिंक्स',
  'Gender': 'लिंग',
  'Male': 'पुरुष',
  'Female': 'महिला',
  'Custom': 'कस्टम',
  'Write something about yourself...': 'अपने बारे में कुछ लिखें...',

  // Notifications & Inbox & Chat
  'FOLLOW REQUESTS': 'फ़ॉलो अनुरोध',
  'RECENT ACTIVITY': 'हाल की गतिविधि',
  'Accept': 'स्वीकार करें',
  'Primary': 'मुख्य',
  'General': 'सामान्य',
  'Requests': 'अनुरोध',
  'Channels': 'चैनल',
  'Search friends or groups...': 'दोस्त या ग्रुप खोजें...',
  'Your Note': 'आपका नोट',
  'New Message / Group Chat': 'नया संदेश / ग्रुप चैट',
  'Start Chat / Group': 'चैट / ग्रुप शुरू करें',
  'Message...': 'संदेश लिखें...',
  'Send message...': 'संदेश भेजें...',
  'Send': 'भेजें',
  'Typing...': 'लिख रहे हैं...',
  'Active now • Tap for info': 'अभी सक्रिय • जानकारी के लिए टैप करें',
  'Chat Details': 'चैट विवरण',
  'Active now': 'अभी सक्रिय',
  'Offline': 'ऑफ़लाइन',
  'Tap for details': 'विवरण के लिए टैप करें',
  'Offline • Tap for details': 'ऑफ़लाइन • विवरण के लिए टैप करें',
  '● Active now': '● अभी सक्रिय',
  '📹 Started a video call': '📹 वीडियो कॉल शुरू की',
  '📞 Started an audio call': '📞 ऑडियो कॉल शुरू की',
  '📹 Started a video call with the group': '📹 ग्रुप में वीडियो कॉल शुरू की',
  '📞 Started an audio call with the group': '📞 ग्रुप में ऑडियो कॉल शुरू की',
  'Call ended': 'कॉल समाप्त',
  '🎨 Chat Wallpapers & Theme': '🎨 चैट वॉलपेपर व थीम',
  'Best fit: 1080×1920 px': 'सही साइज़: 1080×1920 px',
  'Custom Wallpaper (From Gallery)': 'कस्टम वॉलपेपर (गैलरी से)',
  'Theme: Midnight Purple': 'थीम: मिडनाइट पर्पल',
  'Theme: Emerald Dark': 'थीम: एमराल्ड डार्क',
  'Reset Default Wallpaper': 'डिफ़ॉल्ट वॉलपेपर रीसेट करें',
  'Set Nickname': 'निकनेम सेट करें',
  'Audio Call': 'ऑडियो कॉल',
  'New Group': 'नया ग्रुप',
  'Vanish Mode': 'वैनिश मोड',
  'Video Call': 'वीडियो कॉल',
  'Calling...': 'कॉल हो रही है...',
  'Tap Accept to answer': 'उत्तर देने के लिए स्वीकार करें दबाएँ',
  'Back to Call': 'कॉल पर लौटें',

  // Create Post / Story / Reel / Live
  'New Post': 'नई पोस्ट',
  'New Reel': 'नई रील',
  'Add to story': 'स्टोरी में जोड़ें',
  'Live': 'लाइव',
  'POST': 'पोस्ट',
  'STORY': 'स्टोरी',
  'REEL': 'रील',
  'LIVE': 'लाइव',
  'Share': 'साझा करें',
  'Share Story': 'स्टोरी साझा करें',
  'Share Reel': 'रील साझा करें',
  'Save Draft': 'ड्राफ्ट सहेजें',
  'Save as Draft': 'ड्राफ्ट के रूप में सहेजें',
  'Drafts': 'ड्राफ्ट्स',
  'Drafts & Queue': 'ड्राफ्ट व कतार',
  'Drafts & Scheduled Posts': 'ड्राफ्ट और शेड्यूल पोस्ट',
  'Write a caption...': 'कैप्शन लिखें...',
  'Write a caption and add #hashtags...': 'कैप्शन लिखें और #हैशटैग जोड़ें...',
  'Add a caption...': 'कैप्शन जोड़ें...',
  'Add a title...': 'शीर्षक जोड़ें...',
  'Add Location': 'स्थान जोड़ें',
  'Location': 'स्थान',
  'Add Music': 'संगीत जोड़ें',
  'Music': 'संगीत',
  'Choose Song': 'गाना चुनें',
  'No song selected': 'कोई गाना चयनित नहीं',
  'Filters': 'फ़िल्टर',
  'Adjust': 'समायोजित करें',
  'Crop': 'क्रॉप करें',
  'Trim': 'ट्रिम करें',
  'Speed': 'गति',
  'Text': 'टेक्स्ट',
  'Add Text': 'टेक्स्ट जोड़ें',
  'Audience': 'दर्शक',
  'Everyone': 'सभी',
  'Everyone 🌐': 'सभी 🌐',
  'Hide like count': 'लाइक गिनती छुपाएँ',
  'Hide share count': 'शेयर गिनती छुपाएँ',
  'Allow Remix': 'रीमिक्स की अनुमति दें',
  'Open Device Gallery': 'डिवाइस गैलरी खोलें',
  'Camera': 'कैमरा',
  'Retake': 'दोबारा लें',
  'Next →': 'अगला →',
  'Cancel': 'रद्द करें',
  'Confirm': 'पुष्टि करें',
  'Done': 'हो गया',
  'OK': 'ठीक है',
  'Reset': 'रीसेट करें',
  'Copy': 'कॉपी करें',
  'Copy link': 'लिंक कॉपी करें',
  'Save': 'सहेजें',
  'Delete': 'हटाएँ',
  'Find': 'खोजें',

  // Misc modals
  'Account Suspended': 'अकाउंट निलंबित',
  'This account has been banned by IndiaGram Administration.': 'यह अकाउंट IndiaGram प्रशासन द्वारा प्रतिबंधित कर दिया गया है।',
  'Account Temporarily Disabled': 'अकाउंट अस्थायी रूप से बंद है',
  'This account is currently disabled by its owner.': 'यह अकाउंट इसके मालिक द्वारा अस्थायी रूप से बंद किया गया है।',
  'User Not Found': 'यूज़र नहीं मिला',
  'Converting video (720p • 30fps)... 🎬': 'वीडियो बदला जा रहा है (720p • 30fps)... 🎬',
  'Converting 720p 30fps (H.265/H.264)...': '720p 30fps (H.265/H.264) में बदला जा रहा है...'
};

const SKIP_EXACT_IDS = new Set([
  'myName', 'myBio', 'upName', 'upBio', 'profTopUsername', 'upHeaderName',
  'chatPartnerName', 'hdrEmail', 'prioritySupportSub', 'bannedNoticeReason'
]);

const SKIP_SELECTOR = [
  'script', 'style', 'noscript', 'code', 'pre', 'svg',
  '[data-no-i18n]', '.textcard', '.caption b', '.qg-sug-name',
  '.posthead b', '.chat-msg-text', '.note-txt', '.ig-comment-txt'
].join(',');

let currentLang = 'en';
let observer = null;
let isApplying = false;
let pendingTimer = null;
let origDialogsInstalled = false;

export function getAppLanguage() {
  return currentLang;
}

function translateDynamicString(raw) {
  const s = String(raw || '');
  const trimmed = s.trim();
  if (!trimmed) return s;

  if (Object.prototype.hasOwnProperty.call(EN_TO_HI, trimmed)) {
    return s.replace(trimmed, EN_TO_HI[trimmed]);
  }

  let m;
  if ((m = trimmed.match(/^(\d[\d,]*)\s+likes?$/i))) {
    return s.replace(trimmed, `${m[1]} पसंद`);
  }
  if ((m = trimmed.match(/^(\d[\d,]*)\s+shares?$/i))) {
    return s.replace(trimmed, `${m[1]} शेयर`);
  }
  if ((m = trimmed.match(/^(\d[\d,]*)\s+views?$/i))) {
    return s.replace(trimmed, `${m[1]} बार देखा गया`);
  }
  if ((m = trimmed.match(/^View all (\d+) comments?$/i))) {
    return s.replace(trimmed, `सभी ${m[1]} टिप्पणियाँ देखें`);
  }
  if ((m = trimmed.match(/^(\d+)\s+mutuals?$/i))) {
    return s.replace(trimmed, `${m[1]} आपसी मित्र`);
  }
  if ((m = trimmed.match(/^Current Status:\s*(.+)$/i))) {
    return s.replace(trimmed, `वर्तमान स्थिति: ${translateDynamicString(m[1])}`);
  }
  if ((m = trimmed.match(/^Active\s+(\d+\s*[smhd]|just now)\s+ago(?:\s*•\s*Tap for details)?$/i))) {
    const unit = m[1].replace('s', ' सेकंड').replace('m', ' मिनट').replace('h', ' घंटे').replace('d', ' दिन');
    return s.replace(trimmed, `${unit} पहले सक्रिय`);
  }
  if ((m = trimmed.match(/^•\s*Tap for details$/i))) {
    return s.replace(trimmed, '• विवरण के लिए टैप करें');
  }
  return s;
}

function shouldSkipElement(el) {
  if (!el || el.nodeType !== 1) return false;
  if (SKIP_EXACT_IDS.has(el.id)) return true;
  if (el.closest && el.closest(SKIP_SELECTOR)) return true;
  return false;
}

function applyToTextNode(node, lang) {
  const parent = node.parentElement;
  if (!parent || shouldSkipElement(parent)) return;

  const curVal = node.nodeValue || '';
  if (node._qgOrigEn === undefined || (lang === 'hi' && translateDynamicString(curVal) !== curVal)) {
    node._qgOrigEn = curVal;
  }

  if (lang === 'en') {
    if (node.nodeValue !== node._qgOrigEn) {
      node.nodeValue = node._qgOrigEn;
    }
    return;
  }

  const orig = node._qgOrigEn;
  const translated = translateDynamicString(orig);
  if (translated !== orig && node.nodeValue !== translated) {
    node.nodeValue = translated;
  }
}

function applyToElementAttrs(el, lang) {
  if (shouldSkipElement(el)) return;
  if (el.hasAttribute('placeholder')) {
    if (el.dataset.qgOrigPlaceholder === undefined) {
      el.dataset.qgOrigPlaceholder = el.getAttribute('placeholder') || '';
    }
    const orig = el.dataset.qgOrigPlaceholder;
    el.setAttribute('placeholder', lang === 'hi' ? translateDynamicString(orig) : orig);
  }
  if (el.hasAttribute('title')) {
    if (el.dataset.qgOrigTitle === undefined) {
      el.dataset.qgOrigTitle = el.getAttribute('title') || '';
    }
    const orig = el.dataset.qgOrigTitle;
    el.setAttribute('title', lang === 'hi' ? translateDynamicString(orig) : orig);
  }
}

function syncLanguageButtonsUI() {
  const curBtn = document.getElementById('langCurrentBtn');
  const enBtn = document.getElementById('langEnBtn');
  const hiBtn = document.getElementById('langHiBtn');
  const isHi = currentLang === 'hi';
  if (curBtn) curBtn.textContent = isHi ? 'हिन्दी ›' : 'English ›';
  if (enBtn) {
    enBtn.textContent = isHi ? 'Select' : 'Selected ✓';
    enBtn.classList.toggle('active-state', !isHi);
  }
  if (hiBtn) {
    hiBtn.textContent = isHi ? 'चयनित ✓' : 'Select';
    hiBtn.classList.toggle('active-state', isHi);
  }
}

export function applyAppLanguage(root = document.body) {
  if (!root || isApplying) return;
  isApplying = true;
  try {
    document.documentElement.lang = currentLang === 'hi' ? 'hi' : 'en';
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (node.nodeType === Node.TEXT_NODE) {
        applyToTextNode(node, currentLang);
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        applyToElementAttrs(node, currentLang);
      }
    }
    syncLanguageButtonsUI();
  } finally {
    isApplying = false;
  }
}

function installDialogWrappers() {
  if (origDialogsInstalled) return;
  origDialogsInstalled = true;
  const origAlert = window.alert.bind(window);
  const origConfirm = window.confirm.bind(window);
  const origPrompt = window.prompt.bind(window);

  window.alert = msg => origAlert(currentLang === 'hi' ? translateDynamicString(msg) : msg);
  window.confirm = msg => origConfirm(currentLang === 'hi' ? translateDynamicString(msg) : msg);
  window.prompt = (msg, defVal) => origPrompt(currentLang === 'hi' ? translateDynamicString(msg) : msg, defVal);
}

function ensureObserver() {
  if (observer || !document.body) return;
  observer = new MutationObserver(() => {
    if (isApplying || currentLang !== 'hi') return;
    if (pendingTimer) return;
    pendingTimer = setTimeout(() => {
      pendingTimer = null;
      if (currentLang === 'hi') applyAppLanguage(document.body);
    }, 30);
  });
  observer.observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true
  });
}

export function setAppLanguage(lang) {
  currentLang = lang === 'hi' ? 'hi' : 'en';
  try { localStorage.setItem(LANG_STORAGE_KEY, currentLang); } catch (_) {}
  applyAppLanguage(document.body);
  syncLanguageButtonsUI();
  if (typeof window.qgToast === 'function') {
    window.qgToast(currentLang === 'hi' ? 'भाषा हिन्दी में बदल दी गई ✓' : 'Language set to English ✓');
  }
}

export function initAppLanguage() {
  installDialogWrappers();
  let saved = 'en';
  try { saved = localStorage.getItem(LANG_STORAGE_KEY) || 'en'; } catch (_) {}
  currentLang = saved === 'hi' ? 'hi' : 'en';
  ensureObserver();
  applyAppLanguage(document.body);
}
