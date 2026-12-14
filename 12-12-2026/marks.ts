
const studentName: string = "Pallav";

const marks: number[] = [85, 92, 78, 88, 95];

function calculateTotal(scores: number[]): number {
    let total: number = 0;

    for (let i = 0; i < scores.length; i++) {
        total += scores[i];
    }

    return total;
}

function calculateAverage(total: number, count: number): number {
    return total / count;
}

const totalMarks: number = calculateTotal(marks);
const average: number = calculateAverage(totalMarks, marks.length);

console.log("===== STUDENT REPORT =====");
console.log("Student:", studentName);
console.log("Marks:", marks);
console.log("Total Marks:", totalMarks);
console.log("Average:", average);

if (average >= 90) {
    console.log("Grade: A");
} else if (average >= 75) {
    console.log("Grade: B");
} else if (average >= 50) {
    console.log("Grade: C");
} else {
    console.log("Grade: Fail");
}
