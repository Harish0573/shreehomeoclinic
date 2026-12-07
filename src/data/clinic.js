import { googleProfile } from './reviews';
// Public listings used for the following contact information: HHF member directory and Practo clinic profile.
// Confirm clinic contact details, WhatsApp availability and opening hours with the owner before publishing.
export const clinic = { name: 'Shree Homeo Care & Counselling Centre', consultant: 'Dr. Rani Chaudhary', qualification: 'BHMS', registration: '', bio: 'Dr. Rani Chaudhary has worked as a homeopath and counsellor since 2007. She has experience listening to patients, understanding their health concerns and providing medical advice, guidance and counselling.', photo: '/images/dr-rani-chaudhary.webp', logo: '/images/shree-homeo-care-logo.webp', address: 'Shree Homeo Clinic, Kathora Rd, near Shree Gajannan Temple, Siddhivinayak Nagar, Amravati, Maharashtra 444604', phone: '+91 8308344133', email: 'shreehomeoclinic26@gmail.com', instagram: 'https://www.instagram.com/shreehomeoclinic_/', facebook: 'https://www.facebook.com/profile.php?id=61597339580155', hours: 'Mon–Sat: 11 AM–2 PM and 6 PM–9 PM. Please confirm Sunday hours by phone.', whatsapp: '918308344133', mapsUrl: googleProfile, social: [] };
// Qualifications and professional experience supplied by the clinic; confirm records before publication.
export const doctorCredentials = {
  education: [{ degree: 'Bachelor of Homeopathic Medicine and Surgery (BHMS)', university: 'Maharashtra University of Health Sciences (MUHS), Nashik' }],
  certificates: ['CGO – Nagpur', 'CCH – Nagpur', 'Certificate in Guidance Course – counselling training'],
  experience: ['Practising in homeopathy since 2007', 'Homeopathic consultation and patient guidance', 'Guidance on women’s health concerns', 'Counselling for stress and emotional concerns', 'Individual health advice and guidance based on patient needs'],
  achievements: [],
};
export const clinicMission = 'Our aim is to help each patient lead a healthier life through appropriate medical guidance, health awareness and emotional support.';
export const whatsappLink = (message = 'Hello Shree Homeo Care & Counselling Centre, I would like to enquire about an appointment with Dr. Rani Chaudhary. Please share available timings.') => `https://wa.me/${clinic.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
export const services = [
  { icon: 'leaf', title: 'Homeopathic consultation', category: 'Consultation', text: 'A conversation about your health history, concerns and available care options.' },
  { icon: 'chat', title: 'Personal counselling', category: 'Counselling', text: 'Discuss personal challenges and ask about appropriate counselling support.' },
  { icon: 'smile', title: 'Stress & emotional well-being', category: 'Counselling', text: 'Talk about stress, sleep and emotional concerns, and appropriate professional support.' },
  { icon: 'check', title: 'Individual health guidance', category: 'Consultation', text: 'Discuss your questions and when to seek evidence-based medical care.' },
];
// Conditions listed by the clinic as consultation topics, not proven treatment indications.
export const concerns = [
  { id: 'digestive', icon: 'medical-digestive', title: 'Digestive problems', text: 'Discuss digestive symptoms, eating habits and appropriate medical care.', topics: ['Acidity and gas', 'Indigestion', 'Constipation', 'Diarrhoea', 'Stomach pain', 'Poor appetite', 'Acid reflux (GERD)'] },
  { id: 'piles', icon: 'medical-piles', title: 'Piles, fissures and fistula', text: 'Discuss pain, itching or other concerns around the anus, and arrange appropriate medical evaluation.', topics: ['Piles (haemorrhoids)', 'Anal pain', 'Bleeding', 'Itching', 'Anal fissures', 'Fistula'] },
  { id: 'allergies', icon: 'medical-allergies', title: 'Allergy concerns', text: 'Discuss allergy symptoms and possible triggers with the clinician.', topics: ['Runny nose', 'Sneezing', 'Itchy eyes', 'Skin allergies', 'Food allergy reactions'] },
  { id: 'skin-hair', icon: 'medical-skin-hair', title: 'Skin and hair concerns', text: 'Talk about skin changes and hair or scalp problems.', topics: ['Acne', 'Eczema', 'Psoriasis', 'Itchy skin', 'Hair loss', 'Dandruff'] },
  { id: 'respiratory', icon: 'medical-respiratory', title: 'Respiratory concerns', text: 'Discuss recurring respiratory symptoms and the need for appropriate diagnosis or treatment.', topics: ['Cold and cough', 'Asthma', 'Bronchitis', 'Sinusitis', 'Recurring respiratory symptoms'] },
  { id: 'women', icon: 'medical-women', title: 'Women’s health', text: 'Discuss menstrual and reproductive health concerns and specialist referrals when needed.', topics: ['Irregular periods', 'Period pain', 'Premenstrual symptoms (PMS)', 'Menopause', 'Infertility and fertility guidance'] },
  { id: 'children', icon: 'medical-children', title: 'Children’s health', text: 'Discuss general child health concerns alongside appropriate paediatric care.', topics: ['Cold and cough', 'Fever', 'Stomach pain', 'Teething concerns', 'General child health'] },
  { id: 'bones-joints', icon: 'medical-bones-joints', title: 'Bone and joint concerns', text: 'Discuss pain, movement and bone or joint health.', topics: ['Knee pain', 'Back pain', 'Neck pain', 'Arthritis', 'Joint pain', 'Bone health concerns'] },
  { id: 'urinary', icon: 'medical-urinary', title: 'Kidney stones and urinary concerns', text: 'Discuss urinary symptoms and the need for medical tests or referral.', topics: ['Kidney stones', 'Burning while passing urine', 'Frequent urination', 'Urinary tract concerns'] },
  { id: 'thyroid', icon: 'medical-thyroid', title: 'Thyroid concerns', text: 'Discuss thyroid symptoms and medical follow-up. Continue prescribed thyroid treatment unless your treating clinician advises otherwise.', topics: ['Overactive thyroid', 'Underactive thyroid', 'Weight changes', 'Tiredness', 'Related symptoms'] },
  { id: 'counselling', icon: 'medical-counselling', title: 'Mental health and counselling', text: 'A space to discuss emotional concerns, coping strategies and appropriate mental health support.', topics: ['Stress', 'Anxiety', 'Depression', 'Sleep difficulties', 'Irritability', 'Emotional difficulties', 'Mental health guidance'] },
];
export const values = [
  ['heart', 'Personal guidance', 'We listen to each patient and discuss individual health needs.'],
  ['clipboard', 'Appropriate medical advice', 'Understand your health concerns and the next steps in care.'],
  ['family', 'Women and children', 'Health guidance for women and families, with specialist care when needed.'],
  ['chat', 'Mental health and counselling', 'Supportive conversations about stress and emotional well-being.'],
  ['guidance', 'Specialist referrals', 'Referral to appropriate medical specialists when necessary.'],
];
export const faqs = [
  ['How can I book an appointment?', 'You can request an appointment through our appointment page, call +91 8308344133 or contact us on WhatsApp. Your appointment is confirmed once the clinic replies.'],
  ['Where is the clinic located?', 'Our clinic address is Shree Homeo Clinic, Kathora Rd, near Shree Gajannan Temple, Siddhivinayak Nagar, Amravati, Maharashtra 444604. Visit the Contact page for Google Maps and directions.'],
  ['Is counselling available at the clinic?', 'Yes. Dr. Rani Chaudhary offers counselling for stress, emotional concerns and personal challenges. Contact the clinic to discuss your needs and confirm availability.'],
  ['What can I expect during a consultation?', 'The consultant will listen to your concerns, discuss your medical history and review appropriate next steps. Bring any relevant medical reports and a list of your current medicines. Continue prescribed treatment unless your treating clinician advises otherwise.']
];

export const concernVisitNotes = {
  "digestive": "When symptoms occur, how long they have lasted, and any food-related patterns.",
  "piles": "Describe discomfort, changes in bowel habits and any bleeding so appropriate evaluation can be discussed.",
  "allergies": "Share possible triggers, previous reactions and any allergy medicines you use.",
  "skin-hair": "Describe changes in your skin or scalp and products or medicines you have used.",
  "respiratory": "Share the duration of symptoms, possible triggers and any current respiratory medicines.",
  "women": "Bring relevant menstrual history, previous reports and questions about reproductive health.",
  "children": "Parents or caregivers can share the child’s symptoms, medical history and current medicines.",
  "bones-joints": "Describe where discomfort occurs, how movement affects it and any previous investigations.",
  "urinary": "Bring previous test reports if available and describe urinary symptoms or changes.",
  "thyroid": "Bring thyroid test reports and details of your current prescribed treatment.",
  "counselling": "Share the concerns you feel comfortable discussing, including changes in mood, sleep or daily life."
};
