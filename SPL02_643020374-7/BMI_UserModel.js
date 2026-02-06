
function calculateBMI(w, h) {
    let bmi = w / (h * h);
    let msg = "";

    if (bmi < 18.5) {
        msg = "You have underweight";
    } else if (bmi <= 24.9) {
        msg = "You have normal weight";
    } else if (bmi <= 29.9) {
        msg = "You have overweight";
    } else {
        msg = "You are obesity";
    }

    return { BMI: bmi, txt: msg };
}


module.exports = { calculateBMI };
