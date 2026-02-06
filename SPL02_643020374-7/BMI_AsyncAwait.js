
function calBMIPromise(w, h) {
    console.log(`เริ่มทำการคำนวณ BMI ของคน น้ำหนัก ${w} ส่วนสูง ${h}`);
    return new Promise((resolve) => {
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

            resolve({ BMI: bmi, txt: msg });
        }, 3000);
    });
}

async function calall() {
 
    let { BMI, txt } = await calBMIPromise(50, 1.56);
    console.log(`BMI = ${BMI} ==> ${txt}`);


    ({ BMI, txt } = await calBMIPromise(45, 2));
    console.log(`BMI = ${BMI} ==> ${txt}`);


    ({ BMI, txt } = await calBMIPromise(80, 1.6));
    console.log(`BMI = ${BMI} ==> ${txt}`);
}

calall();
