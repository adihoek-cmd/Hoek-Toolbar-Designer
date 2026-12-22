import {v36Tools,v36Options} from './v36-icon-options.js';
const earlierTools=[
  {
    "id": "metalwork-list",
    "type": "button",
    "label": "Metalwork List · רשימת מסגרות",
    "command": "HoekAI.Ribbon.Commands.MetalworkListCommand",
    "parent": "backlog",
    "order": 0,
    "tooltip": ""
  },
  {
    "id": "detail-catalog",
    "type": "button",
    "label": "Detail Catalog · קטלוג פרטים",
    "command": "HoekAI.Ribbon.Commands.DetailCatalogCommand",
    "parent": "backlog",
    "order": 0,
    "tooltip": ""
  },
  {
    "id": "detail-sheets",
    "type": "button",
    "label": "Detail Sheets · גליונות פרטים",
    "command": "HoekAI.Ribbon.Commands.DetailSheetsCommand",
    "parent": "backlog",
    "order": 0,
    "tooltip": ""
  },
  {
    "id": "list-realviews",
    "type": "button",
    "label": "Real Views · מבטים אמיתיים",
    "command": "HoekAI.Ribbon.Commands.ListRealViewsCommand",
    "parent": "backlog",
    "order": 0,
    "tooltip": ""
  },
  {
    "id": "project-profile",
    "type": "button",
    "label": "Project Profile · פרופיל פרויקט",
    "command": "HoekAI.Ribbon.Commands.ProjectProfileCommand",
    "parent": "backlog",
    "order": 0,
    "tooltip": ""
  },
  {
    "id": "apt-rooms",
    "type": "button",
    "label": "Apartment Rooms",
    "command": "HoekAI.Ribbon.Commands.ApartmentRoomsCommand",
    "parent": "backlog",
    "order": 0,
    "tooltip": ""
  },
  {
    "id": "dim-selection",
    "type": "button",
    "label": "Dim Selection",
    "command": "HoekAI.Ribbon.Commands.DimSelectionCommand",
    "parent": "backlog",
    "order": 0,
    "tooltip": ""
  },
  {
    "id": "topo-lines",
    "type": "button",
    "label": "קווי טופוגרפיה",
    "command": "HoekAI.Ribbon.Commands.TopoLinesCommand",
    "parent": "backlog",
    "order": 0,
    "tooltip": ""
  }
];
const groups={
  "metalwork-list": [
    {
      "key": "metalwork-list-20261128-1",
      "title": "דף מסגרות",
      "description": "גיליון עם פרט מעקה וטבלת נתונים",
      "src": "assets/choice-metalwork-list-20261128-1.svg"
    },
    {
      "key": "metalwork-list-20261128-2",
      "title": "פרופיל פלדה",
      "description": "חתך קורת I עם שורות רשימה",
      "src": "assets/choice-metalwork-list-20261128-2.svg"
    },
    {
      "key": "metalwork-list-20261128-3",
      "title": "מעקה ורשימה",
      "description": "מעקה מזוהה לצד סעיפי כתב כמויות",
      "src": "assets/choice-metalwork-list-20261128-3.svg"
    },
    {
      "key": "metalwork-list-20261128-4",
      "title": "ספריית דפים",
      "description": "דפי מסגרות מדורגים עם פרט מתכת",
      "src": "assets/choice-metalwork-list-20261128-4.svg"
    }
  ],
  "detail-catalog": [
    {
      "key": "detail-catalog-20261128-1",
      "title": "ספר פרטים",
      "description": "קטלוג פתוח עם חתך בנייה",
      "src": "assets/choice-detail-catalog-20261128-1.svg"
    },
    {
      "key": "detail-catalog-20261128-2",
      "title": "ספרייה וחיפוש",
      "description": "כרטיסי פרטים עם זכוכית מגדלת",
      "src": "assets/choice-detail-catalog-20261128-2.svg"
    },
    {
      "key": "detail-catalog-20261128-3",
      "title": "פרט והפניה",
      "description": "חתך קיר ורצפה בתוך מסגרת מיקוד",
      "src": "assets/choice-detail-catalog-20261128-3.svg"
    },
    {
      "key": "detail-catalog-20261128-4",
      "title": "מגירת פרטים",
      "description": "כרטיסיות קטלוג עם פרט חתך",
      "src": "assets/choice-detail-catalog-20261128-4.svg"
    }
  ],
  "detail-sheets": [
    {
      "key": "detail-sheets-20261128-1",
      "title": "שיבוץ פרטים",
      "description": "ארבעה פרטים משובצים בגיליון",
      "src": "assets/choice-detail-sheets-20261128-1.svg"
    },
    {
      "key": "detail-sheets-20261128-2",
      "title": "פרטים לגיליון",
      "description": "כרטיסי פרטים מועברים לגיליון",
      "src": "assets/choice-detail-sheets-20261128-2.svg"
    },
    {
      "key": "detail-sheets-20261128-3",
      "title": "גיליונות מדורגים",
      "description": "פרטי בנייה על סדרת גיליונות",
      "src": "assets/choice-detail-sheets-20261128-3.svg"
    },
    {
      "key": "detail-sheets-20261128-4",
      "title": "סידור חכם",
      "description": "גריד פרטים עם סימן סידור",
      "src": "assets/choice-detail-sheets-20261128-4.svg"
    }
  ],
  "list-realviews": [
    {
      "key": "list-realviews-20261128-1",
      "title": "שלושה מבטים",
      "description": "תוכנית, חזית וחתך של פריט",
      "src": "assets/choice-list-realviews-20261128-1.svg"
    },
    {
      "key": "list-realviews-20261128-2",
      "title": "מבט מהמודל",
      "description": "נפח תלת ממדי עם מסגרת מבט",
      "src": "assets/choice-list-realviews-20261128-2.svg"
    },
    {
      "key": "list-realviews-20261128-3",
      "title": "מבט חתך",
      "description": "אלמנט עם קו חתך מודגש",
      "src": "assets/choice-list-realviews-20261128-3.svg"
    },
    {
      "key": "list-realviews-20261128-4",
      "title": "מבט בגיליון",
      "description": "חזית ותוכנית בתוך גיליון",
      "src": "assets/choice-list-realviews-20261128-4.svg"
    }
  ],
  "project-profile": [
    {
      "key": "project-profile-20261128-1",
      "title": "כרטיס פרויקט",
      "description": "מבנה מזוהה לצד נתוני הפרויקט",
      "src": "assets/choice-project-profile-20261128-1.svg"
    },
    {
      "key": "project-profile-20261128-2",
      "title": "בניין והגדרות",
      "description": "בניין עם פסי התאמת פרופיל",
      "src": "assets/choice-project-profile-20261128-2.svg"
    },
    {
      "key": "project-profile-20261128-3",
      "title": "תעודת פרויקט",
      "description": "כרטיס זיהוי עם סמל בית",
      "src": "assets/choice-project-profile-20261128-3.svg"
    },
    {
      "key": "project-profile-20261128-4",
      "title": "שכבות מידע",
      "description": "מבנה מעל שכבות נתוני פרויקט",
      "src": "assets/choice-project-profile-20261128-4.svg"
    }
  ],
  "apt-rooms": [
    {
      "key": "apt-rooms-20261128-1",
      "title": "תוכנית חדרים",
      "description": "חלוקת דירה לחדרים עם נקודת זיהוי",
      "src": "assets/choice-apt-rooms-20261128-1.svg"
    },
    {
      "key": "apt-rooms-20261128-2",
      "title": "דירה מזוהה",
      "description": "מעטפת דירה עם חדר מודגש",
      "src": "assets/choice-apt-rooms-20261128-2.svg"
    },
    {
      "key": "apt-rooms-20261128-3",
      "title": "מילוי חדרים",
      "description": "תוכנית חדרים עם סימן הוספה",
      "src": "assets/choice-apt-rooms-20261128-3.svg"
    },
    {
      "key": "apt-rooms-20261128-4",
      "title": "חדרים אוטומטיים",
      "description": "תוכנית חדרים וניצוץ זיהוי",
      "src": "assets/choice-apt-rooms-20261128-4.svg"
    }
  ],
  "dim-selection": [
    {
      "key": "dim-selection-20261128-1",
      "title": "מידה ובחירה",
      "description": "אלמנט נבחר עם מידות בשני צירים",
      "src": "assets/choice-dim-selection-20261128-1.svg"
    },
    {
      "key": "dim-selection-20261128-2",
      "title": "פתחים ומידה",
      "description": "שרשרת מידות לפתחים בקיר",
      "src": "assets/choice-dim-selection-20261128-2.svg"
    },
    {
      "key": "dim-selection-20261128-3",
      "title": "מיקוד ומידה",
      "description": "מסגרת בחירה סביב מידת אלמנט",
      "src": "assets/choice-dim-selection-20261128-3.svg"
    },
    {
      "key": "dim-selection-20261128-4",
      "title": "סרגל וסמן",
      "description": "סרגל מדידה וסמן בחירת רכיב",
      "src": "assets/choice-dim-selection-20261128-4.svg"
    }
  ],
  "topo-lines": [
    {
      "key": "topo-lines-20261128-1",
      "title": "קווי גובה",
      "description": "קווי גובה מדורגים לאורך משטח",
      "src": "assets/choice-topo-lines-20261128-1.svg"
    },
    {
      "key": "topo-lines-20261128-2",
      "title": "טופוגרפיה סגורה",
      "description": "לולאות קונטור עם מוקד גובה",
      "src": "assets/choice-topo-lines-20261128-2.svg"
    },
    {
      "key": "topo-lines-20261128-3",
      "title": "חתך מדרון",
      "description": "פרופיל מדרון עם ערכי גובה",
      "src": "assets/choice-topo-lines-20261128-3.svg"
    },
    {
      "key": "topo-lines-20261128-4",
      "title": "מפלסים וקונטורים",
      "description": "קווים מדורגים עם סמן מפלס",
      "src": "assets/choice-topo-lines-20261128-4.svg"
    }
  ]
};
const specs=[{"id":"metalwork-list","aliases":["metalworklist","metalworkpages"],"command":"HoekAI.Ribbon.Commands.MetalworkListCommand"},{"id":"detail-catalog","aliases":["detailcatalog","catalogdetails","detailscatalog"],"command":"HoekAI.Ribbon.Commands.DetailCatalogCommand"},{"id":"detail-sheets","aliases":["detailsheets"],"command":"HoekAI.Ribbon.Commands.DetailSheetsCommand"},{"id":"list-realviews","aliases":["listrealviews","realviewsoneinstance"],"command":"HoekAI.Ribbon.Commands.ListRealViewsCommand"},{"id":"project-profile","aliases":["projectprofile"],"command":"HoekAI.Ribbon.Commands.ProjectProfileCommand"},{"id":"apt-rooms","aliases":["apartmentrooms"],"command":"HoekAI.Ribbon.Commands.ApartmentRoomsCommand"},{"id":"dim-selection","aliases":["dimselection"],"command":"HoekAI.Ribbon.Commands.DimSelectionCommand"},{"id":"topo-lines","aliases":["topolines","a99604a38fec458695adf31ceab2834f"],"command":"HoekAI.Ribbon.Commands.TopoLinesCommand"}];
const norm=s=>String(s||'').toLowerCase().replace(/[^a-z0-9]/g,'');
export function recentOptions(n){const keys=[n.id,n.label,n.command,n.source?.id,n.source?.command].map(norm);const match=specs.find(s=>[s.id,...s.aliases,s.command].map(norm).some(k=>keys.includes(k)));return match?groups[match.id]:v36Options(n);}

export const recentTools=[...earlierTools,...v36Tools];