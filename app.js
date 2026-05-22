function matnniTeskariQil(matn) {
    // Matnni harflarga ajratamiz, teskari qilamiz va qayta birlashtiramiz
    return matn.split('').reverse().join('');
}

const aslMatn = "JavaScript";
const teskariMatn = matnniTeskariQil(aslMatn);

console.log(teskariMatn); // Natija: tpircSavaJ