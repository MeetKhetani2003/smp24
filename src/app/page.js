"use client";
import React, { useState, useEffect, useRef } from 'react';

// ==========================================
// HIGH-FIDELITY SVG ICON LIBRARY 
// ==========================================
const Icon = ({ name, className = "w-5 h-5", strokeWidth = 1.5 }) => {
  const paths = {
    mp: <><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></>,
    politics: <><path d="M3 22v-8"/><path d="M7 22v-8"/><path d="M11 22v-8"/><path d="M15 22v-8"/><path d="M19 22v-8"/><path d="M2 14h20"/><path d="M2 10l10-7 10 7H2z"/></>,
    tech: <><rect x="4" y="4" width="16" height="16" rx="2" ry="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></>,
    agriculture: <><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></>,
    business: <><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></>,
    education: <><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></>,
    local: <><circle cx="12" cy="12" r="2"/><path d="M16.24 7.76a6 6 0 0 1 0 8.49m-8.48-.01a6 6 0 0 1 0-8.49m11.31-2.82a10 10 0 0 1 0 14.14m-14.14 0a10 10 0 0 1 0-14.14"/></>,
    trending: <><path d="M12 2c0 0-5 3.5-5 9 0 4.5 3.5 6 5 9 1.5-3 5-4.5 5-9 0-5.5-5-9-5-9z"/></>,
    entertainment: <><rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="2" y1="7" x2="7" y2="7"/><line x1="2" y1="17" x2="7" y2="17"/><line x1="17" y1="17" x2="22" y2="17"/><line x1="17" y1="7" x2="22" y2="7"/></>,
    sports: <><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></>,
    clock: <><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>,
    eye: <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></>,
    user: <><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></>,
    share: <><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></>,
    message: <><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></>,
    bookmark: <><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></>,
    search: <><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></>,
    x: <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>,
    arrowRight: <><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></>
  };

  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      {paths[name] || <circle cx="12" cy="12" r="10" />}
    </svg>
  );
};

// ==========================================
// STATIC DATA 
// ==========================================

const SAMPLE_ARTICLES = [
  {
    id: "art-1",
    title: "मध्य प्रदेश में नई औद्योगिक नीति को मंजूरी, 50,000 युवाओं को मिलेगा रोजगार: मुख्यमंत्री",
    subtitle: "कैबिनेट बैठक में लिए गए कई ऐतिहासिक फैसले, भोपाल-इंदौर इंडस्ट्रियल कॉरिडोर का होगा विस्तार।",
    category: "Madhya Pradesh",
    publishDate: "2026-05-27T10:30:00Z",
    expiryTime: "24 Hours Left",
    author: "राजेश शर्मा",
    readTime: "4 min read",
    views: "12.4K",
    likes: 842,
    tags: ["Industrial Policy 2026", "Madhya Pradesh", "Employment", "Cabinet Decision"],
    image: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&q=80&w=1600",
    content: [
      { type: "paragraph", text: "भोपाल। मध्य प्रदेश सरकार ने राज्य के युवाओं के लिए एक बड़ा ऐतिहासिक कदम उठाते हुए नई 'युवा उद्यमी एवं औद्योगिक नीति 2026' को हरी झंडी दे दी है। मुख्यमंत्री की अध्यक्षता में आयोजित कैबिनेट की विशेष बैठक में इस प्रस्ताव पर मुहर लगाई गई। इस नीति का मुख्य उद्देश्य राज्य के भीतर नवीन उद्योगों को आकर्षित करना और स्थानीय युवाओं के लिए व्यापक स्तर section पर रोजगार का सृजन करना है।" },
      { type: "paragraph", text: "बैठक के बाद प्रेस को संबोधित करते हुए राज्य के उद्योग मंत्री ने बताया कि यह नीति विशेष रूप से टियर-2 और टियर-3 शहरों में औद्योगिक विकास को गति देने के लिए तैयार की गई है। पिछले कुछ वर्षों में राज्य से प्रतिभा पलायन (Brain Drain) एक बड़ी चिंता का विषय रहा है, जिसे रोकने के लिए यह कदम उठाया गया है।" },
      { type: "quote", text: "हमारी सरकार का लक्ष्य केवल कागजी विकास नहीं, बल्कि धरातल पर बदलाव लाना है। भोपाल और इंदौर के बीच का कॉरिडोर भारत के प्रमुख औद्योगिक हब के रूप में उभरेगा।" },
      { type: "heading", text: "योजना की मुख्य विशेषताएं (Key Highlights)" },
      { type: "list", items: [
        "नए स्टार्टअप्स को पहले 3 वर्षों तक स्टेट जीएसटी (SGST) में 100% की छूट।",
        "महिला उद्यमियों के लिए 5% अतिरिक्त सब्सिडी और 10 लाख रुपये तक का कोलैटरल-फ्री लोन।",
        "औद्योगिक भूमि आवंटन की प्रक्रिया को पूरी तरह से डिजिटल और 15 दिनों के भीतर सुनिश्चित करना।",
        "कुशल श्रमबल तैयार करने के लिए 10 नए मेगा कौशल विकास केंद्र (Skill Development Centers) की स्थापना।"
      ]},
      { type: "paragraph", text: "योजना के तहत नए स्टार्टअप्स को सरकार की तरफ से कम ब्याज दरों पर ऋण और बुनियादी ढांचा उपलब्ध कराया जाएगा। स्थानीय प्रशासन को निर्देशित किया गया है कि वे भूमि आवंटन की प्रक्रिया को पारदर्शी और तीव्र बनाएं। सिंगल विंडो क्लीयरेंस सिस्टम को और अधिक मजबूत किया जा रहा है ताकि निवेशकों को किसी भी प्रकार की लालफीताशाही का सामना न करना पड़े।" },
      { type: "heading", text: "भोपाल-इंदौर इंडस्ट्रियल कॉरिडोर का पुनरुद्धार" },
      { type: "paragraph", text: "अधिकारियों के अनुसार, कॉरिडोर के दोनों किनारों पर विशेष आर्थिक क्षेत्र (SEZ) स्थापित किए जाएंगे जहां इलेक्ट्रॉनिक्स, टेक्सटाइल और ऑटोमोबाइल सेक्टर्स की बड़ी वैश्विक कंपनियां अपने प्लांट स्थापित करेंगी। हाल ही में ताइवान और जापान की कुछ प्रमुख कंपनियों ने इस क्षेत्र में निवेश की इच्छा जताई है।" },
      { type: "paragraph", text: "आर्थिक विशेषज्ञों का मानना है कि यदि यह नीति अपने तय समय सीमा में लागू होती है, तो यह न केवल प्रत्यक्ष रोजगार मिलेगा बल्कि सहायक उद्योगों (Ancillary Industries) को भी भारी बढ़ावा मिलेगा। इससे पूरे प्रदेश की अर्थव्यवस्था को एक नई दिशा मिलेगी और मध्य प्रदेश भारत के 'ग्रोथ इंजन' में महत्वपूर्ण भूमिका निभाएगा।" }
    ]
  },
  {
    id: "art-2",
    title: "भारत में 6G इंटरनेट का पहला सफल परीक्षण संपन्न; 100 गुना अधिक रफ्तार के साथ डिजिटल क्रांति",
    subtitle: "दूरसंचार मंत्रालय और आईआईटी दिल्ली के संयुक्त तत्वावधान में हासिल हुई बड़ी सफलता।",
    category: "Technology",
    publishDate: "2026-05-27T08:15:00Z",
    expiryTime: "22 Hours Left",
    author: "अमित वर्मा",
    readTime: "3 min read",
    views: "18.9K",
    likes: 1250,
    tags: ["6G Network", "Telecom", "IIT Delhi", "Innovation"],
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1200",
    content: [
      { type: "paragraph", text: "नई दिल्ली। भारत ने वैश्विक स्तर पर तकनीक के क्षेत्र में एक और ऐतिहासिक मील का पत्थर पार कर लिया है। दूरसंचार विभाग (DoT) और भारतीय प्रौद्योगिकी संस्थान (IIT) दिल्ली के वैज्ञानिकों ने देश के पहले स्वदेशी 6G टेस्टबेड पर रिकॉर्ड-तोड़ डेटा ट्रांसफर स्पीड हासिल करने में सफलता पाई है।" },
      { type: "paragraph", text: "यह तकनीक वर्तमान 5G नेटवर्क की तुलना में लगभग 100 गुना अधिक तेज बताई जा रही है। परीक्षण के दौरान लेटेंसी रेट लगभग शून्य (माइक्रोसेकंड्स में) दर्ज की गई, जो रोबोटिक सर्जरी, स्वायत्त वाहनों और वास्तविक समय के होलोग्राफिक संचार को पूरी तरह सुरक्षित और सुगम बना देगी।" },
      { type: "quote", text: "6G केवल गति के बारे में नहीं है, यह बुद्धिमत्ता और असीमित कनेक्टिविटी का संगम है। हम वैश्विक मानकों को तय करने में अग्रणी भूमिका निभा रहे हैं।" },
      { type: "heading", text: "कब तक उपलब्ध होगी आम नागरिकों के लिए?" },
      { type: "paragraph", text: "विशेषज्ञों का मानना है कि इस तकनीक का व्यावसायिक उपयोग वर्ष 2029-2030 तक शुरू हो सकेगा। फिलहाल इस तकनीक को सुरक्षा मानकों, तरंग आवृत्तियों के वैश्विक आवंटन और इंफ्रास्ट्रक्चर डेवलपमेंट के दौर से गुजरना होगा। भारत का यह आत्मनिर्भर प्रयास वैश्विक पटल पर उसकी तकनीकी धाक को और मजबूत करेगा।" },
      { type: "paragraph", text: "इसके अतिरिक्त, इस तकनीक के माध्यम से स्मार्ट सिटी प्रोजेक्ट्स को अभूतपूर्व गति मिलेगी। सरकार ने अगले चरण के परीक्षणों के लिए 500 करोड़ रुपये का अतिरिक्त बजट भी आवंटित किया है।" }
    ]
  },
  {
    id: "art-3",
    title: "इसरो का नया कीर्तिमान: शुक्र ग्रह के रहस्यों को उजागर करने के लिए 'शुक्रयान-1' की तैयारी तेज",
    subtitle: "सल्फ्यूरिक एसिड के बादलों और भयंकर तापमान के बीच जीवन की संभावनाओं को खंगालेगा भारतीय यान।",
    category: "Technology",
    publishDate: "2026-05-26T14:20:00Z",
    expiryTime: "Expired",
    author: "प्रियंका दुबे",
    readTime: "5 min read",
    views: "15.3K",
    likes: 911,
    tags: ["ISRO", "Space", "Shukrayaan", "Science"],
    image: "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?auto=format&fit=crop&q=80&w=1200",
    content: [
      { type: "paragraph", text: "श्रीहरिकोटा। भारतीय अंतरिक्ष अनुसंधान संगठन (ISRO) अब मंगल और चंद्रमा के बाद सौरमंडल के सबसे गर्म ग्रह 'शुक्र' (Venus) पर तिरंगा फहराने की तैयारी में जुट गया है। इसरो के वैज्ञानिकों ने पुष्टि की है कि 'शुक्रयान-1' मिशन की रूपरेखा पूरी तरह तैयार हो चुकी है।" },
      { type: "paragraph", text: "शुक्र ग्रह की सतह अत्यधिक गर्म है और वहां का वायुमंडल सल्फ्यूरिक एसिड के मोटे बादलों से घिरा हुआ है। ऐसे प्रतिकूल वातावरण में काम करने के लिए इसरो एक विशेष प्रकार के रडार और इंफ्रारेड सेंसर का निर्माण कर रहा है जो बादलों को चीरकर सतह की 3D मैपिंग कर सकेंगे।" }
    ]
  },
  {
    id: "art-4",
    title: "इंदौर के युवा किसान ने किया कमाल, 'हाइड्रोपोनिक्स' तकनीक से बंजर जमीन पर उगाया केसर",
    subtitle: "बिना मिट्टी और सीमित पानी के साथ तैयार की बेहतरीन फसल, शुद्ध मुनाफा 4 गुना बढ़ा।",
    category: "Agriculture",
    publishDate: "2026-05-27T05:40:00Z",
    expiryTime: "19 Hours Left",
    author: "राकेश पटेल",
    readTime: "3 min read",
    views: "9.8K",
    likes: 670,
    tags: ["Agriculture", "Innovation", "Farmers", "Indore"],
    image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&q=80&w=1200",
    content: [
      { type: "paragraph", text: "इंदौर। मध्य प्रदेश का इंदौर जिला हमेशा से ही नवाचारों में सबसे आगे रहा है। इस बार यहां के एक युवा किसान आकाश पाटीदार ने अपनी सूझबूझ से कृषि के क्षेत्र में तहलका मचा दिया है।" },
      { type: "quote", text: "लोग कहते थे कि केसर सिर्फ कश्मीर की वादियों में ही उग सकता है, लेकिन विज्ञान और सही तकनीक से हम प्रकृति की सीमाओं को भी पार कर सकते हैं।" }
    ]
  },
  {
    id: "art-5",
    title: "भारतीय शेयर बाजार रिकॉर्ड ऊंचाई पर: निफ्टी 26,000 के पार, निवेशकों में भारी उत्साह",
    subtitle: "वैश्विक संकेतों और घरेलू संस्थागत निवेशकों की भारी लिवाली से बाजार में शानदार तेजी जारी।",
    category: "Business",
    publishDate: "2026-05-25T11:10:00Z",
    expiryTime: "Expired",
    author: "संजय मेहता",
    readTime: "4 min read",
    views: "21.5K",
    likes: 1420,
    tags: ["Stock Market", "Nifty 50", "Economy", "Investment"],
    image: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&q=80&w=1200",
    content: [
      { type: "paragraph", text: "मुंबई। भारतीय शेयर बाजार में ऐतिहासिक तेजी का सिलसिला थमने का नाम नहीं ले रहा है। सप्ताह के तीसरे कारोबारी दिन सेंसेक्स और निफ्टी दोनों ने अपने अब तक के उच्चतम स्तर को छुआ।" }
    ]
  }
];

const CATEGORIES_LIST = [
  { name: "Madhya Pradesh", label: "मध्य प्रदेश", desc: "प्रादेशिक एवं क्षेत्रीय समाचार", icon: "mp" },
  { name: "Politics", label: "राजनीति", desc: "राष्ट्रीय एवं चुनावी हलचल", icon: "politics" },
  { name: "Technology", label: "तकनीक", desc: "मोबाइल, इंटरनेट और इनोवेशन", icon: "tech" },
  { name: "Agriculture", label: "कृषि जगत", desc: "खेती-किसानी और नई तकनीकें", icon: "agriculture" },
  { name: "Business", label: "व्यापार", desc: "शेयर बाजार और आर्थिक अपडेट", icon: "business" },
  { name: "Education", label: "शिक्षा", desc: "करियर, बोर्ड परीक्षा", icon: "education" },
  { name: "Local News", label: "स्थानीय खबरें", desc: "आपके जिलों से", icon: "local" },
  { name: "Trending News", label: "ट्रेंडिंग", desc: "सोशल मीडिया पर वायरल", icon: "trending" }
];

export default function App() {
  const [view, setView] = useState('home'); 
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  
  const [activeHeroIndex, setActiveHeroIndex] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaDropdownOpen, setMegaDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [readProgress, setReadProgress] = useState(0);
  
  const [bookmarks, setBookmarks] = useState([]);
  const [toast, setToast] = useState({ show: false, message: '' });

  // Scroll listeners for Navbar and Reading Progress
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      
      if (view === 'article') {
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (window.scrollY / totalHeight) * 100;
        setReadProgress(progress);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [view]);

  // Autoplay Hero Slider
  useEffect(() => {
    if (view !== 'home') return;
    const sliderInterval = setInterval(() => setActiveHeroIndex(prev => (prev + 1) % 3), 7000);
    return () => clearInterval(sliderInterval);
  }, [view]);

  const triggerToast = (msg) => {
    setToast({ show: true, message: msg });
    setTimeout(() => setToast({ show: false, message: '' }), 3000);
  };

  const handleBookmarkToggle = (id) => {
    setBookmarks(prev => {
      const isBookmarked = prev.includes(id);
      triggerToast(isBookmarked ? "Removed from bookmarks" : "Saved to bookmarks");
      return isBookmarked ? prev.filter(bId => bId !== id) : [...prev, id];
    });
  };

  const navigateToArticle = (art) => {
    setSelectedArticle(art);
    setView('article');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToCategory = (catName) => {
    setSelectedCategory(catName);
    setView('category');
    setMegaDropdownOpen(false);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToHome = () => {
    setView('home');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setView('search');
      setMobileMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const filteredArticles = SAMPLE_ARTICLES.filter(art => {
    if (view === 'category') return art.category.toLowerCase() === selectedCategory.toLowerCase();
    if (view === 'search') return art.title.toLowerCase().includes(searchQuery.toLowerCase()) || art.category.toLowerCase().includes(searchQuery.toLowerCase());
    return true;
  });

  return (
    <div className="min-h-screen bg-[#030303] text-zinc-100 font-sans selection:bg-amber-500 selection:text-black antialiased overflow-x-hidden relative">
      
      {/* CSS Utilities & Animations */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Playfair+Display:wght@400;500;600;700;900&family=Noto+Serif+Devanagari:wght@400;500;600;700;900&display=swap');
        body { font-family: 'Outfit', sans-serif; background-color: #030303; }
        .font-editorial { font-family: 'Playfair Display', 'Noto Serif Devanagari', serif; }
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        
        @keyframes aurora {
          0% { background-position: 50% 50%, 50% 50%; }
          50% { background-position: 100% 50%, 0% 50%; }
          100% { background-position: 50% 50%, 50% 50%; }
        }
        .bg-aurora {
          background-image: 
            radial-gradient(circle at 15% 50%, rgba(245, 158, 11, 0.08), transparent 25%),
            radial-gradient(circle at 85% 30%, rgba(225, 29, 72, 0.05), transparent 25%);
          background-size: 200% 200%;
          animation: aurora 20s ease infinite;
        }
        
        .glass-panel {
          background: rgba(10, 10, 10, 0.6);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
          border: 1px solid rgba(255, 255, 255, 0.08);
        }

        .hover-spotlight:hover {
          background: radial-gradient(circle 800px at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255,255,255,0.06), transparent 40%);
        }
      `}</style>

      {/* Ambient Animated Background */}
      <div className="fixed inset-0 z-[-1] bg-aurora pointer-events-none"></div>
      
      {/* Noise Texture */}
      <div className="pointer-events-none fixed inset-0 z-[999] opacity-[0.025] mix-blend-overlay" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>

      {/* Top Reading Progress Bar (Visible only on articles) */}
      {view === 'article' && (
        <div className="fixed top-0 left-0 h-1 bg-white/10 w-full z-[100]">
          <div className="h-full bg-amber-500 transition-all duration-150 ease-out" style={{ width: `${readProgress}%` }}></div>
        </div>
      )}

      {/* TOAST */}
      {toast.show && (
        <div className="fixed bottom-8 right-8 z-[100] glass-panel text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-4 animate-slideUp">
          <div className="w-2 h-2 bg-amber-500 rounded-full shadow-[0_0_10px_#f59e0b] animate-pulse"></div>
          <span className="text-sm font-medium tracking-wide">{toast.message}</span>
        </div>
      )}

      {/* ULTRA-MODERN EDGE-TO-EDGE NAVBAR */}
      <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 border-b ${isScrolled ? 'bg-[#030303]/85 backdrop-blur-3xl border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.8)] py-3' : 'bg-gradient-to-b from-black/90 to-transparent border-transparent py-5'}`}>
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            
            {/* Left: Enhanced Logo Lockup */}
            <div className="flex items-center gap-3 cursor-pointer group" onClick={navigateToHome}>
              <div className="relative flex items-center justify-center h-10 md:h-12 w-auto rounded-lg overflow-hidden shrink-0 hover:scale-105 transition-transform duration-500 shadow-[0_0_15px_rgba(220,38,38,0.15)] group-hover:shadow-[0_0_25px_rgba(245,158,11,0.25)]">
                 <img src="/logo.jpeg" alt="SMP24" className="h-full w-auto object-contain" onError={(e) => e.target.style.display = 'none'} />
              </div>
            </div>

            {/* Center: Premium Pill Navigation */}
            <nav className="hidden lg:flex items-center gap-2">
              <button onClick={navigateToHome} className={`relative px-4 py-2 rounded-full text-[10px] font-bold tracking-[0.2em] uppercase transition-all duration-300 ${view === 'home' ? 'bg-amber-500/10 text-amber-500' : 'text-zinc-300 hover:bg-white/10 hover:text-white'}`}>
                Home
              </button>
              
              {/* Magazine-Style Mega Menu */}
              <div className="relative" onMouseEnter={() => setMegaDropdownOpen(true)} onMouseLeave={() => setMegaDropdownOpen(false)}>
                <button className={`relative px-4 py-2 rounded-full text-[10px] font-bold tracking-[0.2em] uppercase transition-all duration-300 flex items-center gap-1.5 ${view === 'category' ? 'bg-amber-500/10 text-amber-500' : 'text-zinc-300 hover:bg-white/10 hover:text-white'}`}>
                  Desks <Icon name="arrowRight" className={`w-3.5 h-3.5 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${megaDropdownOpen ? 'rotate-90 text-amber-500' : ''}`} />
                </button>

                {megaDropdownOpen && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 w-[900px] z-50">
                    <div className="w-full bg-[#050505]/98 backdrop-blur-3xl border border-white/10 rounded-[2rem] shadow-[0_30px_100px_rgba(245,158,11,0.07)] overflow-hidden flex animate-fadeIn origin-top relative before:absolute before:inset-0 before:bg-gradient-to-br before:from-white/[0.02] before:to-transparent before:pointer-events-none">
                      
                      {/* Left Side: Featured Magazine Style Desk */}
                      <div className="w-1/3 relative p-8 flex flex-col justify-end overflow-hidden group cursor-pointer border-r border-white/5" onClick={() => navigateToCategory("Madhya Pradesh")}>
                        <img src={SAMPLE_ARTICLES[0].image} className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-70 transition-all duration-700 scale-105 group-hover:scale-100" alt="Top Desk" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent"></div>
                        <div className="relative z-10 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                          <div className="flex items-center gap-2 mb-3">
                            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>
                            <span className="bg-amber-500 text-black px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-widest">Top Desk</span>
                          </div>
                          <h4 className="text-white font-editorial font-bold text-2xl leading-tight mb-2 group-hover:text-amber-400 transition-colors">Madhya Pradesh</h4>
                          <p className="text-zinc-400 text-xs font-light line-clamp-2">Deep dives and breaking updates from the heart of India.</p>
                          <span className="inline-flex items-center gap-2 mt-4 text-[10px] uppercase tracking-widest text-white font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                            Explore <Icon name="arrowRight" className="w-3 h-3" />
                          </span>
                        </div>
                      </div>

                      {/* Right Side: Glowing Categories Grid */}
                      <div className="w-2/3 p-8">
                        <div className="mb-6 flex justify-between items-center border-b border-white/10 pb-4">
                          <span className="text-[10px] text-zinc-400 tracking-[0.2em] uppercase font-bold flex items-center gap-2">
                            <Icon name="trending" className="w-4 h-4 text-amber-500"/> Newsroom Desks
                          </span>
                          <span className="text-zinc-600 text-[9px] uppercase tracking-widest font-bold">{CATEGORIES_LIST.length} Sections</span>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4">
                          {CATEGORIES_LIST.map((cat, i) => (
                            <div key={i} onClick={() => navigateToCategory(cat.name)} className="group flex items-start gap-4 p-3 rounded-2xl bg-white/5 hover:bg-gradient-to-r hover:from-amber-500/10 hover:to-transparent border border-white/[0.03] hover:border-amber-500/30 transition-all duration-300 cursor-pointer">
                              <div className="w-11 h-11 shrink-0 rounded-xl bg-black/60 border border-white/10 flex items-center justify-center text-zinc-400 group-hover:text-amber-400 group-hover:bg-black group-hover:border-amber-500/50 group-hover:scale-110 group-hover:shadow-[0_0_15px_rgba(245,158,11,0.2)] transition-all duration-300">
                                <Icon name={cat.icon} className="w-5 h-5" />
                              </div>
                              <div className="pt-0.5">
                                <p className="font-bold text-sm text-zinc-200 group-hover:text-amber-400 transition-colors">{cat.label}</p>
                                <p className="text-[10px] text-zinc-500 mt-1 line-clamp-1 font-light tracking-wide">{cat.desc}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                    </div>
                  </div>
                )}
              </div>

              <button onClick={() => navigateToCategory("Technology")} className="relative px-4 py-2 rounded-full text-[10px] font-bold tracking-[0.2em] uppercase transition-all duration-300 text-zinc-300 hover:bg-white/10 hover:text-white">Technology</button>
              <button onClick={() => navigateToCategory("Trending News")} className="relative px-4 py-2 rounded-full text-[10px] font-bold tracking-[0.2em] uppercase transition-all duration-300 text-zinc-300 hover:bg-white/10 hover:text-white flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span> Live
              </button>
            </nav>

            {/* Right: Search & Actions */}
            <div className="flex items-center gap-3 md:gap-4">
              
              {/* Interactive Expanding Search */}
              <form onSubmit={handleSearchSubmit} className="hidden lg:flex relative group items-center">
                <div className="absolute inset-0 bg-gradient-to-r from-amber-500/20 to-red-500/20 rounded-full blur opacity-0 group-focus-within:opacity-100 transition-opacity duration-500"></div>
                <div className="relative flex items-center bg-black/50 backdrop-blur-md border border-white/10 rounded-full px-3 py-1.5 focus-within:border-amber-500/50 focus-within:bg-[#0a0a0a] transition-all duration-300">
                  <Icon name="search" className="w-4 h-4 text-zinc-400 group-focus-within:text-amber-500 transition-colors ml-1" />
                  <input 
                    type="text" 
                    placeholder="Search..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="bg-transparent border-none focus:outline-none text-xs text-white px-3 w-28 focus:w-48 transition-all duration-500 placeholder:text-zinc-600" 
                  />
                </div>
              </form>
              
              {/* Bookmark */}
              <button className="relative w-10 h-10 rounded-full flex items-center justify-center bg-black/50 backdrop-blur-md border border-white/10 text-zinc-300 hover:text-amber-500 hover:border-amber-500/50 transition-all duration-300">
                <Icon name="bookmark" className="w-4 h-4" />
                {bookmarks.length > 0 && <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-amber-500 border-2 border-[#050505] rounded-full"></span>}
              </button>

              {/* Mobile Toggle */}
              <button onClick={() => setMobileMenuOpen(true)} className="lg:hidden w-10 h-10 rounded-full flex items-center justify-center bg-black/50 backdrop-blur-md border border-white/10 text-zinc-300 hover:text-amber-500 transition-all">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 8h16M4 16h16" /></svg>
              </button>

            </div>
          </div>
        </div>
      </header>

      {/* MOBILE FULLSCREEN MENU */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[100] bg-[#030303]/95 backdrop-blur-3xl animate-fadeIn flex flex-col p-6">
           <div className="flex justify-end pt-4">
             <button onClick={() => setMobileMenuOpen(false)} className="w-12 h-12 rounded-full glass-panel flex items-center justify-center text-white">
               <Icon name="x" className="w-6 h-6" />
             </button>
           </div>
           <div className="flex-grow flex flex-col justify-center gap-8">
             <form onSubmit={handleSearchSubmit} className="relative">
               <input 
                 type="text" 
                 placeholder="Search news..." 
                 value={searchQuery}
                 onChange={(e) => setSearchQuery(e.target.value)}
                 className="w-full bg-transparent border-b border-white/20 text-3xl font-light text-white pb-4 focus:outline-none focus:border-amber-500 placeholder:text-zinc-700"
               />
             </form>
             <div className="grid grid-cols-2 gap-4">
               <button onClick={navigateToHome} className="text-left text-2xl font-editorial text-white hover:text-amber-500">Home</button>
               {CATEGORIES_LIST.slice(0,5).map((cat, i) => (
                 <button key={i} onClick={() => navigateToCategory(cat.name)} className="text-left text-2xl font-editorial text-white hover:text-amber-500">{cat.label}</button>
               ))}
             </div>
           </div>
        </div>
      )}

      {/* MAIN VIEW ROUTER */}
      <main className="min-h-screen">
        {view === 'home' && <HomeView />}
        {view === 'category' && <CategoryView />}
        {view === 'article' && <ArticleView />}
        {view === 'search' && <SearchView />}
      </main>

      {/* ELITE MINIMAL FOOTER */}
      <footer className="mt-32 border-t border-white/5 bg-gradient-to-b from-transparent to-black/50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
          <div className="flex flex-col md:flex-row justify-between items-start gap-16 mb-20">
            <div className="max-w-sm">
              <div className="flex items-center gap-2 mb-6 opacity-70 hover:opacity-100 transition-opacity">
                <img src="/logo.jpeg" alt="Logo" className="h-12 w-auto" onError={(e) => e.target.style.display = 'none'} />
              </div>
              <p className="text-sm text-zinc-500 font-light leading-relaxed">
                The apex of digital journalism. Unfiltered truth, modern aesthetic, and relentless coverage of Madhya Pradesh and beyond.
              </p>
            </div>
            
            <div className="flex gap-16">
              <div>
                <p className="text-[10px] font-bold text-white uppercase tracking-[0.2em] mb-6">Desks</p>
                <ul className="space-y-4 text-xs text-zinc-500">
                  <li><button onClick={() => navigateToCategory('Madhya Pradesh')} className="hover:text-amber-500 transition-colors">Madhya Pradesh</button></li>
                  <li><button onClick={() => navigateToCategory('Technology')} className="hover:text-amber-500 transition-colors">Technology</button></li>
                  <li><button onClick={() => navigateToCategory('Politics')} className="hover:text-amber-500 transition-colors">Politics</button></li>
                </ul>
              </div>
              <div>
                <p className="text-[10px] font-bold text-white uppercase tracking-[0.2em] mb-6">Connect</p>
                <ul className="space-y-4 text-xs text-zinc-500">
                  <li><a href="#" className="hover:text-white transition-colors">Twitter (X)</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Instagram</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">YouTube</a></li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5 text-[10px] text-zinc-600 font-medium tracking-[0.1em] uppercase">
            <p>© 2026 SMP24 MEDIA.</p>
            <p>Built for the Future.</p>
          </div>
        </div>
      </footer>

    </div>
  );

  // ==========================================
  // VIEW: HOME (BENTO GRIDS & GLASSMORPHISM)
  // ==========================================
  function HomeView() {
    const heroArticle = SAMPLE_ARTICLES[0];
    const bentoArticles = SAMPLE_ARTICLES.slice(1, 6); // Next 5 articles for the grid

    return (
      <div className="w-full pb-20">
        
        {/* 1. IMMERSIVE HERO WITH FLOATING GLASS PANEL */}
        <section className="relative w-full min-h-[90vh] md:min-h-screen flex items-end justify-center pb-12 md:pb-24 pt-32 px-4 md:px-8">
          {/* Background Image absolute */}
          <div className="absolute inset-0 z-0">
            <img src={heroArticle.image} alt="Hero" className="w-full h-full object-cover filter brightness-[0.6] scale-105 animate-[pulse_30s_ease-in-out_infinite_alternate]" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-[#030303]/40 to-transparent"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-[#030303]/80 via-transparent to-transparent"></div>
          </div>

          <div className="relative z-10 w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3 mb-6">
                <span className="bg-amber-500 text-black text-[10px] font-black uppercase px-3 py-1.5 rounded-full tracking-widest">
                  {heroArticle.category}
                </span>
                <span className="text-white/60 text-[10px] font-bold tracking-widest uppercase flex items-center gap-1.5">
                  <Icon name="clock" className="w-3 h-3" /> Updated Today
                </span>
              </div>
              <h1 onClick={() => navigateToArticle(heroArticle)} className="font-editorial text-4xl md:text-6xl lg:text-7xl font-black text-white leading-[1.1] tracking-tight cursor-pointer hover:text-white/90 transition-colors mb-6 drop-shadow-2xl">
                {heroArticle.title}
              </h1>
              <p className="text-base md:text-xl text-white/70 font-light leading-relaxed max-w-2xl mb-8">
                {heroArticle.subtitle}
              </p>
              <button onClick={() => navigateToArticle(heroArticle)} className="glass-panel text-white px-8 py-4 rounded-full text-xs font-bold tracking-[0.2em] uppercase hover:bg-white hover:text-black transition-all duration-300 flex items-center gap-3 w-fit">
                Read Full Story <Icon name="arrowRight" className="w-4 h-4" />
              </button>
            </div>
            
            {/* Breaking Ticker integrated into Hero Sidebar for desktop */}
            <div className="hidden lg:flex lg:col-span-4 flex-col justify-end">
              <div className="glass-panel rounded-3xl p-6 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-500 to-red-500"></div>
                <h3 className="text-[10px] font-black text-white uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span> Breaking
                </h3>
                <div className="space-y-4">
                  {SAMPLE_ARTICLES.slice(2, 4).map(art => (
                    <div key={art.id} onClick={() => navigateToArticle(art)} className="cursor-pointer group border-b border-white/5 pb-4 last:border-0 last:pb-0">
                      <p className="font-editorial text-sm font-bold text-zinc-300 group-hover:text-amber-400 transition-colors leading-snug line-clamp-2">
                        {art.title}
                      </p>
                      <p className="text-[9px] text-zinc-500 uppercase tracking-widest mt-2">{art.readTime}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. THE BENTO GRID (EDITORIAL MASTERPIECE) */}
        <section className="max-w-7xl mx-auto px-6 lg:px-8 pt-12 md:pt-24">
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-2xl md:text-4xl font-editorial font-black text-white">The Briefing</h2>
            <div className="h-[1px] flex-grow bg-gradient-to-r from-white/10 to-transparent"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 md:gap-6 lg:h-[600px]">
            
            {/* BENTO CARD 1: Large Feature (spans 2 cols, 2 rows) */}
            {bentoArticles[0] && (
              <div onClick={() => navigateToArticle(bentoArticles[0])} className="md:col-span-2 md:row-span-2 relative rounded-3xl overflow-hidden group cursor-pointer border border-white/5 aspect-square md:aspect-auto">
                <img src={bentoArticles[0].image} alt="News" className="absolute inset-0 w-full h-full object-cover filter brightness-75 group-hover:scale-105 transition-transform duration-700 ease-out" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
                <div className="absolute bottom-0 inset-x-0 p-6 md:p-8 flex flex-col justify-end h-full">
                  <span className="w-fit bg-amber-500 text-black text-[9px] font-black uppercase px-2.5 py-1 rounded-full tracking-widest mb-3">{bentoArticles[0].category}</span>
                  <h3 className="font-editorial text-2xl md:text-3xl font-black text-white leading-tight group-hover:text-amber-400 transition-colors mb-2">
                    {bentoArticles[0].title}
                  </h3>
                  <p className="text-sm text-zinc-400 font-light line-clamp-2">{bentoArticles[0].subtitle}</p>
                </div>
              </div>
            )}

            {/* BENTO CARD 2: Standard Square */}
            {bentoArticles[1] && (
              <div onClick={() => navigateToArticle(bentoArticles[1])} className="relative rounded-3xl overflow-hidden group cursor-pointer border border-white/5 aspect-square md:aspect-auto bg-zinc-900">
                <img src={bentoArticles[1].image} alt="News" className="absolute inset-0 w-full h-full object-cover filter brightness-75 group-hover:scale-105 transition-transform duration-700 ease-out" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent"></div>
                <div className="absolute bottom-0 inset-x-0 p-6">
                  <h3 className="font-editorial text-lg font-bold text-white leading-snug group-hover:text-amber-400 transition-colors line-clamp-3">
                    {bentoArticles[1].title}
                  </h3>
                </div>
              </div>
            )}

            {/* BENTO CARD 3: Standard Square */}
            {bentoArticles[2] && (
              <div onClick={() => navigateToArticle(bentoArticles[2])} className="relative rounded-3xl overflow-hidden group cursor-pointer border border-white/5 aspect-square md:aspect-auto bg-zinc-900">
                 <div className="absolute inset-0 bg-gradient-to-br from-zinc-800 to-black p-6 flex flex-col justify-between hover:from-zinc-700 transition-colors duration-500">
                    <span className="text-[10px] font-black text-amber-500 uppercase tracking-widest"><Icon name={CATEGORIES_LIST.find(c=>c.name===bentoArticles[2].category)?.icon || 'tech'} className="w-4 h-4 mb-2" /> {bentoArticles[2].category}</span>
                    <h3 className="font-editorial text-xl font-bold text-white leading-snug group-hover:text-amber-400 transition-colors">
                      {bentoArticles[2].title}
                    </h3>
                 </div>
              </div>
            )}

            {/* BENTO CARD 4: Wide Horizontal (spans 2 cols) */}
            {bentoArticles[3] && (
              <div onClick={() => navigateToArticle(bentoArticles[3])} className="md:col-span-2 relative rounded-3xl overflow-hidden group cursor-pointer border border-white/5 glass-panel flex flex-row items-center p-4 aspect-[21/9] md:aspect-auto">
                 <div className="w-1/3 h-full rounded-2xl overflow-hidden relative shrink-0">
                    <img src={bentoArticles[3].image} alt="News" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                 </div>
                 <div className="w-2/3 pl-6 flex flex-col justify-center">
                    <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest mb-2">{bentoArticles[3].category}</span>
                    <h3 className="font-editorial text-lg md:text-xl font-bold text-white leading-snug group-hover:text-amber-400 transition-colors line-clamp-2">
                      {bentoArticles[3].title}
                    </h3>
                 </div>
              </div>
            )}
          </div>
        </section>

        {/* 3. CATEGORY SLIDER (Sleek Horizontal Scroll) */}
        <section className="max-w-7xl mx-auto px-6 lg:px-8 mt-24">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl md:text-2xl font-editorial font-black text-white">Local Coverage</h2>
            <button onClick={() => navigateToCategory('Madhya Pradesh')} className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400 hover:text-white transition-colors">View All</button>
          </div>
          
          <div className="flex gap-4 md:gap-6 overflow-x-auto snap-x snap-mandatory hide-scrollbar pb-8">
            {SAMPLE_ARTICLES.map(art => (
              <div key={art.id} className="snap-start shrink-0 w-[280px] md:w-[320px]">
                <MinimalCard article={art} />
              </div>
            ))}
          </div>
        </section>

      </div>
    );
  }

  // ==========================================
  // VIEW: ARTICLE (IMMERSIVE READING MODE)
  // ==========================================
  function ArticleView() {
    const art = selectedArticle;
    if (!art) return null;

    return (
      <article className="w-full pt-32 pb-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-8">
            <button onClick={navigateToHome} className="hover:text-amber-500 transition-colors">Home</button>
            <span className="text-zinc-700">/</span>
            <button onClick={() => navigateToCategory(art.category)} className="hover:text-amber-500 transition-colors flex items-center gap-1.5">
              <Icon name={CATEGORIES_LIST.find(c => c.name === art.category)?.icon || 'tech'} className="w-3 h-3" />
              {art.category}
            </button>
          </div>

          {/* Newspaper-Style Header */}
          <header className="mb-10 border-b border-white/10 pb-8">
            <h1 className="font-editorial text-4xl md:text-5xl lg:text-6xl font-black text-white leading-[1.1] tracking-tight mb-6 lg:w-5/6">
              {art.title}
            </h1>
            <p className="text-xl md:text-2xl text-zinc-400 font-light leading-relaxed mb-8 lg:w-4/5 border-l-2 border-amber-500 pl-6">
              {art.subtitle}
            </p>
            
            {/* Meta & Actions Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 bg-white/[0.02] p-4 rounded-2xl border border-white/5">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full glass-panel flex items-center justify-center font-editorial font-bold text-xl text-amber-500">
                  {art.author[0]}
                </div>
                <div>
                  <p className="text-white text-sm font-bold tracking-wide">{art.author}</p>
                  <div className="flex items-center gap-3 text-[10px] text-zinc-500 uppercase tracking-widest font-semibold mt-1">
                    <span className="flex items-center gap-1"><Icon name="clock" className="w-3 h-3" /> {new Date(art.publishDate).toLocaleDateString()}</span>
                    <span className="w-1 h-1 bg-white/20 rounded-full"></span>
                    <span className="flex items-center gap-1"><Icon name="eye" className="w-3 h-3" /> {art.readTime}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <button onClick={() => handleBookmarkToggle(art.id)} className={`h-10 px-4 rounded-full border flex items-center gap-2 text-xs font-bold uppercase tracking-widest transition-all ${bookmarks.includes(art.id) ? 'bg-amber-500 border-amber-500 text-black' : 'glass-panel border-white/10 text-white hover:bg-white/10'}`}>
                  <Icon name="bookmark" className="w-4 h-4" fill={bookmarks.includes(art.id) ? "currentColor" : "none"} />
                  {bookmarks.includes(art.id) ? 'Saved' : 'Save'}
                </button>
                <button onClick={() => triggerToast("Link copied!")} className="w-10 h-10 rounded-full glass-panel border-white/10 flex items-center justify-center text-white hover:bg-white/10 transition-all">
                  <Icon name="share" className="w-4 h-4" />
                </button>
              </div>
            </div>
          </header>

          {/* 2-Column Newspaper Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            
            {/* LEFT: Main Content Area */}
            <div className="lg:col-span-8">
              
              {/* Featured Image */}
              <div className="w-full aspect-[16/9] rounded-3xl overflow-hidden mb-10 border border-white/5 bg-zinc-900 shadow-2xl">
                <img src={art.image} alt="Featured Article" className="w-full h-full object-cover filter brightness-[0.85]" />
              </div>

              {/* Typography-Heavy Body */}
              <div className="prose prose-invert prose-lg md:prose-xl max-w-none prose-p:text-zinc-300 prose-p:font-light prose-p:leading-[1.8] prose-headings:font-editorial prose-headings:font-black prose-headings:text-white prose-blockquote:border-white/20 prose-blockquote:bg-white/[0.02] prose-blockquote:p-8 prose-blockquote:rounded-3xl prose-blockquote:font-editorial prose-blockquote:text-white prose-blockquote:text-2xl prose-li:text-zinc-300 prose-li:font-light">
                {art.content.map((block, i) => {
                  if (block.type === 'paragraph') {
                    return (
                      <p key={i} className={i === 0 ? "first-letter:text-7xl first-letter:font-editorial first-letter:font-black first-letter:text-amber-500 first-letter:float-left first-letter:mr-4 first-letter:mt-1 first-letter:leading-[0.8]" : ""}>
                        {block.text}
                      </p>
                    );
                  }
                  if (block.type === 'quote') {
                    return (
                      <blockquote key={i} className="my-16 text-center border-0 relative shadow-lg">
                        <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-6xl text-amber-500/20 font-serif">"</span>
                        <span className="relative z-10 font-medium leading-snug">{block.text}</span>
                      </blockquote>
                    );
                  }
                  if (block.type === 'heading') {
                    return <h3 key={i} className="text-3xl pt-8 border-t border-white/5 mt-12 mb-6">{block.text}</h3>;
                  }
                  if (block.type === 'list') {
                    return (
                      <ul key={i} className="list-disc pl-6 space-y-4 my-8">
                        {block.items.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    );
                  }
                  return null;
                })}
              </div>

              {/* Tags Section */}
              {art.tags && (
                <div className="flex flex-wrap items-center gap-3 mt-12 pt-8">
                  <span className="text-xs font-bold uppercase tracking-widest text-zinc-500 mr-2">Topics:</span>
                  {art.tags.map((tag, idx) => (
                    <span key={idx} className="px-4 py-2 rounded-full glass-panel border-white/10 text-xs text-zinc-300 hover:text-white hover:border-amber-500 cursor-pointer transition-colors">
                      #{tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Author Bio Box */}
              <div className="mt-16 p-8 glass-panel rounded-3xl border border-white/5 flex flex-col md:flex-row items-center md:items-start gap-6 relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-r from-amber-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="w-20 h-20 rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center font-editorial font-bold text-3xl text-amber-500 shrink-0 relative z-10 shadow-lg">
                  {art.author[0]}
                </div>
                <div className="text-center md:text-left relative z-10">
                  <h4 className="text-white font-bold text-xl mb-1 flex items-center justify-center md:justify-start gap-2">
                    {art.author}
                    <span className="bg-amber-500 text-black px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest">Verified Editor</span>
                  </h4>
                  <p className="text-zinc-400 text-sm leading-relaxed font-light mb-4">
                    Senior Correspondent at SMP24 News covering State Politics, Economic Policies, and Social Development for over a decade. Recipient of the Regional Journalism Excellence Award.
                  </p>
                  <button className="text-amber-500 text-xs font-bold uppercase tracking-widest hover:text-white transition-colors">
                    View all articles by {art.author} ➔
                  </button>
                </div>
              </div>

              {/* End of article marker */}
              <div className="flex justify-center items-center gap-4 my-16 opacity-50">
                <div className="w-16 h-[1px] bg-white/20"></div>
                <Icon name="mp" className="w-5 h-5 text-amber-500" />
                <div className="w-16 h-[1px] bg-white/20"></div>
              </div>
            </div>

            {/* RIGHT: Newspaper Sidebar (Ads & Info Widgets) */}
            <aside className="lg:col-span-4 space-y-10 relative">
              <div className="sticky top-32 space-y-10">
                
                {/* Top Premium Ad Placeholder */}
                <div className="bg-[#050505] border border-white/10 rounded-3xl p-6 text-center relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-red-500/5 group-hover:from-amber-500/10 group-hover:to-red-500/10 transition-colors"></div>
                  <span className="text-[8px] uppercase tracking-[0.3em] text-zinc-500 font-bold block mb-4">Sponsored Content</span>
                  <div className="w-full aspect-[4/3] bg-white/5 rounded-2xl mb-4 border border-white/5 flex items-center justify-center flex-col gap-2">
                    <Icon name="business" className="w-8 h-8 text-zinc-600" />
                    <span className="text-xs text-zinc-600 font-bold uppercase tracking-widest">300x250 Ad Space</span>
                  </div>
                  <h4 className="text-sm font-bold text-white mb-2">Elevate Your Brand</h4>
                  <p className="text-xs text-zinc-500 font-light mb-4">Reach millions of daily readers across Madhya Pradesh.</p>
                  <button className="w-full py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold uppercase tracking-widest transition-colors">Advertise Here</button>
                </div>

                {/* Latest Info / Trending Widget */}
                <div className="glass-panel rounded-3xl p-6">
                  <h3 className="text-xs font-black uppercase tracking-[0.2em] text-amber-500 mb-6 flex items-center gap-2">
                    <Icon name="trending" className="w-4 h-4" /> Top Headlines
                  </h3>
                  <div className="space-y-6">
                    {SAMPLE_ARTICLES.filter(a => a.id !== art.id).slice(0, 4).map(latest => (
                      <div key={latest.id} onClick={() => navigateToArticle(latest)} className="group flex gap-4 cursor-pointer border-b border-white/5 pb-6 last:border-0 last:pb-0">
                        <div className="w-20 h-20 rounded-2xl overflow-hidden shrink-0 relative border border-white/10">
                          <img src={latest.image} alt="thumb" className="w-full h-full object-cover filter brightness-75 group-hover:scale-110 group-hover:brightness-100 transition-all duration-500" />
                        </div>
                        <div className="flex flex-col justify-center">
                          <span className="text-[8px] font-bold uppercase tracking-widest text-zinc-500 mb-1">{latest.category}</span>
                          <h4 className="font-editorial text-sm font-bold text-zinc-200 leading-snug line-clamp-2 group-hover:text-amber-400 transition-colors">
                            {latest.title}
                          </h4>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Newsletter Sub / Vertical Ad Space */}
                <div className="bg-gradient-to-br from-amber-500 to-orange-600 rounded-3xl p-8 text-center shadow-lg relative overflow-hidden">
                  <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20"></div>
                  <div className="relative z-10">
                    <Icon name="message" className="w-8 h-8 text-black/50 mx-auto mb-4" />
                    <h4 className="font-editorial text-2xl font-black text-black mb-2">Daily Briefing</h4>
                    <p className="text-xs text-black/80 font-medium mb-6">Get the most important MP news sent straight to your inbox.</p>
                    <input type="email" placeholder="Email Address" className="w-full bg-black/10 border border-black/20 text-black placeholder:text-black/60 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black/50 mb-3" />
                    <button className="w-full py-3 bg-black text-white rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-zinc-800 transition-colors">Subscribe</button>
                  </div>
                </div>

              </div>
            </aside>
          </div>
        </div>
      </article>
    );
  }

  // ==========================================
  // MICRO-COMPONENT: MINIMAL CARD
  // ==========================================
  function MinimalCard({ article }) {
    return (
      <div className="group flex flex-col h-full cursor-pointer" onClick={() => navigateToArticle(article)}>
        <div className="relative aspect-[4/3] rounded-3xl overflow-hidden mb-4 border border-white/5">
          <img src={article.image} alt={article.title} className="w-full h-full object-cover filter brightness-90 group-hover:scale-105 transition-transform duration-700 ease-out" />
          <div className="absolute top-3 left-3 w-8 h-8 rounded-full glass-panel flex items-center justify-center text-white">
            <Icon name={CATEGORIES_LIST.find(c => c.name === article.category)?.icon || 'tech'} className="w-4 h-4" />
          </div>
        </div>
        <div className="flex flex-col flex-grow">
          <span className="text-[9px] font-bold uppercase tracking-widest text-amber-500 mb-2">{article.category}</span>
          <h4 className="font-editorial text-lg font-bold text-white leading-snug line-clamp-2 group-hover:text-amber-400 transition-colors">
            {article.title}
          </h4>
          <p className="text-zinc-500 text-xs mt-3 flex items-center gap-2 uppercase tracking-widest font-medium">
            {article.readTime} <span className="w-1 h-1 bg-white/20 rounded-full"></span> {new Date(article.publishDate).toLocaleDateString()}
          </p>
        </div>
      </div>
    );
  }

  // ==========================================
  // VIEW: CATEGORY / SEARCH (GRID REUSABLE)
  // ==========================================
  function CategoryView() {
    return <GridView title={`${selectedCategory} News`} subtitle="Category Results" items={filteredArticles} />;
  }
  function SearchView() {
    return <GridView title={`"${searchQuery}"`} subtitle={`Found ${filteredArticles.length} results`} items={filteredArticles} />;
  }

  function GridView({ title, subtitle, items }) {
    return (
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-40 pb-32">
        <div className="text-center mb-16">
          <span className="text-amber-500 text-[10px] font-bold tracking-[0.2em] uppercase block mb-4">{subtitle}</span>
          <h1 className="font-editorial text-4xl md:text-5xl lg:text-6xl font-black text-white">{title}</h1>
        </div>
        
        {items.length === 0 ? (
          <div className="py-24 text-center glass-panel rounded-[2rem]">
            <p className="text-zinc-400 font-light text-lg">No stories found matching your criteria.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
            {items.map(art => <MinimalCard key={art.id} article={art} />)}
          </div>
        )}
      </div>
    );
  }
}
