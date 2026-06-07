"use strict";

// MODULE 1: ФУНКЦІЇ ЗБОРУ ТА ВАЛІДАЦІЇ ДАНИХ

function validateTextInput(promptMessage, minLength = 2) {
    let input;
    do {
        input = prompt(promptMessage);
        if (input === null) return null;
        input = input.trim();
        if (input.length < minLength) {
            alert(`Помилка! Ввід занадто короткий (мінімум ${minLength} символи). Спробуйте ще раз.`);
        }
    } while (input.length < minLength);
    return input;
}

function validateNumberInput(promptMessage, min = 0, max = 150) {
    let input, num;
    do {
        input = prompt(promptMessage);
        if (input === null) return null;
        num = Number(input);
        if (isNaN(num) || input.trim() === "" || num < min || num > max) {
            alert(`Помилка! Введіть коректне число в діапазоні від ${min} до ${max}.`);
        }
    } while (isNaN(num) || input.trim() === "" || num < min || num > max);
    return num;
}

// MODULE 2: ООП-МОДУЛЬ

class PersonalInfo {
    constructor(name, age, contacts) {
        this._name = name;
        this.age = age;
        this.contacts = contacts;
    }

    get name() { return this._name; }

    get age() { return this._age; }
    set age(newAge) {
        if (typeof newAge === "number" && newAge > 0) {
            this._age = newAge;
        } else {
            this._age = "Невідомо";
        }
    }
}

class ResumeBlock {
    constructor(title, period) {
        this.title = title;
        this.period = period;
    }

    getBlockDetails() {
        return `${this.title} (${this.period})`;
    }
}

class Education extends ResumeBlock {
    constructor(institution, period, degree) {
        super(institution, period);
        this.degree = degree;
    }

    getBlockDetails() {
        return `Заклад: ${this.title}\nПеріод: ${this.period}\nСтупінь/Спеціальність: ${this.degree}`;
    }
}

class Experience extends ResumeBlock {
    constructor(company, period, position) {
        super(company, period);
        this.position = position;
    }

    getBlockDetails() {
        return `Компанія: ${this.title}\nПеріод: ${this.period}\nПосада: ${this.position}`;
    }
}

class Skills {
    constructor(skillsArray) {
        this.skillsList = skillsArray;
    }

    getFormattedSkills() {
        return this.skillsList.join(", ");
    }
}

class Resume {
    constructor(personalInfo, education, experience, skills) {
        this.personalInfo = personalInfo;
        this.education = education;
        this.experience = experience;
        this.skills = skills;
    }

    renderToDOM(containerId) {
        const container = document.getElementById(containerId);
        container.innerHTML = "";

        const header = document.createElement("h2");
        header.innerText = `Резюме: ${this.personalInfo.name}`;
        container.appendChild(header);

        const personalDiv = document.createElement("div");
        personalDiv.className = "section-block";
        personalDiv.innerHTML = `
            <p><strong>Вік:</strong> ${this.personalInfo.age} років</p>
            <p><strong>Контакти:</strong> ${this.personalInfo.contacts}</p>
        `;
        container.appendChild(personalDiv);

        const eduHeader = document.createElement("h3");
        eduHeader.innerText = "Освіта";
        container.appendChild(eduHeader);

        const eduDiv = document.createElement("div");
        eduDiv.className = "section-block";
        eduDiv.innerText = this.education.getBlockDetails();
        container.appendChild(eduDiv);

        const expHeader = document.createElement("h3");
        expHeader.innerText = "Досвід роботи";
        container.appendChild(expHeader);

        const expDiv = document.createElement("div");
        expDiv.className = "section-block";
        expDiv.innerText = this.experience.getBlockDetails();
        container.appendChild(expDiv);

        const skillsHeader = document.createElement("h3");
        skillsHeader.innerText = "Професійні навички";
        container.appendChild(skillsHeader);

        const skillsDiv = document.createElement("div");
        skillsDiv.className = "section-block";
        skillsDiv.innerHTML = `<p>${this.skills.getFormattedSkills()}</p>`;
        container.appendChild(skillsDiv);
    }
}

// MODULE 3: ІНТЕГРАЦІЯ ТА СКРИПТ ЗАПУСКУ

document.getElementById("startBtn").addEventListener("click", () => {
    console.log("--- Запуск конструктора резюме ---");

    // 1. Збір особистих даних
    const name = validateTextInput("Введіть ваше повне ім'я (ПІБ):", 3);
    if (!name) return;

    const age = validateNumberInput("Введіть ваш повні роки (вік):", 14, 90);
    if (!age) return;

    const contacts = validateTextInput("Введіть ваші контакти (Email/Телефон/Telegram):", 5);
    if (!contacts) return;

    const personalInfoObj = new PersonalInfo(name, age, contacts);

    const institution = validateTextInput("Освіта: Введіть назву навчального закладу:", 3);
    if (!institution) return;

    const eduPeriod = validateTextInput("Освіта: Введіть роки навчання (наприклад, 2023-2027):", 4);
    if (!eduPeriod) return;

    const degree = validateTextInput("Освіта: Введіть спеціальність або ступінь (Бакалавр IT тощо):", 2);
    if (!degree) return;

    const educationObj = new Education(institution, eduPeriod, degree);

    const company = validateTextInput("Досвід: Введіть назву компанії (або 'Фріланс' / 'Немає'):", 2);
    if (!company) return;

    const expPeriod = validateTextInput("Досвід: Введіть роки роботи (наприклад, 2024-2026 або 'Ні'):", 2);
    if (!expPeriod) return;

    const position = validateTextInput("Досвід: Введіть вашу посаду (або 'Немає'):", 2);
    if (!position) return;

    const experienceObj = new Experience(company, expPeriod, position);

    const skillsInput = validateTextInput("Навички: Введіть ваші ключові технології через кому (наприклад: C#, .NET, JS, Git):", 3);
    if (!skillsInput) return;

    const skillsArray = skillsInput.split(",").map(skill => skill.trim());
    const skillsObj = new Skills(skillsArray);

    const userResume = new Resume(personalInfoObj, educationObj, experienceObj, skillsObj);
    userResume.renderToDOM("resumeContainer");

    console.log("--- Резюме успішно згенеровано та виведено через DOM ---");
});