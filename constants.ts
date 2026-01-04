
import { Question, Language } from './types';

export const getQuestionsByLanguage = (lang: Language): Question[] => {
  // Static list of 30 unique questions (10 Logic, 10 Math, 10 Spatial)
  // Base IDs 1-30.

  const questions: any[] = [
    // --- LOGIC (10 Questions) ---
    {
      id: 1, category: 'logic', difficulty: 'easy', correctIndex: 1,
      translations: {
        en: { text: "Which element breaks the pattern? A, C, E, G, I, K, M, O...", options: ["P", "Q", "R", "S"] },
        pt: { text: "Qual elemento quebra o padrão? A, C, E, G, I, K, M, O...", options: ["P", "Q", "R", "S"] }
      }
    },
    {
      id: 2, category: 'logic', difficulty: 'medium', correctIndex: 0,
      translations: {
        en: { text: "All Bloops are Razzies. Some Razzies are Lazzies. Therefore:", options: ["Some Bloops might be Lazzies", "All Bloops are Lazzies", "No Bloops are Lazzies", "All Lazzies are Bloops"] },
        pt: { text: "Todos os Bloops são Razzies. Alguns Razzies são Lazzies. Logo:", options: ["Alguns Bloops podem ser Lazzies", "Todos os Bloops são Lazzies", "Nenhum Bloop é Lazzie", "Todos os Lazzies são Bloops"] }
      }
    },
    {
      id: 3, category: 'logic', difficulty: 'easy', correctIndex: 2,
      translations: {
        en: { text: "Book is to Reading as Fork is to:", options: ["Drawing", "Writing", "Eating", "Cooking"] },
        pt: { text: "Livro está para Ler assim como Garfo está para:", options: ["Desenhar", "Escrever", "Comer", "Cozinhar"] }
      }
    },
    {
      id: 4, category: 'logic', difficulty: 'hard', correctIndex: 3,
      translations: {
        en: { text: "If yesterday was tomorrow, today would be Friday. What day is today?", options: ["Saturday", "Thursday", "Friday", "Sunday"] },
        pt: { text: "Se ontem fosse amanhã, hoje seria sexta-feira. Que dia é hoje?", options: ["Sábado", "Quinta-feira", "Sexta-feira", "Domingo"] }
      }
    },
    {
      id: 5, category: 'logic', difficulty: 'medium', correctIndex: 1,
      translations: {
        en: { text: "Which number is the odd one out? 2, 3, 5, 7, 9, 11", options: ["2", "9", "7", "11"] },
        pt: { text: "Qual número é o intruso? 2, 3, 5, 7, 9, 11", options: ["2", "9", "7", "11"] }
      }
    },
    {
      id: 6, category: 'logic', difficulty: 'medium', correctIndex: 2,
      translations: {
        en: { text: "Forest is to Tree as Wall is to:", options: ["Paint", "Cement", "Brick", "House"] },
        pt: { text: "Floresta está para Árvore assim como Muro está para:", options: ["Tinta", "Cimento", "Tijolo", "Casa"] }
      }
    },
    {
      id: 7, category: 'logic', difficulty: 'hard', correctIndex: 0,
      translations: {
        en: { text: "Some A are B. No B is C. Therefore:", options: ["Some A are not C", "All A are C", "Some C are A", "No A is C"] },
        pt: { text: "Alguns A são B. Nenhum B é C. Logo:", options: ["Alguns A não são C", "Todos A são C", "Alguns C são A", "Nenhum A é C"] }
      }
    },
    {
      id: 8, category: 'logic', difficulty: 'easy', correctIndex: 3,
      translations: {
        en: { text: "Identify the missing number: 1, 1, 2, 3, 5, 8, __", options: ["10", "11", "12", "13"] },
        pt: { text: "Identifique o número que falta: 1, 1, 2, 3, 5, 8, __", options: ["10", "11", "12", "13"] }
      }
    },
    {
      id: 9, category: 'logic', difficulty: 'medium', correctIndex: 1,
      translations: {
        en: { text: "Which word is the antonym of OBSCURE?", options: ["Hidden", "Clear", "Vague", "Dark"] },
        pt: { text: "Qual palavra é o antônimo de OBSCURO?", options: ["Escondido", "Claro", "Vago", "Escuro"] }
      }
    },
    {
      id: 10, category: 'logic', difficulty: 'hard', correctIndex: 2,
      translations: {
        en: { text: "If A > B and B > C, then:", options: ["C > A", "A = C", "A > C", "C = B"] },
        pt: { text: "Se A > B e B > C, então:", options: ["C > A", "A = C", "A > C", "C = B"] }
      }
    },

    // --- MATH (10 Questions) ---
    {
      id: 11, category: 'math', difficulty: 'medium', correctIndex: 1,
      translations: {
        en: { text: "What is 15% of 200?", options: ["20", "30", "40", "25"] },
        pt: { text: "Quanto é 15% de 200?", options: ["20", "30", "40", "25"] }
      }
    },
    {
      id: 12, category: 'math', difficulty: 'easy', correctIndex: 0,
      translations: {
        en: { text: "If x + 5 = 12, what is x?", options: ["7", "8", "6", "5"] },
        pt: { text: "Se x + 5 = 12, qual é o valor de x?", options: ["7", "8", "6", "5"] }
      }
    },
    {
      id: 13, category: 'math', difficulty: 'hard', correctIndex: 2,
      translations: {
        en: { text: "A car travels 60km/h. How far does it go in 2.5 hours?", options: ["120km", "140km", "150km", "160km"] },
        pt: { text: "Um carro viaja a 60km/h. Qual a distância percorrida em 2,5 horas?", options: ["120km", "140km", "150km", "160km"] }
      }
    },
    {
      id: 14, category: 'math', difficulty: 'medium', correctIndex: 3,
      translations: {
        en: { text: "Which fraction is the largest?", options: ["1/2", "2/5", "3/7", "5/8"] },
        pt: { text: "Qual fração é a maior?", options: ["1/2", "2/5", "3/7", "5/8"] }
      }
    },
    {
      id: 15, category: 'math', difficulty: 'easy', correctIndex: 0,
      translations: {
        en: { text: "What is the square root of 144?", options: ["12", "14", "11", "13"] },
        pt: { text: "Qual a raiz quadrada de 144?", options: ["12", "14", "11", "13"] }
      }
    },
    {
      id: 16, category: 'math', difficulty: 'hard', correctIndex: 1,
      translations: {
        en: { text: "Solve: (3 x 4) + (10 / 2) - 5", options: ["15", "12", "17", "10"] },
        pt: { text: "Resolva: (3 x 4) + (10 / 2) - 5", options: ["15", "12", "17", "10"] }
      }
    },
    {
      id: 17, category: 'math', difficulty: 'medium', correctIndex: 2,
      translations: {
        en: { text: "If a shirt costs $50 and has a 20% discount, what is the final price?", options: ["$30", "$35", "$40", "$45"] },
        pt: { text: "Se uma camisa custa R$50 e tem 20% de desconto, qual o preço final?", options: ["R$30", "R$35", "R$40", "R$45"] }
      }
    },
    {
      id: 18, category: 'math', difficulty: 'easy', correctIndex: 0,
      translations: {
        en: { text: "What is the next prime number after 7?", options: ["11", "9", "13", "15"] },
        pt: { text: "Qual o próximo número primo depois do 7?", options: ["11", "9", "13", "15"] }
      }
    },
    {
      id: 19, category: 'math', difficulty: 'medium', correctIndex: 3,
      translations: {
        en: { text: "Simplify: 4x - 2x + 7 = 19", options: ["x=4", "x=5", "x=7", "x=6"] },
        pt: { text: "Simplifique: 4x - 2x + 7 = 19", options: ["x=4", "x=5", "x=7", "x=6"] }
      }
    },
    {
      id: 20, category: 'math', difficulty: 'hard', correctIndex: 0,
      translations: {
        en: { text: "What comes next: 2, 4, 8, 16, 32, __", options: ["64", "48", "60", "72"] },
        pt: { text: "Qual o próximo: 2, 4, 8, 16, 32, __", options: ["64", "48", "60", "72"] }
      }
    },

    // --- SPATIAL (10 Questions) ---
    {
      id: 21, category: 'spatial', difficulty: 'easy', correctIndex: 1,
      translations: {
        en: { text: "Which shape can be formed by folding a standard T-shape net?", options: ["Sphere", "Cube", "Pyramid", "Cylinder"] },
        pt: { text: "Qual forma pode ser montada dobrando um molde em formato de T?", options: ["Esfera", "Cubo", "Pirâmide", "Cilindro"] }
      }
    },
    {
      id: 22, category: 'spatial', difficulty: 'medium', correctIndex: 2,
      translations: {
        en: { text: "If you rotate a 'b' 180 degrees clockwise, what letter does it look like?", options: ["d", "p", "q", "g"] },
        pt: { text: "Se você girar um 'b' 180 graus no sentido horário, com qual letra ele se parece?", options: ["d", "p", "q", "g"] }
      }
    },
    {
      id: 23, category: 'spatial', difficulty: 'hard', correctIndex: 0,
      translations: {
        en: { text: "Which object appears the same from all angles?", options: ["Sphere", "Cube", "Pyramid", "Cone"] },
        pt: { text: "Qual objeto parece o mesmo de todos os ângulos?", options: ["Esfera", "Cubo", "Pirâmide", "Cone"] }
      }
    },
    {
      id: 24, category: 'spatial', difficulty: 'medium', correctIndex: 3,
      translations: {
        en: { text: "Which shape has the most sides?", options: ["Triangle", "Square", "Pentagon", "Hexagon"] },
        pt: { text: "Qual forma tem mais lados?", options: ["Triângulo", "Quadrado", "Pentágono", "Hexágono"] }
      }
    },
    {
      id: 25, category: 'spatial', difficulty: 'easy', correctIndex: 1,
      translations: {
        en: { text: "What is the 2D shadow of a ball?", options: ["Square", "Circle", "Triangle", "Rectangle"] },
        pt: { text: "Qual é a sombra 2D de uma bola?", options: ["Quadrado", "Círculo", "Triângulo", "Retângulo"] }
      }
    },
    {
      id: 26, category: 'spatial', difficulty: 'medium', correctIndex: 0,
      translations: {
        en: { text: "If a clock shows 3:00, what is the angle between the hands?", options: ["90 degrees", "45 degrees", "180 degrees", "60 degrees"] },
        pt: { text: "Se um relógio marca 3:00, qual o ângulo entre os ponteiros?", options: ["90 graus", "45 graus", "180 graus", "60 graus"] }
      }
    },
    {
      id: 27, category: 'spatial', difficulty: 'hard', correctIndex: 2,
      translations: {
        en: { text: "Which piece fits the empty spot in a standard 3x3 grid pattern?", options: ["Piece A", "Piece B", "Piece C (Correct)", "Piece D"] },
        pt: { text: "Qual peça encaixa no espaço vazio de um padrão 3x3?", options: ["Peça A", "Peça B", "Peça C (Diagonal)", "Peça D"] }
      }
    },
    {
      id: 28, category: 'spatial', difficulty: 'medium', correctIndex: 1,
      translations: {
        en: { text: "Imagine a box unfolded. How many squares make up a standard cube net?", options: ["4", "6", "8", "5"] },
        pt: { text: "Imagine uma caixa desmontada. Quantos quadrados formam o molde de um cubo?", options: ["4", "6", "8", "5"] }
      }
    },
    {
      id: 29, category: 'spatial', difficulty: 'easy', correctIndex: 3,
      translations: {
        en: { text: "Which view represents the top of a pyramid?", options: ["Triangle", "Circle", "Rectangle", "Square with X"] },
        pt: { text: "Qual visão representa o topo de uma pirâmide?", options: ["Triângulo", "Círculo", "Retângulo", "Quadrado com X"] }
      }
    },
    {
      id: 30, category: 'spatial', difficulty: 'hard', correctIndex: 2,
      translations: {
        en: { text: "If you mirror the letter 'R', which way does the leg point?", options: ["Right", "Down", "Left", "Up"] },
        pt: { text: "Se vocẽ espelhar a letra 'R', para onde a perna aponta?", options: ["Direita", "Baixo", "Esquerda", "Cima"] }
      }
    },
  ];

  const fullPool = questions.map(q => {
    const trans = q.translations[lang] || q.translations['en'];
    return {
      id: q.id,
      text: trans.text,
      options: trans.options,
      correctIndex: q.correctIndex,
      category: q.category,
      difficulty: q.difficulty
    } as Question;
  });

  return fullPool;
};

export const INITIAL_TIME = 30;
export const SALE_PRICE = "R$ 4,90";
export const ORIGINAL_PRICE = "R$ 29,90";
export const SESSION_QUIZ_SIZE = 30;
