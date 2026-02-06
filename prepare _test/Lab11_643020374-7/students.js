const { name } = require('ejs');
var express = require('express') ;

var router = express.Router() ;

const tracks = {
    track1: "เเทร็กข้อมูลเเละดิจิทัลสำหรับองค์กร(Data and Digital for Organization)",
    track2: "เเทร็กพัฒนาซอฟค์เเวร์เเละนวัตกรรม(Software and Innovation Development)",
    track3: "เเทร็กโครงสร้างพื้นฐานไอทีเเละวิศวกรรมคราวด์(IT Infrastructure and Cloud Engineering)"
};

router.get('/', function(req, res, next)  {
    res.render('students', {tracks});
});

const port = [
    {
        name: 'Tanakrit Saobai',
        contact: {
            email: 'tanakrit.s@kkumail.com', 
            linkedin:'https://linkedin.com/in/tanakritsaobai643020374-7'
        }
    }
    
];

router.get('/portfolio', function(req, res, next)  {
    res.render('portfolio', {student: port[0]});
});

module.exports = router;
