
    function access()
    {
    while (prompt('Введите пароль для доступа к странице:')!='111111')
    if (confirm('Пароль не верный. Повторить ввод?')==false)
    {
        window.location.href='error.html';
        break;
    }
    };

    var win;

    function new_form()
    {
        var x,y;
        x = (window.outerWidth-300)/2+window.screenX;
        y = (window.outerHeight-200)/2+window.screenY;
    win = 
        window.open('','v1','height=350,width=270, left=' + x + ', top=' +y);
    win.document.write('<h2>Новое окно</h2>');
    win.document.write('<p>JavaScript - это круто!</p>');

    win.document.write(
        '<p align="center"><a href="http://dstu.education"' +
        ' target="_blank">DonGTU</a></p>'
    )

    win.document.write(
        '<p align="center"><input type="button"' +
        ' value="Закрыть" name="B1" '+
        ' onclick="opener.exit(opener.win);"></p>');
    };

    function exit(param){
        param.alert('Внимание! Окно будет закрыто!');
        param.close();
    };



    function exit(){
        if (confirm("Закрыть окно?"))
        window.close();
    };

    function calculate() {
        var num1 = parseFloat(document.getElementById('num1').value) || 0;
        var num2 = parseFloat(document.getElementById('num2').value) || 0;
        document.getElementById('result').value = num1 + num2;
    };
    
    function cleann(){
        document.getElementById('num1').value = '';
        document.getElementById('num2').value = '';
        document.getElementById('result').value = '';
    };

    function summator() {
                var win = window.open('', 'calculator', 'width=300,height=200');
                
                win.document.write(`
                    <html>
                    <head>
                        <link rel=STYLESHEET type="text/css" href="styles/style.css">
                        <script src='script.js'></script>
                        <title>Калькулятор суммы</title>
                    </head>
                    <body font color="red">
                        Первое число<br>
                        <input type="number" id="num1"><br>
                        Второе число<br>
                        <input type="number" id="num2"><br>
                        Сумма<br>
                        <input type="number" id="result" readonly><br><br>
                        
                        <input type="button" value="Расчитать" onclick="calculate()">
                        <input type="button" value="Закрыть" onclick="window.close()">
                        <input type="button" value="Очистить" onclick="cleann()">
                    </body>
                    </html>
                `);
                win.document.close();
    };

function sum(){
    a = +document.calc.first.value;
    b = +document.calc.second.value;
    document.calc.result.value = a + b;
}

function plus(){
    a = +window.document.form1.T1.value;
    b = +window.document.form1.T2.value;
    window.document.form1.T3.value = a + b;
}
function minus(){
    a = +window.document.form1.T1.value;
    b = +window.document.form1.T2.value;
    window.document.form1.T3.value = a - b;
}
function proizv(){
    a = +window.document.form1.T1.value;
    b = +window.document.form1.T2.value;
    window.document.form1.T3.value = a * b;
}
function delen(){
    a = +window.document.form1.T1.value;
    b = +window.document.form1.T2.value;
    if (b != 0)
        window.document.form1.T3.value = a / b
    else{
        alert("Делить на ноль нельзя!");
        window.document.form1.T2.focus();
        window.document.form1.T2.select();
    }
}
function modul(){
    a = +window.document.form1.T1.value;
    window.document.form1.T3.value = Math.abs(a);
}
function stepen(){
    a = +window.document.form1.T1.value;
    b = +window.document.form1.T2.value;
    window.document.form1.T3.value = Math.pow(a, b);
}
function koren(){
    a = +window.document.form1.T1.value;
    if (a >= 0)
        window.document.form1.T3.value = Math.sqrt(a)
    else{
        alert("Нельзя извлечь корень из отрицательного числа!");
        window.document.form1.T1.focus();
        window.document.form1.T1.select();
    }
}
function exponent(){
    a = +window.document.form1.T1.value;
    window.document.form1.T3.value = Math.exp(a);
} function logarifm(){
    a = +window.document.form1.T1.value;
    if (a >= 1)
        window.document.form1.T3.value = Math.log(a)
    else{
        alert("Нельзя рассчитать логарифм для значения меньше 1!");
        window.document.form1.T1.focus();
        window.document.form1.T1.select();
    }
}
    function sinus(){
        a = +window.document.form1.T1.value;
        window.document.form1.T3.value = Math.sin(a);
    }
    function cosinus(){
        a = +window.document.form1.T1.value;
        window.document.form1.T3.value = Math.cos(a);
    }
    function tangens(){
        a = +window.document.form1.T1.value;
        window.document.form1.T3.value = Math.tan(a);
    }
    function cotangens(){
        a = +window.document.form1.T1.value;
        if (a > 0)
            window.document.form1.T3.value = 1 / Math.tan(a)
        else{
            alert("Нельзя рассчитать котангенс из нуля!");
            window.document.form1.T1.focus();
            window.document.form1.T1.select();
        }
    }
    function tochnost(){
        a = +window.prompt("Введите точность", "2");
        b = +window.document.form1.T3.value;
        window.document.form1.T3.value = b.toFixed(a);
    }
    function okruglvverh(){
        a = +window.document.form1.T3.value;
        window.document.form1.T3.value = Math.ceil(a);
    }
    function okruglvniz(){
        a = +window.document.form1.T3.value;
        window.document.form1.T3.value = Math.floor(a);
    }
    function okrugl(){
        a = +window.document.form1.T3.value;
        window.document.form1.T3.value = Math.round(a);
    }
    function steret(){
        window.document.form1.T1.value = 0;
        window.document.form1.T2.value = 0;
        window.document.form1.T3.value = 0;
        window.document.form1.T1.focus();
        window.document.form1.T1.select();
    }