// 1 задание
function generateEmail(domain) {
    return `test_user_${Math.floor(Math.random() * 100)}@${domain}`;
}

const maskPassword = function(str) {
    return '********';
}

const createTestUser = (name, domain) => ({
    userName: name,
    email : generateEmail(domain),
    password : maskPassword('тут_любой_текст')
});

console.log(createTestUser('QA_Ninja', 'gmail.com'));


//2 задание
function createRetryCounter() {
    let attempts = 0;

    return function() {
        return `Попытка запуска: ${++attempts}`;
    }
}

const loginRetry = createRetryCounter();
console.log(loginRetry());
console.log(loginRetry());
console.log(loginRetry());

const paymentRetry = createRetryCounter();
console.log(paymentRetry());

/*
Пока переменная logintry запускается, она помнит про анонимную функцию,
 анонимная функция тоже не склеротик: знает и помнит про переменную attempts.
 Получается attempts кому-то вообще в этой жизни нужна и не удаляется.
*/

//3 задание
function waitForElement(elementName, attemptsLeft) {
    if (attemptsLeft === 0) {
        return `Ошибка: Элемент ${elementName} не найден`;
    } 
    
    const isFound = Math.random() < 0.2;
    if (isFound) {
        return `Успех: Элемент ${elementName} появился!`;
    } else {
        console.log(`Ищем элемент ${elementName}... Осталось попыток: ${attemptsLeft}`);
        return waitForElement(elementName, attemptsLeft - 1);
    }
}

console.log(waitForElement('Кнопка оплаты', 5));