
import { Question } from '../types';

export const quizQuestions: Question[] = [
  {
    id: 1,
    question: "Qué población celular se encuentra siempre ausente en la inmunodeficiencia combinada severa?",
    options: ["Neutrófilos", "Linfocitos B", "Linfocitos T", "Células NK"],
    correctAnswer: "Linfocitos T"
  },
  {
    id: 2,
    question: "A qué edad se suelen presentar las infecciones graves y manifestaciones clínicas de la inmunodeficiencia combinada severa?",
    options: ["A partir de los 6 meses", "En la adolescencia y edad adulta", "Desde el nacimiento", "A los 5 años"],
    correctAnswer: "Desde el nacimiento"
  },
  {
    id: 3,
    question: "Qué infecciones son más comunes en la inmunodeficiencia combinada severa?",
    options: ["Por bacterias encapsuladas", "Por hongos y bacterias", "Por virus y gérmenes oportunistas", "Por bacterias piógenas"],
    correctAnswer: "Por virus y gérmenes oportunistas"
  },
  {
    id: 4,
    question: "Cuál es el tratamiento antibiótico profiláctico en los pacientes con inmunodeficiencia combinada severa?",
    options: ["Amoxicilina profiláctica diaria", "Amoxicilina profiláctica 3 veces en semana", "Trimetroprin-sulfametoxazol y antivirales", "Trimetroprin-sulfametoxazol y antifúngicos"],
    correctAnswer: "Trimetroprin-sulfametoxazol y antifúngicos"
  },
  {
    id: 5,
    question: "A qué dosis de reemplazo se administran las inmunoglobulinas a los pacientes con inmunodeficiencias primarias?",
    options: ["2 gramos por kg de peso", "1 gramo por kg de peso", "400-600 mg/kg de peso", "800 mg/kg de peso"],
    correctAnswer: "400-600 mg/kg de peso"
  },
  {
    id: 6,
    question: "Cuál es el tratamiento curativo para la inmunodeficiencia combinada severa?",
    options: ["Anticuerpos monoclonales", "Transplante de timo", "Transplante de médula ósea o terapia génica", "No hay tratamiento curativo para esta inmunodeficiencia"],
    correctAnswer: "Transplante de médula ósea o terapia génica"
  },
  {
    id: 7,
    question: "Cuál es la diferencia entre los términos sensibilización y alergia?",
    options: [
      "Sensibilización es presencia de IgG específica y alergia presencia de IgE específica",
      "Sensibilización se refiere a la simple exposición con el alergeno y alergia a la presencia de pruebas positivas",
      "Sensibilización es presencia de síntomas a la exposición al alergeno y alergia se refiere a las pruebas positivas",
      "Sensibilización se refiere a la presencia de IgE específica al alergeno y alergia a la presencia de síntomas al exponerse al alergeno"
    ],
    correctAnswer: "Sensibilización se refiere a la presencia de IgE específica al alergeno y alergia a la presencia de síntomas al exponerse al alergeno"
  },
  {
    id: 8,
    question: "Las siguientes son señales de alarma para sospechar un error innato de la inmunidad, excepto:",
    options: ["4 otitis en un año", "2 episodios de neumonía en 1 año", "Faringoamigdalitis con hipertrofia de amígdalas", "Caída del cordón más de 4 semanas"],
    correctAnswer: "Faringoamigdalitis con hipertrofia de amígdalas"
  },
  {
    id: 9,
    question: "Cuál de las siguientes es verdadera?",
    options: [
      "En la dermatitis atópica leve está indicado el tratamiento con Dupilumab.",
      "Todos los pacientes con dermatitis atópica menores de 1 año suelen tener alergia a leche y huevo",
      "La localización de las lesiones de la dermatitis atópica en niños mayores de 6 años suele ser en áreas de extensión",
      "Los corticoides tópicos y los inhibidores de la calcineurina suelen formar parte del tratamiento frecuente de los pacientes con dermatitis atópica"
    ],
    correctAnswer: "Los corticoides tópicos y los inhibidores de la calcineurina suelen formar parte del tratamiento frecuente de los pacientes con dermatitis atópica"
  },
  {
    id: 10,
    question: "Llega un paciente a la emergencia masculino de 4 meses de edad, con buen estado general... al cambiarle el pañal nota estrías de sangre en las heces, cuál es el diagnóstico más probable del paciente:",
    options: ["Fisura anal", "Una dermatitis severa con sangrado en el área del pañal", "Una proctocolitis alérgica por proteína de leche de vaca", "Una enterocolitis inducida por algún alimento que le transmite la madre a través de la leche materna."],
    correctAnswer: "Una proctocolitis alérgica por proteína de leche de vaca"
  },
  {
    id: 11,
    question: "En su clínica pediátrica llega un paciente de 8 años... diagnosticó alergia al huevo, leche, trigo, soya, chocolate y fresa... Qué conducta es la más correcta ante este problema?",
    options: [
        "Eliminar de la dieta únicamente leche y huevo por ser los alimentos alergénicos más frecuentes", 
        "Realizar un prick test",
        "Solicitar un examen de IgE específica en sangre",
        "Ignorar los valores elevados y hacer un diario de síntomas"
    ],
    correctAnswer: "Ignorar los valores elevados y hacer un diario de síntomas"
  },
  {
    id: 12,
    question: "En su EPS se encuentra con un paciente de 6 meses de edad, con lactancia mixta, la madre consulta porque al tomar fórmula presenta cuadros de urticaria y angioedema... Qué conducta tomaría con este paciente?",
    options: [
        "Eliminar la fórmula e indicar una fórmula hipoalergénica parcialmente hidrolizada",
        "Eliminar la fórmula y la leche materna e indicar una fórmula elemental",
        "Dejar al paciente con lactancia materna exclusiva y una dieta a la madre sin proteína de leche de vaca en un inicio",
        "Eliminar la fórmula y lactancia y por ser paciente de escasos recursos indicar una fórmula a base de arroz o soya."
    ],
    correctAnswer: "Dejar al paciente con lactancia materna exclusiva y una dieta a la madre sin proteína de leche de vaca en un inicio"
  },
  {
    id: 13,
    question: "El paciente del caso anterior padece también de congestión nasal por las noches, algunas veces tos y secreción hialina por las mañanas, la madre le pregunta si la causa es la alergia a la leche de vaca, qué le respondería:",
    options: [
        "Si",
        "Realiza una IgE total para poder determinar si esos síntomas son por alergia.",
        "Explica que dentro de los síntomas de la alergia a la leche si se pueden presentar estos, pero en el contexto de una anafilaxia y que es EXCEPCIONAL los casos que padecen de síntomas diarios respiratorios crónicos por leche de vaca",
        "Le dice que no tienen relación y que el paciente además de alergia a la leche presenta seguramente rinitis alérgica."
    ],
    correctAnswer: "Explica que dentro de los síntomas de la alergia a la leche si se pueden presentar estos, pero en el contexto de una anafilaxia y que es EXCEPCIONAL los casos que padecen de síntomas diarios respiratorios crónicos por leche de vaca"
  },
  {
    id: 14,
    question: "Tiene una paciente femenina de 3 meses de edad que presenta una neumonía complicada, diarrea constante, fiebres, y ha tenido 3 otitis... Cuál sería su primera sospecha?",
    options: [
        "Enfermedad granulomatosa crónica",
        "Inmunodeficiencia humoral",
        "Una enfermedad de Bruton",
        "Una inmunodeficiencia combinada severa"
    ],
    correctAnswer: "Una inmunodeficiencia combinada severa"
  },
  {
    id: 15,
    question: "Qué inmunodeficiencia sospecharía en un paciente con meningitis por Neisseria?",
    options: ["SCID", "De fagocitos", "Complemento", "Humoral"],
    correctAnswer: "Complemento"
  },
  {
    id: 16,
    question: "Qué antibiótico profiláctico como primera línea indica a un paciente con una agammaglobulinemia?",
    options: ["Amoxicilina", "Trimetroprim sulfametoxazol", "Azitromicina y fluconazol", "Una cefalosporina de amplio espectro"],
    correctAnswer: "Amoxicilina"
  },
  {
    id: 17,
    question: "A qué dosis indica Inmunoglobulina en un paciente con un error innato de la inmunidad?",
    options: ["1 gramo por kilo de peso", "2 gramos por kilo de peso", "400-600 mg por kilo de peso", "10 mg por kilo de peso"],
    correctAnswer: "400-600 mg por kilo de peso"
  },
  {
    id: 18,
    question: "Qué inhibidor de la calcineurina tópica indica a un paciente con dermatitis atópica leve?",
    options: ["Tacrolimus al 0.03%", "Tacrolimus al 1%", "Dupilumab", "Pimecrolimus"],
    correctAnswer: "Pimecrolimus"
  },
  {
    id: 19,
    question: "Cuál de las siguientes se considera una alergia a la proteína de leche de vaca de tipo mixto?",
    options: ["Proctocolitis alérgica", "FPIES", "Esofagitis eosinofílica", "Urticaria y angioedema"],
    correctAnswer: "Esofagitis eosinofílica"
  },
  {
    id: 20,
    question: "Cuál es el tratamiento paliativo de un paciente con SCID?",
    options: [
        "Antibiótico de amplio espectro y aislamiento protector estricto",
        "Inmunoglobulinas, antibiótico profiláctico y aislamiento protector",
        "Trasplante de médula ósea",
        "Fluconazol e inmunoglobulinas bimensuales a dosis de reemplazo"
    ],
    correctAnswer: "Inmunoglobulinas, antibiótico profiláctico y aislamiento protector"
  },
  {
    id: 21,
    question: "Qué esteroide tópico indicaría idealmente a un paciente de 10 años con dermatitis atópica moderada?",
    options: ["Hidrocortisona al 1%", "Clobetasol", "Desonida", "Betametasona"],
    correctAnswer: "Desonida"
  },
  {
    id: 22,
    question: "Cuál es el fenotipo de asma más frecuente en niños y en que porcentaje?",
    options: [
        "Asma neutrofílica en un 50%",
        "Asma inducida por ejercicio en un 30%",
        "Asma no alérgica en un 90%",
        "Asma alérgica en un 80%"
    ],
    correctAnswer: "Asma alérgica en un 80%"
  },
  {
    id: 23,
    question: "Los siguientes son síntomas cardinales de asma, excepto:",
    options: ["Tos diurna", "Tos con la actividad física", "Tos nocturna", "Rinitis alérgica y un FEV1 menor al 80%"],
    correctAnswer: "Rinitis alérgica y un FEV1 menor al 80%"
  },
  {
    id: 24,
    question: "Cuál de las siguientes afirmaciones es correcta?",
    options: [
        "El 80% de los niños con asma presentan rinitis alérgica",
        "El 40% de los niños con asma presentan rinitis alérgica",
        "Los alergenos más frecuentes en el asma son el huevo, la leche y frutos secos",
        "El diagnóstico de asma se confirma realizando una espirometría"
    ],
    correctAnswer: "El 80% de los niños con asma presentan rinitis alérgica"
  },
  {
    id: 25,
    question: "Cuál es el tratamiento de rescate en una crisis de asma en niños que ud enseña a los padres como parte de su plan educacional?",
    options: [
        "2 puff de salbutamol cada 15 minutos 4 veces",
        "4 puff de budesonida cada 20 minutos 3 veces",
        "Iniciar con 2 puff de salbutamol cada 6 horas e ir espaciando según evolución",
        "4-8 puff de salbutamol cada 20 minutos 3 veces"
    ],
    correctAnswer: "4-8 puff de salbutamol cada 20 minutos 3 veces"
  },
  {
    id: 26,
    question: "Cuál es la piedra angular del tratamiento de la rinitis alérgica?",
    options: ["Antihistamínico oral", "Esteroide sistémico más antihistamínico", "Esteroide tópico nasal", "Montelukast"],
    correctAnswer: "Esteroide tópico nasal"
  },
  {
    id: 27,
    question: "Ud tiene un paciente de 10 años en su clínica que consulta por síntomas de rinitis... Cuál es la probabilidad que este paciente padezca asma asociada a la rinitis?",
    options: [
        "Ninguna, todos los síntomas son por la rinitis",
        "100%, todos los niños con rinitis tienen asma",
        "40% de los niños que consultan por rinitis tienen asma",
        "80% de los niños con rinitis tienen asma"
    ],
    correctAnswer: "40% de los niños que consultan por rinitis tienen asma"
  },
  {
    id: 28,
    question: "Su paciente si presenta asma asociada a la rinitis... qué combinación tiene disponible en Guatemala para recetar a su paciente:",
    options: [
        "Budesónida más salbutamol",
        "Budesonida más bromuro de ipratropio",
        "Fluticasona más formoterol",
        "Fluticasona más salmeterol"
    ],
    correctAnswer: "Fluticasona más salmeterol"
  },
  {
    id: 29,
    question: "En el seguimiento de su paciente... ud da el plan educacional a la madre sobre la probable falla en la terapéutica, y le indica:",
    options: [
        "uso de aerocámara con mascarilla al administrar el medicamento",
        "uso de aerocámara con boquilla al administrar el medicamento",
        "el no utilizar cámara para su medicamento no tiene nada que ver, probablemente tenga que incrementar la dosis.",
        "Realizar actividad física para incrementar el efecto del medicamento"
    ],
    correctAnswer: "el no utilizar cámara para su medicamento no tiene nada que ver, probablemente tenga que incrementar la dosis."
  },
  {
    id: 30,
    question: "Cuál de los siguientes antihistamínicos IV puede administrar a un paciente con anafilaxia?",
    options: ["Levocetirizina", "Bilastina", "Clorfeniramina", "Cetirizina"],
    correctAnswer: "Clorfeniramina"
  },
  {
    id: 31,
    question: "Ud tiene un paciente con un peso mayor a 30 Kg con antecedente de haber presentado un síndrome del panqueque hace 1 año... Qué dosis de adrenalina y vía de administración usaría con este paciente?",
    options: ["0.1 mg/kg de peso IM", "No usaría adrenalina", "0.5 ml vía SC", "0.3 mg/kg de peso IM"],
    correctAnswer: "No usaría adrenalina"
  },
  {
    id: 32,
    question: "Cuál es la causa más frecuente de urticaria aguda en niños?",
    options: ["Leche o huevo", "Mariscos o pescados", "Frutos secos", "Ninguna de las anteriores"],
    correctAnswer: "Ninguna de las anteriores"
  },
  {
    id: 33,
    question: "La urticaria se clasifica en aguda o crónica según el tiempo de duración, ¿cuánto tiempo?",
    options: ["4 semanas", "Más de 15 días sin respuesta a antihistamínicos", "Más de 6 semanas", "Más de 2 meses"],
    correctAnswer: "Más de 6 semanas"
  },
  {
    id: 34,
    question: "Cuál es el tratamiento más adecuado en un paciente con urticaria crónica?",
    options: ["Esteroides a bajas dosis", "Ciclos cortos de esteroides más clorfeniramina", "Bilastina", "Hidroxicina"],
    correctAnswer: "Bilastina"
  },
  {
    id: 35,
    question: "Si tiene un paciente con un cuadro de urticaria crónica espontánea, qué prueba de laboratorio sería importante realizarle?",
    options: ["Prick test", "IgE sérica", "Anti TPO y anti TGA", "Test molecular de 200 alergenos"],
    correctAnswer: "Anti TPO y anti TGA"
  },
  {
    id: 36,
    question: "Cuál de los siguientes alergenos es causa menos frecuente de urticaria aguda en niños?",
    options: ["Infecciones virales", "Alimentos", "Látex o veneno de himenópteros", "Medicamentos"],
    correctAnswer: "Látex o veneno de himenópteros"
  },
  {
    id: 37,
    question: "Esteroide nasal de elección en rinitis alérgica en niños por menor biodisponibilidad?",
    options: ["Beclometasona", "Budesonida", "Fluticasona", "Deflazacort"],
    correctAnswer: "Fluticasona"
  },
  {
    id: 38,
    question: "Anticuerpos monoclonal que inhiben la IL-13 y la IL-4?",
    options: ["Omalizumab", "Mepolizumab", "Dupilumab", "Mepolizumab"],
    correctAnswer: "Dupilumab"
  },
  {
    id: 39,
    question: "Anticuerpo monoclonal que inhibe la IgE?",
    options: ["Benralizumab", "Dupilumab", "Omalizumab", "Tezepelumab"],
    correctAnswer: "Omalizumab"
  },
  {
    id: 40,
    question: "Lactante de 4 meses con infecciones respiratorias a repetición, diarrea crónica y pobre ganancia de peso. No tiene amígdalas visibles ni adenopatías palpables. Laboratorio: linfocitos totales 900/μL. ¿Qué sospecha diagnóstica debe plantearse?",
    options: [
        "Inmunodeficiencia combinada severa (SCID)",
        "Inmunodeficiencia común variable",
        "Desnutrición severa",
        "VIH congénito"
    ],
    correctAnswer: "Inmunodeficiencia combinada severa (SCID)"
  },
  {
    id: 41,
    question: "Recién nacido que a las 6 semanas presenta neumonía grave y candidiasis oral persistente. Los exámenes muestran linfocitos T muy bajos y ausencia de respuesta a vacunas. ¿Cuál es el estudio más útil para confirmar el diagnóstico?",
    options: [
        "Prueba de TREC en sangre de tamizaje neonatal",
        "Prueba de tuberculina",
        "Dosificación de IgE total",
        "Frotis faríngeo para Candida"
    ],
    correctAnswer: "Prueba de TREC en sangre de tamizaje neonatal"
  },
  {
    id: 42,
    question: "Lactante de 2 meses con neumonía por Pneumocystis jirovecii. No antecedentes familiares conocidos. ¿Cuál es el tratamiento inicial más importante mientras se confirma el diagnóstico de SCID?",
    options: [
        "Antibiótico dirigido, aislamiento y profilaxis con trimetoprim-sulfametoxazol",
        "Corticoides orales y vacunas de refuerzo",
        "Suspender lactancia materna",
        "Aplicar BCG para evitar tuberculosis diseminada"
    ],
    correctAnswer: "Antibiótico dirigido, aislamiento y profilaxis con trimetoprim-sulfametoxazol"
  },
  {
    id: 43,
    question: "Niño de 6 meses con diarrea crónica, dermatitis y otitis recurrentes. Al examen: sin amígdalas, con hepatoesplenomegalia. ¿Qué hallazgo esperaría en el hemograma?",
    options: [
        "Linfocitosis por infección viral",
        "Linfopenia marcada (<1500/μL)",
        "Eosinofilia leve",
        "Neutropenia"
    ],
    correctAnswer: "Linfopenia marcada (<1500/μL)"
  },
  {
    id: 44,
    question: "Lactante con diagnóstico confirmado de SCID, en espera de trasplante. ¿Cuál es la medida más importante en su manejo mientras se consigue el donante?",
    options: [
        "Evitar vacunas vivas y mantener profilaxis antimicrobiana",
        "Suspender lactancia y administrar fórmulas hipoalergénicas",
        "Aplicar refuerzos de vacuna pentavalente",
        "Dar inmunoestimulantes orales para fortalecer defensa"
    ],
    correctAnswer: "Evitar vacunas vivas y mantener profilaxis antimicrobiana"
  },
  {
    id: 45,
    question: "Lactante de 11 meses, previamente sano... ingiere pastel con turrón de huevo... desarrolla urticaria generalizada, angioedema palpebral y prurito intenso. ¿Cuál es el diagnóstico más probable y manejo inicial correcto?",
    options: [
        "Urticaria aguda por alimento; antihistamínico oral y observación",
        "Anafilaxia leve; adrenalina IM 0.01 mg/kg y observación",
        "Alergia alimentaria IgE mediada; prednisona oral",
        "Anafilaxia grave; adrenalina IV en bolo"
    ],
    correctAnswer: "Anafilaxia leve; adrenalina IM 0.01 mg/kg y observación"
  },
  {
    id: 46,
    question: "Niña de 7 años con antecedente de alergia a leche de vaca, acude por dificultad respiratoria, tos y ronchas generalizadas tras consumir helado en una fiesta. ¿Cuál es la acción inmediata más importante en urgencias?",
    options: [
        "Administrar hidrocortisona IV",
        "Adrenalina IM en muslo medio 0.01 mg/kg",
        "Nebulización con salbutamol",
        "Canalizar vena y administrar líquidos IV"
    ],
    correctAnswer: "Adrenalina IM en muslo medio 0.01 mg/kg"
  },
  {
    id: 47,
    question: "Escolar de 10 años con diagnóstico de asma persistente moderada presenta edema de labios, urticaria y disnea minutos después de una picadura de abeja... A los pocos minutos desarrolla colapso y cianosis. ¿Qué error se cometió en el manejo inicial?",
    options: [
        "No aplicar adrenalina IM de inmediato",
        "No indicar corticoide IV profiláctico",
        "No administrar oxígeno",
        "No usar broncodilatador inhalado"
    ],
    correctAnswer: "No aplicar adrenalina IM de inmediato"
  },
  {
    id: 48,
    question: "Niño de 9 años con antecedente de anafilaxia por picadura de avispa acude al control. ¿Cuál de las siguientes estrategias forma parte del manejo a largo plazo?",
    options: [
        "Uso diario de antihistamínicos profilácticos",
        "Autoinyector de adrenalina y plan de acción escrito",
        "Administración mensual de corticoide oral",
        "Evitar actividades físicas al aire libre"
    ],
    correctAnswer: "Autoinyector de adrenalina y plan de acción escrito"
  },
  {
    id: 49,
    question: "Niña de 12 años, con anafilaxia alimentaria tratada con adrenalina IM, presenta nuevos síntomas (urticaria y disnea leve) seis horas después. ¿Qué fenómeno explica esta recurrencia y cuál es la conducta adecuada?",
    options: [
        "Reacción retardada mediada por IgG; repetir antihistamínico",
        "Reacción bifásica; observación mínima de 6-8 h tras el evento",
        "Reacción cruzada; iniciar corticoide profiláctico",
        "Efecto rebote por exceso de adrenalina"
    ],
    correctAnswer: "Reacción bifásica; observación mínima de 6-8 h tras el evento"
  },
  {
    id: 50,
    question: "Niño de 3 años, previamente sano... historia de \"ronchas\" pruriginosas... amaneció con angioedema palpebral... sibilancias a la auscultación pulmonar. Diagnóstico más probable:",
    options: [
        "Urticaria aguda etiología infecciosa",
        "Anafilaxia",
        "Alergia alimentaria IgE mediada oculta",
        "Urticaria multiforme"
    ],
    correctAnswer: "Urticaria aguda etiología infecciosa"
  },
  {
    id: 51,
    question: "Referente al caso del niño de 3 años con urticaria y angioedema. ¿Cuál sería su tratamiento inicial?",
    options: [
        "Corticoide IV/IM",
        "Antihistamínico de segunda generación",
        "Combinado oral (loratadina + betametasona)",
        "Antihistamínico sistémico (clorfeniramina)"
    ],
    correctAnswer: "Antihistamínico de segunda generación"
  },
  {
    id: 52,
    question: "Acude niña de 11 meses... A los 15 minutos de ingerir un trozo de pastel, inicia con prurito generalizado, aparición de urticaria... ¿Cuál es el diagnóstico más probable y qué manejo indicaría en esta paciente?:",
    options: [
        "Anafilaxia por alimento, monitoreo de signos vitales, observación cercana y administración de adrenalina IM, referencia a alergología pediátrica, dieta sin huevo, plan de acción para reacciones.",
        "Urticaria aguda por alimento, observación cercana en urgencias, vigilando aparición de signos de empeoramiento, administración de antihistamínico de segunda generación, referencia a alergología pediátrica, dieta sin huevo, plan de acción para reacciones.",
        "Exacerbación de Dermatitis atópica, mejoría de rutina de cuidados de piel, administración de clorfeniramina IV.",
        "Urticaria aguda por alimento, administración de clorfeniramina IV por lo aparatoso del cuadro, referencia urgente a alergia pediátrica."
    ],
    correctAnswer: "Urticaria aguda por alimento, observación cercana en urgencias, vigilando aparición de signos de empeoramiento, administración de antihistamínico de segunda generación, referencia a alergología pediátrica, dieta sin huevo, plan de acción para reacciones."
  },
  {
    id: 53,
    question: "Adolescente femenina de 12 años, acude con historia de habones pruriginosos, al menos 3 veces en semana, que ocurren en cualquier momento del día... ¿Cuál es el diagnóstico más probable?",
    options: [
        "Urticaria aguda recurrente",
        "Urticaria de origen infeccioso",
        "Urticaria crónica inducible",
        "Urticaria crónica espontánea"
    ],
    correctAnswer: "Urticaria crónica espontánea"
  },
  {
    id: 54,
    question: "Referente al caso de la adolescente de 12 años con urticaria crónica. ¿Qué tratamiento indicaría en este caso?",
    options: [
        "Corticoides orales por 7 días, seguido de antihistamínico oral de segunda generación.",
        "Dieta sin gluten hasta la mejoría de los síntomas.",
        "Antihistamínico de segunda generación diario.",
        "Antihistamínico de segunda generación a demanda (con síntomas)."
    ],
    correctAnswer: "Antihistamínico de segunda generación diario."
  }
];
