        const questionsGame1 = [
            { question: "Siapakah pahlawan yang memproklamasikan kemerdekaan Indonesia?", options: ["SamPitak", "Soekarno", "Mohammad Hatta", "Carl Max"], correctAnswer: "Soekarno" },
            { question: "Siapakah pahlawan wanita yang dikenal sebagai pelopor emansipasi wanita Indonesia?", options: ["Lucinta Luna", "R.A. Kartini", "Martha Christina Tiahahu", "Dewi Sartika"], correctAnswer: "R.A. Kartini" },
            { question: "Pahlawan nasional yang mendapat julukan 'Bapak Pendidikan Nasional' adalah...", options: ["Ki Hadjar Dewantara", "Pak Ndull", "Tan Malaka", "H.O.S. Cokroaminoto"], correctAnswer: "Ki Hadjar Dewantara" },
            { question: "Siapakah Panglima Besar pertama Tentara Keamanan Rakyat (TKR)?", options: ["A.H. Nasution", "D.N Aidit", "Jenderal Soedirman", "Urip Sumoharjo"], correctAnswer: "Jenderal Soedirman" },
            { question: "Pahlawan wanita yang memimpin perlawanan terhadap Belanda di Aceh adalah...", options: ["R.A. Kartini", "Nyi Ageng Serang", "Rasuna Said", "Cut Nyak Dien"], correctAnswer: "Cut Nyak Dien" },
            { question: "Siapakah pahlawan yang terkenal dengan seruan 'Merdeka atau Mati!' di Surabaya?", options: ["Bung Tomo", "Sutan Sjahrir", "Soekarno", "Tan Malaka"], correctAnswer: "Bung Tomo" },
            { question: "Pahlawan dari Maluku yang memimpin perlawanan melawan VOC adalah...", options: ["Sultan Hasanuddin", "Pattimura", "Tuanku Imam Bonjol", "Teuku Umar"], correctAnswer: "Pattimura" },
            { question: "Siapakah pencipta lagu kebangsaan 'Indonesia Raya'?", options: ["Ismail Marzuki", "W.R. Soepratman", "C. Simanjuntak", "Kusbini"], correctAnswer: "W.R. Soepratman" },
            { question: "Tuanku Imam Bonjol adalah pahlawan yang memimpin perang...?", options: ["Perang Padri", "Perang Diponegoro", "Perang Aceh", "Perang Banjar"], correctAnswer: "Perang Padri" },
            { question: "Wakil Presiden pertama Indonesia adalah...", options: ["Adam Malik", "Soeharto", "Mohammad Hatta", "Sutan Sjahrir"], correctAnswer: "Mohammad Hatta" }
        ];

        const questionsGame2 = [
            { question: "Siapakah nama pahlawan pada gambar di bawah ini?", image: "../img/diponegoro.jpg", answer: "Diponegoro" },
            { question: "Siapakah nama pahlawan wanita ini?", image: "../img/kartini.jpg", answer: "Kartini" },
            { question: "Siapakah nama pahlawan ini?", image: "../img/soekarno.jpg", answer: "Soekarno" },
            { question: "Siapakah nama pahlawan ini?", image: "../img/sudirman.jpg", answer: "Sudirman" },
            { question: "Siapakah nama pahlawan ini?", image: "../img/kihajar.jpg", answer: "Ki Hajar Dewantara" || "KiHajar Dewantara"}
        ];

        const backgroundImage = [
            "img/background/background1.png",
            "img/background/background2.png",
            "img/background/background3.png",
            "img/background/background4.png",
            "img/background/background5.png",
            "img/background/background6.png",
        ];

        

        function acakSoal(array) {
            for (let i = array.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [array[i], array[j]] = [array[j], array[i]]; 
            }
        }


        
        document.addEventListener('DOMContentLoaded', () => {

            let score = 0;
            let game1Index = 0;
            let game2Index = 0;
            let backgroundIndex = 0;
            const totalGame1Questions = questionsGame1.length;
            const totalGame2Questions = questionsGame2.length;
            const feedbackDelay = 1500; 
            const dashboardScreen = document.getElementById('dashboard-screen');
            const game1Screen = document.getElementById('game1-screen');
            const game2Screen = document.getElementById('game2-screen');
            const game1Container = document.getElementById('game1-questions-container');
            const game2Container = document.getElementById('game2-questions-container');
            const startGameBtn = document.getElementById('start-game-btn');
            const finishGame1Btn = document.getElementById('finish-game1-btn');
            const finishGame2Btn = document.getElementById('finish-game2-btn');
            const scoreDisplay1 = document.getElementById('score-display-game1');
            const scoreDisplay2 = document.getElementById('score-display-game2');
            const body = document.querySelector('body');

            function changeBackground() {
                body.style.backgroundImage = `url(${backgroundImage[backgroundIndex]})`;
                backgroundIndex = (backgroundIndex + 1) % backgroundImage.length
            }

            const intervalDuration = 5000;
            setInterval(changeBackground, intervalDuration);

            changeBackground()

            function loadGame1Question(index) {
                if (index >= totalGame1Questions) return; 
                
                const q = questionsGame1[index]; 
                game1Container.innerHTML = ''; 

                let optionsHTML = '';
                const acakSoalOptions = [...q.options];
                acakSoal(acakSoalOptions);
                
                acakSoalOptions.forEach(option => {
                    const isCorrect = (option.toLowerCase() === q.correctAnswer.toLowerCase());
                    optionsHTML += `
                        <button data-answer="${isCorrect ? 'benar' : 'salah'}" class="game1-option w-full text-left bg-gray-900 p-4 rounded-lg border border-gray-700 hover:bg-gray-800 transition-all duration-200 disabled:opacity-50">
                            ${option}
                        </button>
                    `;
                });

                const questionHTML = `
                    <div class="mb-8 question-group-1">
                        <p class="mb-2 text-sm text-gray-400">Pertanyaan ${index + 1} / ${totalGame1Questions}</p>
                        <p class="mb-4 text-lg font-medium">${q.question}</p>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                            ${optionsHTML}
                        </div>
                        <div class="feedback mt-3 text-center h-6 text-lg font-medium"></div>
                    </div>
                `;
                game1Container.innerHTML = questionHTML;
            }

            function loadGame2Question(index) {
                if (index >= totalGame2Questions) return; 

                const q = questionsGame2[index]; 
                game2Container.innerHTML = ''; 

                const questionHTML = `
                    <div class="mb-8 question-group-2">
                        <p class="mb-2 text-sm text-gray-400">Pertanyaan ${index + 1} / ${totalGame2Questions}</p>
                        <p class="mb-4 text-lg font-medium">${q.question}</p>
                        <div class="w-full h-56 bg-gray-800 rounded-lg border border-gray-700 mb-4">
                            <img src="${q.image}" alt="Tebak Pahlawan ${index + 1}" class="object-contain h-full w-full rounded-lg">
                            </div>
                        <div class="flex gap-2">
                            <input type="text" placeholder="Ketik jawabanmu..." class="game2-input w-full p-3 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-white disabled:opacity-50">
                            <button data-answer="${q.answer}" class="game2-submit bg-white text-black font-bold py-3 px-6 rounded-lg hover:bg-gray-300 transition-all duration-200 disabled:opacity-50">
                                Cek
                            </button>
                        </div>
                        <div class="feedback mt-3 text-center h-6 text-lg font-medium"></div>
                    </div>
                `;
                game2Container.innerHTML = questionHTML;
            }

            function showScreen(screenToShow) {
                dashboardScreen.classList.add('hidden');
                dashboardScreen.classList.remove('flex');
                game1Screen.classList.add('hidden');
                game2Screen.classList.add('hidden');

                if (screenToShow === 'dashboard') {
                    dashboardScreen.classList.remove('hidden');
                    dashboardScreen.classList.add('flex');
                } else if (screenToShow === 'game1') {
                    game1Screen.classList.remove('hidden');
                } else if (screenToShow === 'game2') {
                    game2Screen.classList.remove('hidden');
                    scoreDisplay2.textContent = score; 
                }
            }

            function resetGame() {
                score = 0;
                game1Index = 0;
                game2Index = 0;
                scoreDisplay1.textContent = '0';
                scoreDisplay2.textContent = '0';

                acakSoal(questionsGame1);
                acakSoal(questionsGame2);
                
                game1Container.innerHTML = '';
                game2Container.innerHTML = '';
                finishGame1Btn.classList.add('hidden');
                finishGame2Btn.classList.add('hidden');
            }

            startGameBtn.addEventListener('click', () => {
                resetGame();
                loadGame1Question(game1Index); 
                showScreen('game1');
            });

            finishGame1Btn.addEventListener('click', () => {
                loadGame2Question(game2Index ); 
                showScreen('game2');
            });

            finishGame2Btn.addEventListener('click', () => {
                showScreen('dashboard');
            });

            game1Screen.addEventListener('click', (e) => {
                if (e.target.classList.contains('game1-option')) {
                    const button = e.target;
                    const group = button.closest('.question-group-1');
                    if (!group) return; 
                    
                    const feedback = group.querySelector('.feedback');
                    const isCorrect = button.dataset.answer === 'benar';
                    
                    group.querySelectorAll('.game1-option').forEach(btn => {
                        btn.disabled = true;
                    });

                    if (isCorrect) {
                        score++;
                        feedback.textContent = 'Benar!';
                        feedback.classList.add('text-green-400');
                        button.classList.add('bg-green-600', 'border-green-500');
                    } else {
                        feedback.textContent = 'Salah!';
                        feedback.classList.add('text-red-400');
                        button.classList.add('bg-red-600', 'border-red-500');
                        
                        const correctButton = group.querySelector('[data-answer="benar"]');
                        if (correctButton) {
                            correctButton.classList.add('bg-green-600', 'border-green-500');
                        }
                    }

                    scoreDisplay1.textContent = score;
                    
                    setTimeout(() => {
                         game1Index++;
                        if (game1Index < totalGame1Questions) {
                            loadGame1Question(game1Index);
                        } else {
                            game1Container.innerHTML = '<p class="text-center text-lg font-semibold text-green-400">Bagian 1 Selesai!</p>';
                            finishGame1Btn.classList.remove('hidden');
                        }
                    }, feedbackDelay);
                }
            });

            game2Screen.addEventListener('click', (e) => {
                if (e.target.classList.contains('game2-submit')) {
                    const button = e.target;
                    const group = button.closest('.question-group-2');
                    if (!group) return; 
                    
                    const input = group.querySelector('.game2-input');
                    const feedback = group.querySelector('.feedback');
                    const correctAnswer = button.dataset.answer.toLowerCase();
                    const userAnswer = input.value.trim().toLowerCase();

                    input.disabled = true;
                    button.disabled = true;

                    if (userAnswer.includes(correctAnswer)) {
                        score++;
                        feedback.textContent = "Benar!"
                        feedback.classList.add(`text-green-400`)
                    } else {
                        feedback.textContent = `Salah! Jawaban: ${button.dataset.answer}`;
                        feedback.classList.add(`text-red-400`)
                    }
                    scoreDisplay2.textContent = score;
                    
                    let result;
                    if (score > 14 || score > 7) {
                        result = "Wah anda memiliki pengetahuan yang cukup tentang sejarah Indonesia!"
                    } else if (score < 7) {
                        result = "Sepertinya anda harus belajar lebih banyak lagi tentang sejarah Indonesia "
                    }

                    setTimeout(() => {
                        game2Index++;
                        if (game2Index < totalGame2Questions) {
                            loadGame2Question(game2Index);
                        } else {
                            game2Container.innerHTML = `<p class="text-center text-lg font-semibold text-green-400">Selamat, ${result}</p>`;
                            finishGame2Btn.classList.remove('hidden');
                        }
                    }, feedbackDelay);
                }
            });
        });