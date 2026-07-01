export interface Question {
  id: number;
  question: string;
  options: [string, string, string, string];
  correctAnswer: number;
  explanation: string;
}

export const questions: Question[] = [
  {
    id: 1,
    question: "Apa singkatan dari HTML?",
    options: [
      "Hyper Text Markup Language",
      "High Tech Modern Language",
      "Hyper Transfer Markup Language",
      "Home Tool Markup Language"
    ],
    correctAnswer: 0,
    explanation: "HTML adalah singkatan dari Hyper Text Markup Language, yaitu bahasa markup standar untuk membuat halaman web."
  },
  {
    id: 2,
    question: "Manakah yang merupakan bahasa pemrograman?",
    options: [
      "HTML",
      "CSS",
      "JavaScript",
      "XML"
    ],
    correctAnswer: 2,
    explanation: "JavaScript adalah bahasa pemrograman yang digunakan untuk membuat halaman web interaktif. HTML dan CSS adalah bahasa markup/style, bukan bahasa pemrograman."
  },
  {
    id: 3,
    question: "Apa fungsi utama CSS dalam pengembangan web?",
    options: [
      "Mengelola database",
      "Mengatur tampilan dan layout halaman web",
      "Menjalankan logika server",
      "Mengamankan aplikasi web"
    ],
    correctAnswer: 1,
    explanation: "CSS (Cascading Style Sheets) digunakan untuk mengatur tampilan visual halaman web, termasuk warna, layout, font, dan spacing."
  },
  {
    id: 4,
    question: "Framework JavaScript yang dikembangkan oleh Facebook adalah?",
    options: [
      "Angular",
      "Vue.js",
      "React",
      "Svelte"
    ],
    correctAnswer: 2,
    explanation: "React adalah library JavaScript yang dikembangkan oleh Facebook (sekarang Meta) untuk membangun user interface, terutama aplikasi single-page."
  },
  {
    id: 5,
    question: "Apa kepanjangan dari API?",
    options: [
      "Application Programming Interface",
      "Advanced Program Integration",
      "Automated Protocol Interaction",
      "Application Process Integration"
    ],
    correctAnswer: 0,
    explanation: "API adalah singkatan dari Application Programming Interface, yaitu sekumpulan protokol dan tools yang memungkinkan komunikasi antar aplikasi."
  }
];
