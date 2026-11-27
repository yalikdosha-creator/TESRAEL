const M3 = 'Model 3 (כולל Highland)';
const MY = 'Model Y (כולל Juniper)';
const MS = 'Model S';
const MX = 'Model X';
const CT = 'Cybertruck';

function v(material, color, priceDelta, rating, desc) {
  return { material, color, label: `${material} · ${color}`, priceDelta, rating, desc };
}
const DEF_RATING = 4.6;

const BASE_PRODUCTS = [
  { baseId: 'p1', name: 'צלונים לגג הפנורמי', category: 'Sun Protection', models: [M3, MY, MS, CT], price: 89.00, desc: 'צלוני רשת בהתאמה אישית להפחתת חום וסנוור דרך הגג הפנורמי.', rating: 4.7,
    variants: [v('Mesh Fabric','Black',0,4.7,'רשת שחורה קלאסית להפחתת סנוור מרבית.'), v('Mesh Fabric','Gray',0,4.6,'רשת אפורה בהירה המשתלבת עם פנים בהיר.'), v('Reflective Mesh','Silver',10,4.8,'שכבה מחזירת אור משופרת לדחיית חום מוגברת.')] },
  { baseId: 'p2', name: 'צלונים לגג / לשמשה הפנורמית העליונה', category: 'Sun Protection', models: [MX], price: 95.00, desc: 'צלונים בהתאמה אישית לגג הפנורמי ולאזור השמשה העליונה.', rating: 4.7,
    variants: [v('Mesh Fabric','Black',0,4.7,'רשת שחורה מותאמת לזכוכית העליונה של Model X.'), v('Reflective Mesh','Silver',10,4.8,'אפשרות כסופה מחזירת אור לחסימת שמש חזקה יותר.')] },
  { baseId: 'p3', name: 'גגון נשיאה', category: 'Exterior', models: [M3, MY, MS], price: 449.00, desc: 'מערכת גגון חזקה לנשיאת מטען, אופניים וציוד נסיעה.', rating: 4.8,
    variants: [v('Aluminum','Matte Black',0,4.8,'מוטות רוחב מאלומיניום שחור מט קל משקל.'), v('Aluminum','Silver',0,4.7,'גימור אלומיניום כסוף למראה נקי דמוי מקורי.')] },
  { baseId: 'p4', name: 'גגון נשיאה / מוטות רוחב', category: 'Exterior', models: [CT], price: 499.00, desc: 'גגון ומוטות רוחב חזקים במיוחד לנשיאת ציוד על ה-Cybertruck.', rating: 4.8,
    variants: [v('Steel','Black',0,4.8,'מוטות רוחב מפלדה שחורה מחוספסת לעומסים כבדים.'), v('Aluminum','Matte Black',20,4.7,'אפשרות אלומיניום קלה יותר בגימור שחור מט.')] },
  { baseId: 'p5', name: 'מגן שמש לשמשה הקדמית', category: 'Sun Protection', models: [M3, MY, MS, MX, CT], price: 39.00, desc: 'צלון מתקפל מחזיר אור לשמירה על תא נוסעים קריר יותר בחניה.', rating: 4.6,
    variants: [v('Reflective Foil','Silver',0,4.6,'ציפוי כסוף מחזיר אור סטנדרטי לדחיית חום.'), v('Reflective Foil','Black/Silver',5,4.7,'עיצוב דו-גוני עם צד פנימי שחור.')] },
  { baseId: 'p6', name: 'מגירות ארגון לקונסולה המרכזית', category: 'Storage', models: [M3, MY, MS, MX, CT], price: 29.00, desc: 'מגשים עם תאים מרובים לארגון מסודר של פריטים בקונסולה המרכזית.', rating: 4.5,
    variants: [v('ABS Plastic','Black',0,4.5,'מגש ABS שחור קשיח עם תאים מרובים.'), v('Silicone Lined','Black',4,4.6,'מגש ABS עם בטנת סיליקון להפחתת רעשים.')] },
  { baseId: 'p7', name: 'מתאמים למחזיקי כוסות', category: 'Interior', models: [M3, MY, MS, MX, CT], price: 19.00, desc: 'תוספות סיליקון נגד החלקה לייצוב כוסות והפחתת נשפכים.', rating: 4.5,
    variants: [v('Silicone','Black',0,4.5,'תוספות סיליקון שחורות קלאסיות.'), v('Silicone','Gray',0,4.4,'סיליקון אפור להתאמה לפנים בהיר.'), v('Silicone','White',0,4.4,'סיליקון לבן לנגיעה בהירה.')] },
  { baseId: 'p8', name: 'תא אחסון נסתר למשענת היד', category: 'Storage', models: [M3, MY, MS, MX], price: 34.00, desc: 'תא אחסון דיסקרטי המותאם לתוך משענת היד.', rating: 4.4,
    variants: [v('ABS Plastic','Black',0,4.4,'תא אחסון נסתר מפלסטיק ABS שחור ועמיד.'), v('Flocked ABS','Black',5,4.6,'גימור פנימי פלוק למגע רך ושקט יותר.')] },
  { baseId: 'p9', name: 'תא אחסון מתחת למסך המרכזי', category: 'Storage', models: [M3, MY], price: 24.00, desc: 'מגש נוח מתחת למסך לפריטים קטנים לשימוש יומיומי.', rating: 4.5,
    variants: [v('ABS Plastic','Black',0,4.5,'מגש שחור סטנדרטי מתחת למסך.'), v('Silicone','Black',3,4.6,'מגש סיליקון רך עם משטח נגד החלקה.')] },
  { baseId: 'p10', name: 'תאי אחסון מתחת למושבים הקדמיים', category: 'Storage', models: [M3, MY], price: 59.00, desc: 'קופסאות אחסון נמוכות המיועדות להתאמה מתחת למושבים הקדמיים.', rating: 4.5,
    variants: [v('TPE','Black',0,4.5,'קופסאות TPE שחורות גמישות, קלות לניקוי.'), v('ABS Plastic','Black',6,4.6,'קופסאות ABS קשיחות עם תאים מובנים.')] },
  { baseId: 'p11', name: 'תאי אחסון מתחת למושבים האחוריים', category: 'Storage', models: [CT], price: 64.00, desc: 'תאי אחסון המיועדים לאזור שמתחת לספסל האחורי.', rating: 4.6,
    variants: [v('TPE','Black',0,4.6,'תאי TPE שחורים עמידים לאחסון מתחת למושב האחורי.'), v('ABS Plastic','Black',6,4.5,'תאי ABS קשיחים עם חלוקה מוגדרת.')] },
  { baseId: 'p12', name: 'ארגונית לתא הכפפות', category: 'Storage', models: [M3, MY, MS, MX], price: 22.00, desc: 'מארגן מחולק לשמירה על סדר במסמכים ואביזרים בתא הכפפות.', rating: 4.4,
    variants: [v('ABS Plastic','Black',0,4.4,'מארגן ABS שחור עם מחיצות.'), v('Felt Lined','Black',4,4.5,'מארגן מרופד לבד לאחסון שקט יותר.')] },
  { baseId: 'p13', name: 'תאי אחסון לגומחות הצדדיות בתא המטען', category: 'Storage', models: [M3, MY, MS], price: 49.00, desc: 'תאים עמידים המנצלים את החללים הצדדיים בתא המטען לאחסון מסודר נוסף.', rating: 4.6,
    variants: [v('TPE','Black',0,4.6,'תאי צד TPE שחורים גמישים.'), v('Felt','Black',8,4.5,'תאי לבד איכותיים בגימור רך.')] },
  { baseId: 'p14', name: 'ארגונית מתקפלת לתא המטען', category: 'Storage', models: [M3, MY, MS, MX], price: 45.00, desc: 'מארגן מתקפל עם תאים לקיבוע קניות וציוד בתא המטען.', rating: 4.6,
    variants: [v('Oxford Fabric','Black',0,4.6,'מארגן מבד אוקספורד שחור ועמיד.'), v('Oxford Fabric','Gray',0,4.5,'מארגן בד אפור עם גימור כהה.')] },
  { baseId: 'p15', name: 'ארגונית מתקפלת לארגז האחורי / תא המטען', category: 'Storage', models: [CT], price: 55.00, desc: 'מארגן מתקפל לקיבוע פריטים בארגז המטען או בתא המטען.', rating: 4.6,
    variants: [v('Heavy-Duty Fabric','Black',0,4.6,'בד שחור מחוזק לשימוש בארגז/תא המטען.'), v('Heavy-Duty Fabric','Gray',0,4.5,'בד אפור מחוזק עם תפירה חסינה.')] },
  { baseId: 'p16', name: 'וו תלייה לשקיות קניות בתא המטען', category: 'Storage', models: [M3], price: 12.00, desc: 'וו פשוט לשמירה על שקיות קניות זקופות בזמן נסיעה.', rating: 4.3,
    variants: [v('ABS Plastic','Black',0,4.3,'וו פלסטיק שחור פשוט.'), v('Metal','Black',3,4.5,'וו מתכת חזק יותר בציפוי שחור.')] },
  { baseId: 'p17', name: 'פח אשפה לדלת או לקונסולה', category: 'Interior', models: [M3, MY, MS, MX], price: 18.00, desc: 'פח אשפה קומפקטי המתחבר לכיס הדלת או לאזור הקונסולה.', rating: 4.3,
    variants: [v('ABS Plastic','Black',0,4.3,'פח אשפה פלסטיק שחור קומפקטי.'), v('Silicone','Black',4,4.4,'פח אשפה סיליקון מתקפל.')] },
  { baseId: 'p18', name: 'פח אשפה לקונסולה', category: 'Interior', models: [CT], price: 18.00, desc: 'פח אשפה קומפקטי המיועד להתאמה באזור הקונסולה המרכזית.', rating: 4.3,
    variants: [v('ABS Plastic','Black',0,4.3,'פח אשפה פלסטיק שחור המותאם לקונסולה.'), v('Silicone','Black',4,4.4,'פח אשפה סיליקון גמיש לקונסולה.')] },
  { baseId: 'p19', name: 'שטיחי גומי תלת-ממדיים (לתא הנוסעים, לבגאז׳ ול-Frunk)', category: 'Interior Protection', models: [M3, MS, MX], price: 189.00, desc: 'שטיחי 3D לכל מזג אוויר בכיסוי מלא לתא הנוסעים, תא המטען והתא הקדמי.', rating: 4.8,
    variants: [v('TPE','Black',0,4.8,'שטיחי TPE שחורים עמידים לכל מזג אוויר.'), v('TPE','Gray',10,4.7,'שטיחי TPE אפורים למראה פנים דו-גוני.')] },
  { baseId: 'p20', name: 'שטיחי גומי תלת-ממדיים (לתא הנוסעים, לבגאז׳, לגב המושבים ול-Frunk)', category: 'Interior Protection', models: [MY], price: 209.00, desc: 'שטיחי 3D לכל מזג אוויר בכיסוי מלא כולל הגנה לגב המושבים עבור Model Y.', rating: 4.8,
    variants: [v('TPE','Black',0,4.8,'סט TPE שחור לכל מזג אוויר עם מגני גב מושב.'), v('TPE','Gray',10,4.7,'סט TPE אפור כולל הגנה לגב המושב.')] },
  { baseId: 'p21', name: 'שטיחי גומי תלת-ממדיים (לתא הנוסעים, לארגז האחורי ול-Frunk)', category: 'Interior Protection', models: [CT], price: 219.00, desc: 'שטיחי 3D חזקים לכל מזג אוויר לתא הנוסעים, ארגז המטען והתא הקדמי.', rating: 4.8,
    variants: [v('Heavy-Duty TPE','Black',0,4.8,'שטיחי TPE שחורים מחוספסים לתא נוסעים, ארגז ותא קדמי.'), v('Heavy-Duty TPE','Gray',10,4.7,'שטיחי TPE אפורים חזקים במיוחד.')] },
  { baseId: 'p22', name: 'מגן מסך קדמי (זכוכית מחוסמת מט)', category: 'Screen Protection', models: [M3, MY, MS, MX, CT], price: 35.00, desc: 'מגן זכוכית מחוסמת מט למסך הקדמי להפחתת סנוור וטביעות אצבע.', rating: 4.7,
    variants: [v('Tempered Glass','Matte Clear',0,4.7,'זכוכית מחוסמת בגימור מט נגד סנוור.'), v('Tempered Glass','Gloss Clear',0,4.6,'זכוכית מחוסמת מבריקה בבהירות גבוהה.')] },
  { baseId: 'p23', name: 'מגן מסך אחורי', category: 'Screen Protection', models: [M3, MY, MS, MX, CT], price: 25.00, desc: 'סרט מגן שקוף למסך הנוסעים האחורי.', rating: 4.6,
    variants: [v('Tempered Glass','Matte Clear',0,4.6,'מגן מסך אחורי מט להפחתת סנוור.'), v('Tempered Glass','Gloss Clear',0,4.5,'מגן שקוף מבריק לבהירות מרבית.')] },
  { baseId: 'p24', name: 'מדבקות הגנה לספי הדלתות ולסף תא המטען', category: 'Exterior Protection', models: [M3, MY, MS, MX], price: 27.00, desc: 'מדבקות מגן לשמירה על ספי הדלת ושפת תא המטען מפני שפשופים ושריטות.', rating: 4.5,
    variants: [v('Carbon Fiber Vinyl','Black',0,4.5,'סרט מגן שחור במרקם סיבי פחמן.'), v('TPU Film','Clear',3,4.6,'סרט TPU שקוף להגנה דיסקרטית.')] },
  { baseId: 'p25', name: 'מדבקות הגנה לספי הדלתות', category: 'Exterior Protection', models: [CT], price: 24.00, desc: 'מדבקות מגן לשמירה על ספי הדלת מפני שפשופים ושריטות.', rating: 4.5,
    variants: [v('Carbon Fiber Vinyl','Black',0,4.5,'מדבקות ויניל שחורות במרקם סיבי פחמן.'), v('TPU Film','Clear',3,4.6,'מדבקות TPU שקופות להגנה עדינה.')] },
  { baseId: 'p26', name: 'מגיני בוץ לגלגלים', category: 'Exterior Protection', models: [M3, MY, MS, MX, CT], price: 42.00, desc: 'מגני בוץ עמידים לסיוע בהגנה על הצבע מפני פסולת והתזה מהכביש.', rating: 4.6,
    variants: [v('TPE','Black',0,4.6,'מגני בוץ TPE שחורים גמישים.'), v('PP Plastic','Black',4,4.5,'מגני בוץ פוליפרופילן שחורים קשיחים.')] },
  { baseId: 'p27', name: 'מגן קצה דלתות נגד שריטות בחניה', category: 'Exterior Protection', models: [M3, MY, MS, MX, CT], price: 16.00, desc: 'מגנים דקים המגנים על קצות הדלתות מפני שבבים ופגיעה בצבע.', rating: 4.4,
    variants: [v('Rubber','Black',0,4.4,'מגני קצוות גומי שחורים.'), v('Rubber','Clear',0,4.3,'מגני גומי שקופים למראה עדין.')] },
  { baseId: 'p28', name: 'ציפוי הגנה שקוף לצבע הרכב (PPF)', category: 'Exterior Protection', models: [M3, MY, MS, MX], price: 299.00, desc: 'ערכה של סרט מגן שקוף להגנה על אזורים חשופים מפני שריטות ושבבים.', rating: 4.7,
    variants: [v('TPU PPF','Gloss Clear',0,4.7,'סרט TPU שקוף מבריק עם שיקום עצמי.'), v('TPU PPF','Matte Clear',30,4.8,'PPF בגימור מט למראה סאטן.')] },
  { baseId: 'p29', name: 'ציפוי הגנה שקוף לצבע / עיטוף ויניל (PPF / Wrap)', category: 'Exterior Protection', models: [CT], price: 349.00, desc: 'ערכה של סרט מגן או עטיפת ויניל להגנה על משטחי החוץ.', rating: 4.7,
    variants: [v('TPU PPF','Gloss Clear',0,4.7,'סרט מגן שקוף מבריק.'), v('Vinyl Wrap','Matte Black',40,4.8,'עטיפת ויניל שחורה מט להגנה ולסטייל.')] },
  { baseId: 'p30', name: 'כיסוי הגנה למושבים ולגב המושב', category: 'Interior Protection', models: [M3, MY, MS, MX, CT], price: 79.00, desc: 'כיסויי מושבים עם מגני בעיטה לשמירה על הריפוד נקי מבלאי וסימנים.', rating: 4.5,
    variants: [v('PU Leather','Black',0,4.5,'כיסויים מדמוי עור PU שחור קלים לניקוי.'), v('PU Leather','White',10,4.4,'דמוי עור PU לבן למראה יוקרתי.'), v('Fabric','Gray',-5,4.5,'כיסויי בד אפור נושם.')] },
  { baseId: 'p31', name: 'כריות תמיכה לצוואר ולגב התחתון', category: 'Comfort', models: [M3, MY, MS, MX, CT], price: 36.00, desc: 'כריות ארגונומיות לתמיכה נוספת בצוואר ובגב התחתון בזמן נהיגה.', rating: 4.6,
    variants: [v('Memory Foam','Black',0,4.6,'כריות ספוג זיכרון שחורות.'), v('Memory Foam','Gray',0,4.5,'כריות ספוג זיכרון אפורות.'), v('Memory Foam','Beige',0,4.5,'כריות בז׳ לפנים בהיר יותר.')] },
  { baseId: 'p32', name: 'שולחן מתקפל להגה', category: 'Interior', models: [M3, MY], price: 28.00, desc: 'מגש נייד המתחבר להגה לעבודה או לארוחה בזמן חניה.', rating: 4.2,
    variants: [v('ABS Plastic','Black',0,4.2,'מגש ABS שחור קל משקל.'), v('Bamboo','Natural',6,4.4,'מגש בגימור במבוק טבעי.')] },
  { baseId: 'p33', name: 'שולחן מתקפל להגה (להגה עגול)', category: 'Interior', models: [MS, MX], price: 28.00, desc: 'מגש נייד המיועד להגה עגול, לשימוש בזמן חניה.', rating: 4.2,
    variants: [v('ABS Plastic','Black',0,4.2,'מגש ABS שחור להגה עגול.'), v('Bamboo','Natural',6,4.4,'מגש בגימור במבוק להגה עגול.')] },
  { baseId: 'p34', name: 'רשתות הגנה לפתחי המיזוג מתחת למושבים', category: 'Interior Protection', models: [M3, MY], price: 21.00, desc: 'מכסים מגנים למניעת כניסת לכלוך לפתחי האוורור שמתחת למושב.', rating: 4.4,
    variants: [v('ABS Mesh','Black',0,4.4,'מכסי פתחי אוורור מרשת ABS שחורה.'), v('Stainless Mesh','Black',5,4.5,'מכסים מחוזקים מרשת נירוסטה.')] },
  { baseId: 'p35', name: 'מפצל USB לקונסולה המרכזית', category: 'Electronics', models: [M3, MY, MS], price: 39.00, desc: 'רכזת USB עם יציאות מרובות לטעינת מכשירים והרחבת קישוריות בקונסולה.', rating: 4.5,
    variants: [v('Plastic','Black',0,4.5,'רכזת USB שחורה קומפקטית עם יציאות מרובות.'), v('Aluminum','Space Gray',8,4.6,'רכזת במארז אלומיניום איכותי.')] },
  { baseId: 'p36', name: 'כונן SSD מהיר למצלמת הדרך', category: 'Electronics', models: [M3, MY, MS, MX, CT], price: 119.00, desc: 'כונן SSD מהיר ואמין המותאם להקלטות מצלמת דרך ומצב זקיף.', rating: 4.8,
    variants: [v('SSD 500GB','Black',0,4.8,'כונן SSD בנפח 500GB לעמידות גבוהה.'), v('SSD 1TB','Black',40,4.9,'כונן SSD בנפח 1TB לעמידות גבוהה ולהקלטה ממושכת.')] },
  { baseId: 'p37', name: 'מעמד מגנטי לטלפון (MagSafe)', category: 'Electronics', models: [M3, MY, MS, MX, CT], price: 32.00, desc: 'תושבת מגנטית מאובטחת התואמת MagSafe לגישה נוחה לטלפון.', rating: 4.6,
    variants: [v('Aluminum','Black',0,4.6,'תושבת מגנטית מאלומיניום שחור.'), v('Aluminum','Silver',0,4.5,'תושבת מגנטית מאלומיניום כסוף.')] },
  { baseId: 'p38', name: 'תאורת לוגו טסלה לדלתות', category: 'Lighting', models: [M3, MY, MS], price: 30.00, desc: 'תאורת ברכה בדלתות המקרינה הארה חדה של לוגו על הקרקע.', rating: 4.5,
    variants: [v('LED','White',0,4.5,'הקרנת לוגו בלבן בהיר.'), v('LED','Red',2,4.4,'הקרנת לוגו בגוון אדום.')] },
  { baseId: 'p39', name: 'תאורת לוגו טסלה לדלתות (לדלתות הקדמיות)', category: 'Lighting', models: [MX], price: 30.00, desc: 'תאורת ברכה בדלתות הקדמיות המקרינה הארה חדה של לוגו על הקרקע.', rating: 4.5,
    variants: [v('LED','White',0,4.5,'הקרנת לוגו לבנה בדלתות הקדמיות.'), v('LED','Red',2,4.4,'הקרנת לוגו אדומה בדלתות הקדמיות.')] },
  { baseId: 'p40', name: 'תאורת לוגו לדלתות', category: 'Lighting', models: [CT], price: 30.00, desc: 'תאורת ברכה בדלתות לנראות ועיצוב משופרים בעת כניסה ויציאה.', rating: 4.5,
    variants: [v('LED','White',0,4.5,'תאורת ברכה בלבן בהיר.'), v('LED','Cool White',2,4.4,'תאורת ברכה LED בלבן קריר.')] },
  { baseId: 'p41', name: 'תאורת אווירה פנימית (לד)', category: 'Lighting', models: [M3, MY], price: 65.00, desc: 'ערכת תאורת LED להעצמת האווירה בתא הנוסעים.', rating: 4.6,
    variants: [v('LED Strip','RGB',0,4.6,'ערכת תאורת אווירה RGB רב-צבעית.'), v('LED Strip','Warm White',-5,4.5,'ערכת תאורת אווירה בלבן חם.')] },
  { baseId: 'p42', name: 'כפתורים פיזיים חכמים לקיצורי דרך (S3XY Buttons)', category: 'Electronics', models: [M3, MY, MS, MX, CT], price: 129.00, desc: 'כפתורי קיצור דרך פיזיים הניתנים לתכנות לגישה מהירה לפעולות נפוצות ברכב.', rating: 4.7,
    variants: [v('Plastic','Black',0,4.7,'סט כפתורים שחור הניתן לתכנות.'), v('Plastic','White',0,4.6,'סט כפתורים לבן הניתן לתכנות.')] },
  { baseId: 'p43', name: 'מיקרופון קריוקי אלחוטי לרכב', category: 'Entertainment', models: [M3, MY, MS, MX, CT], price: 49.00, desc: 'מיקרופון אלחוטי לקריוקי ובידור בתוך הרכב.', rating: 4.4,
    variants: [v('Metal/Plastic','Black',0,4.4,'מיקרופון קריוקי אלחוטי שחור.'), v('Metal/Plastic','Silver',0,4.4,'מיקרופון קריוקי אלחוטי כסוף.')] },
  { baseId: 'p44', name: 'כוס תרמית עם תצוגת טמפרטורה', category: 'Lifestyle', models: [M3, MY, MS, MX, CT], price: 26.00, desc: 'ספל תרמי מבודד עם תצוגת טמפרטורה מובנית.', rating: 4.5,
    variants: [v('Stainless Steel','Black',0,4.5,'ספל תרמוס מבודד שחור.'), v('Stainless Steel','White',0,4.4,'ספל תרמוס מבודד לבן.'), v('Stainless Steel','Red',0,4.4,'ספל תרמוס מבודד אדום.')] },
  { baseId: 'p45', name: 'שואב אבק אלחוטי קומפקטי לרכב', category: 'Maintenance', models: [M3, MY, MS, MX, CT], price: 59.00, desc: 'שואב אבק אלחוטי נייד לניקוי מהיר של פנים הרכב.', rating: 4.5,
    variants: [v('Plastic','Black',0,4.5,'שואב אבק אלחוטי קומפקטי שחור.'), v('Plastic','Gray',0,4.4,'שואב אבק אלחוטי קומפקטי אפור.')] },
  { baseId: 'p46', name: 'משאבת אוויר ניידת וערכת תיקון פנצ׳רים', category: 'Maintenance', models: [M3, MY, MS, MX, CT], price: 74.00, desc: 'קומפרסור קומפקטי עם ציוד חיוני לתיקון צמיגים למקרי חירום בדרכים.', rating: 4.7,
    variants: [v('Standard Kit','Black',0,4.7,'קומפרסור עם כלי תיקון צמיגים בסיסיים.'), v('Deluxe Kit','Black',15,4.8,'כולל תוספות, כלים ותיק נשיאה.')] },
  { baseId: 'p47', name: 'מתאמי הרמה (Jack Pads)', category: 'Maintenance', models: [M3, MY, MS, MX, CT], price: 22.00, desc: 'משטחי הרמה מגנים המיועדים להרמה בטוחה בנקודות הג׳ק של הרכב.', rating: 4.8,
    variants: [v('Rubber','Black',0,4.8,'משטחי גומי שחורים עמידים להרמה (סט).'), v('Polyurethane','Black',5,4.7,'משטחי הרמה מפוליאוריתן בעל חוזק גבוה.')] },
  { baseId: 'p48', name: 'מתאם טעינה (J1772 / Type 2) לעמדות ציבוריות', category: 'Charging', models: [M3, MY, MS, MX, CT], price: 55.00, desc: 'מתאם לחיבור לעמדות טעינה ציבוריות תואמות J1772 / Type 2.', rating: 4.7,
    variants: [v('J1772 Adapter','Black',0,4.7,'מתאם J1772 לטסלה לעמדות ציבוריות.'), v('Type 2 Adapter','Black',5,4.7,'גרסת מתאם תואמת Type 2.')] },
  { baseId: 'p49', name: 'מטען נייד לשקע ביתי', category: 'Charging', models: [M3, MY, MS, MX, CT], price: 230.00, desc: 'מטען נייד לטעינה נוחה משקעים ביתיים תואמים.', rating: 4.8,
    variants: [v('Standard','Black',0,4.8,'מטען נייד עם תקע לשקע סטנדרטי.'), v('Dual Plug Kit','Black',25,4.8,'כולל מתאם תקע נוסף לשקע.')] },
  { baseId: 'p50', name: 'וו ארגון לכבל הטעינה', category: 'Charging', models: [M3, MY, MS, MX, CT], price: 17.00, desc: 'וו תלוי לקיר לאחסון וארגון מסודר של כבל הטעינה.', rating: 4.6,
    variants: [v('ABS Plastic','Black',0,4.6,'וו כבל שחור לקיר.'), v('Metal','Black',4,4.7,'וו כבל מתכת חזק במיוחד.')] },
  { baseId: 'p51', name: 'כיסוי חיצוני מלא לרכב', category: 'Exterior Protection', models: [M3, MY, MS, MX, CT], price: 149.00, desc: 'כיסוי חיצוני לכל מזג אוויר להגנה על הרכב בחניה בחוץ או בפנים.', rating: 4.6,
    variants: [v('Polyester','Silver',0,4.6,'כיסוי כסוף מחזיר אור לכל מזג אוויר.'), v('Polyester','Black',0,4.5,'כיסוי שחור לכל מזג אוויר.'), v('Multi-Layer','Gray',20,4.7,'כיסוי אפור רב-שכבתי איכותי להגנה מוגברת.')] },
  { baseId: 'p52', name: 'ערכת חירום (פטיש ניפוץ חלונות וחותך חגורות)', category: 'Safety', models: [M3, MY, MS, MX, CT], price: 15.00, desc: 'כלי חירום קומפקטי עם שובר חלון וחותך חגורת בטיחות.', rating: 4.8,
    variants: [v('ABS/Steel','Red',0,4.8,'כלי חירום אדום לנראות גבוהה.'), v('ABS/Steel','Black',0,4.7,'כלי חירום שחור בעל פרופיל נמוך.')] },
  { baseId: 'p53', name: 'טאסות מעוצבות לגלגלים', category: 'Exterior', models: [M3, MY, CT], price: 99.00, desc: 'כיסויי גלגלים מעוצבים לרענון המראה ולסיוע בשיפור האווירודינמיקה.', rating: 4.5,
    variants: [v('ABS Plastic','Matte Black',0,4.5,'כיסויי גלגלים אווירודינמיים בשחור מט.'), v('ABS Plastic','Gloss Black',5,4.4,'כיסויי גלגלים בשחור מבריק.'), v('ABS Plastic','Silver',5,4.4,'כיסויי גלגלים בגימור כסוף.')] },
  { baseId: 'p54', name: 'ספוילר אחורי', category: 'Exterior', models: [M3, MY, MS], price: 179.00, desc: 'ספוילר אחורי ספורטיבי לשדרוג מראה החוץ.', rating: 4.7,
    variants: [v('ABS Plastic','Matte Black',0,4.7,'ספוילר ספורט בשחור מט.'), v('ABS Plastic','Gloss Black',10,4.7,'ספוילר ספורט בשחור מבריק.'), v('Carbon Fiber','Gloss Carbon',60,4.8,'ספוילר במראה סיבי פחמן אמיתי.')] },
  { baseId: 'p55', name: 'דוושות ספורט ממתכת', category: 'Interior', models: [M3, MY, MS, MX, CT], price: 45.00, desc: 'כיסויי דוושות ממתכת מוברשת למראה ספורטיבי ואחיזה משופרת.', rating: 4.6,
    variants: [v('Aluminum','Silver',0,4.6,'דוושות אלומיניום מוברש כסוף.'), v('Aluminum','Black',5,4.6,'דוושות אלומיניום מאנודייז שחור.')] },
  { baseId: 'p56', name: 'כיסוי להגה', category: 'Interior', models: [M3, MY], price: 29.00, desc: 'כיסוי הגה נוח לאחיזה טובה יותר ולהגנה.', rating: 4.4,
    variants: [v('Leather','Black',0,4.5,'כיסוי עור שחור קלאסי.'), v('Leather','White',3,4.4,'כיסוי עור לבן.'), v('Alcantara','Black',8,4.6,'כיסוי איכותי בסגנון אלקנטרה שחור.')] },
  { baseId: 'p57', name: 'כיסוי להגה (להגה עגול)', category: 'Interior', models: [MS, MX], price: 29.00, desc: 'כיסוי הגה נוח המיועד להגה עגול.', rating: 4.4,
    variants: [v('Leather','Black',0,4.5,'כיסוי עור שחור להגה עגול.'), v('Leather','Beige',3,4.4,'כיסוי עור בז׳ להגה עגול.'), v('Alcantara','Black',8,4.6,'כיסוי בסגנון אלקנטרה שחור להגה עגול.')] },
  { baseId: 'p58', name: 'גומיות אטימה להפחתת רעשי רוח בדלתות', category: 'Exterior Protection', models: [M3, MY, MS, MX], price: 38.00, desc: 'אטמי מזג אוויר המיועדים להפחתת רעש רוח ולשיפור אטימות התא.', rating: 4.5,
    variants: [v('EPDM Rubber','Black',0,4.5,'אטמי גומי EPDM שחורים סטנדרטיים.'), v('Double-Layer Rubber','Black',8,4.7,'אטמים דו-שכבתיים עבים יותר להפחתת רעש נוספת.')] }
];

function modelKey(m) {
  if (m.startsWith('Model 3')) return 'm3';
  if (m.startsWith('Model Y')) return 'my';
  if (m.startsWith('Model S')) return 'ms';
  if (m.startsWith('Model X')) return 'mx';
  if (m.startsWith('Cybertruck')) return 'ct';
  return 'all';
}
function modelLabelForImage(m) {
  if (m.startsWith('Model 3')) return 'Tesla Model 3 Highland';
  if (m.startsWith('Model Y')) return 'Tesla Model Y Juniper';
  return 'Tesla ' + m;
}
function imageFor(name, model, variant) {
  const variantText = variant ? ` ${variant.material} ${variant.color}` : '';
  const q = encodeURIComponent(`${name}${variantText} for ${modelLabelForImage(model)} Tesla accessory product photo`);
  return `https://tse2.mm.bing.net/th?q=${q}&w=800&h=600&c=7&rs=1&p=0&dpr=1&pid=1.7&mkt=en-US&adlt=moderate`;
}

function expandBase(p) {
  const baseRating = p.rating || DEF_RATING;
  const variants = (p.variants && p.variants.length) ? p.variants : [v('Standard', 'Default', 0, baseRating, p.desc)];
  return p.models.flatMap(m => {
    const vlist = variants.map((vr, i) => ({ ...vr, id: `v${i + 1}`, image: imageFor(p.name, m, vr) }));
    return [{
      id: `${p.baseId}-${modelKey(m)}`,
      baseId: p.baseId,
      name: p.name,
      category: p.category,
      models: [m],
      basePrice: p.price,
      desc: p.desc,
      rating: baseRating,
      variants: vlist,
      selectedVariant: 0
    }];
  });
}

const PRODUCTS = BASE_PRODUCTS.flatMap(expandBase);

const state = {
  model: 'All',
  category: 'All',
  query: '',
  cart: loadCart(),
  selections: {},
  modalProductId: null
};

const els = {
  grid: document.getElementById('productGrid'),
  meta: document.getElementById('catalogMeta'),
  search: document.getElementById('searchInput'),
  category: document.getElementById('categorySelect'),
  productSelect: document.getElementById('productSelect'),
  productSuggestions: document.getElementById('productSuggestions'),
  modelCards: document.getElementById('modelCards'),
  modelTrust: document.getElementById('modelTrust'),
  featuredGrid: document.getElementById('featuredGrid'),
  cartCount: document.getElementById('cartCount'),
  cartDrawer: document.getElementById('cartDrawer'),
  cartItems: document.getElementById('cartItems'),
  cartTotal: document.getElementById('cartTotal'),
  overlay: document.getElementById('overlay'),
  openCart: document.getElementById('openCartBtn'),
  closeCart: document.getElementById('closeCartBtn'),
  checkout: document.getElementById('checkoutBtn'),
  toast: document.getElementById('toast'),
  year: document.getElementById('year'),
  productModal: document.getElementById('productModal'),
  productModalInner: document.getElementById('productModalInner')
};

function formatPrice(n) {
  return n.toLocaleString('he-IL', { style: 'currency', currency: 'ILS', maximumFractionDigits: 0 });
}

function loadCart() {
  try { return JSON.parse(localStorage.getItem('vd_cart') || '{}'); } catch { return {}; }
}
function saveCart() { localStorage.setItem('vd_cart', JSON.stringify(state.cart)); }

const SHOP_CATEGORIES = ['ארגון ואחסון', 'נוחות', 'הגנה על הרכב', 'אביזרי פנים', 'אביזרים חיצוניים'];
const SHOP_CATEGORY_MAP = {
  'Storage': 'ארגון ואחסון',
  'Comfort': 'נוחות',
  'Entertainment': 'נוחות',
  'Interior Protection': 'הגנה על הרכב',
  'Exterior Protection': 'הגנה על הרכב',
  'Screen Protection': 'הגנה על הרכב',
  'Sun Protection': 'הגנה על הרכב',
  'Maintenance': 'הגנה על הרכב',
  'Interior': 'אביזרי פנים',
  'Electronics': 'אביזרי פנים',
  'Lighting': 'אביזרי פנים',
  'Charging': 'אביזרי פנים',
  'Lifestyle': 'אביזרי פנים',
  'Safety': 'אביזרי פנים',
  'Exterior': 'אביזרים חיצוניים'
};
function shopCategory(p) { return SHOP_CATEGORY_MAP[p.category] || 'אביזרי פנים'; }

function initCategories() {
  if (!els.category) return;
  const isShop = document.body.classList.contains('shop-page');
  const cats = isShop ? ['All', ...SHOP_CATEGORIES] : ['All', ...Array.from(new Set(PRODUCTS.map(p => p.category))).sort()];
  els.category.innerHTML = cats.map(c => `<option value="${c}">${c === 'All' ? 'כל הקטגוריות' : c}</option>`).join('');
  if (state.category && cats.includes(state.category)) els.category.value = state.category;
}

function initProductPicker() {
  const names = Array.from(new Set(PRODUCTS.map(p => p.name))).sort((a,b) => a.localeCompare(b, 'he'));
  els.productSelect.innerHTML = `<option value="">כל המוצרים (בחירת מוצר ספציפי)</option>` + names.map(n => `<option value="${n.replace(/"/g,'&quot;')}">${n}</option>`).join('');
  els.productSuggestions.innerHTML = names.map(n => `<option value="${n.replace(/"/g,'&quot;')}"></option>`).join('');
}

function filteredProducts() {
  const isShop = document.body.classList.contains('shop-page');
  return PRODUCTS.filter(p => {
    const modelOk = state.model === 'All' || p.models.some(m => m.startsWith(state.model));
    const pCat = isShop ? shopCategory(p) : p.category;
    const catOk = state.category === 'All' || pCat === state.category;
    const q = state.query.trim().toLowerCase();
    const vtext = p.variants.map(vr => `${vr.label} ${vr.material} ${vr.color} ${vr.desc}`).join(' ');
    const qOk = !q || p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q) || pCat.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.models.some(m => m.toLowerCase().includes(q)) || vtext.toLowerCase().includes(q);
    return modelOk && catOk && qOk;
  });
}

function stars(rating) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  const s = '★'.repeat(full) + (half ? '⯪' : '') + '☆'.repeat(empty);
  return `<span class="stars" aria-label="דירוג ${rating} מתוך 5">${s} <span class="rating-num">${rating.toFixed(1)}</span></span>`;
}

function currentVariant(p) {
  const idx = state.selections[p.id] ?? 0;
  return p.variants[idx] || p.variants[0];
}
function variantPrice(p, vr) { return p.basePrice + (vr.priceDelta || 0); }

function productFitmentText(p) {
  const m = p.models[0] || '';
  let years = '';
  if (m.startsWith('Model 3')) years = '2019-2023';
  else if (m.startsWith('Model Y')) years = '2021-2024';
  else if (m.startsWith('Model S')) years = '2012-2024';
  else if (m.startsWith('Model X')) years = '2015-2024';
  else if (m.startsWith('Cybertruck')) years = '2024+';
  const modelName = p.models.map(x => x.replace(' (כולל Highland)','').replace(' (כולל Juniper)','')).join(', ');
  return years ? `${modelName} · ${years}` : modelName;
}

function renderProducts() {
  if (!els.grid) return;
  const items = filteredProducts();
  const modelLabel = state.model === 'All' ? '' : (state.model === 'Model 3' ? M3 : state.model === 'Model Y' ? MY : state.model);
  if (els.meta) els.meta.textContent = `מציג ${items.length} מוצרים${modelLabel ? ' עבור ' + modelLabel : ''}`;
  if (!items.length) {
    els.grid.innerHTML = `<div class="empty">לא נמצאו מוצרים התואמים לסינון. נסו דגם, קטגוריה או חיפוש אחרים.</div>`;
    return;
  }
  const isShop = document.body.classList.contains('shop-page');
  els.grid.innerHTML = items.map(p => {
    const idx = state.selections[p.id] ?? 0;
    const vr = p.variants[idx] || p.variants[0];
    const options = p.variants.map((vopt, i) => `<option value="${i}" ${i === idx ? 'selected' : ''}>${vopt.label} (${formatPrice(variantPrice(p, vopt))})</option>`).join('');
    const badge = isShop ? shopCategory(p) : p.category;
    const fitment = productFitmentText(p);
    const shortDesc = (p.desc || '').length > 90 ? (p.desc || '').slice(0, 87).trim() + '...' : (p.desc || '');
    return `
    <article class="card clickable product-card" data-open-product="${p.id}" tabindex="0" role="button" aria-label="צפייה בפרטים עבור ${p.name}">
      <div class="card-media">
        <img class="part-image" src="${vr.image}" alt="${p.name}" loading="lazy" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src='';this.alt='';this.replaceWith(Object.assign(document.createElement('div'),{className:'part-icon',textContent:'תמונת מוצר תתווסף בקרוב'}));">
      </div>
      <div class="card-body">
        <div class="card-top">
          <span class="badge">${badge}</span>
        </div>
        <h3 class="product-name">${p.name}</h3>
        <p class="product-fitment"><strong>התאמה:</strong> ${fitment}</p>
        <p class="item-desc short-desc">${shortDesc}</p>
        <div class="variant-box compact-variant" data-stop-open="true">
          <label class="variant-label">אפשרות
            <select class="variant-select" data-variant-for="${p.id}">${options}</select>
          </label>
        </div>
        <div class="price-row card-bottom">
          <span class="price">${formatPrice(variantPrice(p, vr))}</span>
          <button class="btn btn-primary add-btn" data-add="${p.id}" data-stop-open="true">הוסף לסל</button>
        </div>
      </div>
    </article>`;
  }).join('');
}

function parseCartKey(key) {
  const idx = key.lastIndexOf('::');
  if (idx === -1) return { pid: key, vid: null };
  return { pid: key.slice(0, idx), vid: key.slice(idx + 2) };
}
function cartEntries() {
  return Object.entries(state.cart).map(([key, qty]) => {
    const { pid, vid } = parseCartKey(key);
    const product = PRODUCTS.find(p => p.id === pid);
    if (!product) return null;
    const variant = product.variants.find(vr => vr.id === vid) || product.variants[0];
    return { key, product, variant, qty };
  }).filter(Boolean);
}

function cartTotal() {
  return cartEntries().reduce((sum, e) => sum + variantPrice(e.product, e.variant) * e.qty, 0);
}

function renderCart() {
  if (!els.cartItems || !els.cartCount || !els.cartTotal) return;
  const entries = cartEntries();
  const count = entries.reduce((s, e) => s + e.qty, 0);
  els.cartCount.textContent = count;
  els.cartTotal.textContent = formatPrice(cartTotal());
  if (!entries.length) {
    els.cartItems.innerHTML = `<div class="empty">העגלה ריקה. עיינו בקטלוג כדי להוסיף מוצרים.</div>`;
    return;
  }
  els.cartItems.innerHTML = entries.map(({ key, product: p, variant, qty }) => `
    <div class="cart-item">
      <img class="cart-item-image" src="${variant.image}" alt="${p.name}" loading="lazy" onerror="this.style.display='none'">
      <div class="cart-item-details">
        <h4>${p.name}</h4>
        <div class="meta">${p.models.join(', ')} ? ${variant.label}</div>
        <div class="meta">${formatPrice(variantPrice(p, variant))} ליחידה</div>
        <div class="cart-row">
          <div class="qty-controls">
            <button class="qty-btn" data-qty="${key}" data-delta="-1" aria-label="הפחתת כמות">−</button>
            <span>${qty}</span>
            <button class="qty-btn" data-qty="${key}" data-delta="1" aria-label="הוספת כמות">+</button>
          </div>
          <button class="remove-btn" data-remove="${key}">הסר</button>
        </div>
      </div>
    </div>
  `).join('');
}

function openCart() {
  closeProductModal();
  els.cartDrawer.classList.add('open');
  els.cartDrawer.setAttribute('aria-hidden', 'false');
  els.overlay.hidden = false;
}
function closeCart() {
  els.cartDrawer.classList.remove('open');
  els.cartDrawer.setAttribute('aria-hidden', 'true');
  if (!els.productModal.classList.contains('open')) els.overlay.hidden = true;
}

function fitTagText(p) {
  const m = p.models[0] || '';
  // simple year ranges by model for demo
  let years = 'לפי התאמה';
  if (m.startsWith('Model 3')) years = '2019-2023';
  else if (m.startsWith('Model Y')) years = '2021-2024';
  else if (m.startsWith('Model S')) years = '2012-2024';
  else if (m.startsWith('Model X')) years = '2015-2024';
  else if (m.startsWith('Cybertruck')) years = '2024+';
  const modelName = m.replace(' (כולל Highland)','').replace(' (כולל Juniper)','');
  return `✓ מתאים לדגמי ${modelName} (${years}) בלבד`;
}

function similarProducts(p) {
  const sameCat = PRODUCTS.filter(x => x.id !== p.id && shopCategory(x) === shopCategory(p));
  const sameModel = PRODUCTS.filter(x => x.id !== p.id && x.models.some(m => p.models.includes(m)));
  const seen = new Set();
  const out = [];
  for (const x of [...sameCat, ...sameModel]) {
    if (seen.has(x.id)) continue;
    seen.add(x.id); out.push(x);
    if (out.length >= 4) break;
  }
  return out;
}

function ensureLightbox() {
  let lb = document.getElementById('imageLightbox');
  if (lb) return lb;
  lb = document.createElement('div');
  lb.id = 'imageLightbox';
  lb.className = 'image-lightbox';
  lb.innerHTML = `<button class="lightbox-close icon-btn" aria-label="סגירה">&times;</button><button class="lightbox-nav prev" aria-label="תמונה קודמת">&#10094;</button><img class="lightbox-img" alt="תמונת מוצר מוגדלת"><button class="lightbox-nav next" aria-label="תמונה הבאה">&#10095;</button><div class="lightbox-counter"></div>`;
  document.body.appendChild(lb);
  lb.addEventListener('click', (e) => { if (e.target === lb || e.target.closest('.lightbox-close')) closeLightbox(); });
  lb.querySelector('.prev').addEventListener('click', (e) => { e.stopPropagation(); stepLightbox(-1); });
  lb.querySelector('.next').addEventListener('click', (e) => { e.stopPropagation(); stepLightbox(1); });
  document.addEventListener('keydown', (e) => {
    const box = document.getElementById('imageLightbox');
    if (!box || !box.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') stepLightbox(1);
    if (e.key === 'ArrowRight') stepLightbox(-1);
  });
  return lb;
}
let lightboxImages = []; let lightboxIndex = 0;
function openLightbox(images, index) {
  lightboxImages = images; lightboxIndex = index;
  const lb = ensureLightbox();
  updateLightbox();
  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  const lb = document.getElementById('imageLightbox');
  if (lb) lb.classList.remove('open');
  if (!document.querySelector('.product-modal.open')) document.body.style.overflow = '';
}
function stepLightbox(dir) {
  if (!lightboxImages.length) return;
  lightboxIndex = (lightboxIndex + dir + lightboxImages.length) % lightboxImages.length;
  updateLightbox();
}
function updateLightbox() {
  const lb = document.getElementById('imageLightbox');
  if (!lb) return;
  const img = lb.querySelector('.lightbox-img');
  img.src = lightboxImages[lightboxIndex] || '';
  lb.querySelector('.lightbox-counter').textContent = `${lightboxIndex + 1} / ${lightboxImages.length}`;
  const showNav = lightboxImages.length > 1;
  lb.querySelector('.prev').style.display = showNav ? '' : 'none';
  lb.querySelector('.next').style.display = showNav ? '' : 'none';
}

function renderProductModal() {
  const p = PRODUCTS.find(x => x.id === state.modalProductId);
  if (!p) { closeProductModal(); return; }
  const idx = state.selections[p.id] ?? 0;
  const vr = p.variants[idx] || p.variants[0];
  const images = [...new Set(p.variants.map(v => v.image).filter(Boolean))];
  const mainImgIndex = Math.max(0, images.indexOf(vr.image));
  const waMsg = encodeURIComponent(`היי, אשמח לוודא התאמה של ${p.name} לטסלה שלי`);
  const waLink = `contact.html?text=${waMsg}`;
  const options = p.variants.map((vopt, i) => `
    <button class="variant-choice ${i===idx?'active':''}" data-modal-variant="${i}">
      <span class="vname">${vopt.label}</span>
      <span class="vprice">${formatPrice(variantPrice(p, vopt))}</span>
    </button>`).join('');
  const thumbs = images.map((img,i) => `<button class="gallery-thumb ${i===mainImgIndex?'active':''}" data-gallery-index="${i}"><img src="${img}" alt="תמונה ${i+1} של ${p.name}" loading="lazy"></button>`).join('');
  const materials = [...new Set(p.variants.map(v => v.material).filter(Boolean))].join(', ');
  const features = [p.desc, vr.desc].filter(Boolean);
  const similar = similarProducts(p);
  const similarHtml = similar.length ? `
    <div class="modal-section">
      <h3>מוצרים דומים או משלימים</h3>
      <div class="similar-grid">${similar.map(sp => {
        const sv = sp.variants[0];
        return `<article class="similar-card clickable" data-open-product="${sp.id}">
          <img src="${sv.image}" alt="${sp.name}" loading="lazy" onerror="this.style.display='none'">
          <div class="similar-info"><div class="similar-name">${sp.name}</div><div class="similar-price">${formatPrice(variantPrice(sp, sv))}</div></div>
        </article>`;
      }).join('')}</div>
    </div>` : '';

  els.productModalInner.innerHTML = `
    <div class="modal-topbar">
      <div class="modal-topbar-title">${p.name}</div>
      <button class="icon-btn" id="closeModalBtn" aria-label="סגירת פרטים">&times;</button>
    </div>
    <div class="modal-content modal-product-detail">
      <div class="modal-media">
        <div class="gallery-main-wrap">
          <button class="gallery-nav prev" data-gallery-nav="-1" aria-label="תמונה קודמת">&#10094;</button>
          <img class="modal-image gallery-main" src="${vr.image}" alt="${p.name}" data-gallery-current="${mainImgIndex}" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src='';this.replaceWith(Object.assign(document.createElement('div'),{className:'part-icon modal-fallback',textContent:'תמונת מוצר תתווסף בקרוב'}));">
          <button class="gallery-nav next" data-gallery-nav="1" aria-label="תמונה הבאה">&#10095;</button>
          <button class="gallery-zoom" id="galleryZoomBtn" aria-label="הגדלת תמונה">הגדלה</button>
        </div>
        ${images.length > 1 ? `<div class="gallery-thumbs">${thumbs}</div>` : ''}
      </div>
      <div class="modal-info">
        <h2>${p.name}</h2>
        <p class="modal-price">${formatPrice(variantPrice(p, vr))}</p>
        <div class="modal-compat">
          <div><strong>דגמים תואמים:</strong> ${p.models.join(', ')}</div>
          ${p.years ? `<div><strong>שנתונים/גרסאות:</strong> ${p.years}</div>` : ''}
        </div>
        <div class="modal-cta-row">
          <button class="btn btn-primary btn-block" id="modalAddBtn" data-add="${p.id}">הוסף לסל</button>
          <a class="btn btn-secondary btn-block wa-secondary" href="${waLink}" target="_blank" rel="noopener">בדיקת התאמה בוואטסאפ</a>
        </div>
        <div class="modal-section">
          <h3>בחירת אפשרות</h3>
          <div class="variant-choices">${options}</div>
        </div>
        <div class="modal-section">
          <h3>תיאור ומפרטים</h3>
          <p class="product-detail-desc">${p.desc}</p>
          <ul class="bullets">
            ${materials ? `<li><strong>חומרים/אפשרויות:</strong> ${materials}</li>` : ''}
            <li><strong>אפשרות נבחרת:</strong> ${vr.label}${vr.desc ? ` — ${vr.desc}` : ''}</li>
            ${p.dimensions ? `<li><strong>מידות:</strong> ${p.dimensions}</li>` : ''}
            ${p.features ? `<li><strong>תכונות:</strong> ${p.features}</li>` : ''}
          </ul>
        </div>
        <div class="modal-section">
          <h3>משלוח ואספקה</h3>
          <p class="muted-note">מידע על משלוח וזמן אספקה יעודכן לאחר שנגדיר אותם. כרגע המוצרים נשלחים ישירות מהספק בחו״ל.</p>
        </div>
        ${similarHtml}
      </div>
    </div>`;

  // gallery events
  const mainImg = els.productModalInner.querySelector('.gallery-main');
  const thumbBtns = els.productModalInner.querySelectorAll('.gallery-thumb');
  const setGalleryIndex = (i) => {
    const imgs = [...new Set(p.variants.map(v=>v.image).filter(Boolean))];
    if (!imgs.length) return;
    const ni = (i + imgs.length) % imgs.length;
    if (mainImg) { mainImg.src = imgs[ni]; mainImg.dataset.galleryCurrent = ni; }
    thumbBtns.forEach(b => b.classList.toggle('active', Number(b.dataset.galleryIndex) === ni));
  };
  thumbBtns.forEach(b => b.addEventListener('click', (e) => { e.stopPropagation(); setGalleryIndex(Number(b.dataset.galleryIndex)); }));
  els.productModalInner.querySelectorAll('[data-gallery-nav]').forEach(b => b.addEventListener('click', (e) => {
    e.stopPropagation();
    const cur = Number(mainImg?.dataset.galleryCurrent || 0);
    setGalleryIndex(cur + Number(b.dataset.galleryNav));
  }));
  const zoomBtn = document.getElementById('galleryZoomBtn');
  if (zoomBtn) zoomBtn.addEventListener('click', (e) => { e.stopPropagation(); const imgs = [...new Set(p.variants.map(v=>v.image).filter(Boolean))]; openLightbox(imgs, Number(mainImg?.dataset.galleryCurrent||0)); });
  if (mainImg) mainImg.style.cursor = 'zoom-in';
  if (mainImg) mainImg.addEventListener('click', (e) => { e.stopPropagation(); const imgs = [...new Set(p.variants.map(v=>v.image).filter(Boolean))]; openLightbox(imgs, Number(mainImg?.dataset.galleryCurrent||0)); });
}

function openProductModal(pid) {
  state.modalProductId = pid;
  renderProductModal();
  els.productModal.classList.add('open');
  els.productModal.setAttribute('aria-hidden', 'false');
  els.overlay.hidden = false;
  document.body.style.overflow = 'hidden';
}
function closeProductModal() {
  state.modalProductId = null;
  els.productModal.classList.remove('open');
  els.productModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (!els.cartDrawer.classList.contains('open')) els.overlay.hidden = true;
}

let toastTimer;
function showToast(msg) {
  els.toast.textContent = msg;
  els.toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.toast.classList.remove('show'), 3200);
}

function addToCart(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  const vr = currentVariant(p);
  const key = `${id}::${vr.id}`;
  state.cart[key] = (state.cart[key] || 0) + 1;
  saveCart();
  renderCart();
  showToast(`${p.name} (${vr.label}) נוסף לעגלה.`);
}

function bindEvents() {
  const modelCta = document.getElementById('modelSelectCta');
  if (modelCta) modelCta.addEventListener('click', (e) => { e.preventDefault(); const m = document.getElementById('models'); if (m) m.scrollIntoView({behavior:'smooth'}); });

  if (els.search) els.search.addEventListener('input', (e) => {
    state.query = e.target.value;
    if (els.productSelect && els.productSelect.value && els.productSelect.value !== e.target.value) {
      els.productSelect.value = '';
    }
    renderProducts();
  });
  if (els.productSelect) {
    els.productSelect.addEventListener('change', (e) => {
      const val = e.target.value;
      state.query = val;
      if (els.search) els.search.value = val;
      renderProducts();
    });
  }
  if (els.category) els.category.addEventListener('change', (e) => { state.category = e.target.value; renderProducts(); });

  function handleOpenClick(e) {
    if (e.target.closest('[data-stop-open="true"]') || e.target.closest('select') || e.target.closest('button[data-add]')) {
      const btn = e.target.closest('[data-add]');
      if (btn) { e.stopPropagation(); addToCart(btn.dataset.add); }
      return;
    }
    const card = e.target.closest('[data-open-product]');
    if (card) openProductModal(card.dataset.openProduct);
  }
  els.grid.addEventListener('click', handleOpenClick);
  if (els.featuredGrid) els.featuredGrid.addEventListener('click', handleOpenClick);

  function handleOpenKey(e) {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('[data-open-product]') && !e.target.closest('select,button,[data-stop-open="true"]')) {
      e.preventDefault();
      openProductModal(e.target.closest('[data-open-product]').dataset.openProduct);
    }
  }
  if (els.grid) els.grid.addEventListener('keydown', handleOpenKey);
  if (els.featuredGrid) els.featuredGrid.addEventListener('keydown', handleOpenKey);

  els.grid.addEventListener('change', (e) => {
    const sel = e.target.closest('[data-variant-for]');
    if (!sel) return;
    const pid = sel.dataset.variantFor;
    state.selections[pid] = Number(sel.value) || 0;
    renderProducts();
    if (state.modalProductId === pid) renderProductModal();
  });

  if (els.productModal) els.productModal.addEventListener('click', (e) => {
    const open = e.target.closest('[data-open-product]');
    if (open) { openProductModal(open.dataset.openProduct); return; }
    if (e.target.id === 'productModal') closeProductModal();
    if (e.target.closest('#closeModalBtn')) closeProductModal();
    const vbtn = e.target.closest('[data-modal-variant]');
    if (vbtn && state.modalProductId) {
      state.selections[state.modalProductId] = Number(vbtn.dataset.modalVariant) || 0;
      renderProductModal();
      renderProducts();
    }
    const addBtn = e.target.closest('#modalAddBtn');
    if (addBtn) addToCart(addBtn.dataset.add);
  });

  if (els.openCart) els.openCart.addEventListener('click', openCart);
  if (els.closeCart) els.closeCart.addEventListener('click', closeCart);
  if (els.overlay) els.overlay.addEventListener('click', () => { closeCart(); closeProductModal(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeProductModal(); closeCart(); }
  });

  els.cartItems.addEventListener('click', (e) => {
    const qtyBtn = e.target.closest('[data-qty]');
    const remBtn = e.target.closest('[data-remove]');
    if (qtyBtn) {
      const key = qtyBtn.dataset.qty;
      const delta = Number(qtyBtn.dataset.delta);
      state.cart[key] = (state.cart[key] || 0) + delta;
      if (state.cart[key] <= 0) delete state.cart[key];
      saveCart(); renderCart();
    }
    if (remBtn) {
      delete state.cart[remBtn.dataset.remove];
      saveCart(); renderCart();
    }
  });

    if (els.checkout) els.checkout.addEventListener('click', () => {
    const count = cartEntries().reduce((s, e) => s + e.qty, 0);
    if (!count) { showToast('העגלה ריקה. הוסיפו מוצרים לפני מעבר לתשלום.'); return; }
    window.location.href = 'checkout.html';
  });
}

function featuredProducts() {
  // pick 8 example leading products (spread across models/categories)
  const list = [];
  const used = new Set();
  for (const p of PRODUCTS) {
    if (list.length >= 8) break;
    const key = p.baseId || p.name;
    if (used.has(key)) continue;
    used.add(key);
    list.push(p);
  }
  return list.slice(0, 8);
}

function renderHomeCategories() {
  const el = document.getElementById('homeCategoryCards');
  if (!el) return;
  const cats = SHOP_CATEGORIES.map(name => {
    const p = PRODUCTS.find(x => shopCategory(x) === name);
    const img = p ? (p.variants[0]?.image || p.image || '') : '';
    return { name, img };
  });
  el.innerHTML = cats.map(c => `
    <a class="category-card" href="products.html?category=${encodeURIComponent(c.name)}">
      <div class="category-card-media">
        ${c.img ? `<img src="${c.img}" alt="${c.name}" loading="lazy" referrerpolicy="no-referrer" onerror="this.style.display='none'">` : ''}
      </div>
      <div class="category-card-body">
        <h3>${c.name}</h3>
        <span class="category-card-link">לצפייה במוצרים</span>
      </div>
    </a>`).join('');
}

function renderFeatured() {
  if (!els.featuredGrid) return;
  let items = featuredProducts();
  if (state.model !== 'All') items = items.filter(p => p.models.some(m => m.startsWith(state.model)));
  if (!items.length) items = featuredProducts();
  els.featuredGrid.innerHTML = items.slice(0,8).map(p => {
    const vr = p.variants[0];
    return `
      <article class="featured-card clickable" data-open-product="${p.id}">
        <img class="part-image" src="${vr.image}" alt="${p.name}" loading="lazy" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src='';this.replaceWith(Object.assign(document.createElement('div'),{className:'part-icon',textContent:'תמונת מוצר תתווסף בקרוב'}));">
        <h3>${p.name}</h3>
        <p class="meta">${p.models[0]}</p>
        <div class="price-row"><span class="price">${formatPrice(variantPrice(p, vr))}</span><span class="view-hint">לפרטים</span></div>
      </article>`;
  }).join('');
}

function applyProductsPageFromQuery() {
  const titleEl = document.getElementById('productsPageTitle');
  const subEl = document.getElementById('productsPageSub');
  if (!titleEl) return;
  const params = new URLSearchParams(window.location.search);
  const model = params.get('model') || 'All';
  const cat = params.get('category') || 'All';
  state.model = model;
  if (cat && cat !== 'All') state.category = cat;
  const switcher = document.getElementById('modelSwitcher');
  if (switcher) {
    switcher.querySelectorAll('[data-model]').forEach(a => a.classList.toggle('active', a.dataset.model === model));
  }
  const catLabel = (cat && cat !== 'All') ? cat : '';
  if (model === 'All') {
    titleEl.textContent = catLabel ? catLabel : 'כל המוצרים';
    if (subEl) subEl.textContent = catLabel ? `מוצרים בקטגוריית ${catLabel}.` : 'כל המוצרים לכל דגמי טסלה.';
    document.title = (catLabel || 'כל המוצרים') + ' - Tesrael';
  } else {
    const label = model === 'Model 3' ? M3 : model === 'Model Y' ? MY : model;
    titleEl.textContent = catLabel ? `${catLabel} עבור ${label}` : `מוצרים עבור ${label}`;
    if (subEl) subEl.textContent = catLabel ? `${catLabel} המתאימים ל-${label}.` : `כל המוצרים המתאימים ל-${label}.`;
    document.title = (catLabel ? `${catLabel} - ${label}` : `מוצרים עבור ${label}`) + ' - Tesrael';
  }
}

// Payment gateway integration placeholder (no active payment processing)
// Set provider + credentials/server endpoints only after choosing an Israeli gateway.
const PAYMENT_CONFIG = {
  provider: null, // e.g. 'cardcom' | 'tranzila' | 'payplus' | 'meshulam' | 'pelecard'
  mode: 'disabled', // 'disabled' | 'sandbox' | 'production'
  createPaymentUrl: '', // server endpoint that creates a secure payment session
  confirmPaymentUrl: '' // server/webhook-confirmed status endpoint
};

function getCartSummary() {
  const entries = cartEntries();
  return {
    items: entries.map(e => ({
      id: e.key, name: e.product.name, model: e.product.models.join(", "), variant: e.variant.label,
      qty: e.qty, unitPrice: variantPrice(e.product, e.variant), total: variantPrice(e.product, e.variant) * e.qty,
      image: e.variant.image
    })),
    total: cartTotal(),
    count: entries.reduce((s,e)=>s+e.qty,0)
  };
}

function initCheckoutPage() {
  const form = document.getElementById("checkoutForm");
  const summaryEl = document.getElementById("checkoutSummary");
  const totalEl = document.getElementById("checkoutTotal");
  const shippingNote = document.getElementById("shippingMethodNote");
  if (!form || !summaryEl) return;
  const summary = getCartSummary();
  if (!summary.count) {
    summaryEl.innerHTML = '<div class="empty">העגלה ריקה. <a href="products.html">חזרה לחנות</a></div>';
    form.style.display = "none";
    if (totalEl) totalEl.textContent = formatPrice(0);
    return;
  }
  summaryEl.innerHTML = summary.items.map(it => `
    <div class="checkout-item">
      <img src="${it.image}" alt="${it.name}" class="checkout-item-img" onerror="this.style.display='none'">
      <div class="checkout-item-info">
        <div class="checkout-item-name">${it.name}</div>
        <div class="checkout-item-meta">${it.model} · ${it.variant}</div>
        <div class="checkout-item-meta">כמות: ${it.qty} · ${formatPrice(it.unitPrice)} ליחידה</div>
      </div>
      <div class="checkout-item-price">${formatPrice(it.total)}</div>
    </div>`).join("");
  if (totalEl) totalEl.textContent = formatPrice(summary.total);
  const totalFinalEl = document.getElementById("checkoutTotalFinal");
  if (totalFinalEl) totalFinalEl.textContent = formatPrice(summary.total);

  const updateShippingNote = () => {
    const method = form.querySelector('input[name="shippingMethod"]:checked');
    if (shippingNote) shippingNote.textContent = method ? "עלות משלוח וזמן אספקה יתואמו בהמשך ולא כלולים בסכום המוצג." : "";
  };
  form.querySelectorAll('input[name="shippingMethod"]').forEach(r => r.addEventListener("change", updateShippingNote));
  updateShippingNote();

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const customer = {
      fullName: String(data.get("fullName")||"").trim(),
      phone: String(data.get("phone")||"").trim(),
      email: String(data.get("email")||"").trim(),
      address: String(data.get("address")||"").trim(),
      city: String(data.get("city")||"").trim(),
      notes: String(data.get("notes")||"").trim()
    };
    const shippingMethod = "יתוגדר בהמשך";
    if (!customer.fullName || !customer.phone || !customer.email || !customer.address || !customer.city || !shippingMethod) {
      showToast("נא למלא את כל שדות החובה ולבחור שיטת משלוח.");
      return;
    }
    const current = getCartSummary();
    if (!current.count) { showToast("העגלה ריקה."); return; }
    const order = {
      id: "TSR-" + Date.now(),
      createdAt: new Date().toISOString(),
      customer, shippingMethod,
      shippingCost: null,
      shippingNote: "עלות משלוח וזמן אספקה יתואמו בנפרד",
      items: current.items,
      subtotal: current.total,
      total: current.total,
      status: "בקשת הזמנה התקבלה - התשלום והתיאום יבוצעו בנפרד"
    };
    localStorage.setItem("vd_last_order", JSON.stringify(order));
    state.cart = {};
    saveCart();
    renderCart();
    window.location.href = "order-confirmation.html";
  });
}

function initConfirmationPage() {
  const el = document.getElementById("confirmationContent");
  if (!el) return;
  let order = null;
  try { order = JSON.parse(localStorage.getItem("vd_last_order") || "null"); } catch {}
  if (!order) {
    el.innerHTML = '<div class="info-card"><p>לא נמצאה הזמנה להצגה.</p><p><a class="btn btn-primary" href="products.html">לחנות</a></p></div>';
    return;
  }
  const itemsHtml = (order.items||[]).map(it => `
    <div class="checkout-item">
      <img src="${it.image}" alt="${it.name}" class="checkout-item-img" onerror="this.style.display='none'">
      <div class="checkout-item-info">
        <div class="checkout-item-name">${it.name}</div>
        <div class="checkout-item-meta">${it.model} · ${it.variant}</div>
        <div class="checkout-item-meta">כמות: ${it.qty} · ${formatPrice(it.unitPrice)} ליחידה</div>
      </div>
      <div class="checkout-item-price">${formatPrice(it.total)}</div>
    </div>`).join("");
  el.innerHTML = `
    <div class="info-card confirmation-card">
      <div class="confirmation-status">בקשת ההזמנה התקבלה</div>
      <p class="confirmation-note">ההזמנה נשמרה כסיכום בקשת הזמנה. <strong>לא בוצע תשלום</strong> - התשלום והתיאום יבוצעו בנפרד.</p>
      <div class="confirmation-meta">
        <div><strong>מספר הזמנה:</strong> ${order.id}</div>
        <div><strong>שם:</strong> ${order.customer.fullName}</div>
        <div><strong>טלפון:</strong> ${order.customer.phone}</div>
        <div><strong>אימייל:</strong> ${order.customer.email}</div>
        <div><strong>כתובת:</strong> ${order.customer.address}, ${order.customer.city}</div>
        <div><strong>שיטת משלוח:</strong> ${order.shippingMethod}</div>
        ${order.customer.notes ? `<div><strong>הערות:</strong> ${order.customer.notes}</div>` : ''}
      </div>
    </div>
    <div class="info-card">
      <h2>סיכום הזמנה</h2>
      <div class="checkout-items">${itemsHtml}</div>
      <div class="checkout-totals">
        <div class="checkout-total-row"><span>סיכום מוצרים</span><span>${formatPrice(order.subtotal)}</span></div>
        <div class="checkout-total-row"><span>משלוח</span><span>יתואם בנפרד</span></div>
        <div class="checkout-total-row final"><span>סכום מוצרים לתיאום</span><span>${formatPrice(order.total)}</span></div>
      </div>
      <p class="muted-note">* עלות משלוח וזמן אספקה יתואמו בנפרד. הסכום הסופי ייקבע לאחר התיאום.</p>
    </div>`;
}

function init() {
  if (els.year) els.year.textContent = new Date().getFullYear();
  applyProductsPageFromQuery();
  initCategories();
  initProductPicker();
  bindEvents();
  if (els.modelTrust) els.modelTrust.style.display = (state.model === 'All') ? '' : 'none';
  renderProducts();
  renderFeatured();
  renderHomeCategories();
  renderCart();
  initCheckoutPage();
  initConfirmationPage();
}

function initMobileMenu() {
  const toggle = document.getElementById('menuToggle');
  const nav = document.getElementById('siteNav');
  if (!toggle || !nav) return;
  const close = () => { nav.classList.remove('open'); toggle.classList.remove('open'); toggle.setAttribute('aria-expanded','false'); };
  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = nav.classList.toggle('open');
    toggle.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
  document.addEventListener('click', (e) => { if (nav.classList.contains('open') && !nav.contains(e.target) && !toggle.contains(e.target)) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  window.addEventListener('resize', () => { if (window.innerWidth > 900) close(); });
}

initMobileMenu();
init();
