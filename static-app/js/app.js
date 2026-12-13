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
  { subject: "Веб-технологии", semester: 4, grade: 5 },
  { subject: "Операционные системы", semester: 4, grade: 4 },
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

function getYearResult(grades, firstSemester, secondSemester) {
  const yearGrades = [
    ...getGradesBySemester(grades, firstSemester),
    ...getGradesBySemester(grades, secondSemester),
  ];
  const sum = yearGrades.reduce((acc, item) => acc + item.grade, 0);
  return {
    semesters: [firstSemester, secondSemester],
    grades: yearGrades,
    sum: sum,
    average: getAverageGrade(yearGrades),
  };
}

console.log(validateLogin("", ""));
console.log(validateLogin("demo", "wrong"));
console.log(validateLogin("demo", "demo123"));

console.log("За 3 семестр:", getGradesBySemester(grades, 3));
console.log("Средний балл (все):", getAverageGrade(grades));
console.log("Средний балл (3 семестр):", getAverageGradeBySemester(grades, 3));
console.log("Лучший предмет:", getBestSubject(grades));

const yearResult = getYearResult(grades, 3, 4);
console.log("Семестры:", yearResult.semesters[0], "и", yearResult.semesters[1]);
console.log("Оценки, вошедшие в расчёт:", yearResult.grades);
console.log("Сумма баллов за год:", yearResult.sum);
console.log("Итог за год (средний балл):", yearResult.average);

const form = document.querySelector(".login-form");
const message = document.querySelector("#login-message");

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const loginInput = document.querySelector("#login");
    const passwordInput = document.querySelector("#pwd");
    const login = loginInput.value;
    const password = passwordInput.value;

    if (login === "") {
      loginInput.classList.add("input--error");
    } else {
      loginInput.classList.remove("input--error");
    }

    if (password === "") {
      passwordInput.classList.add("input--error");
    } else {
      passwordInput.classList.remove("input--error");
    }

    message.textContent = validateLogin(login, password);
    const isSuccess = login === "demo" && password === "demo123";
    message.classList.toggle("message--success", isSuccess);
    message.classList.toggle("message--error", !isSuccess);
  });
}

const tabButtons = document.querySelectorAll(".tab-button");
const tabPanels = document.querySelectorAll(".tab-panel");

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabButtons.forEach((b) => b.classList.remove("is-active"));
    tabPanels.forEach((p) => p.classList.add("is-hidden"));
    btn.classList.add("is-active");
    document.querySelector(btn.dataset.target).classList.remove("is-hidden");
  });
});

const list = document.querySelector("#grades-list");

if (list) {
  grades.forEach((g) => {
    const item = document.createElement("li");
    item.textContent = `${g.subject} — ${g.grade}`;
    list.appendChild(item);
  });
}
