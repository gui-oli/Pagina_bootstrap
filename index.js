document.addEventListener('DOMContentLoaded', function () {
            var popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'));
            popoverTriggerList.map(function (el) {
                return new bootstrap.Popover(el, { trigger: 'hover' });
            });

            var addBtn = document.getElementById('addCourseBtn');
            if (addBtn) new bootstrap.Popover(addBtn, { trigger: 'hover', content: 'Clique para cadastrar um novo curso' });


            const spinner = document.getElementById('spinnerCursos');
            const container = document.getElementById('cardsContainer');
            spinner.classList.remove('d-none');
            container.innerHTML = ''; 

            setTimeout(() => {
                spinner.classList.add('d-none');

                const cursos = [
                    { nome: 'JavaScript Ninja', categoria: 'programacao', desc: 'Aprofunde-se em JS, closures e assíncrono.', img: 'https://placehold.co/300x200/0d6efd/white?text=JS' },
                    { nome: 'Python para Data Science', categoria: 'dados', desc: 'Pandas, NumPy e matplotlib.', img: 'https://placehold.co/300x20/198754/white?text=Python' },
                    { nome: 'UX Design Completo', categoria: 'design', desc: 'Design thinking, wireframes e prototipação.', img: 'https://placehold.co/300x200/dc3545/white?text=UX' },
                    { nome: 'React do Zero', categoria: 'programacao', desc: 'Componentes, hooks e context API.', img: 'https://placehold.co/300x200/0d6efd/white?text=React' },
                    { nome: 'SQL para Análise', categoria: 'dados', desc: 'Consultas, joins e otimização.', img: 'https://placehold.co/300x200/198754/white?text=SQL' },
                    { nome: 'Photoshop Essencial', categoria: 'design', desc: 'Edição de imagens e composição.', img: 'https://placehold.co/300x200/dc3545/white?text=Photoshop' }
                ];
                let htmlCards = '';
                cursos.forEach((curso, idx) => {
                    htmlCards += `
                        <div class="col-md-6 col-lg-4 curso-card" data-categoria="${curso.categoria}">
                            <div class="card h-100 shadow-sm">
                                <img src="${curso.img}" class="card-img-top" alt="${curso.nome}">
                                <div class="card-body">
                                    <h5 class="card-title">${curso.nome}</h5>
                                    <p class="card-text text-truncate">${curso.desc}</p>
                                    <button class="btn btn-outline-primary btn-sm" type="button" data-bs-toggle="collapse" data-bs-target="#collapse${idx}" aria-expanded="false" aria-controls="collapse${idx}">
                                        Detalhes
                                    </button>
                                    <div class="collapse mt-2" id="collapse${idx}">
                                        <div class="card card-body bg-light">
                                            ${curso.desc} (conteúdo completo: 40h, certificado incluso)
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `;
                });
                container.innerHTML = htmlCards;

            }, 1500);
        });


        function filtrarCursos(categoria) {
            const cards = document.querySelectorAll('.curso-card');
            cards.forEach(card => {
                if (categoria === 'todos') {
                    card.style.display = 'block';
                } else {
                    card.style.display = card.dataset.categoria === categoria ? 'block' : 'none';
                }
            });

            document.getElementById('alertText').innerText = `Filtro aplicado: ${categoria}`;
            document.getElementById('liveAlert').style.display = 'block';
            document.getElementById('liveAlert').classList.add('alert-info');
            setTimeout(() => document.getElementById('liveAlert').style.display = 'none', 3000);
        }


        function fecharAlerta() {
            document.getElementById('liveAlert').style.display = 'none';
        }


        (function () {
            'use strict';
            const form = document.getElementById('formCurso');
            form.addEventListener('submit', function (event) {
                event.preventDefault();
                if (!form.checkValidity()) {
                    event.stopPropagation();
                    form.classList.add('was-validated');
        
                    dispararToast('Erro: Preencha todos os campos obrigatórios.', 'danger');
                } else {
              
                    dispararToast('Curso adicionado com sucesso!', 'success');
          
                    form.classList.remove('was-validated');
                    form.reset();
                    bootstrap.Modal.getInstance(document.getElementById('modalCurso')).hide();
            
                    document.getElementById('alertText').innerText = 'Curso salvo com sucesso!';
                    document.getElementById('liveAlert').style.display = 'block';
                    document.getElementById('liveAlert').classList.remove('alert-info');
                    document.getElementById('liveAlert').classList.add('alert-success');
                    setTimeout(() => document.getElementById('liveAlert').style.display = 'none', 3000);
                }
            });
        })();

        function dispararToast(mensagem, tipo = 'success') {
            const toastEl = document.getElementById('liveToast');
            const toastBody = document.getElementById('toastMessage');
            toastBody.innerText = mensagem;
            const toast = new bootstrap.Toast(toastEl);
            toast.show();
      
            const headerIcon = document.querySelector('#liveToast .toast-header i');
            if (tipo === 'danger') {
                headerIcon.className = 'bi bi-exclamation-triangle-fill me-2 text-danger';
            } else {
                headerIcon.className = 'bi bi-bell-fill me-2 text-primary';
            }
        }

     
        document.getElementById('btnToastTest').addEventListener('click', function () {
            dispararToast('Curso salvo (simulação).', 'success');
        });
        document.getElementById('btnToastDelete').addEventListener('click', function () {
            dispararToast('Curso deletado (simulação).', 'danger');
        });