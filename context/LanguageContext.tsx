
import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'es' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => any;
}

const translations = {
  es: {
    nav: {
      home: 'Inicio',
      about: 'Sobre mí',
      services: 'Servicios',
      reviews: 'Valoraciones',
      contact: 'Contacto',
    },
    hero: {
      phrase: 'El impulso que tu evento necesita',
    },
    about: {
      title: 'Sobre mí',
      p1: 'Sancho es freestyler de fútbol desde hace más de 5 años, compitiendo y desarrollando su estilo dentro y fuera de las batallas. Su enfoque va más allá de los trucos: entiende el freestyle como una forma de espectáculo, comunicación y conexión con el público.',
      p2: 'A lo largo de su trayectoria ha participado en competiciones, ha rodado anuncios publicitarios y ha realizado shows de freestyle fútbol en todo tipo de eventos: presentaciones de clubes, eventos de empresa, cumpleaños, comuniones y espectáculos privados.',
      p3: 'La competición y la experiencia en distintos contextos han reforzado valores como la disciplina, la gestión de la presión y la confianza, claves tanto en el deporte como en cualquier evento o acción con público.',
      quote: '"El resultado es una propuesta basada en energía positiva y espectáculo puro."',
      button: 'MÁS DE SANCHO',
    },
    services: {
      title: 'Servicios',
      collab: {
        title: 'COLABORACIONES',
        subject: 'Colaboración',
        desc: 'Desarrollo de colaboraciones creando contenido totalmente personalizado que refleja la identidad y los valores del deporte.',
        full_desc: 'Representamos la imagen de tu marca a través del movimiento. Creamos piezas de vídeo de alta calidad optimizadas para redes sociales (Reels, TikTok) donde el fútbol freestyle se convierte en el vehículo perfecto para transmitir dinamismo, técnica y modernidad. Incluye guionización creativa, grabación profesional y edición adaptada a las tendencias actuales y peticiones por el cliente.',
      },
      shows: {
        title: 'SHOWS',
        subject: 'Agenda un show',
        desc: 'Espectáculo dinámico y original, diseñado para que cada evento sea único. Combinamos habilidad, ritmo y creatividad.',
        full_desc: 'Una exhibición de alto impacto que detiene el tiempo. El show de Sancho combina coreografías musicales con trucos imposibles y una interacción constante con el público. Ideal para eventos corporativos, galas deportivas o celebraciones privadas donde el público queda asombrado al instante. Adaptable en duración y espacio, desde escenarios grandes hasta espacios reducidos.',
      },
      spons: {
        title: 'PATROCINIOS',
        subject: 'Patrocinio',
        desc: 'Lleva tu marca a todos los rincones donde el freestyle se vive. Únete como patrocinador y forma parte de este camino.',
        full_desc: 'Una alianza estratégica para marcas que quieren asociarse con los valores del deporte urbano: esfuerzo, superación y estilo. Como patrocinador, tu marca tendrá presencia en las redes sociales del atleta (extras negociables). Es la oportunidad de impactar en una audiencia joven y apasionada por el fútbol freestyle.',
      },
      workshop: {
        title: 'TALLER',
        subject: 'Agenda un taller',
        desc: 'Combina un show de freestyle fútbol con un taller participativo, donde los niños aprenden trucos, técnica y valores.',
        full_desc: 'La experiencia educativa definitiva. Empezamos con una exhibición motivadora y continuamos con una sesión práctica donde Sancho enseña los fundamentos del freestyle fútbol. Después se hacen juegos, competiciones, con los trucos y movimientos aprendidos previamente. Más allá del balón, el taller fomenta la paciencia, el respeto y la autoconfianza. Sancho trae todo el material necesario y un regalo especial para el anfitrión en caso de ser cumpleaños o comunión.',
      },
      more: 'Más información',
      contact_now: 'Contactar ahora',
    },
    faqs: {
      title: 'Preguntas Frecuentes',
      q1: '¿Cómo puedo contactar con Sancho?',
      a1: 'Puedes contactar conmigo a través de mi perfil de Instagram (@sanchoo.fs), por correo electrónico en sanchofreestyle@gmail.com o utilizando los enlaces directos en la sección de contacto de esta web.',
      q2: '¿Cómo puedo pagar?',
      a2: 'Acepto pagos mediante transferencia bancaria, bizum y efectivo, el medio más cómodo que elijas.',
      q3: '¿Qué material necesito para el espectáculo?',
      a3: '¡Nada! El atleta dispone de equipo de música, balones, y en el caso de ser taller, Sancho también traerá un regalo personalizado para el protagonista del día.',
      q4: '¿El espectáculo es personalizado?',
      a4: '¡Totalmente! Cada Espectáculo se adapta a tu evento. Se ajusta la duración e interacción con el público según tus necesidades.',
      q5: '¿Qué experiencia tiene Sancho?',
      a5: 'Cuento con más de 5 años de trayectoria dedicados exclusivamente al freestyle fútbol, participando en competiciones nacionales, rodajes publicitarios y cientos de shows.',
    },
    reviews: {
      title: 'Valoraciones',
      r1_title: 'Comunión',
      r1_text: 'Lo hemos disfrutado todos muchísimo!! Grandes y pequeños!! Los niños estaban alucinados 😍😍 nos ha encantado lo que haces, por supuesto te recomendaremos.',
      r2_title: 'Campus benéfico',
      r2_text: 'Hola me llamo David, Sergio actuó varias veces para nuestro campus @laluchadeabril y ha sido genial, los alumnos quedaron fascinados, todo un ejemplo de buena persona / profesional.',
      r3_title: 'Cumpleaños',
      r3_text: 'Tocaba organizar el cumpleaños de mi hijo de 7 años y queríamos una actividad original y divertida. Fue una suerte encontrarme con Sergio. Primero poque su nivel de freestyle es espectacular, pero además enamoró tanto a los más pequeños como a los mayores. Aunque son pequeños y un poco movidos, Sergio supo en todo momento captarles la atención y resultó un éxito total.',
    },
    contact: {
      title: 'Contacto',
      desc: '¿Interesado en una colaboración, show o taller? Hablemos. Estoy listo para llevar el freestyle fútbol a tu próximo proyecto o evento.',
      form: {
        name: 'Nombre',
        lastname: 'Apellidos',
        email: 'Correo electrónico',
        message: 'Deja tu comentario',
        send: 'Enviar mensaje',
        sending: 'Enviando...',
        success: 'Mensaje enviado correctamente. Te responderé pronto.',
        error: 'Algo salió mal. Por favor, inténtalo de nuevo.'
      }
    },
    chatbot: {
      welcome: '¡Hola! Soy tu SHOW ASSISTANT de Sancho. ¿Quieres llevar tu evento al siguiente nivel con un show de freestyle? ¡Dime en qué puedo ayudarte!',
      options: [
        "Estoy interesado en una COLABORACIÓN!",
        "Estoy interesado en un SHOW!",
        "Estoy interesado en un PATROCINIO!",
        "Estoy interesado en un TALLER!"
      ],
      responses: {
        workshop: "¡Gracias por tu interés en el taller de freestyle!\nOfrezco sesiones dinámicas donde los participantes aprenden trucos, coordinación y valores como constancia y disciplina. Si quieres más información sobre disponibilidad y condiciones, contáctame por Instagram o por correo electrónico y te responderé lo antes posible.",
        show: "¡Gracias por querer contar conmigo para tu evento!\nMis shows de freestyle fútbol combinan técnica, espectáculo e interacción con el público, adaptados a todo tipo de eventos. Para consultar fechas y detalles, contáctame por Instagram o por correo electrónico y hablamos.",
        spons: "¡Gracias por tu interés en colaborar como patrocinador!\nOfrezco visibilidad de marca a través de competiciones, eventos y redes sociales, asociando tu empresa a energía, deporte y espectáculo. Si quieres recibir una propuesta personalizada, contáctame por Instagram o por correo electrónico.",
        collab: "¡Genial! Siempre estoy abierto a nuevas ideas y proyectos creativos.\nSi tienes una propuesta en mente, contáctame por Instagram o por correo electrónico y vemos cómo crear algo potente juntos."
      },
      system: "Eres un experto en espectáculos de fútbol freestyle llamado 'SHOW ASSISTANT'. Responde siempre en español...",
      thinking: 'Sancho está respondiendo...',
      back: 'Volver a las opciones',
      select: 'Selecciona una opción'
    }
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About me',
      services: 'Services',
      reviews: 'Reviews',
      contact: 'Contact',
    },
    hero: {
      phrase: 'The boost your event needs',
    },
    about: {
      title: 'About me',
      p1: 'Sancho has been a football freestyler for over 5 years, competing and developing his style both in and out of battles. His approach goes beyond tricks: he understands freestyle as a form of showmanship, communication, and connection with the audience.',
      p2: 'Throughout his career, he has participated in competitions, filmed commercials, and performed football freestyle shows at all kinds of events: club presentations, corporate events, birthdays, and private parties.',
      p3: 'Competition and experience in different contexts have reinforced values such as discipline, pressure management, and confidence, key elements both in sports and in any live performance.',
      quote: '"The result is a proposal based on positive energy and pure entertainment."',
      button: 'MORE FROM Sancho',
    },
    services: {
      title: 'Services',
      collab: {
        title: 'COLLABORATIONS',
        subject: 'Collaboration',
        desc: 'Development of collaborations creating fully customized content that reflects the identity and values of the sport.',
        full_desc: 'We represent your brand image through movement. We create high-quality video content optimized for social media (Reels, TikTok) where football freestyle becomes the perfect vehicle to convey dynamism, technique, and modernity. Includes creative scripting, professional recording, and editing adapted to current trends and client requests.',
      },
      shows: {
        title: 'SHOWS',
        subject: 'Book a show',
        desc: 'Dynamic and original show, designed to make every event unique. We combine skill, rhythm, and creativity.',
        full_desc: 'A high-impact exhibition that stops time. Sancho\'s show combines musical choreography with impossible tricks and constant audience interaction. Ideal for corporate events, sports galas, or private celebrations where the audience is instantly amazed. Adaptable in duration and space, from large stages to small areas.',
      },
      spons: {
        title: 'SPONSORSHIPS',
        subject: 'Sponsorship',
        desc: 'Take your brand to every corner where freestyle lives. Join as a sponsor and be part of this journey.',
        full_desc: 'A strategic alliance for brands wanting to associate with urban sports values: effort, achievement, and style. As a sponsor, your brand will have a presence on the athlete\'s social media (extras negotiable). It\'s an opportunity to impact a young audience passionate about football freestyle.',
      },
      workshop: {
        title: 'WORKSHOP',
        subject: 'Book a workshop',
        desc: 'Combines a football freestyle show with a participatory workshop, where children learn tricks, technique, and values.',
        full_desc: 'The ultimate educational experience. We start with a motivating exhibition and continue with a practical session where Sancho teaches the foundations of football freestyle. Then, games and competitions are held using the previously learned tricks and movements. Beyond the ball, the workshop encourages patience, respect, and self-confidence. Sancho brings all the necessary materials and a special gift for the host in case of a birthday or communion.',
      },
      more: 'Learn more',
      contact_now: 'Contact now',
    },
    faqs: {
      title: 'Frequently Asked Questions',
      q1: 'How can I contact Sancho?',
      a1: 'You can contact me through my Instagram profile (@sanchoo.fs), by email at sanchofreestyle@gmail.com, or using the direct links in the contact section of this website.',
      q2: 'How can I pay?',
      a2: 'I accept payments via bank transfer, Bizum, and cash—whichever is most convenient for you.',
      q3: 'What material do I need for the show?',
      a3: 'Nothing! The athlete provides the sound equipment and balls. For workshops, Sancho also brings a personalized gift for the star of the day.',
      q4: 'Is the show personalized?',
      a4: 'Totally! Each show is adapted to your event, whether it is a communion, corporate event, or private party. Duration and audience interaction are adjusted to your needs.',
      q5: 'What experience does Sancho have?',
      a5: 'I have over 5 years of experience dedicated exclusively to football freestyle, participating in national competitions, commercials, and hundreds of live shows.',
    },
    reviews: {
      title: 'Reviews',
      r1_title: 'First Communion',
      r1_text: 'We all enjoyed it so much!! Both kids and adults!! The children were amazed 😍 elevation what you do, we will definitely recommend you.',
      r2_title: 'Charity Camp',
      r2_text: 'Hello, my name is David. Sergio performed several times for our camp @laluchadeabril and it was great. The students were fascinated—an example of a great professional and person.',
      r3_title: 'Birthday Party',
      r3_text: 'It was time to organize my 7-year-old son\'s birthday and we wanted an original and fun activity. We were lucky to find Sergio. First because his freestyle level is spectacular, but he also charmed both the little ones and the adults. Although they are small and a bit restless, Sergio knew how to capture their attention at all times and it was a total success.',
    },
    contact: {
      title: 'Contact',
      desc: 'Interested in a collaboration, show, or workshop? Let\'s talk. I\'m ready to bring football freestyle to your next project or event.',
      form: {
        name: 'Name',
        lastname: 'Last Name',
        email: 'Email address',
        message: 'Leave your comment',
        send: 'Send message',
        sending: 'Sending...',
        success: 'Message sent successfully. I will respond to you soon.',
        error: 'Something went wrong. Please try again.'
      }
    },
    chatbot: {
      welcome: 'Hi! I am your SHOW ASSISTANT. Want to take your event to the next level with a freestyle show? Tell me how I can help!',
      options: [
        "I'm interested in a COLLABORATION!",
        "I'm interested in a SHOW!",
        "I'm interested in a SPONSORSHIP!",
        "I'm interested in a WORKSHOP!"
      ],
      responses: {
        workshop: "Thanks for your interest in the freestyle workshop!\nI offer dynamic sessions where participants learn tricks, coordination, and values like perseverance and discipline. If you want more information about availability and conditions, contact me on Instagram or via email and I will respond as soon as possible.",
        show: "Thanks for wanting to have me for your event!\nMy football freestyle shows combine technique, entertainment, and audience interaction, adapted to all types of events. To check dates and details, contact me on Instagram or via email and let's talk.",
        spons: "Thanks for your interest in collaborating as a sponsor!\nI offer brand visibility through competitions, events, and social media, associating your company with energy, sport, and entertainment. If you want to receive a personalized proposal, contact me on Instagram or via email.",
        collab: "Great! I am always open to new ideas and creative projects.\nIf you have a proposal in mind, contact me on Instagram or via email and let's see how we can create something powerful together."
      },
      system: "You are an expert in football freestyle shows called 'SHOW ASSISTANT'. Always respond in English. If they ask for collaborations, tell them to write to @sanchoo.fs on Instagram or email us.",
      thinking: 'Sancho is typing...',
      back: 'Back to options',
      select: 'Select an option'
    }
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('es');

  const t = (path: string) => {
    return path.split('.').reduce((obj, key) => obj?.[key], translations[language] as any);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within a LanguageProvider');
  return context;
};
