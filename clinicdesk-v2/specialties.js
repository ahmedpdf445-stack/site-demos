// Field sets per specialty. type: text | area | num | sel (opts). Add or edit fields freely: no code changes needed.
// The software only records what the doctor types. It never suggests a diagnosis or a treatment.
const F=(k,en,ar,type="text",opts)=>({k,en,ar,type,opts});
window.SPECIALTIES={
general:{en:"General",ar:"عام",
 intake:[F("allergies","Allergies","الحساسية"),F("meds","Current medications","الأدوية الحالية","area"),F("chronic","Chronic conditions","أمراض مزمنة")],
 exam:[F("vitals","Vitals (BP, pulse, temp)","العلامات الحيوية"),F("findings","Examination findings","نتائج الفحص","area")],
 plan:[F("plan","Plan","الخطة","area")]},
dental:{en:"Dental",ar:"أسنان",
 intake:[F("allergies","Allergies (e.g. anaesthetic, latex)","الحساسية (مخدر، لاتكس)"),F("meds","Current medications","الأدوية الحالية","area"),F("bleeding","Bleeding / blood conditions","نزيف / أمراض الدم"),F("pregnant","Pregnancy","حمل","sel",["No","Yes","N/A"])],
 exam:[F("teeth","Tooth numbers involved (FDI)","أرقام الأسنان المعنية"),F("soft","Gums / soft tissue","اللثة / الأنسجة الرخوة"),F("findings","Clinical findings","نتائج الفحص","area"),F("xray","X-ray notes","ملاحظات الأشعة","area")],
 plan:[F("proc","Procedures planned","الإجراءات المخططة","area"),F("sessions","Number of sessions","عدد الجلسات","num"),F("next","Next-visit work","عمل الزيارة القادمة")]},
internal:{en:"Internal medicine",ar:"باطنة",
 intake:[F("allergies","Allergies","الحساسية"),F("meds","Current medications","الأدوية الحالية","area"),F("chronic","Chronic conditions","أمراض مزمنة"),F("surg","Past surgeries","عمليات سابقة"),F("smoking","Smoking","التدخين","sel",["No","Yes","Former"])],
 exam:[F("bp","Blood pressure","ضغط الدم"),F("pulse","Pulse","النبض"),F("temp","Temperature","الحرارة"),F("weight","Weight (kg)","الوزن","num"),F("sugar","Blood sugar","السكر"),F("findings","Examination findings","نتائج الفحص","area"),F("labs","Lab / imaging results (as received)","نتائج التحاليل والأشعة","area")],
 plan:[F("orders","Tests ordered","التحاليل المطلوبة","area"),F("plan","Plan","الخطة","area")]},
derma:{en:"Dermatology",ar:"جلدية",
 intake:[F("allergies","Allergies","الحساسية"),F("meds","Current medications / creams","الأدوية والكريمات الحالية","area"),F("skintype","Skin type","نوع البشرة","sel",["","I","II","III","IV","V","VI"]),F("family","Family skin history","تاريخ عائلي")],
 exam:[F("site","Site of lesion / area","مكان الإصابة"),F("lesion","Description (size, colour, shape)","الوصف","area"),F("duration","Duration","المدة"),F("findings","Examination findings","نتائج الفحص","area")],
 plan:[F("plan","Plan","الخطة","area"),F("sessions","Sessions planned","عدد الجلسات","num")]},
physio:{en:"Physiotherapy",ar:"علاج طبيعي",
 intake:[F("referral","Referring doctor / diagnosis (as given)","الطبيب المحول / التشخيص"),F("meds","Current medications","الأدوية الحالية","area"),F("surg","Past surgeries / injuries","عمليات / إصابات سابقة","area")],
 exam:[F("site","Area treated","المنطقة"),F("pain","Pain score (0-10)","درجة الألم","num"),F("rom","Range of motion","مدى الحركة"),F("strength","Strength","القوة"),F("findings","Assessment notes","ملاحظات التقييم","area")],
 plan:[F("goals","Goals","الأهداف","area"),F("sessions","Sessions planned","عدد الجلسات","num"),F("exercises","Home exercises","تمارين منزلية","area")]},
pediatrics:{en:"Pediatrics",ar:"أطفال",
 intake:[F("guardian","Parent / guardian name","اسم ولي الأمر"),F("birth","Birth history","تاريخ الولادة","area"),F("allergies","Allergies","الحساسية"),F("vacc","Vaccination notes","ملاحظات التطعيم","area"),F("feeding","Feeding","التغذية")],
 exam:[F("weight","Weight (kg)","الوزن","num"),F("height","Height / length (cm)","الطول","num"),F("head","Head circumference (cm)","محيط الرأس","num"),F("temp","Temperature","الحرارة"),F("findings","Examination findings","نتائج الفحص","area")],
 plan:[F("plan","Plan","الخطة","area"),F("vaccdue","Vaccines due (doctor's note)","تطعيمات مستحقة")]}
};
