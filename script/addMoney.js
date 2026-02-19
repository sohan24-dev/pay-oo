document.getElementById("add-money-btn").addEventListener("click",function(){
    // console.log("sohan");
    //  1 - bank account get 
    const bankAccount = getValueFromInput("add-money-bank")
    if(bankAccount == "Select a Bank"){
        alert("Please select a bank ");
        return ;
    }
    // 2 - get bank account number 
    const accno = getValueFromInput("add-money-number");
    if(accno.length != 11){
        alert("Invalid acc no");
        return;
    }

    // 3 - get ammount number
    const amount = getValueFromInput("add-money-amount")
    const addmoney =  Number(amount)
    if(addmoney < 0){
        alert(" Invalid Add Amount")
        return;
    }
    const newBalance = getBalance() + addmoney
    // console.log(newBalance);
    
    const pin = getValueFromInput("add-money-pin");
    if(pin == "1234"){
        alert(`Add Money Success  from ${bankAccount} at ${new Date().toDateString()}`)
        setBalance(newBalance)

        const history = document.getElementById("history-container")
        const newHistory = document.createElement("div")
        newHistory.innerHTML = `
        <div class="Transaction-card p-5 bg-base-100">
            Add Money Success from ${bankAccount} , Acc-no ${accno} at ${new Date().toDateString()}
        </div>
        `;

        history.append(newHistory);
    }
    else{
        alert("Invalid Pin")
        return;
    }

    })