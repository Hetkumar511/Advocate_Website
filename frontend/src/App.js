import React, { useState, useEffect } from 'react';
import './App.css';
import hero1 from './images/hero 1.jpg';

// Background carousel and image loading removed

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [language, setLanguage] = useState('en');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phoneNumber: '',
    caseType: '',
    message: ''
  });
  const [formStatus, setFormStatus] = useState('');

  // Language content
  const content = {
    en: {
      nav: {
        home: "Home",
        about: "About",
        services: "Services",
        blog: "Blog",
        contact: "Contact"
      },
      hero: {
        title: "Advocate Kamlesh M Satapara",
        subtitle: "Justice with Integrity",
        description: "Professional Legal Services with 15+ years of experience in Civil, Criminal, and Corporate Law",
        cta1: "Get Free Consultation",
        cta2: "View Our Services",
        callNow: "Call Now",
        whatsapp: "WhatsApp",
        bookAppointment: "Book Appointment"
      },
      about: {
        title: "About Advocate Kamlesh M Satapara",
        subtitle: "Experienced Legal Professional",
        description: "With over 15 years of experience in the legal field, I provide comprehensive legal solutions to clients across Gujarat. My practice focuses on delivering justice with integrity and ensuring the best possible outcomes for my clients.",
        experience: "15+ Years Experience",
        cases: "500+ Cases Won",
        clients: "1000+ Happy Clients",
        education: "Education:",
        educationDetails: "LLB from Gujarat University, LLM in Constitutional Law",
        languages: "Languages:",
        languagesDetails: "English, Hindi, Gujarati",
        recognition: "Recognition:",
        recognitionDetails: "Recognized as \"Best Legal Advocate\" by Gujarat Bar Association 2022",
        membership: "Membership:",
        membershipDetails: "Member of Gujarat High Court Bar Association"
      },
      services: {
        title: "Our Legal Services",
        subtitle: "Comprehensive Legal Solutions",
        description: "We provide expert legal services across various practice areas with a focus on client satisfaction and successful outcomes.",
        civil: {
          title: "Civil Law",
          description: "Property disputes, contract matters, family law, and civil litigation"
        },
        criminal: {
          title: "Criminal Law",
          description: "Criminal defense, bail applications, and criminal litigation"
        },
        corporate: {
          title: "Corporate Law",
          description: "Business formation, contracts, compliance, and corporate governance"
        },
        family: {
          title: "Family Law",
          description: "Divorce, custody, maintenance, and family dispute resolution"
        }
      },
      blog: {
        title: "Legal Blog",
        subtitle: "Latest Legal Insights",
        description: "Stay updated with the latest legal developments and legal advice from our experts.",
        readMore: "Read More"
      },
      contact: {
        title: "Contact & Appointment",
        subtitle: "Get in Touch",
        description: "Ready to discuss your legal matter? Contact us for a consultation or book an appointment.",
        form: {
          fullName: "Full Name *",
          email: "Email Address *",
          phone: "Phone Number *",
          caseType: "Case Type",
          selectCaseType: "Select Case Type",
          message: "Message *",
          messagePlaceholder: "Please describe your legal matter briefly...",
          sendMessage: "Send Message",
          submitting: "Sending...",
          success: "Message sent successfully!",
          error: "Error sending message. Please try again."
        },
        info: {
          title: "Contact Information",
          phone: "Phone",
          email: "Email",
          address: "Address",
          addressDetails: "123 Legal Complex, CG Road\nAhmedabad - 380009, Gujarat, India"
        }
      },
      footer: {
        description: "Providing expert legal services with integrity and dedication. Your trusted legal partner in Gujarat.",
        quickLinks: "Quick Links",
        contactInfo: "Contact Info",
        rights: "All rights reserved. | Designed for professional legal services."
      }
    },
    gu: {
      nav: {
        home: "ઘર",
        about: "વિશે",
        services: "સેવાઓ",
        blog: "બ્લોગ",
        contact: "સંપર્ક"
      },
      hero: {
        title: "એડવોકેટ કમલેશ એમ સતાપારા",
        subtitle: "ઈમાનદારી સાથે ન્યાય",
        description: "15+ વર્ષના અનુભવ સાથે સિવિલ, ક્રિમિનલ અને કોર્પોરેટ કાયદામાં વ્યાવસાયિક કાનૂની સેવાઓ",
        cta1: "મફત સલાહ મેળવો",
        cta2: "અમારી સેવાઓ જુઓ",
        callNow: "હવે કૉલ કરો",
        whatsapp: "વોટ્સએપ",
        bookAppointment: "અપોઇન્ટમેન્ટ બુક કરો"
      },
      about: {
        title: "એડવોકેટ કમલેશ એમ સતાપારા વિશે",
        subtitle: "અનુભવી કાનૂની વ્યાવસાયિક",
        description: "કાનૂની ક્ષેત્રમાં 15+ વર્ષના અનુભવ સાથે, હું ગુજરાત ભરમાં ક્લાયન્ટ્સને વ્યાપક કાનૂની ઉકેલો પ્રદાન કરું છું. મારી પ્રેક્ટિસ ઈમાનદારી સાથે ન્યાય પહોંચાડવા અને મારા ક્લાયન્ટ્સ માટે શ્રેષ્ઠ પરિણામો સુનિશ્ચિત કરવા પર કેન્દ્રિત છે.",
        experience: "15+ વર્ષનો અનુભવ",
        cases: "500+ કેસ જીત્યા",
        clients: "1000+ ખુશ ક્લાયન્ટ્સ",
        education: "શિક્ષણ:",
        educationDetails: "ગુજરાત યુનિવર્સિટીથી LLB, બંધારણીય કાયદામાં LLM",
        languages: "ભાષાઓ:",
        languagesDetails: "અંગ્રેજી, હિન્દી, ગુજરાતી",
        recognition: "માન્યતા:",
        recognitionDetails: "ગુજરાત બાર એસોસિએશન દ્વારા 2022માં \"શ્રેષ્ઠ કાનૂની વકીલ\" તરીકે માન્યતા",
        membership: "સભ્યપદ:",
        membershipDetails: "ગુજરાત હાઈકોર્ટ બાર એસોસિએશનના સભ્ય"
      },
      services: {
        title: "અમારી કાનૂની સેવાઓ",
        subtitle: "વ્યાપક કાનૂની ઉકેલો",
        description: "અમે ક્લાયન્ટ સંતુષ્ટિ અને સફળ પરિણામો પર ધ્યાન કેન્દ્રિત કરીને વિવિધ પ્રેક્ટિસ વિસ્તારોમાં નિષ્ણાત કાનૂની સેવાઓ પ્રદાન કરીએ છીએ.",
        civil: {
          title: "સિવિલ કાયદો",
          description: "મિલકત વિવાદો, કરારની બાબતો, કુટુંબ કાયદો, અને સિવિલ કેસ"
        },
        criminal: {
          title: "ફોજદારી કાયદો",
          description: "ફોજદારી બચાવ, જામીન અરજીઓ, અને ફોજદારી કેસ"
        },
        corporate: {
          title: "કોર્પોરેટ કાયદો",
          description: "વ્યવસાયિક સ્થાપના, કરારો, અનુપાલન, અને કોર્પોરેટ શાસન"
        },
        family: {
          title: "કુટુંબ કાયદો",
          description: "છૂટાછેડા, કસ્ટડી, ગુજારો, અને કુટુંબ વિવાદ ઉકેલ"
        }
      },
      blog: {
        title: "કાનૂની બ્લોગ",
        subtitle: "તાજેતરના કાનૂની આંતરદૃષ્ટિ",
        description: "અમારા નિષ્ણાતો તરફથી તાજેતરના કાનૂની વિકાસ અને કાનૂની સલાહ સાથે અપડેટ રહો.",
        readMore: "વધુ વાંચો"
      },
      contact: {
        title: "સંપર્ક અને અપોઇન્ટમેન્ટ",
        subtitle: "સંપર્ક કરો",
        description: "તમારી કાનૂની બાબતની ચર્ચા કરવા તૈયાર છો? સલાહ માટે અમારો સંપર્ક કરો અથવા અપોઇન્ટમેન્ટ બુક કરો.",
        form: {
          fullName: "પૂરું નામ *",
          email: "ઇમેઇલ સરનામું *",
          phone: "ફોન નંબર *",
          caseType: "કેસનો પ્રકાર",
          selectCaseType: "કેસનો પ્રકાર પસંદ કરો",
          message: "સંદેશ *",
          messagePlaceholder: "કૃપા કરીને તમારી કાનૂની બાબત સંક્ષિપ્તમાં વર્ણવો...",
          sendMessage: "સંદેશ મોકલો",
          submitting: "મોકલી રહ્યા છીએ...",
          success: "સંદેશ સફળતાપૂર્વક મોકલાયો!",
          error: "સંદેશ મોકલવામાં ભૂલ. કૃપા કરીને ફરીથી પ્રયાસ કરો."
        },
        info: {
          title: "સંપર્ક માહિતી",
          phone: "ફોન",
          email: "ઇમેઇલ",
          address: "સરનામું",
          addressDetails: "123 લીગલ કોમ્પ્લેક્સ, સીજી રોડ\nઅમદાવાદ - 380009, ગુજરાત, ભારત"
        }
      },
      footer: {
        description: "ઈમાનદારી અને નિષ્ઠા સાથે નિષ્ણાત કાનૂની સેવાઓ પ્રદાન કરવી. ગુજરાતમાં તમારો વિશ્વસનીય કાનૂની ભાગીદાર.",
        quickLinks: "ઝડપી લિંક્સ",
        contactInfo: "સંપર્ક માહિતી",
        rights: "બધા અધિકારો સુરક્ષિત. | વ્યાવસાયિક કાનૂની સેવાઓ માટે ડિઝાઇન કરવામાં આવ્યું."
      }
    }
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setMobileMenuOpen(false);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('submitting');

    try {
      const response = await fetch('http://localhost:5000/api/contacts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (result.success) {
        setFormStatus('success');
        setFormData({
          fullName: '',
          email: '',
          phoneNumber: '',
          caseType: '',
          message: ''
        });
        setTimeout(() => setFormStatus(''), 3000);
      } else {
        setFormStatus('error');
        setTimeout(() => setFormStatus(''), 3000);
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setFormStatus('error');
      setTimeout(() => setFormStatus(''), 3000);
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="font-montserrat bg-white">
      {/* Navigation */}
      <nav className="bg-black/80 backdrop-blur-md shadow-lg fixed w-full top-0 z-50 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold text-white">Advocate Kamlesh M Satapara</h1>
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-6">
                <button onClick={() => scrollToSection('home')} className="text-white hover:text-gray-300 px-4 py-3 text-base font-medium transition-colors">
                  {content[language].nav.home}
                </button>
                <button onClick={() => scrollToSection('about')} className="text-white hover:text-gray-300 px-4 py-3 text-base font-medium transition-colors">
                  {content[language].nav.about}
                </button>
                <button onClick={() => scrollToSection('services')} className="text-white hover:text-gray-300 px-4 py-3 text-base font-medium transition-colors">
                  {content[language].nav.services}
                </button>
                
                <button onClick={() => scrollToSection('career')} className="text-white hover:text-gray-300 px-4 py-3 text-base font-medium transition-colors">
                  Career
                </button>
                <button onClick={() => scrollToSection('contact')} className="text-white hover:text-gray-300 px-4 py-3 text-base font-medium transition-colors">
                  {content[language].nav.contact}
                </button>
                <div className="relative ml-4">
                  <select 
                    value={language} 
                    onChange={(e) => setLanguage(e.target.value)}
                    className="bg-gray-800/80 backdrop-blur-sm border border-gray-600/50 text-white rounded-lg px-4 py-2 text-base focus:outline-none focus:ring-2 focus:ring-white/50"
                  >
                    <option value="en">English</option>
                    <option value="gu">ગુજરાતી</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="md:hidden">
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-white hover:text-gray-300 p-2"
              >
                <i className="fas fa-bars text-2xl"></i>
              </button>
            </div>
          </div>
        </div>
        
        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-black/90 backdrop-blur-md border-t border-white/10">
            <div className="px-4 pt-4 pb-6 space-y-2">
              <button onClick={() => scrollToSection('home')} className="block w-full text-left px-4 py-3 text-white hover:text-gray-300 text-lg font-medium">
                {content[language].nav.home}
              </button>
              <button onClick={() => scrollToSection('about')} className="block w-full text-left px-4 py-3 text-white hover:text-gray-300 text-lg font-medium">
                {content[language].nav.about}
              </button>
              <button onClick={() => scrollToSection('services')} className="block w-full text-left px-4 py-3 text-white hover:text-gray-300 text-lg font-medium">
                {content[language].nav.services}
              </button>
              
              <button onClick={() => scrollToSection('career')} className="block w-full text-left px-4 py-3 text-white hover:text-gray-300 text-lg font-medium">
                Career
              </button>
              <button onClick={() => scrollToSection('contact')} className="block w-full text-left px-4 py-3 text-white hover:text-gray-300 text-lg font-medium">
                {content[language].nav.contact}
              </button>
              <div className="px-4 py-3">
                <select 
                  value={language} 
                  onChange={(e) => setLanguage(e.target.value)}
                  className="bg-gray-800/80 backdrop-blur-sm border border-gray-600/50 text-white rounded-lg px-4 py-2 text-base focus:outline-none focus:ring-2 focus:ring-white/50 w-full"
                >
                  <option value="en">English</option>
                  <option value="gu">ગુજરાતી</option>
                </select>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Home Section */}
      <section
        id="home"
        className="pt-16 text-white home-section"
        style={{
          backgroundImage: `url(${hero1})`,
          minHeight: '100vh'
        }}
      >
        {/* Blurred background layer */}
        <div
          className="bg-blur"
          style={{ backgroundImage: `url(${hero1})` }}
        ></div>

        {/* Dim overlay to increase opacity over the image */}
        <div className="bg-dim"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="z-10">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">{content[language].hero.title}</h1>
              <p className="text-xl mb-2 text-gray-200">Senior Advocate & Legal Consultant</p>
              <p className="text-2xl font-semibold mb-8 text-white">{content[language].hero.subtitle}</p>
              <p className="text-lg mb-8 text-gray-200">
                {content[language].hero.description}
              </p>
              <div className="flex flex-wrap gap-4">
                <button 
                  onClick={() => window.location.href = 'tel:+919904650060'}
                  className="bg-white hover:bg-gray-100 text-black px-6 py-3 rounded-lg font-semibold transition-colors"
                >
                  <i className="fas fa-phone mr-2"></i>{content[language].hero.callNow}
                </button>
                <button 
                  onClick={() => window.open('https://wa.me/919904650060?text=Hello, I would like to consult about a legal matter.', '_blank')}
                  className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
                >
                  <i className="fab fa-whatsapp mr-2"></i>{content[language].hero.whatsapp}
                </button>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="bg-gray-800 hover:bg-gray-700 text-white border border-gray-600 px-6 py-3 rounded-lg font-semibold transition-colors"
                >
                  <i className="fas fa-calendar mr-2"></i>{content[language].hero.cta1}
                </button>
              </div>
            </div>
            <div></div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">{content[language].about.title}</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {content[language].about.description}
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-semibold text-black mb-6">Professional Background</h3>
              <p className="text-gray-700 mb-6 leading-relaxed">
                With over 15 years of experience in the legal field, I have successfully represented clients in various complex legal matters. My practice focuses on delivering personalized legal solutions while maintaining the highest standards of professional ethics.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center">
                  <i className="fas fa-graduation-cap text-black mr-3"></i>
                  <span><strong>{content[language].about.education}</strong> {content[language].about.educationDetails}</span>
                </div>
                <div className="flex items-center">
                  <i className="fas fa-certificate text-black mr-3"></i>
                  <span><strong>Bar Council Registration:</strong> D/1234/2008</span>
                </div>
                <div className="flex items-center">
                  <i className="fas fa-calendar text-black mr-3"></i>
                  <span><strong>Experience:</strong> 15+ Years of Practice</span>
                </div>
                <div className="flex items-center">
                  <i className="fas fa-language text-black mr-3"></i>
                  <span><strong>{content[language].about.languages}</strong> {content[language].about.languagesDetails}</span>
                </div>
              </div>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-semibold text-navy mb-6">Key Achievements</h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <i className="fas fa-trophy text-yellow-500 mr-3 mt-1"></i>
                  <span>Successfully handled 500+ cases with 95% success rate</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-award text-yellow-500 mr-3 mt-1"></i>
                  <span>{content[language].about.recognitionDetails}</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-users text-yellow-500 mr-3 mt-1"></i>
                  <span>Served 1000+ satisfied clients across various legal domains</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-handshake text-yellow-500 mr-3 mt-1"></i>
                  <span>Member of Gujarat High Court Bar Association</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">{content[language].services.title}</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {content[language].services.description}
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-6 rounded-lg hover:shadow-lg transition-shadow border border-gray-200">
              <i className="fas fa-balance-scale text-black text-3xl mb-4"></i>
              <h3 className="text-xl font-semibold text-black mb-3">{content[language].services.civil.title}</h3>
              <p className="text-gray-600">{content[language].services.civil.description}</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg hover:shadow-lg transition-shadow border border-gray-200">
              <i className="fas fa-gavel text-black text-3xl mb-4"></i>
              <h3 className="text-xl font-semibold text-black mb-3">{content[language].services.criminal.title}</h3>
              <p className="text-gray-600">{content[language].services.criminal.description}</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg hover:shadow-lg transition-shadow border border-gray-200">
              <i className="fas fa-heart text-black text-3xl mb-4"></i>
              <h3 className="text-xl font-semibold text-black mb-3">{content[language].services.family.title}</h3>
              <p className="text-gray-600">{content[language].services.family.description}</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg hover:shadow-lg transition-shadow border border-gray-200">
              <i className="fas fa-home text-black text-3xl mb-4"></i>
              <h3 className="text-xl font-semibold text-black mb-3">Property & Real Estate</h3>
              <p className="text-gray-600">Property transactions, title verification, and real estate legal matters.</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg hover:shadow-lg transition-shadow border border-gray-200">
              <i className="fas fa-building text-black text-3xl mb-4"></i>
              <h3 className="text-xl font-semibold text-black mb-3">Corporate & Business Law</h3>
              <p className="text-gray-600">Business formation, corporate compliance, and commercial legal services.</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg hover:shadow-lg transition-shadow border border-gray-200">
              <i className="fas fa-shield-alt text-black text-3xl mb-4"></i>
              <h3 className="text-xl font-semibold text-black mb-3">Consumer Protection</h3>
              <p className="text-gray-600">Consumer rights, product liability, and consumer court proceedings.</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg hover:shadow-lg transition-shadow border border-gray-200">
              <i className="fas fa-briefcase text-black text-3xl mb-4"></i>
              <h3 className="text-xl font-semibold text-black mb-3">Labour & Employment</h3>
              <p className="text-gray-600">Employment disputes, labor law compliance, and workplace legal issues.</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg hover:shadow-lg transition-shadow border border-gray-200">
              <i className="fas fa-calculator text-black text-3xl mb-4"></i>
              <h3 className="text-xl font-semibold text-black mb-3">Taxation & Financial</h3>
              <p className="text-gray-600">Tax disputes, financial compliance, and taxation legal matters.</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg hover:shadow-lg transition-shadow border border-gray-200">
              <i className="fas fa-file-contract text-black text-3xl mb-4"></i>
              <h3 className="text-xl font-semibold text-black mb-3">Legal Drafting</h3>
              <p className="text-gray-600">Contracts, agreements, wills, affidavits, and legal documentation.</p>
            </div>
          </div>
        </div>
      </section>

      

      {/* Career Section */}
      <section id="career" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">Career</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">Join our practice and grow your legal career with a team committed to integrity and client success.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <h3 className="text-xl font-semibold text-black mb-3">Current Openings</h3>
              <ul className="space-y-3 text-gray-700">
                <li>Associate Advocate (2–4 years)</li>
                <li>Junior Advocate (0–2 years)</li>
                <li>Legal Intern (LLB/LLM students)</li>
              </ul>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <h3 className="text-xl font-semibold text-black mb-3">How to Apply</h3>
              <p className="text-gray-700 mb-4">Send your resume and a brief cover letter outlining your area of interest and availability.</p>
              <p className="text-gray-700"><span className="font-semibold">Email:</span> sataparahetkumar@gmail.com</p>
              <p className="text-gray-700"><span className="font-semibold">Phone:</span> +91 9904650060</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">Frequently Asked Questions</h2>
            <p className="text-lg text-gray-600">Common questions and answers about legal services and procedures.</p>
          </div>
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-lg">
              <button 
                className="faq-question w-full text-left p-6 focus:outline-none" 
                onClick={(e) => {
                  const answer = e.currentTarget.nextElementSibling;
                  const icon = e.currentTarget.querySelector('i');
                  if (answer.classList.contains('hidden')) {
                    answer.classList.remove('hidden');
                    icon.style.transform = 'rotate(180deg)';
                  } else {
                    answer.classList.add('hidden');
                    icon.style.transform = 'rotate(0deg)';
                  }
                }}
              >
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold text-navy">What are your consultation fees?</h3>
                  <i className="fas fa-chevron-down text-navy transition-transform"></i>
                </div>
              </button>
              <div className="faq-answer hidden px-6 pb-6">
                <p className="text-gray-600">Initial consultation is ₹2,000 for 30 minutes. Detailed case analysis and strategy discussion is ₹5,000 for 1 hour. Fees for representation vary based on case complexity and duration.</p>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-lg">
              <button 
                className="faq-question w-full text-left p-6 focus:outline-none" 
                onClick={(e) => {
                  const answer = e.currentTarget.nextElementSibling;
                  const icon = e.currentTarget.querySelector('i');
                  if (answer.classList.contains('hidden')) {
                    answer.classList.remove('hidden');
                    icon.style.transform = 'rotate(180deg)';
                  } else {
                    answer.classList.add('hidden');
                    icon.style.transform = 'rotate(0deg)';
                  }
                }}
              >
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold text-navy">What documents do I need to bring for consultation?</h3>
                  <i className="fas fa-chevron-down text-navy transition-transform"></i>
                </div>
              </button>
              <div className="faq-answer hidden px-6 pb-6">
                <p className="text-gray-600">Please bring all relevant documents related to your case including contracts, agreements, court notices, correspondence, identity proof, and any previous legal documents. A complete document list will be provided upon appointment booking.</p>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-lg">
              <button 
                className="faq-question w-full text-left p-6 focus:outline-none" 
                onClick={(e) => {
                  const answer = e.currentTarget.nextElementSibling;
                  const icon = e.currentTarget.querySelector('i');
                  if (answer.classList.contains('hidden')) {
                    answer.classList.remove('hidden');
                    icon.style.transform = 'rotate(180deg)';
                  } else {
                    answer.classList.add('hidden');
                    icon.style.transform = 'rotate(0deg)';
                  }
                }}
              >
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold text-navy">How long does a typical case take?</h3>
                  <i className="fas fa-chevron-down text-navy transition-transform"></i>
                </div>
              </button>
              <div className="faq-answer hidden px-6 pb-6">
                <p className="text-gray-600">Case duration varies significantly based on complexity and court schedules. Simple matters may resolve in 3-6 months, while complex litigation can take 1-3 years. We provide realistic timelines during consultation and keep clients updated throughout the process.</p>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-lg">
              <button 
                className="faq-question w-full text-left p-6 focus:outline-none" 
                onClick={(e) => {
                  const answer = e.currentTarget.nextElementSibling;
                  const icon = e.currentTarget.querySelector('i');
                  if (answer.classList.contains('hidden')) {
                    answer.classList.remove('hidden');
                    icon.style.transform = 'rotate(180deg)';
                  } else {
                    answer.classList.add('hidden');
                    icon.style.transform = 'rotate(0deg)';
                  }
                }}
              >
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold text-navy">Do you handle cases outside Gujarat?</h3>
                  <i className="fas fa-chevron-down text-navy transition-transform"></i>
                </div>
              </button>
              <div className="faq-answer hidden px-6 pb-6">
                <p className="text-gray-600">Yes, I handle cases in Gujarat and can associate with local advocates for cases in other states. Virtual consultations are available for clients located outside Gujarat.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">{content[language].contact.title}</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">{content[language].contact.description}</p>
          </div>
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-gray-50 p-8 rounded-lg">
              <h3 className="text-2xl font-semibold text-navy mb-6">Send a Message</h3>
              
              {formStatus === 'success' && (
                <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
                  {content[language].contact.form.success}
                </div>
              )}
              
              {formStatus === 'error' && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                  {content[language].contact.form.error}
                </div>
              )}
              
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">{content[language].contact.form.fullName}</label>
                    <input 
                      type="text" 
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      required 
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-navy focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">{content[language].contact.form.email}</label>
                    <input 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required 
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-navy focus:border-transparent"
                    />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">{content[language].contact.form.phone}</label>
                    <input 
                      type="tel" 
                      name="phoneNumber"
                      value={formData.phoneNumber}
                      onChange={handleInputChange}
                      required 
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-navy focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">{content[language].contact.form.caseType}</label>
                    <select 
                      name="caseType"
                      value={formData.caseType}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-navy focus:border-transparent"
                    >
                      <option value="">{content[language].contact.form.selectCaseType}</option>
                      <option value="Civil Law">Civil Law</option>
                      <option value="Criminal Law">Criminal Law</option>
                      <option value="Family Law">Family Law</option>
                      <option value="Property Law">Property Law</option>
                      <option value="Corporate Law">Corporate Law</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">{content[language].contact.form.message}</label>
                  <textarea 
                    required 
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows="4" 
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-navy focus:border-transparent" 
                    placeholder={content[language].contact.form.messagePlaceholder}
                  ></textarea>
                </div>
                <button 
                  type="submit" 
                  disabled={formStatus === 'submitting'}
                  className="w-full bg-navy hover:bg-dark-navy text-white px-6 py-3 rounded-lg font-semibold transition-colors disabled:opacity-50"
                >
                  {formStatus === 'submitting' ? content[language].contact.form.submitting : content[language].contact.form.sendMessage}
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div>
              <div className="space-y-8">
                <div>
                  <h3 className="text-2xl font-semibold text-navy mb-6">{content[language].contact.info.title}</h3>
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <i className="fas fa-map-marker-alt text-navy text-xl mr-4"></i>
                      <div>
                        <p className="font-semibold">{content[language].contact.info.address}</p>
                        <p className="text-gray-600">123 Legal Complex, CG Road<br/>Ahmedabad - 380009, Gujarat, India</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <i className="fas fa-phone text-navy text-xl mr-4"></i>
                      <div>
                        <p className="font-semibold">{content[language].contact.info.phone}</p>
                        <p className="text-gray-600">+91 9904650060</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <i className="fas fa-envelope text-navy text-xl mr-4"></i>
                      <div>
                        <p className="font-semibold">{content[language].contact.info.email}</p>
                        <p className="text-gray-600">sataparahetkumar@gmail.com</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <i className="fab fa-whatsapp text-green-500 text-xl mr-4"></i>
                      <div>
                        <p className="font-semibold">WhatsApp</p>
                        <p className="text-gray-600">+91 9904650060</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-navy mb-4">Office Hours</h4>
                  <div className="space-y-2 text-gray-600">
                    <p><span className="font-medium">Monday - Friday:</span> 9:00 AM - 6:00 PM</p>
                    <p><span className="font-medium">Saturday:</span> 10:00 AM - 4:00 PM</p>
                    <p><span className="font-medium">Sunday:</span> By Appointment Only</p>
                  </div>
                </div>

                {/* Map Placeholder */}
                <div className="bg-gray-200 h-64 rounded-lg flex items-center justify-center">
                  <div className="text-center text-gray-500">
                    <i className="fas fa-map text-4xl mb-2"></i>
                    <p>Interactive Map</p>
                    <p className="text-sm">123 Legal Complex, CG Road, Ahmedabad</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Advocate Kamlesh M Satapara</h3>
              <p className="text-gray-300 mb-4">Justice with Integrity</p>
              <p className="text-gray-400 text-sm">{content[language].footer.description}</p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">{content[language].footer.quickLinks}</h4>
              <ul className="space-y-2 text-blue-200">
                <li><button onClick={() => scrollToSection('home')} className="hover:text-white transition-colors">{content[language].nav.home}</button></li>
                <li><button onClick={() => scrollToSection('about')} className="hover:text-white transition-colors">{content[language].nav.about}</button></li>
                <li><button onClick={() => scrollToSection('services')} className="hover:text-white transition-colors">{content[language].nav.services}</button></li>
                
                <li><button onClick={() => scrollToSection('career')} className="hover:text-white transition-colors">Career</button></li>
                <li><button onClick={() => scrollToSection('contact')} className="hover:text-white transition-colors">{content[language].nav.contact}</button></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Practice Areas</h4>
              <ul className="space-y-2 text-blue-200">
                <li>Civil Law</li>
                <li>Criminal Law</li>
                <li>Family Law</li>
                <li>Property Law</li>
                <li>Corporate Law</li>
                <li>Consumer Protection</li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">{content[language].footer.contactInfo}</h4>
              <div className="space-y-2 text-blue-200">
                <p><i className="fas fa-phone mr-2"></i>+91 9904650060</p>
                <p><i className="fas fa-envelope mr-2"></i>sataparahetkumar@gmail.com</p>
                <p><i className="fas fa-map-marker-alt mr-2"></i>Ahmedabad, Gujarat, India</p>
              </div>
              <div className="flex space-x-4 mt-4">
                <a href="#" className="text-blue-200 hover:text-white text-xl transition-colors"><i className="fab fa-facebook"></i></a>
                <a href="#" className="text-blue-200 hover:text-white text-xl transition-colors"><i className="fab fa-twitter"></i></a>
                <a href="#" className="text-blue-200 hover:text-white text-xl transition-colors"><i className="fab fa-linkedin"></i></a>
                <a href="#" className="text-blue-200 hover:text-white text-xl transition-colors"><i className="fab fa-whatsapp"></i></a>
              </div>
            </div>
          </div>
          <div className="border-t border-blue-800 mt-8 pt-8 text-center text-blue-200">
            <p>&copy; 2024 Advocate Kamlesh M Satapara. {content[language].footer.rights}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
  