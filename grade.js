// grade.js - ქულის შეფასება 0-დან 100-მდე

const score = 100;
let grade;

// ქულის მიხედვით შეფასების მინიჭება, უმაღლესიდან უმდაბლესისკენ

if(score >= 91) {
    grade = "A";
} else if (score >= 81) {
    grade = "B";
} else if (score >= 71) {
    grade = "C";
} else if (score >= 61) {
    grade = "D";
} else if (score >= 51) {
    grade = "E";
} else {
    grade = "F";
}

// გამოცდის სტატუსის მინიჭება ternary ოპერატორით (გამსვლელია 51 და მეტი)
const examStatus = score >=51 ? "passed" : "not passed";

// შეფასების მიხედვით შეტყობინების გამოტანა
let gradeMessage;
switch (grade) {
    case "A":
        gradeMessage = "შესანიშნავი შედეგი!";
        break;
    case "B":
        gradeMessage = "ძალიან კარგი შედეგი!";
        break;
    case "C":
        gradeMessage = "კარგი შედეგი!";
        break;
    case "D":
        gradeMessage = "დამაკმაყოფილებელი შედეგი.";
        break;
    case "E":
        gradeMessage = "მინიმალური ზღვარი გადალახულია.";
        break;
    case "F":
        gradeMessage = "გამოცდა ვერ ჩააბარე.";
        break;
    default:
        gradeMessage = "შეფასების შესაბამისი ინფორმაცია ვერ მოიძებნა.";
        break;
}

// შედეგის დაბეჭდვა
console.log("ქულა:", score); console.log("შეფასება:", grade);
console.log("გამოცდის სტატუსი:", examStatus);
console.log(gradeMessage);