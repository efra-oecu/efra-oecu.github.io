const NAMESPACE = "site_id"
const KEY = "count"

async function getVCount(){
    try{
        const response = await fetch('https://api.counterapi.dev/v1/${NAMESPACE}/${KEY}/up');
        const data = await response.json();

        const count= data.count;
        displayCount(count);
        checkKiriban(count);
    }catch(error){
        console.error("取得に失敗:",error);
        document.getElementById('counter').innerText ="ERROR";
    }
}

function displayCount(num){
    const formatted =String(num).padStart(6,'0');
    document.getElementById('counter').innerText = formatted;
}

function checkKiriban(num){
    if(num%100 === 0){
        document.getElementById('kiriban-message').classList.remobe('hidden');
    }
}

window.onllad = getVCount;