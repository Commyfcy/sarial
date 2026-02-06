// BMI_Callback.js

function calBMI(w, h, callback) {
    console.log(`เริ่มทำการคำนวณ BMI ของคน น้ำหนัก ${w} ส่วนสูง ${h}`);
    setTimeout(() => {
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

        callback(bmi, msg);
    }, 3000);
}

calBMI(50, 1.56, (result, txt) => {
    let bmi = result;
    let message = txt;
    console.log(`BMI = ${bmi} ==> ${message}`);
});

calBMI(45, 2, (result, txt) => {
    let bmi = result;
    let message = txt;
    console.log(`BMI = ${bmi} ==> ${message}`);
});

calBMI(80, 1.6, (result, txt) => {
    let bmi = result;
    let message = txt;
    console.log(`BMI = ${bmi} ==> ${message}`);
});
