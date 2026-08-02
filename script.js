// =====================
// EFEK MENGETIK
// =====================

const teks = `haloo sayang

aku tau aku udah bikin kamu kecewa.

aku benar benar minta maaf atas semua kesalahanku.

masalahnya emang ada di aku, aku minta maaf.

aku gamau pergi, aku gamau sama yang lain.

aku gatau lagi harus gimana selain bikin ini.

aku sayang banget sama kamu mbul`;

let i = 0;

function ketik() {
    if (i < teks.length) {
        document.getElementById("typing").innerHTML +=
            teks.charAt(i) === "\n" ? "<br>" : teks.charAt(i);

        i++;
        setTimeout(ketik, 40);
    }
}

ketik();


// =====================
// HUJAN HATI
// =====================

function buatHati() {

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = ["❤️","💖","💕","💗"][Math.floor(Math.random()*4)];

    heart.style.left = Math.random()*100 + "vw";

    heart.style.fontSize = (20 + Math.random()*25) + "px";

    heart.style.animationDuration = (4 + Math.random()*4) + "s";

    document.querySelector(".hearts").appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },8000);

}

setInterval(buatHati,250);


// =====================
// MUSIK
// =====================

const musik = document.getElementById("musik");

document.body.addEventListener("click",()=>{

    musik.play().catch(()=>{});

},{once:true});


// =====================
// TOMBOL IYA
// =====================

document.getElementById("yes").onclick = ()=>{

    confetti({
        particleCount:250,
        spread:150,
        origin:{y:0.6}
    });

    Swal.fire({

        title:"makasih ya sayangkuu",

        html:`
        <b>aku bahagia banget.</b><br><br>
        makasih udah mau maafin aku.<br><br>
        `,

        icon:"success",

        confirmButtonText:"peluk kiss",

        confirmButtonColor:"#ff2d55"

    });

};


// =====================
// TOMBOL TIDAK
// =====================

let klikTidak = 0;

const tombolTidak = document.getElementById("no");

tombolTidak.onclick = ()=>{

    klikTidak++;

    if(klikTidak==1){

        Swal.fire({

            title:"yakin sayang?",

            text:"kalo kamu masih kecewa, aku ngerti aku salah.",

            icon:"question",

            confirmButtonColor:"#ff2d55"

        });

        tombolTidak.innerHTML="pikir lagi mbul";

    }

    else if(klikTidak==2){

        Swal.fire({

            title:"gapapa",

            html:"aku bakal tetap berusaha buat memperbaiki semuanya.<br><br>aku sadar aku salah, aku mau minta maaf sama kamu.",

            icon:"info",

            confirmButtonColor:"#ff2d55"

        });

        tombolTidak.innerHTML="masih belum?";

    }

    else if(klikTidak==3){

        Swal.fire({

            title:"❤️",

            html:"makasih udah jujur sama perasaan kamu.<br><br>aku bakal tetap ngehargai keputusan kamu.",

            icon:"success",

            confirmButtonColor:"#ff2d55"

        });

    }

};