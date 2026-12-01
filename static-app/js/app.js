function validateLogin(login, password) {
  if (login === "" || password === "") {
    return "Заполните оба поля";
  }
  if (login === "demo" && password === "demo123") {
    return "Добро пожаловать!";
  }
  return "Неверный логин или пароль";
}

const grades = [
  { subject: "Проектирование интерфейсов", semester: 3, grade: 5 },
  { subject: "Базы данных", semester: 3, grade: 5 },
  { subject: "Иностранный язык", semester: 3, grade: 4 },
  { subject: "Стандартизация и управление качеством", semester: 2, grade: 4 },
  { subject: "Вычислительная математика", semester: 2, grade: 3 },
];

function getGradesBySemester(grades, semester) {
  return grades.filter((item) => item.semester === semester);
}

function getAverageGrade(grades) {
  if (grades.length === 0) {
    return 0;
  }
  const sum = grades.reduce((acc, item) => acc + item.grade, 0);
  return sum / grades.length;
}

function getAverageGradeBySemester(grades, semester) {
  return getAverageGrade(getGradesBySemester(grades, semester));
}

function getBestSubject(grades) {
  if (grades.length === 0) {
    return null;
  }
  return grades.reduce((best, item) => (item.grade > best.grade ? item : best));
}

console.log(validateLogin("", ""));
console.log(validateLogin("demo", "wrong"));
console.log(validateLogin("demo", "demo123"));

console.log("За 3 семестр:", getGradesBySemester(grades, 3));
console.log("Средний балл (все):", getAverageGrade(grades));
console.log("Средний балл (3 семестр):", getAverageGradeBySemester(grades, 3));
console.log("Лучший предмет:", getBestSubject(grades));
