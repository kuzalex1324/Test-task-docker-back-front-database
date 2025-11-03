const getHelloWorld = async () => {
    const result = document.getElementById('result');
    if (result.classList.contains('show')) {
        result.classList.remove('show');
    }
    else {
        try {
            const response = await fetch('http://localhost:3000/api/hello');
            const data = await response.json();
            result.textContent = data.message;
            result.classList.add('success');
            result.classList.add('show');
        } catch (error) {
            result.textContent = 'Ошибка: ' + error.message;
            result.classList.add('error');
        }
    }
}

